#!/usr/bin/env node
/**
 * Upload public/images and public/art to a Cloudflare R2 bucket via wrangler.
 * Usage:
 *   R2_BUCKET=aqwvnc-assets node scripts/upload-r2-assets.mjs
 *   node scripts/upload-r2-assets.mjs --bucket aqwvnc-assets
 */
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const args = process.argv.slice(2);
const bucketFlagIdx = args.indexOf("--bucket");
const bucket =
  (bucketFlagIdx >= 0 ? args[bucketFlagIdx + 1] : null) || process.env.R2_BUCKET;

if (!bucket) {
  console.error("Usage: R2_BUCKET=<bucket-name> node scripts/upload-r2-assets.mjs");
  console.error("   or: node scripts/upload-r2-assets.mjs --bucket <bucket-name>");
  process.exit(1);
}

const CACHE_FILE = ".cache/r2-upload-manifest.json";
const CONCURRENCY = 12;
const MIME = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
};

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

const manifest = fs.existsSync(CACHE_FILE)
  ? JSON.parse(fs.readFileSync(CACHE_FILE, "utf8"))
  : {};

const files = [...walk("public/images"), ...walk("public/art")];
const toUpload = files.filter((file) => {
  const key = path.relative("public", file).split(path.sep).join("/");
  const stat = fs.statSync(file);
  const sig = `${stat.size}:${Math.floor(stat.mtimeMs)}`;
  return manifest[`${bucket}:${key}`] !== sig;
});

console.log(`Found ${files.length} asset files; ${toUpload.length} need upload to R2 bucket "${bucket}".`);

let uploaded = 0;
let failed = 0;
let idx = 0;

async function worker() {
  while (idx < toUpload.length) {
    const file = toUpload[idx++];
    const key = path.relative("public", file).split(path.sep).join("/");
    const ext = path.extname(file).toLowerCase();
    const contentType = MIME[ext] || "application/octet-stream";
    const stat = fs.statSync(file);
    try {
      await execFileAsync("wrangler", [
        "r2",
        "object",
        "put",
        `${bucket}/${key}`,
        "--file",
        file,
        "--content-type",
        contentType,
        "--cache-control",
        "public, max-age=31536000, immutable",
        "--remote",
      ]);
      manifest[`${bucket}:${key}`] = `${stat.size}:${Math.floor(stat.mtimeMs)}`;
      uploaded++;
      if (uploaded % 50 === 0 || uploaded === toUpload.length) {
        fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
        fs.writeFileSync(CACHE_FILE, JSON.stringify(manifest, null, 2));
        console.log(`Uploaded ${uploaded}/${toUpload.length}...`);
      }
    } catch (err) {
      failed++;
      console.error(`Failed ${key}: ${err.stderr || err.message}`);
    }
  }
}

await Promise.all(Array.from({ length: Math.min(CONCURRENCY, toUpload.length) }, worker));

fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
fs.writeFileSync(CACHE_FILE, JSON.stringify(manifest, null, 2));
console.log(`R2 upload complete: ${uploaded} uploaded, ${failed} failed.`);
if (failed > 0) process.exit(1);
