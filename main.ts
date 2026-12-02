import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
if (!parsed || !Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json must hold a posts list");
}
const posts = parsed.posts as unknown[];
if (posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name 1 to 4 posts");
}
for (const post of posts) {
  if (typeof post !== "string" || !/^https:\/\/(x\.com|twitter\.com)\//.test(post)) {
    throw new Error("each post must be an x.com or twitter.com address");
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
