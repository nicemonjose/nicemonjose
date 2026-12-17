// Runs automatically after `npm run build`.
// Removes the hidden blog placeholder page that exists only while the blog has no posts.
import fs from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "out");
for (const p of ["blog/__placeholder", "blog/__placeholder.txt"]) {
  const target = path.join(out, p);
  if (fs.existsSync(target)) fs.rmSync(target, { recursive: true, force: true });
}
// Also drop the matching prefetch data files Next writes beside pages.
const blogDir = path.join(out, "blog");
if (fs.existsSync(blogDir)) {
  for (const f of fs.readdirSync(blogDir)) {
    if (f.includes("__placeholder")) fs.rmSync(path.join(blogDir, f), { recursive: true, force: true });
  }
}
console.log("postbuild: cleaned placeholder pages");
