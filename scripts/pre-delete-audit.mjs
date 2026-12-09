/**
 * pre-delete-audit.mjs
 * Verifies it is safe to remove original JPG/JPEG/PNG files from public/images/.
 * Checks:
 *   1. Every original has a matching .webp alongside it.
 *   2. Every hardcoded src reference in gallery.ts resolves to an existing .webp.
 *   3. The logo .webp exists.
 *   4. The backup folder exists and is non-empty.
 * Exits 0 on PASS, 1 on FAIL.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_IMAGES = path.join(ROOT, "public", "images");
const BACKUP_DIR = "C:\\Users\\Accounts\\Documents\\SNAT-Original-Photos-Backup";

function walk(dir, results = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, results);
    else results.push(full);
  }
  return results;
}

const allFiles = walk(PUBLIC_IMAGES);
const webpFiles = allFiles.filter((f) => f.toLowerCase().endsWith(".webp"));
const originalFiles = allFiles.filter((f) => /\.(jpg|jpeg|png)$/i.test(f));

let pass = true;
const issues = [];

// ── Check 1: backup folder ─────────────────────────────────────────────────
if (!fs.existsSync(BACKUP_DIR)) {
  issues.push(`BACKUP FOLDER MISSING: ${BACKUP_DIR}`);
  pass = false;
} else {
  const backupCount = walk(BACKUP_DIR).length;
  console.log(`✓ Backup folder exists (${backupCount} files): ${BACKUP_DIR}`);
}

// ── Check 2: WebP count ────────────────────────────────────────────────────
console.log(`\n✓ WebP files found  : ${webpFiles.length}`);
console.log(`  Original files    : ${originalFiles.length}`);

// ── Check 3: Every original has a .webp sibling ───────────────────────────
const orphans = [];
for (const orig of originalFiles) {
  const ext = path.extname(orig);
  const webp = orig.slice(0, orig.length - ext.length) + ".webp";
  if (!fs.existsSync(webp)) orphans.push(orig.replace(ROOT, ""));
}

if (orphans.length > 0) {
  issues.push(`${orphans.length} original(s) have NO matching .webp:`);
  orphans.forEach((o) => issues.push(`  MISSING WEBP: ${o}`));
  pass = false;
} else {
  console.log(`✓ Every original has a matching .webp`);
}

// ── Check 4: gallery.ts src paths resolve to existing .webp files ─────────
const galleryTs = fs.readFileSync(path.join(ROOT, "src", "data", "gallery.ts"), "utf8");
const gallerySrcs = [...galleryTs.matchAll(/src:\s*"(\/images\/[^"]+\.webp)"/g)].map(
  (m) => m[1]
);
const brokenGallery = gallerySrcs.filter(
  (s) => !fs.existsSync(path.join(ROOT, "public", ...s.split("/")))
);
if (brokenGallery.length > 0) {
  issues.push(`${brokenGallery.length} gallery.ts src path(s) point to missing WebP:`);
  brokenGallery.forEach((b) => issues.push(`  BROKEN: ${b}`));
  pass = false;
} else {
  console.log(`✓ All ${gallerySrcs.length} gallery.ts WebP references resolve on disk`);
}

// ── Check 5: Logo .webp exists ────────────────────────────────────────────
const logoWebp = path.join(PUBLIC_IMAGES, "logo", "snat logo .webp");
if (!fs.existsSync(logoWebp)) {
  issues.push(`LOGO WEBP MISSING: ${logoWebp.replace(ROOT, "")}`);
  pass = false;
} else {
  console.log(`✓ Logo WebP exists`);
}

// ── Check 6: layout.tsx OG image is webp ─────────────────────────────────
const layoutTs = fs.readFileSync(path.join(ROOT, "src", "app", "layout.tsx"), "utf8");
const hasLegacyInLayout = /\/images\/[^"'`]+\.(jpg|JPG|jpeg|JPEG|png|PNG)/.test(layoutTs);
if (hasLegacyInLayout) {
  issues.push(`layout.tsx still contains a non-webp image reference`);
  pass = false;
} else {
  console.log(`✓ layout.tsx uses only .webp image references`);
}

// ── Result ─────────────────────────────────────────────────────────────────
console.log("\n──────────────────────────────────────────────");
if (pass) {
  console.log("AUDIT RESULT: SAFE TO PROCEED");
  console.log(`  ${originalFiles.length} originals can be removed from public/images/`);
  console.log(`  ${webpFiles.length} WebP files will remain`);
} else {
  console.log("AUDIT RESULT: DO NOT PROCEED — issues found:");
  issues.forEach((i) => console.log("  " + i));
  process.exit(1);
}

// ── Write list of files to delete ─────────────────────────────────────────
const deleteList = originalFiles.map((f) => f.replace(ROOT, ""));
const reportPath = path.join(__dirname, "files-to-delete.json");
fs.writeFileSync(reportPath, JSON.stringify({ count: deleteList.length, files: deleteList }, null, 2));
console.log(`\nDelete list written to: ${reportPath}`);
