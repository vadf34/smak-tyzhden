// Second pass for recipes that UniTools has no photo for: take the lead image
// of the matching Wikipedia article. The article title must actually describe
// the dish, otherwise the recipe keeps its illustrated placeholder tile.
//
// Usage: node scripts/fetch-missing-photos-wiki.mjs [slug ...]
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, "..");
const unitools = JSON.parse(fs.readFileSync(path.join(root, "scripts/data/unitools.json"), "utf8"));
const outDir = path.join(root, "public/recipes");
const cacheDir = "/tmp/opencode/photos-wiki";
const metaPath = path.join(root, "scripts/data/photos-extra.json");
const logPath = "/tmp/opencode/wiki-photos.json";
fs.mkdirSync(cacheDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const metadata = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, "utf8")) : {};
const only = process.argv.slice(2);

const STOP = new Set([
  "with", "and", "the", "a", "an", "of", "in", "on", "style", "styled", "dish", "food",
  "soup", "salad", "sauce", "cake", "bread", "recipe", "traditional", "homemade", "baked",
  "fried", "grilled", "roasted", "stewed", "boiled", "fresh", "sweet", "spicy", "hot",
  "cold", "sour", "small", "large", "served", "plate", "bowl", "cup", "or", "au", "aux",
  "de", "la", "le", "les", "du", "des", "al", "el", "con", "por", "alla", "di", "e",
]);
const BAD_TITLE = /(list of|cuisine of|economy|tourism|history of|flag|map|people|language)/i;

const pending = unitools.recipes
  .filter((recipe) => !recipe.photo?.url)
  .filter((recipe) => (only.length ? only.includes(recipe.slug) : true))
  .filter((recipe) => {
    const webp = path.join(outDir, `${recipe.slug}.webp`);
    return !fs.existsSync(webp) || fs.statSync(webp).size < 1024;
  });

function tokens(value) {
  return (value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 3 && !STOP.has(token));
}

function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return rows[a.length][b.length];
}

function similar(left, right) {
  if (left === right || left.includes(right) || right.includes(left)) return true;
  if (Math.min(left.length, right.length) < 4) return false;
  return editDistance(left, right) <= (Math.min(left.length, right.length) >= 6 ? 2 : 1);
}

function titleScore(title, recipe) {
  const haystack = tokens(title);
  let nameTokens = tokens(recipe.name.en);
  if (!nameTokens.length) nameTokens = tokens(recipe.slug);
  let hits = 0;
  for (const token of nameTokens) if (haystack.some((part) => similar(part, token))) hits += 1;
  return { ratio: hits / Math.max(nameTokens.length, 1), hits, total: nameTokens.length };
}

// One request at a time, at least a second apart: the API throttles bursts.
let lastCall = 0;
async function api(params, attempt = 0) {
  const wait = Math.max(0, lastCall + 1100 - Date.now());
  if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
  lastCall = Date.now();
  const url = new URL("https://en.wikipedia.org/w/api.php");
  url.search = new URLSearchParams({ format: "json", origin: "*", ...params }).toString();
  const response = await fetch(url, {
    headers: { "user-agent": "SmakTyzhden/1.0 (offline recipe catalog; educational app)" },
    signal: AbortSignal.timeout(45000),
  });
  if (response.status === 429 && attempt < 4) {
    await new Promise((resolve) => setTimeout(resolve, 8000 * (attempt + 1)));
    return api(params, attempt + 1);
  }
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`bad json: ${text.slice(0, 40)}`);
  }
}

const imageProps = { prop: "pageimages", piprop: "thumbnail", pithumbsize: "900" };
// A dish article is filed under a food category. This keeps "Doubles" (tennis)
// or "Peka" (a surname) out while allowing any cuisine.
const FOOD_CATEGORY = /(dish|food|cuisine|cook|recipe|soup|salad|dessert|cake|pastry|bread|bun|pancake|dumpling|noodle|pasta|rice|cheese|meat|fish|seafood|sausage|stew|pie|beverage|drink|breakfast|snack|street food)/i;

function looksLikeFood(page) {
  const categories = page.categories ?? [];
  if (!categories.length) return true;
  return categories.some((item) => FOOD_CATEGORY.test(item.title));
}

async function byTitle(name) {
  const json = await api({ action: "query", titles: name, redirects: "1", cllimit: "30", ...imageProps, prop: "pageimages|categories" });
  const page = Object.values(json.query?.pages ?? {}).find((item) => item.thumbnail?.source);
  if (!page || !looksLikeFood(page)) return null;
  return { page, thumb: page.thumbnail.source };
}

async function bySearch(query, recipe) {
  const json = await api({
    action: "query",
    generator: "search",
    gsrsearch: query,
    gsrlimit: "6",
    ...imageProps,
  });
  let best = null;
  for (const page of Object.values(json.query?.pages ?? {})) {
    const thumb = page.thumbnail?.source;
    if (!thumb || !/\.(jpe?g|png)$/i.test(thumb.split("?")[0])) continue;
    if (BAD_TITLE.test(page.title)) continue;
    const { ratio, hits, total } = titleScore(page.title, recipe);
    if (total < 2 ? hits < 1 : ratio < 0.5) continue;
    if (!best || ratio > best.ratio) best = { page, thumb, ratio };
  }
  return best;
}

const report = [];
let done = 0;

for (const recipe of pending) {
  let chosen = null;
  try {
    chosen = await byTitle(recipe.name.en);
  } catch (error) {
    console.warn("title", recipe.slug, error.message);
  }
  if (!chosen) {
    for (const query of [`${recipe.name.en} ${recipe.country}`, recipe.slug.replace(/-/g, " "), recipe.name.en]) {
      try {
        chosen = await bySearch(query, recipe);
      } catch (error) {
        console.warn("search", recipe.slug, error.message);
      }
      if (chosen) break;
    }
  }

  if (!chosen) {
    report.push({ slug: recipe.slug, name: recipe.name.en, status: "none" });
    console.log("--", recipe.slug);
    continue;
  }

  try {
    const local = path.join(cacheDir, `${recipe.slug}${path.extname(new URL(chosen.thumb).pathname) || ".jpg"}`);
    if (!fs.existsSync(local) || fs.statSync(local).size < 4096) {
      const response = await fetch(chosen.thumb, {
        headers: { "user-agent": "SmakTyzhden/1.0 (offline recipe catalog; educational app)" },
        signal: AbortSignal.timeout(60000),
      });
      if (!response.ok) throw new Error(`img HTTP ${response.status}`);
      const buffer = Buffer.from(await response.arrayBuffer());
      if (buffer.length < 4096) throw new Error(`tiny ${buffer.length}`);
      fs.writeFileSync(local, buffer);
    }
    await run("magick", [
      local,
      "-resize", "600x400^",
      "-gravity", "center",
      "-extent", "600x400",
      "-strip",
      "-quality", "64",
      path.join(outDir, `${recipe.slug}.webp`),
    ]);
    metadata[recipe.slug] = {
      author: "Wikipedia / Wikimedia Commons",
      license: "CC BY-SA",
      source: `https://en.wikipedia.org/wiki/${encodeURIComponent(chosen.page.title.replace(/ /g, "_"))}`,
      file: chosen.page.title,
      query: "wikipedia",
    };
    fs.writeFileSync(metaPath, `${JSON.stringify(metadata, null, 2)}\n`);
    done += 1;
    report.push({ slug: recipe.slug, name: recipe.name.en, status: "ok", page: chosen.page.title });
    console.log("ok", recipe.slug, "<=", chosen.page.title);
  } catch (error) {
    report.push({ slug: recipe.slug, name: recipe.name.en, status: "error", error: error.message });
    console.warn("fail", recipe.slug, error.message);
  }
  fs.writeFileSync(logPath, JSON.stringify(report, null, 2));
}

fs.writeFileSync(logPath, JSON.stringify(report, null, 2));
console.log(`photos ${done}/${pending.length} -> ${metaPath}`);
