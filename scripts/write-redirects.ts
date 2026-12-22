// Old Louvre paths (before the five-museum move, PRODUCT.md "05 · Five museums")
// keep working: after `next build`, every page under out/louvre/ gets a small
// redirect page at its old path, which keeps the query string and the hash.
// The site root also sends players to the Louvre until the world map home lands.
// GitHub Pages has no server redirects, so these are plain HTML files.
import fs from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "out");
const museum = "louvre";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "/louvre-before-you-go";
const from = path.join(out, museum);

if (!fs.existsSync(from)) {
  console.log(`write-redirects: no out/${museum}/, run next build first`);
  process.exit(1);
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function page(target: string): string {
  const url = `${base}${target}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<title>Moved</title>
<link rel="canonical" href="${esc(url)}">
<meta http-equiv="refresh" content="0; url=${esc(url)}">
<script>location.replace(${JSON.stringify(url)} + location.search + location.hash);</script>
</head>
<body><p>This page moved to <a href="${esc(url)}">${esc(url)}</a>.</p></body>
</html>
`;
}

let written = 0;
let skipped = 0;
function walk(dir: string) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name === "index.html") {
      const rel = path.relative(from, path.dirname(p)); // "" for the cover
      const oldDir = path.join(out, rel);
      const oldFile = path.join(oldDir, "index.html");
      const target = `/${museum}/${rel ? rel.split(path.sep).join("/") + "/" : ""}`;
      if (fs.existsSync(oldFile)) {
        skipped++;
        continue;
      }
      fs.mkdirSync(oldDir, { recursive: true });
      fs.writeFileSync(oldFile, page(target));
      written++;
    }
  }
}
walk(from);
console.log(`write-redirects: ${written} redirect pages written, ${skipped} old paths already taken`);
