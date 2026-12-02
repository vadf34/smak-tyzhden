// Last pass: one search per remaining recipe, then keep the best lead image
// whose title really matches the dish. Anything that still has no match keeps
// the illustrated placeholder tile.
//
// Usage: node scripts/fetch-missing-photos-search.mjs
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, "..");
const unitools = JSON.parse(fs.readFileSync(path.join(root, "scripts/data/unitools.json"), "utf8"));
const outDir = path.join(root, "public/recipes");
const cacheDir = "/tmp/opencode/photos-search";
const metaPath = path.join(root, "scripts/data/photos-extra.json");
fs.mkdirSync(cacheDir, { recursive: true });

const metadata = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, "utf8")) : {};
const pending = unitools.recipes.filter((recipe) => {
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
const BAD_TITLE = /(list of|cuisine of|economy|tourism|history of|flag|map|people|language)/i;
const FOOD_CATEGORY = /(dish|food|cuisine|cook|recipe|soup|salad|dessert|cake|pastry|bread|bun|pancake|dumpling|noodle|pasta|rice|cheese|meat|fish|seafood|sausage|stew|pie|beverage|drink|breakfast|snack|street food)/i;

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

async function api(params) {
  const url = new URL("https://en.wikipedia.org/w/api.php");
  url.search = new URLSearchParams({ format: "json", origin: "*", ...params }).toString();
  const response = await fetch(url, {
    headers: { "user-agent": "SmakTyzhden/1.0 (offline recipe catalog; educational app)" },
    signal: AbortSignal.timeout(60000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

const report = [];
const found = new Map();

for (const recipe of pending) {
  const query = `${recipe.name.en} ${recipe.country}`;
  let json;
  try {
    json = await api({
      action: "query",
      generator: "search",
      gsrsearch: query,
      gsrlimit: "8",
      prop: "pageimages|categories",
      piprop: "thumbnail",
      pithumbsize: "900",
      cllimit: "20",
      clshow: "!hidden",
    });
  } catch (error) {
    console.warn("search", recipe.slug, error.message);
    report.push({ slug: recipe.slug, name: recipe.name.en, status: "error", error: error.message });
    await new Promise((resolve) => setTimeout(resolve, 1400));
    continue;
  }

  const nameTokens = tokens(recipe.name.en);
  let best = null;
  for (const page of Object.values(json.query?.pages ?? {})) {
    const thumb = page.thumbnail?.source;
    if (!thumb || !/\.(jpe?g|png)$/i.test(thumb.split("?")[0])) continue;
    if (BAD_TITLE.test(page.title)) continue;
    const categories = page.categories ?? [];
    if (categories.length && !categories.some((item) => FOOD_CATEGORY.test(item.title))) continue;
    const haystack = tokens(page.title);
    const hits = nameTokens.filter((token) => haystack.some((part) => similar(part, token))).length;
    const ratio = hits / Math.max(nameTokens.length, 1);
    if (nameTokens.length < 2 ? hits < 1 : ratio < 0.5) continue;
    if (!best || ratio > best.ratio) best = { page, thumb, ratio };
  }

  if (best) {
    found.set(recipe.slug, best);
    console.log("match", recipe.slug, "<=", best.page.title);
  } else {
    report.push({ slug: recipe.slug, name: recipe.name.en, status: "none" });
    console.log("--", recipe.slug);
  }
  await new Promise((resolve) => setTimeout(resolve, 1400));
}

let cursor = 0;
let done = 0;
const entries = [...found.entries()];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (cursor < entries.length) {
      const [slug, { page, thumb }] = entries[cursor++];
      try {
        const local = path.join(cacheDir, `${slug}${path.extname(new URL(thumb).pathname) || ".jpg"}`);
        if (!fs.existsSync(local) || fs.statSync(local).size < 4096) {
          const response = await fetch(thumb, {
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
          path.join(outDir, `${slug}.webp`),
        ]);
        metadata[slug] = {
          author: "Wikipedia / Wikimedia Commons",
          license: "CC BY-SA",
          source: `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
          file: page.title,
          query: "wikipedia-search",
        };
        fs.writeFileSync(metaPath, `${JSON.stringify(metadata, null, 2)}\n`);
        done += 1;
      } catch (error) {
        report.push({ slug, status: "error", error: error.message });
        console.warn("fail", slug, error.message);
      }
    }
  }),
);

fs.writeFileSync("/tmp/opencode/search-photos-report.json", JSON.stringify({ done, report }, null, 2));
console.log(`saved ${done}/${pending.length}`);
