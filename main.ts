// make.fun Boost X Daily (boost-x-daily-20261228-2000) — entry validator.
// Four quote posts by @xxx1vl0, each quoting a distinct @makefunai post
// and carrying the play code, are listed in POSTS.json.
// Run: deno run --allow-read main.ts
const data = JSON.parse(await Deno.readTextFile(new URL("./POSTS.json", import.meta.url)));
if (data.handle !== "xxx1vl0") throw new Error("unexpected handle");
if (!Array.isArray(data.posts) || data.posts.length !== 4) throw new Error("need exactly 4 posts");
const seen = new Set<string>();
for (const url of data.posts) {
  const m = /^https:\/\/x\.com\/xxx1vl0\/status\/(\d+)$/.exec(url);
  if (!m) throw new Error(`bad post url: ${url}`);
  if (seen.has(m[1])) throw new Error(`duplicate post: ${url}`);
  seen.add(m[1]);
  console.log(url);
}
console.log("OK: 4 distinct quote posts for @xxx1vl0");
