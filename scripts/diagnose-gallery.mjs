/**
 * diagnose-gallery.mjs
 * Simulates exactly what media.ts does at runtime to find why gallery images
 * are not displaying. Reports every curated item, whether its file exists,
 * and what publicFileExists() would return for each.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");

// ── Replicate publicFileExists from media.ts ─────────────────────────────
function publicFileExists(publicPath) {
  const normalized = publicPath.replace(/^\/+/, "");
  const full = path.join(PUBLIC_DIR, normalized);
  const exists = fs.existsSync(full);
  return { exists, full };
}

// ── Load gallery data ─────────────────────────────────────────────────────
// We can't import TS directly; extract srcs with regex instead
const galleryTs = fs.readFileSync(path.join(ROOT, "src", "data", "gallery.ts"), "utf8");
const srcMatches = [...galleryTs.matchAll(/src:\s*"(\/images\/[^"]+)"/g)];
const srcs = srcMatches.map((m) => m[1]);

// ── Check each path ───────────────────────────────────────────────────────
let missing = 0;
let found = 0;
const missingList = [];

console.log(`Checking ${srcs.length} gallery.ts src paths...\n`);

for (const src of srcs) {
  const { exists, full } = publicFileExists(src);
  if (exists) {
    found++;
  } else {
    missing++;
    missingList.push({ src, full });
    console.log(`MISSING: ${src}`);
    console.log(`  Full path: ${full}`);
    // Check if there's a similarly-named file in the same dir
    const dir = path.dirname(full);
    const base = path.basename(full);
    if (fs.existsSync(dir)) {
      const actual = fs.readdirSync(dir).filter(
        (f) => f.toLowerCase() === base.toLowerCase()
      );
      if (actual.length > 0) {
        console.log(`  Case mismatch? Found: ${actual[0]}`);
      } else {
        console.log(`  No similarly-named file in directory.`);
      }
    } else {
      console.log(`  Directory does not exist: ${dir}`);
    }
  }
}

console.log(`\n── Summary ─────────────────────────────────`);
console.log(`Found   : ${found}`);
console.log(`Missing : ${missing}`);

// ── Check what files ARE in the weddings folder ───────────────────────────
const weddingsDir = path.join(PUBLIC_DIR, "images", "weddings");
console.log(`\n── Contents of public/images/weddings/ ─────`);
if (fs.existsSync(weddingsDir)) {
  fs.readdirSync(weddingsDir).forEach((f) => console.log(`  ${f}`));
} else {
  console.log("  Directory missing!");
}

// ── Check what files ARE in the portraits folder ──────────────────────────
const portraitsDir = path.join(PUBLIC_DIR, "images", "portraits");
console.log(`\n── Sample of public/images/portraits/ ──────`);
if (fs.existsSync(portraitsDir)) {
  fs.readdirSync(portraitsDir).slice(0, 10).forEach((f) => console.log(`  ${f}`));
} else {
  console.log("  Directory missing!");
}

// ── Check the logo ────────────────────────────────────────────────────────
const logoDir = path.join(PUBLIC_DIR, "images", "logo");
console.log(`\n── Contents of public/images/logo/ ─────────`);
if (fs.existsSync(logoDir)) {
  fs.readdirSync(logoDir).forEach((f) => console.log(`  ${f}`));
} else {
  console.log("  Directory missing!");
}

// ── Check process.cwd() equivalent ───────────────────────────────────────
console.log(`\n── Path resolution ──────────────────────────`);
console.log(`ROOT       : ${ROOT}`);
console.log(`PUBLIC_DIR : ${PUBLIC_DIR}`);
console.log(`PUBLIC_DIR exists: ${fs.existsSync(PUBLIC_DIR)}`);
