// Entry program for boost-x-daily-20261211-2000.
// Copies POSTS.json (the list of my X post addresses) into the output
// directory the grader mounts, byte for byte, and exits 0.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

// Validate POSTS.json before copying: it must parse and contain a
// non-empty `posts` array of strings, otherwise fail loudly (exit 1)
// instead of silently shipping a malformed entry to the grader.
try {
  const parsed = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
  const posts = parsed?.posts;
  if (
    !Array.isArray(posts) ||
    posts.length === 0 ||
    !posts.every((p) => typeof p === "string" && p.length > 0)
  ) {
    console.error("POSTS.json: expected a non-empty `posts` array of strings");
    process.exit(1);
  }
} catch (err) {
  console.error(`POSTS.json: failed to parse: ${err.message}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "POSTS.json"), join(outDir, "POSTS.json"));
