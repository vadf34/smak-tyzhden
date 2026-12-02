// Downloads the recipe photos from UniTools and stores them as small WebP
// files in public/recipes so the APK has every photo offline.
// Originals are kept in /tmp/opencode/photos (not part of the repo).
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "scripts/data/unitools.json"), "utf8"));
const cacheDir = "/tmp/opencode/photos";
const outDir = path.join(root, "public/recipes");
fs.mkdirSync(cacheDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const recipes = data.recipes.filter((recipe) => recipe.photo?.url);
const only = process.argv.slice(2);
const targets = only.length ? recipes.filter((r) => only.includes(r.slug)) : recipes;

async function download(recipe, attempt = 0) {
  const jpg = path.join(cacheDir, `${recipe.slug}.jpg`);
  if (fs.existsSync(jpg) && fs.statSync(jpg).size > 4096) return jpg;
  try {
    const response = await fetch(recipe.photo.url, {
      headers: { "user-agent": "Mozilla/5.0 (SmakTyzhden recipe catalog)" },
      signal: AbortSignal.timeout(45000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.length < 4096) throw new Error(`tiny file ${buffer.length}`);
    fs.writeFileSync(jpg, buffer);
    return jpg;
  } catch (error) {
    if (attempt >= 3) throw error;
    await new Promise((resolve) => setTimeout(resolve, 1500 * 2 ** attempt));
    return download(recipe, attempt + 1);
  }
}

async function convert(jpg, webp) {
  if (fs.existsSync(webp) && fs.statSync(webp).size > 1024) return fs.statSync(webp).size;
  await run("magick", [
    jpg,
    "-resize", "600x400^",
    "-gravity", "center",
    "-extent", "600x400",
    "-strip",
    "-quality", "64",
    webp,
  ]);
  return fs.statSync(webp).size;
}

let cursor = 0;
let done = 0;
let bytes = 0;
const failures = [];

async function worker() {
  while (cursor < targets.length) {
    const recipe = targets[cursor++];
    try {
      const jpg = await download(recipe);
      const size = await convert(jpg, path.join(outDir, `${recipe.slug}.webp`));
      bytes += size;
      done += 1;
      if (done % 25 === 0) console.log(`${done}/${targets.length} · ${(bytes / 1048576).toFixed(1)} MB`);
    } catch (error) {
      failures.push(`${recipe.slug}: ${error.message}`);
      console.warn(`fail ${recipe.slug}: ${error.message}`);
    }
  }
}

await Promise.all(Array.from({ length: 8 }, worker));
console.log(`photos ${done}/${targets.length} · ${(bytes / 1048576).toFixed(1)} MB`);
if (failures.length) {
  fs.writeFileSync("/tmp/opencode/photo-failures.txt", failures.join("\n"));
  console.log(`failures ${failures.length} -> /tmp/opencode/photo-failures.txt`);
}
