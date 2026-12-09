/**
 * scripts/snapshot-images.mjs
 * Records MD5 hashes of every file in public/images/ and writes them to
 * scripts/pre-integration-snapshot.json — DOES NOT copy or modify any files.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");
const PUBLIC_IMAGES_DIR = path.join(PROJECT_ROOT, "public", "images");
const OUTPUT_FILE = path.join(__dirname, "pre-integration-snapshot.json");

function md5File(filePath) {
  const data = fs.readFileSync(filePath);
  return createHash("md5").update(data).digest("hex");
}

function walkDir(dir) {
  const results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDir(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

console.log("Scanning public/images for snapshot...");
const allFiles = walkDir(PUBLIC_IMAGES_DIR);
const snapshot = {};

for (const filePath of allFiles) {
  const relativePath = path.relative(PROJECT_ROOT, filePath).replace(/\\/g, "/");
  const hash = md5File(filePath);
  snapshot[relativePath] = {
    path: relativePath,
    absolutePath: filePath,
    md5: hash,
    sizeBytes: fs.statSync(filePath).size,
  };
}

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(snapshot, null, 2), "utf-8");
console.log(`Snapshot written: ${OUTPUT_FILE}`);
console.log(`Total files recorded: ${Object.keys(snapshot).length}`);
