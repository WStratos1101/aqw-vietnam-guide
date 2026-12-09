#!/usr/bin/env node
/**
 * Convert PNG assets under public/images and public/art to WebP while preserving
 * sharpness and alpha transparency:
 * - Small assets (< 30 KB) or skill/icon paths -> lossless WebP (-lossless -z 6)
 * - Larger portraits/art/bosses -> high-quality WebP (-q 90 -alpha_q 100 -m 4)
 * Only replaces a PNG when WebP saves at least 5% in byte size, then rewrites
 * exact converted paths in src/ and public/content/.
 */
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const CWEBP = fs.existsSync("/opt/homebrew/bin/cwebp") ? "/opt/homebrew/bin/cwebp" : "cwebp";
const CONCURRENCY = 8;
const SMALL_LOSSLESS_THRESHOLD = 30 * 1024;
const TARGET_DIRS = ["public/images", "public/art"];

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith("._") || ent.name === ".DS_Store") continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

async function runPool(items, worker, limit) {
  let idx = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (idx < items.length) {
      const current = items[idx++];
      await worker(current);
    }
  });
  await Promise.all(runners);
}

const pngFiles = TARGET_DIRS.flatMap((d) => walk(d)).filter((f) => f.toLowerCase().endsWith(".png"));
const converted = new Map(); // "/images/..." -> "/images/...webp"
let beforeBytes = 0;
let afterBytes = 0;
let convertedCount = 0;
let keptCount = 0;
let failedCount = 0;

console.log(`Scanning ${pngFiles.length} PNG files...`);

await runPool(
  pngFiles,
  async (pngPath) => {
    const stat = fs.statSync(pngPath);
    beforeBytes += stat.size;
    const webpPath = pngPath.replace(/\.png$/i, ".webp");
    const isIcon =
      stat.size < SMALL_LOSSLESS_THRESHOLD ||
      /\/(icon|icons|skill|skills)\//i.test(pngPath);

    const args = isIcon
      ? ["-quiet", "-lossless", "-z", "6", pngPath, "-o", webpPath]
      : ["-quiet", "-q", "90", "-alpha_q", "100", "-m", "4", pngPath, "-o", webpPath];

    try {
      await execFileAsync(CWEBP, args);
      const webpStat = fs.statSync(webpPath);
      if (webpStat.size < stat.size * 0.95) {
        const publicRelOld = "/" + path.relative("public", pngPath).split(path.sep).join("/");
        const publicRelNew = "/" + path.relative("public", webpPath).split(path.sep).join("/");
        converted.set(publicRelOld, publicRelNew);
        fs.unlinkSync(pngPath);
        afterBytes += webpStat.size;
        convertedCount++;
      } else {
        fs.unlinkSync(webpPath);
        afterBytes += stat.size;
        keptCount++;
      }
    } catch (err) {
      if (fs.existsSync(webpPath)) fs.unlinkSync(webpPath);
      afterBytes += stat.size;
      failedCount++;
      console.error(`Failed: ${pngPath} (${err.message})`);
    }
  },
  CONCURRENCY,
);

const savedBytes = beforeBytes - afterBytes;
const pct = beforeBytes ? ((savedBytes / beforeBytes) * 100).toFixed(1) : "0.0";
console.log(
  `WebP conversion done: ${convertedCount} converted, ${keptCount} kept as PNG, ${failedCount} failed.`,
);
console.log(
  `Size: ${(beforeBytes / 1024 / 1024).toFixed(2)} MB -> ${(afterBytes / 1024 / 1024).toFixed(2)} MB (saved ${(savedBytes / 1024 / 1024).toFixed(2)} MB / ${pct}%)`,
);

if (converted.size === 0) {
  console.log("No references to update.");
  process.exit(0);
}

// Rewrite exact converted references in src/, public/content/, and index.html
const pathPattern = /\/(?:images|art)\/[^"'\s)]+?\.png/gi;
const textFiles = [
  ...walk("src").filter((f) => /\.(tsx?|mts|mjs|json|css)$/.test(f)),
  ...walk("public/content").filter((f) => f.endsWith(".json")),
  "index.html",
].filter((f) => fs.existsSync(f));

let updatedFiles = 0;
let updatedRefs = 0;

for (const file of textFiles) {
  const original = fs.readFileSync(file, "utf8");
  if (!original.includes(".png")) continue;
  let count = 0;
  const next = original.replace(pathPattern, (match) => {
    const replacement = converted.get(match);
    if (replacement) {
      count++;
      return replacement;
    }
    return match;
  });
  if (count > 0) {
    fs.writeFileSync(file, next, "utf8");
    updatedFiles++;
    updatedRefs += count;
  }
}

console.log(`Updated ${updatedRefs} image references across ${updatedFiles} files.`);
