#!/usr/bin/env node
// Keeps the first download small for low-end phones. Run after npm run app:build (CI does): npm run app:size.
// Counts every script the browser must fetch before the app starts: those index.html names, and everything they import
// statically. Parts loaded on demand (lessons, games, reports, the Supabase client) are not counted.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const BUDGET = 150_000; // bytes, gzipped
const dist = process.argv[2] ? resolve(process.argv[2]) : resolve(dirname(fileURLToPath(import.meta.url)), "../apps/app/dist");
const page = join(dist, "index.html");
if (!existsSync(page)) { console.error(`No build at ${dist}. Run npm run app:build first.`); process.exit(1); }

const queue = [...readFileSync(page, "utf8").matchAll(/(?:src|href)="\.?\/?(assets\/[^"]+\.js)"/g)].map(m => join(dist, m[1]));
if (!queue.length) { console.error("index.html names no scripts, so the size can't be checked."); process.exit(1); }
const sizes = new Map();
while (queue.length) {
  const file = queue.pop();
  if (sizes.has(file)) continue;
  const code = readFileSync(file, "utf8");
  sizes.set(file, gzipSync(code).length);
  // `from "./x.js"` and `import "./x.js"`, but not import("./x.js"), which loads on demand.
  for (const [, spec] of code.matchAll(/(?:\bfrom|\bimport)\s*["'`](\.\/[^"'`]+\.js)["'`]/g)) queue.push(join(dirname(file), spec));
}
const total = [...sizes.values()].reduce((a, b) => a + b, 0), kb = n => `${(n / 1000).toFixed(1)} KB`;
for (const [file, size] of [...sizes].sort((a, b) => b[1] - a[1])) console.log(`${kb(size).padStart(9)}  ${file.slice(dist.length + 8)}`);
console.log(`First download: ${kb(total)} gzipped in ${sizes.size} scripts (budget ${kb(BUDGET)})`);
if (total >= BUDGET) { console.error("Over budget. Load the new part on demand, or make it smaller."); process.exit(1); }
