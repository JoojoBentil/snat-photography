/**
 * scripts/verify-gallery-paths.mjs
 * Parses every src: value from src/data/gallery.ts via regex and verifies
 * that each corresponding file exists under public/images/.
 * Exits with code 1 if any broken path is found.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");
const GALLERY_TS = path.join(PROJECT_ROOT, "src", "data", "gallery.ts");
const PUBLIC_DIR = path.join(PROJECT_ROOT, "public");

if (!fs.existsSync(GALLERY_TS)) {
  console.error("gallery.ts not found at", GALLERY_TS);
  process.exit(1);
}

const source = fs.readFileSync(GALLERY_TS, "utf-8");

// Extract all src: "/images/..." values
const srcRegex = /\bsrc\s*:\s*"(\/images\/[^"]+)"/g;
const paths = [];
let match;
while ((match = srcRegex.exec(source)) !== null) {
  paths.push(match[1]);
}

console.log(`Found ${paths.length} src paths in gallery.ts`);

let broken = 0;
let ok = 0;

for (const p of paths) {
  // Convert URL path to filesystem path
  const fsPath = path.join(PUBLIC_DIR, p.replace(/\//g, path.sep));
  if (fs.existsSync(fsPath)) {
    ok++;
  } else {
    console.error(`  ✗ MISSING: ${p}`);
    broken++;
  }
}

console.log(`\n════ PATH VERIFICATION ════════════════════════`);
console.log(`  OK      : ${ok}`);
console.log(`  MISSING : ${broken}`);
console.log(`  TOTAL   : ${paths.length}`);
console.log(`════════════════════════════════════════════════`);

if (broken > 0) {
  console.error(`\n⚠  ${broken} broken path(s) found. Fix before building.`);
  process.exit(1);
} else {
  console.log("\n✓ All gallery src paths resolve to existing files.");
  process.exit(0);
}
