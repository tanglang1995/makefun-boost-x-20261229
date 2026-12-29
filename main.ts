// Boost X Daily entry for make.fun, Dec 29 2026.
// The scored part is the four public quote posts listed in POSTS.json,
// each quoting a different @makefunai post (ClipUtils, cat bounty,
// JudgeSIM, Neon Bounty Hunter) and carrying the play code.
// This program checks every address is an X status URL from @xxx1vl0,
// then copies POSTS.json to the output directory the house reads.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const boosted = [
  { name: "ClipUtils", original: "https://x.com/makefunai/status/2137766358540824865" },
  { name: "Cat bounty", original: "https://x.com/makefunai/status/2137766806982926616" },
  { name: "JudgeSIM", original: "https://x.com/makefunai/status/2137645462320742699" },
  { name: "Neon Bounty Hunter", original: "https://x.com/makefunai/status/2137645804538212450" },
];

function readPostList(): string[] {
  const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
  const parsed = JSON.parse(raw) as { handle?: unknown; posts?: unknown };
  if (parsed.handle !== "xxx1vl0") throw new Error("unexpected handle");
  if (!Array.isArray(parsed.posts) || parsed.posts.length !== 4) {
    throw new Error("POSTS.json must hold exactly 4 posts");
  }
  const seen = new Set<string>();
  for (const entry of parsed.posts) {
    if (typeof entry !== "string" || !/^https:\/\/x\.com\/xxx1vl0\/status\/\d+$/.test(entry)) {
      throw new Error(`not an X status address: ${String(entry)}`);
    }
    if (seen.has(entry)) throw new Error(`duplicate post address: ${entry}`);
    seen.add(entry);
  }
  return [...seen];
}

export function setup(): Record<string, never> {
  return {};
}

export function renderPage(): string {
  const cards = boosted
    .map((post) => `<article><h2>${post.name}</h2><a href="${post.original}">Original @makefunai post</a></article>`)
    .join("\n");
  return [
    "<!doctype html>",
    '<html lang="en"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    "<title>Boost make.fun on X - Dec 29</title></head><body>",
    "<main><h1>Boosting make.fun's newest posts on X</h1>",
    "<p>Four quote posts, each answering a different @makefunai post.</p>",
    cards,
    "</main></body></html>",
  ].join("\n");
}

function main(): void {
  const posts = readPostList();
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
  console.log(`copied POSTS.json with ${posts.length} quote posts to ${outputDir}`);
}

main();
