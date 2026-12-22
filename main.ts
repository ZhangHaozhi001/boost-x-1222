// Boost X entry: copy POSTS.json to the output directory, deterministically.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const raw = readFileSync(source, "utf8");
const parsed = JSON.parse(raw);
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
for (const url of parsed.posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) {
    throw new Error(`bad post url: ${url}`);
  }
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const canonical = JSON.stringify({ posts: parsed.posts }, null, 2) + "\n";
writeFileSync(join(outDir, "POSTS.json"), canonical);
console.log(`boost-x-1222: wrote ${parsed.posts.length} posts to ${outDir}`);
