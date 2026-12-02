// Hand-picked Wikipedia articles for the dishes whose own name has no article.
// One batch request, then the lead image of each article is downloaded.
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public/recipes");
const cacheDir = "/tmp/opencode/photos-alias";
const metaPath = path.join(root, "scripts/data/photos-extra.json");
fs.mkdirSync(cacheDir, { recursive: true });

const metadata = JSON.parse(fs.readFileSync(metaPath, "utf8"));

// slug -> English Wikipedia article that shows the same dish
const ALIAS = {
  "pelekie-zirni-ar-speki": "Grey peas",
  "machanka": "Machanka",
  "shuwa": "Shuwa (food)",
  "omani-mishkak": "Mishkak",
  "ndizi-nyama": "Ndizi",
  "zeama": "Zeamă",
  "ichlekli": "Ichlekli",
  "murabyan": "Murabyan",
  "njeguski-steak": "Njeguški steak",
  "jasha-maroo": "Jasha maroo",
  "sadza-ne-nyama": "Sadza",
  "muriwo-unedovi": "Muriwo",
  "capitaine-braise": "Braise",
  "salo-po-ukrainski": "Salo (food)",
  "guinness-beef-stew": "Beef and Guinness",
  "gundruk-soup": "Gundruk",
  "ojja-merguez": "Ojja",
  "barramundi-on-the-barbie": "Barramundi",
  "pollo-guisado-dominicano": "Pollo guisado",
  "api-morado": "Api (drink)",
  "skabu-putra": "Skābputra",
  "kholodnik": "Cold beet soup",
  "montucas": "Montucas",
  "maqdeed": "Maqdeed",
  "kuwaiti-jireesh": "Jireesh",
  "kuwaiti-darabeel": "Darabeel",
  "salata-aswad": "Salata aswad",
  "mchuzi-wa-samaki": "Mchuzi",
  "koupepia": "Koupepia",
  "lampuki-pie": "Lampuki pie",
  "sarmale-moldovenesti": "Sarma",
  "tushbera": "Tushbera",
};

const slugs = Object.keys(ALIAS);
const titles = slugs.map((slug) => ALIAS[slug]);
const url = new URL("https://en.wikipedia.org/w/api.php");
url.search = new URLSearchParams({
  format: "json",
  origin: "*",
  action: "query",
  titles: titles.join("|"),
  redirects: "1",
  prop: "pageimages|categories",
  piprop: "thumbnail",
  pithumbsize: "900",
  cllimit: "20",
  clshow: "!hidden",
}).toString();

const response = await fetch(url, {
  headers: { "user-agent": "SmakTyzhden/1.0 (offline recipe catalog; educational app)" },
  signal: AbortSignal.timeout(60000),
});
const json = await response.json();

const alias = new Map();
for (const item of json.query?.normalized ?? []) alias.set(item.from, item.to);
for (const item of json.query?.redirects ?? []) alias.set(item.from, item.to);
const pages = new Map(Object.values(json.query?.pages ?? {}).map((page) => [page.title, page]));

const picked = [];
for (const slug of slugs) {
  let title = ALIAS[slug];
  for (let hop = 0; hop < 4 && alias.has(title); hop += 1) title = alias.get(title);
  const page = pages.get(title);
  if (!page?.thumbnail?.source) {
    console.log("--", slug, `<${ALIAS[slug]}>`);
    continue;
  }
  picked.push({ slug, page, thumb: page.thumbnail.source });
  console.log("ok", slug, "<=", page.title);
}

let cursor = 0;
let done = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (cursor < picked.length) {
      const { slug, page, thumb } = picked[cursor++];
      try {
        const local = path.join(cacheDir, `${slug}${path.extname(new URL(thumb).pathname) || ".jpg"}`);
        if (!fs.existsSync(local) || fs.statSync(local).size < 4096) {
          const res = await fetch(thumb, {
            headers: { "user-agent": "SmakTyzhden/1.0 (offline recipe catalog; educational app)" },
            signal: AbortSignal.timeout(60000),
          });
          if (!res.ok) throw new Error(`img HTTP ${res.status}`);
          const buffer = Buffer.from(await res.arrayBuffer());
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
          query: "wikipedia-alias",
        };
        fs.writeFileSync(metaPath, `${JSON.stringify(metadata, null, 2)}\n`);
        done += 1;
      } catch (error) {
        console.warn("fail", slug, error.message);
      }
    }
  }),
);
console.log(`saved ${done}/${picked.length}`);
