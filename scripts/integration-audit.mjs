/**
 * scripts/integration-audit.mjs
 * Audits SNAT-WebP-Converted vs public/images and categorises every source file as:
 *   new_unique       – no hash match, no name collision → safe to copy
 *   exact_duplicate  – identical hash already in public/images → skip
 *   name_collision   – same filename in same mapped subfolder but different hash → skip with warning
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");
const SOURCE_ROOT = "C:\\Users\\Accounts\\Documents\\SNAT-WebP-Converted";
const DEST_PUBLIC = path.join(PROJECT_ROOT, "public", "images");
const REPORT_FILE = path.join(__dirname, "integration-audit-report.json");

// ── Subfolder mapping ──────────────────────────────────────────────────────
// SNAT-WebP-Converted relative path → public/images/ relative path
function mapSourceToDestRelative(relSourcePath) {
  // normalise separators
  const rel = relSourcePath.replace(/\\/g, "/");

  // weddings/GHANA/... → weddings/...
  if (/^weddings\/GHANA\//i.test(rel)) {
    return rel.replace(/^weddings\/GHANA\//i, "weddings/");
  }
  // weddings/NIGERIA/... → weddings/nigeria/...
  if (/^weddings\/NIGERIA\//i.test(rel)) {
    return rel.replace(/^weddings\/NIGERIA\//i, "weddings/nigeria/");
  }
  // All others map directly (Family/, portraits/, pre wedding/, couple shoot/)
  return rel;
}

// ── MD5 helpers ─────────────────────────────────────────────────────────────
function md5File(filePath) {
  const data = fs.readFileSync(filePath);
  return createHash("md5").update(data).digest("hex");
}

function walkDir(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkDir(full));
    else if (entry.isFile()) results.push(full);
  }
  return results;
}

// ── Build hash index of destination ─────────────────────────────────────────
console.log("Building hash index of public/images...");
const destFiles = walkDir(DEST_PUBLIC);
const destHashIndex = new Map();   // md5 → [relativePaths]
const destNameIndex = new Map();   // "subdir/filename.lower" → absolutePath

for (const filePath of destFiles) {
  const relDest = path.relative(DEST_PUBLIC, filePath).replace(/\\/g, "/");
  const hash = md5File(filePath);

  if (!destHashIndex.has(hash)) destHashIndex.set(hash, []);
  destHashIndex.get(hash).push(relDest);

  const key = relDest.toLowerCase();
  destNameIndex.set(key, filePath);
}

console.log(`  Destination: ${destFiles.length} files indexed`);

// ── Walk source ──────────────────────────────────────────────────────────────
console.log("Walking SNAT-WebP-Converted...");
const sourceFiles = walkDir(SOURCE_ROOT);
console.log(`  Source: ${sourceFiles.length} files found`);

// ── Categorise ──────────────────────────────────────────────────────────────
const report = {
  generatedAt: new Date().toISOString(),
  sourceRoot: SOURCE_ROOT,
  destRoot: DEST_PUBLIC,
  summary: {},
  files: [],
};

let countNew = 0;
let countDup = 0;
let countCollision = 0;

for (const srcPath of sourceFiles) {
  const relSource = path.relative(SOURCE_ROOT, srcPath).replace(/\\/g, "/");
  const relDest = mapSourceToDestRelative(relSource);
  const destAbsolute = path.join(DEST_PUBLIC, relDest);
  const srcHash = md5File(srcPath);

  let status;
  let note = "";

  // 1. Exact hash match anywhere in dest?
  if (destHashIndex.has(srcHash)) {
    status = "exact_duplicate";
    note = `Hash ${srcHash} already exists at: ${destHashIndex.get(srcHash).join(", ")}`;
    countDup++;
  }
  // 2. Same filename in same target subfolder but different hash?
  else if (destNameIndex.has(relDest.toLowerCase())) {
    status = "name_collision";
    note = `File '${relDest}' exists in destination with different hash`;
    countCollision++;
  }
  // 3. Truly new
  else {
    status = "new_unique";
    countNew++;
  }

  report.files.push({
    status,
    note,
    sourcePath: srcPath,
    relSourcePath: relSource,
    relDestPath: relDest,
    destAbsolutePath: destAbsolute,
    md5: srcHash,
    sizeBytes: fs.statSync(srcPath).size,
  });
}

report.summary = {
  total: sourceFiles.length,
  new_unique: countNew,
  exact_duplicate: countDup,
  name_collision: countCollision,
};

fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2), "utf-8");

// ── Print summary ────────────────────────────────────────────────────────────
console.log("\n════ AUDIT SUMMARY ════════════════════════════════");
console.log(`  Total source files   : ${sourceFiles.length}`);
console.log(`  new_unique           : ${countNew}`);
console.log(`  exact_duplicate      : ${countDup}`);
console.log(`  name_collision       : ${countCollision}`);
console.log(`  Report written to    : ${REPORT_FILE}`);

if (countCollision > 0) {
  console.log("\n⚠  NAME COLLISIONS (different hash, same filename in target):");
  report.files
    .filter((f) => f.status === "name_collision")
    .forEach((f) => console.log(`   ${f.relSourcePath} → ${f.relDestPath}  [${f.note}]`));
}

console.log("════════════════════════════════════════════════════\n");
