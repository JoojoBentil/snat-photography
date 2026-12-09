/**
 * remove-originals.mjs
 * Reads scripts/files-to-delete.json and removes each listed original image
 * from public/images/ ONLY after re-confirming:
 *   1. The file is inside public/images/ (never touches the backup or any other path)
 *   2. The corresponding .webp exists alongside it
 * Writes a deletion receipt to scripts/deletion-receipt.json
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_IMAGES = path.join(ROOT, "public", "images");

const deleteList = JSON.parse(
  fs.readFileSync(path.join(__dirname, "files-to-delete.json"), "utf8")
);

const deleted = [];
const skipped = [];
const errors = [];

console.log(`Processing ${deleteList.count} files for deletion...\n`);

for (const relPath of deleteList.files) {
  const fullPath = path.join(ROOT, relPath);

  // Safety guard 1: must be inside public/images/
  if (!fullPath.startsWith(PUBLIC_IMAGES)) {
    skipped.push({ file: relPath, reason: "outside_public_images" });
    console.log(`SKIP (outside scope): ${relPath}`);
    continue;
  }

  // Safety guard 2: must still exist
  if (!fs.existsSync(fullPath)) {
    skipped.push({ file: relPath, reason: "already_gone" });
    console.log(`SKIP (already gone): ${relPath}`);
    continue;
  }

  // Safety guard 3: corresponding .webp must exist
  const ext = path.extname(fullPath);
  const webpPath = fullPath.slice(0, fullPath.length - ext.length) + ".webp";
  if (!fs.existsSync(webpPath)) {
    skipped.push({ file: relPath, reason: "no_webp_sibling" });
    console.log(`SKIP (no webp): ${relPath}`);
    continue;
  }

  // All guards passed — delete
  try {
    const size = fs.statSync(fullPath).size;
    fs.unlinkSync(fullPath);
    deleted.push({ file: relPath, bytes: size });
    console.log(`REMOVED: ${relPath}`);
  } catch (err) {
    errors.push({ file: relPath, error: String(err.message) });
    console.error(`ERROR: ${relPath} — ${err.message}`);
  }
}

const totalFreed = deleted.reduce((sum, d) => sum + d.bytes, 0);
const receipt = {
  timestamp: new Date().toISOString(),
  deleted: deleted.length,
  skipped: skipped.length,
  errors: errors.length,
  totalFreedBytes: totalFreed,
  totalFreedMB: (totalFreed / 1024 / 1024).toFixed(2),
  deletedFiles: deleted,
  skippedFiles: skipped,
  errorFiles: errors,
};

const receiptPath = path.join(__dirname, "deletion-receipt.json");
fs.writeFileSync(receiptPath, JSON.stringify(receipt, null, 2));

console.log("\n──────────────────────────────────────────────");
console.log(`Deleted : ${deleted.length} files`);
console.log(`Skipped : ${skipped.length}`);
console.log(`Errors  : ${errors.length}`);
console.log(`Freed   : ${receipt.totalFreedMB} MB`);
console.log(`Receipt : ${receiptPath}`);
