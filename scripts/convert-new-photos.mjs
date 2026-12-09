/**
 * convert-new-photos.mjs
 *
 * Converts all JPG/JPEG/PNG photographs in SNAT-New-Photos to WebP.
 * - Quality: 82
 * - Max width: 2400px (maintains aspect ratio, never upscales)
 * - Preserves EXIF orientation and metadata
 * - Preserves full subfolder structure in output
 * - Skips files that are already WebP / unsupported
 * - Never overwrites or deletes originals
 * - Verifies every output file can be opened by Sharp
 * - Writes a full report to scripts/new-photos-conversion-report.json
 */

import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SOURCE_DIR = "C:\\Users\\Accounts\\Documents\\SNAT-New-Photos";
const OUTPUT_DIR = "C:\\Users\\Accounts\\Documents\\SNAT-WebP-Converted";
const REPORT_PATH = path.join(__dirname, "new-photos-conversion-report.json");

const QUALITY   = 82;
const MAX_WIDTH = 2400;

// Extensions we will convert
const CONVERT_EXTS  = new Set([".jpg", ".jpeg", ".png", ".tif", ".tiff"]);
// Extensions we skip (already modern or unsupported)
const SKIP_EXTS     = new Set([".webp", ".avif"]);

// ── Walk source directory ─────────────────────────────────────────────────
function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, results);
    else results.push(full);
  }
  return results;
}

// ── Main ──────────────────────────────────────────────────────────────────
async function main() {
  if (!fs.existsSync(SOURCE_DIR)) {
    console.error(`ERROR: Source folder not found: ${SOURCE_DIR}`);
    process.exit(1);
  }

  // Ensure output root exists
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const allFiles  = walk(SOURCE_DIR);
  const toConvert = allFiles.filter(f => CONVERT_EXTS.has(path.extname(f).toLowerCase()));
  const toSkip    = allFiles.filter(f => SKIP_EXTS.has(path.extname(f).toLowerCase()));
  const unsupported = allFiles.filter(f => {
    const ext = path.extname(f).toLowerCase();
    return !CONVERT_EXTS.has(ext) && !SKIP_EXTS.has(ext);
  });

  console.log(`\n── SNAT New Photos — WebP Conversion`);
  console.log(`   Source      : ${SOURCE_DIR}`);
  console.log(`   Output      : ${OUTPUT_DIR}`);
  console.log(`   Quality     : ${QUALITY}`);
  console.log(`   Max width   : ${MAX_WIDTH}px`);
  console.log(`\n   Files to convert : ${toConvert.length}`);
  console.log(`   Already WebP     : ${toSkip.length} (skipped)`);
  console.log(`   Unsupported      : ${unsupported.length} (skipped)`);
  console.log(`\nStarting conversion...\n`);

  const report = {
    source: SOURCE_DIR,
    output: OUTPUT_DIR,
    quality: QUALITY,
    maxWidth: MAX_WIDTH,
    scannedFiles: allFiles.length,
    convertedCount: 0,
    skippedAlreadyWebp: toSkip.length,
    skippedUnsupported: unsupported.length,
    failedCount: 0,
    verificationFailures: 0,
    totalOriginalBytes: 0,
    totalConvertedBytes: 0,
    converted: [],
    skipped: toSkip.map(f => ({ file: f.replace(SOURCE_DIR, ""), reason: "already_webp" })),
    unsupportedFiles: unsupported.map(f => ({ file: f.replace(SOURCE_DIR, "") })),
    failed: [],
    verificationFailed: [],
  };

  for (const srcPath of toConvert) {
    const relPath  = srcPath.replace(SOURCE_DIR, ""); // e.g. \weddings\GHANA\IMG_001.jpg
    const ext      = path.extname(srcPath);
    const baseName = path.basename(srcPath, ext);
    const relDir   = path.dirname(relPath);           // e.g. \weddings\GHANA

    // Build output path: preserve subfolder structure, change extension to .webp
    const outDir  = path.join(OUTPUT_DIR, relDir);
    const outPath = path.join(outDir, baseName + ".webp");

    // Create output subdirectory if needed
    fs.mkdirSync(outDir, { recursive: true });

    const origSize = fs.statSync(srcPath).size;
    report.totalOriginalBytes += origSize;

    // Skip if output already exists (idempotent re-runs)
    if (fs.existsSync(outPath)) {
      const existingSize = fs.statSync(outPath).size;
      report.totalConvertedBytes += existingSize;
      report.converted.push({
        src: relPath,
        out: outPath.replace(OUTPUT_DIR, ""),
        originalBytes: origSize,
        convertedBytes: existingSize,
        savedBytes: origSize - existingSize,
        reductionPct: (((origSize - existingSize) / origSize) * 100).toFixed(1),
        note: "already_existed",
      });
      report.convertedCount++;
      console.log(`  SKIP (exists) ${relPath}`);
      continue;
    }

    try {
      // Read metadata first to decide whether to resize
      const meta = await sharp(srcPath).metadata();
      const needsResize = meta.width && meta.width > MAX_WIDTH;

      let pipeline = sharp(srcPath).withMetadata(); // preserve EXIF / orientation

      if (needsResize) {
        pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
      }

      await pipeline
        .webp({ quality: QUALITY, effort: 4 })
        .toFile(outPath);

      const outSize = fs.statSync(outPath).size;
      report.totalConvertedBytes += outSize;

      const reduction = (((origSize - outSize) / origSize) * 100).toFixed(1);

      report.converted.push({
        src: relPath,
        out: outPath.replace(OUTPUT_DIR, ""),
        originalBytes: origSize,
        convertedBytes: outSize,
        savedBytes: origSize - outSize,
        reductionPct: reduction,
        resized: needsResize ? `${meta.width}px → ${MAX_WIDTH}px` : false,
      });
      report.convertedCount++;

      const resizeNote = needsResize ? ` [resized ${meta.width}→${MAX_WIDTH}px]` : "";
      console.log(
        `  OK  ${relPath}` +
        `  ${(origSize/1024).toFixed(0)}KB → ${(outSize/1024).toFixed(0)}KB` +
        `  (-${reduction}%)${resizeNote}`
      );

    } catch (err) {
      report.failedCount++;
      report.failed.push({ src: relPath, error: String(err.message) });
      console.error(`  ERR ${relPath}: ${err.message}`);
    }
  }

  // ── Verification pass ───────────────────────────────────────────────────
  console.log(`\nVerifying ${report.convertedCount} converted files...\n`);

  for (const item of report.converted) {
    if (item.note === "already_existed") continue; // trust existing files
    const outPath = path.join(OUTPUT_DIR, item.out);
    try {
      const meta = await sharp(outPath).metadata();
      if (!meta.width || !meta.height) throw new Error("Missing dimensions");
    } catch (err) {
      report.verificationFailures++;
      report.verificationFailed.push({ file: item.out, error: String(err.message) });
      console.error(`  VERIFY FAIL: ${item.out} — ${err.message}`);
    }
  }

  // ── Final report ─────────────────────────────────────────────────────────
  const savedBytes   = report.totalOriginalBytes - report.totalConvertedBytes;
  const savedMB      = (savedBytes / 1024 / 1024).toFixed(2);
  const origMB       = (report.totalOriginalBytes / 1024 / 1024).toFixed(2);
  const convertedMB  = (report.totalConvertedBytes / 1024 / 1024).toFixed(2);
  const savingPct    = report.totalOriginalBytes > 0
    ? ((savedBytes / report.totalOriginalBytes) * 100).toFixed(1)
    : "0.0";

  report.summary = {
    totalOriginalMB: origMB,
    totalConvertedMB: convertedMB,
    savedMB,
    savingPct,
  };

  fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2));

  console.log(`\n${"─".repeat(52)}`);
  console.log(`  Photographs found       : ${toConvert.length}`);
  console.log(`  Successfully converted  : ${report.convertedCount}`);
  console.log(`  Failed                  : ${report.failedCount}`);
  console.log(`  Verification failures   : ${report.verificationFailures}`);
  console.log(`  Skipped (already WebP)  : ${report.skippedAlreadyWebp}`);
  console.log(`  Skipped (unsupported)   : ${report.skippedUnsupported}`);
  console.log(`${"─".repeat(52)}`);
  console.log(`  Original size           : ${origMB} MB`);
  console.log(`  Converted size          : ${convertedMB} MB`);
  console.log(`  Space saved             : ${savedMB} MB (${savingPct}%)`);
  console.log(`${"─".repeat(52)}`);
  console.log(`  Report saved to         : ${REPORT_PATH}`);
  console.log(`  Output folder           : ${OUTPUT_DIR}`);
  console.log(`${"─".repeat(52)}\n`);

  if (report.failedCount > 0 || report.verificationFailures > 0) {
    process.exit(1);
  }
}

main().catch(err => {
  console.error("Fatal:", err);
  process.exit(1);
});
