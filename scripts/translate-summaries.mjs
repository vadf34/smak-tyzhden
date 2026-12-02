// Ukrainian descriptions translated from the English editorial summaries.
// The Russian source strings are translated with a different word order and
// read awkwardly in Ukrainian ("кислота містить колір"), while the English
// ones keep the original meaning. Cached in scripts/data/uk-en.json.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "scripts/data/unitools.json"), "utf8"));
const cachePath = path.join(root, "scripts/data/uk-en.json");
const cache = fs.existsSync(cachePath) ? JSON.parse(fs.readFileSync(cachePath, "utf8")) : {};

const todo = [];
const seen = new Set();
for (const recipe of data.recipes) {
  const value = (recipe.summary?.en ?? "").trim();
  if (!value || seen.has(value) || typeof cache[value] === "string") continue;
  seen.add(value);
  todo.push(value);
}
console.log(`summaries todo ${todo.length}`);

const ENDPOINT = "https://translate.googleapis.com/translate_a/t?client=gtx&sl=en&tl=uk";

function chunk(list) {
  const batches = [];
  let batch = [];
  let length = 0;
  for (const item of list) {
    if (batch.length >= 24 || (batch.length > 0 && length + item.length > 3600)) {
      batches.push(batch);
      batch = [];
      length = 0;
    }
    batch.push(item);
    length += item.length;
  }
  if (batch.length) batches.push(batch);
  return batches;
}

async function translateBatch(batch, attempt = 0) {
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: batch.map((q) => `q=${encodeURIComponent(q)}`).join("&"),
      signal: AbortSignal.timeout(45000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const json = await response.json();
    const result = Array.isArray(json) && typeof json[0] === "string" ? json : json.map((x) => x[0]);
    if (result.length !== batch.length) throw new Error(`length ${result.length} != ${batch.length}`);
    return result.map((value, index) => (typeof value === "string" && value.trim() ? value.trim() : batch[index]));
  } catch (error) {
    if (attempt >= 4) throw error;
    await new Promise((resolve) => setTimeout(resolve, 1200 * 2 ** attempt));
    return translateBatch(batch, attempt + 1);
  }
}

const batches = chunk(todo);
let done = 0;
for (const batch of batches) {
  const translated = await translateBatch(batch);
  batch.forEach((source, index) => {
    cache[source] = translated[index];
  });
  done += batch.length;
  fs.writeFileSync(cachePath, JSON.stringify(cache));
  console.log(`${done}/${todo.length}`);
  await new Promise((resolve) => setTimeout(resolve, 250));
}
console.log("done", done);
