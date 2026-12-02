// Fills the gaps of the UniTools photo set with freely licensed photos from
// Wikimedia Commons. Only files whose name closely matches the dish are used,
// and author/licence metadata is kept for attribution.
//
// Usage: node scripts/fetch-missing-photos.mjs [slug ...]
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, "..");
const unitools = JSON.parse(fs.readFileSync(path.join(root, "scripts/data/unitools.json"), "utf8"));
const outDir = path.join(root, "public/recipes");
const cacheDir = "/tmp/opencode/photos-commons";
const metaPath = path.join(root, "scripts/data/photos-extra.json");
const reportPath = "/tmp/opencode/commons-photos.json";
fs.mkdirSync(cacheDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const metadata = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, "utf8")) : {};
const only = process.argv.slice(2);

const missing = unitools.recipes
  .filter((recipe) => !recipe.photo?.url)
  .filter((recipe) => (only.length ? only.includes(recipe.slug) : true))
  .filter((recipe) => {
    const webp = path.join(outDir, `${recipe.slug}.webp`);
    return !fs.existsSync(webp) || fs.statSync(webp).size < 1024;
  });

const STOP = new Set([
  "with", "and", "the", "a", "an", "of", "in", "on", "style", "styled", "dish", "food",
  "soup", "salad", "sauce", "cake", "bread", "recipe", "traditional", "homemade", "baked",
  "fried", "grilled", "roasted", "stewed", "boiled", "fresh", "sweet", "spicy", "hot",
  "cold", "sour", "small", "large", "served", "plate", "bowl", "cup", "or", "au", "aux",
  "de", "la", "le", "les", "du", "des", "al", "el", "con", "por", "alla", "di", "e",
]);
const BAD = /(flag|map|logo|coat[_ ]of[_ ]arms|emblem|icon|diagram|chart|banknote|stamp|seal|costco|museum|building|portrait|sign|label|packag|supermarket|market[_ ]shelf|storefront|monument)/i;
const GOOD_EXT = /\.(jpe?g|png)$/i;

function tokens(value) {
  return (value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 3 && !STOP.has(token));
}

function score(fileTitle, recipe) {
  const haystack = tokens(fileTitle).join(" ");
  let nameTokens = tokens(recipe.name.en);
  if (!nameTokens.length) nameTokens = tokens(recipe.slug);
  let hits = 0;
  let weight = 0;
  for (const token of nameTokens) {
    weight += 1;
    if (haystack.includes(token)) hits += 1;
  }
  const first = nameTokens[0] ?? "";
  const starts = first.length >= 4 && haystack.includes(first) ? 0.15 : 0;
  return { value: (hits / Math.max(weight, 1)) + starts, hits, weight };
}

async function searchCommons(query, limit = 12) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrsearch: query,
    gsrnamespace: "6",
    gsrlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: "820",
  }).toString();
  const response = await fetch(url, {
    headers: { "user-agent": "SmakTyzhden/1.0 (recipe catalog; contact: local)" },
    signal: AbortSignal.timeout(40000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const json = await response.json();
  return Object.values(json.query?.pages ?? {});
}

function pick(pages, recipe) {
  let best = null;
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    if (!GOOD_EXT.test(page.title)) continue;
    if (!/^image\/(jpeg|png)$/.test(info.mime ?? "")) continue;
    if ((info.width ?? 0) < 640 || (info.height ?? 0) < 400) continue;
    if (BAD.test(page.title)) continue;
    const { value, hits } = score(page.title, recipe);
    if (hits < Math.max(1, Math.ceil(score(page.title, recipe).weight / 2))) continue;
    if (value < 0.55) continue;
    // Prefer stronger matches, then landscape, then bigger files.
    const ratio = (info.width ?? 1) / (info.height ?? 1);
    const total = value * 100 + Math.min(ratio, 1.8) * 6 + Math.min((info.width ?? 0) / 2000, 1) * 4;
    if (!best || total > best.total) best = { page, info, total, value };
  }
  return best;
}

function clean(value) {
  return (value || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z]+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function convert(source, webp) {
  await run("magick", [
    source[0] === "-" ? "png:-" : source,
    "-resize", "600x400^",
    "-gravity", "center",
    "-extent", "600x400",
    "-strip",
    "-quality", "64",
    webp,
  ]);
}

const report = [];
let done = 0;

for (const recipe of missing) {
  const queries = [recipe.name.en, `${recipe.name.en} ${recipe.country}`, recipe.slug.replace(/-/g, " ")];
  let chosen = null;
  let usedQuery = "";
  for (const query of [...new Set(queries)]) {
    try {
      const pages = await searchCommons(query);
      chosen = pick(pages, recipe);
      if (chosen) {
        usedQuery = query;
        break;
      }
    } catch (error) {
      console.warn("search fail", recipe.slug, error.message);
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }

  if (!chosen) {
    report.push({ slug: recipe.slug, name: recipe.name.en, status: "none" });
    console.log("--", recipe.slug, "— no match");
    continue;
  }

  const file = chosen.page.title.replace(/^File:/, "").replace(/ /g, "_");
  const local = path.join(cacheDir, file);
  const webp = path.join(outDir, `${recipe.slug}.webp`);
  try {
    if (!fs.existsSync(local) || fs.statSync(local).size < 2048) {
      let url = chosen.info.thumburl || chosen.info.url;
      let response = await fetch(url, {
        headers: { "user-agent": "SmakTyzhden/1.0 (recipe catalog; contact: local)" },
        signal: AbortSignal.timeout(60000),
      });
      if (!response.ok && chosen.info.url) {
        url = chosen.info.url;
        response = await fetch(url, {
          headers: { "user-agent": "SmakTyzhden/1.0 (recipe catalog; contact: local)" },
          signal: AbortSignal.timeout(60000),
        });
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const buffer = Buffer.from(await response.arrayBuffer());
      if (buffer.length < 8192) throw new Error(`tiny ${buffer.length}`);
      fs.writeFileSync(local, buffer);
    }
    await convert(local, webp);
    const meta = chosen.info.extmetadata ?? {};
    metadata[recipe.slug] = {
      author: clean(meta.Artist?.value) || "Wikimedia Commons",
      license: clean(meta.LicenseShortName?.value) || "CC",
      source: chosen.info.descriptionurl,
      file: chosen.page.title,
      query: usedQuery,
    };
    fs.writeFileSync(metaPath, `${JSON.stringify(metadata, null, 2)}\n`);
    done += 1;
    report.push({
      slug: recipe.slug,
      name: recipe.name.en,
      status: "ok",
      file: chosen.page.title,
      license: metadata[recipe.slug].license,
      score: Number(chosen.value.toFixed(2)),
      bytes: fs.statSync(webp).size,
    });
    console.log("ok", recipe.slug, "<=", chosen.page.title, `(${chosen.value.toFixed(2)})`);
  } catch (error) {
    report.push({ slug: recipe.slug, name: recipe.name.en, status: "error", error: error.message });
    console.warn("fail", recipe.slug, error.message);
  }
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
}

fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
console.log(`photos ${done}/${missing.length} -> ${metaPath}; report ${reportPath}`);
