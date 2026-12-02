// Batch pass: asks Wikipedia for the lead image of up to 40 articles in one
// request, so the remaining gaps are filled in a minute instead of an hour.
//
// Usage: node scripts/fetch-missing-photos-batch.mjs
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, "..");
const unitools = JSON.parse(fs.readFileSync(path.join(root, "scripts/data/unitools.json"), "utf8"));
const outDir = path.join(root, "public/recipes");
const cacheDir = "/tmp/opencode/photos-batch";
const metaPath = path.join(root, "scripts/data/photos-extra.json");
fs.mkdirSync(cacheDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const metadata = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, "utf8")) : {};
const pending = unitools.recipes.filter((recipe) => {
  const webp = path.join(outDir, `${recipe.slug}.webp`);
  return !fs.existsSync(webp) || fs.statSync(webp).size < 1024;
});

const FOOD_CATEGORY = /(dish|food|cuisine|cook|recipe|soup|salad|dessert|cake|pastry|bread|bun|pancake|dumpling|noodle|pasta|rice|cheese|meat|fish|seafood|sausage|stew|pie|beverage|drink|breakfast|snack|street food)/i;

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

function chunk(items, size) {
  const list = [];
  for (let i = 0; i < items.length; i += size) list.push(items.slice(i, i + size));
  return list;
}

const found = new Map();

for (const group of chunk(pending, 40)) {
  const titles = group.map((recipe) => recipe.name.en);
  let json;
  try {
    json = await api({
      action: "query",
      titles: titles.join("|"),
      redirects: "1",
      prop: "pageimages|categories",
      piprop: "thumbnail",
      pithumbsize: "900",
      cllimit: "20",
      clshow: "!hidden",
    });
  } catch (error) {
    console.warn("batch failed", error.message);
    continue;
  }

  const alias = new Map();
  for (const item of json.query?.normalized ?? []) alias.set(item.from, item.to);
  for (const item of json.query?.redirects ?? []) {
    alias.set(item.from, item.to);
    if (alias.has(item.from)) alias.set(item.from, item.to);
  }
  const pages = new Map(Object.values(json.query?.pages ?? {}).map((page) => [page.title, page]));

  for (const recipe of group) {
    let title = recipe.name.en;
    for (let hop = 0; hop < 4 && alias.has(title); hop += 1) title = alias.get(title);
    const page = pages.get(title);
    if (!page?.thumbnail?.source) continue;
    const categories = page.categories ?? [];
    if (categories.length && !categories.some((item) => FOOD_CATEGORY.test(item.title))) continue;
    if (!/\.(jpe?g|png)$/i.test(page.thumbnail.source.split("?")[0])) continue;
    found.set(recipe.slug, { page, thumb: page.thumbnail.source });
  }
  console.log(`batch: ${group.length} titles, ${found.size} images so far`);
}

console.log(`matched ${found.size}/${pending.length}`);

let cursor = 0;
let done = 0;
const workers = Array.from({ length: 4 }, async () => {
  while (cursor < found.size) {
    const entry = [...found.entries()][cursor++];
    if (!entry) break;
    const [slug, { page, thumb }] = entry;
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
        query: "wikipedia-batch",
      };
      fs.writeFileSync(metaPath, `${JSON.stringify(metadata, null, 2)}\n`);
      done += 1;
      console.log("ok", slug, "<=", page.title);
    } catch (error) {
      console.warn("fail", slug, error.message);
    }
  }
});
await Promise.all(workers);

fs.writeFileSync(
  "/tmp/opencode/batch-report.json",
  JSON.stringify({
    saved: done,
    missing: pending.filter((recipe) => !found.has(recipe.slug)).map((recipe) => `${recipe.slug} (${recipe.name.en})`),
  }, null, 2),
);
console.log(`saved ${done}; still without photo: ${pending.length - found.size}`);
