/**
 * scan-new-photos.mjs
 * Scans C:\Users\Accounts\Documents\SNAT-New-Photos and reports all files found,
 * grouped by extension, so we know exactly what we're working with before converting.
 */
import fs from "node:fs";
import path from "node:path";

const SOURCE = "C:\\Users\\Accounts\\Documents\\SNAT-New-Photos";

const SUPPORTED = new Set([".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp", ".avif"]);

function walk(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, results);
    else results.push(full);
  }
  return results;
}

const all = walk(SOURCE);
const supported = [];
const unsupported = [];

for (const f of all) {
  const ext = path.extname(f).toLowerCase();
  if (SUPPORTED.has(ext)) supported.push(f);
  else unsupported.push(f);
}

const totalBytes = supported.reduce((s, f) => s + fs.statSync(f).size, 0);

console.log(`\n── Source folder: ${SOURCE}`);
console.log(`── Total files found: ${all.length}`);
console.log(`── Supported image files: ${supported.length}`);
console.log(`── Unsupported/skipped:   ${unsupported.length}`);
console.log(`── Total source size:     ${(totalBytes / 1024 / 1024).toFixed(2)} MB\n`);

// Group by extension
const byExt = {};
for (const f of supported) {
  const ext = path.extname(f).toLowerCase();
  byExt[ext] = (byExt[ext] || 0) + 1;
}
console.log("── By extension:");
for (const [ext, count] of Object.entries(byExt)) {
  console.log(`   ${ext.padEnd(8)} ${count} file(s)`);
}

// Show subfolder structure
const subfolders = new Set(supported.map((f) => path.dirname(f)));
console.log(`\n── Subfolders (${subfolders.size}):`);
for (const folder of [...subfolders].sort()) {
  const count = supported.filter((f) => path.dirname(f) === folder).length;
  console.log(`   ${folder.replace(SOURCE, ".")} — ${count} image(s)`);
}

if (unsupported.length) {
  console.log(`\n── Unsupported files:`);
  for (const f of unsupported) {
    console.log(`   ${f.replace(SOURCE, ".")}`);
  }
}
