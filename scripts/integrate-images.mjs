/**
 * scripts/integrate-images.mjs
 * Reads integration-audit-report.json and copies every new_unique file to its
 * mapped destination. Never overwrites existing files.
 * Writes a receipt to scripts/integration-receipt.json.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPORT_FILE = path.join(__dirname, "integration-audit-report.json");
const RECEIPT_FILE = path.join(__dirname, "integration-receipt.json");

// ── Logo rule ───────────────────────────────────────────────────────────────
const PROJECT_ROOT = path.resolve(__dirname, "..");
const LOGO_DIR = path.join(PROJECT_ROOT, "public", "images", "logo");

function logoAlreadyExists() {
  if (!fs.existsSync(LOGO_DIR)) return false;
  const entries = fs.readdirSync(LOGO_DIR).filter((n) => {
    const ext = path.extname(n).toLowerCase();
    return [".png", ".jpg", ".jpeg", ".webp", ".avif", ".svg"].includes(ext);
  });
  return entries.length > 0;
}

// ── Read audit report ───────────────────────────────────────────────────────
if (!fs.existsSync(REPORT_FILE)) {
  console.error("ERROR: integration-audit-report.json not found. Run integration-audit.mjs first.");
  process.exit(1);
}
const report = JSON.parse(fs.readFileSync(REPORT_FILE, "utf-8"));

const receipt = {
  generatedAt: new Date().toISOString(),
  summary: { copied: 0, skipped_duplicate: 0, skipped_collision: 0, skipped_logo: 0, skipped_already_exists: 0, errors: 0 },
  files: [],
};

const logoExists = logoAlreadyExists();

for (const item of report.files) {
  const dest = item.destAbsolutePath;

  // ── Logo rule ─────────────────────────────────────────────────────────────
  if (item.relDestPath.startsWith("logo/") || item.relSourcePath.startsWith("logo/")) {
    if (logoExists) {
      receipt.files.push({ status: "logo_exists_skipped", ...item });
      receipt.summary.skipped_logo++;
      continue;
    }
  }

  // ── Handle non-new_unique ─────────────────────────────────────────────────
  if (item.status === "exact_duplicate") {
    receipt.files.push({ status: "skipped_exact_duplicate", ...item });
    receipt.summary.skipped_duplicate++;
    continue;
  }

  if (item.status === "name_collision") {
    receipt.files.push({ status: "skipped_name_collision", ...item });
    receipt.summary.skipped_collision++;
    continue;
  }

  // ── new_unique: copy ──────────────────────────────────────────────────────
  // Safety: never overwrite existing destination
  if (fs.existsSync(dest)) {
    receipt.files.push({
      status: "skipped_dest_already_exists",
      note: "Destination file already exists — skipped to avoid overwrite",
      ...item,
    });
    receipt.summary.skipped_already_exists++;
    continue;
  }

  try {
    // Create destination directory
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    // Copy
    fs.copyFileSync(item.sourcePath, dest, fs.constants.COPYFILE_EXCL);

    // Verify by size
    const srcSize = item.sizeBytes;
    const destSize = fs.statSync(dest).size;
    if (srcSize !== destSize) {
      throw new Error(`Size mismatch: src=${srcSize} dest=${destSize}`);
    }

    receipt.files.push({ status: "copied", verifiedSize: destSize, ...item });
    receipt.summary.copied++;
    console.log(`  ✓ COPIED  ${item.relDestPath}  (${destSize} bytes)`);
  } catch (err) {
    receipt.files.push({ status: "error", error: err.message, ...item });
    receipt.summary.errors++;
    console.error(`  ✗ ERROR   ${item.relDestPath}  — ${err.message}`);
  }
}

fs.writeFileSync(RECEIPT_FILE, JSON.stringify(receipt, null, 2), "utf-8");

// ── Summary ─────────────────────────────────────────────────────────────────
console.log("\n════ INTEGRATION SUMMARY ════════════════════════════");
console.log(`  Copied successfully        : ${receipt.summary.copied}`);
console.log(`  Skipped (exact duplicate)  : ${receipt.summary.skipped_duplicate}`);
console.log(`  Skipped (name collision)   : ${receipt.summary.skipped_collision}`);
console.log(`  Skipped (logo rule)        : ${receipt.summary.skipped_logo}`);
console.log(`  Skipped (already in dest)  : ${receipt.summary.skipped_already_exists}`);
console.log(`  Errors                     : ${receipt.summary.errors}`);
console.log(`  Receipt written to         : ${RECEIPT_FILE}`);
console.log("════════════════════════════════════════════════════════\n");

if (receipt.summary.errors > 0) {
  console.error("⚠  One or more files failed to copy. Check integration-receipt.json.");
  process.exit(1);
}
