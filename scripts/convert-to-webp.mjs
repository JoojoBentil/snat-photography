/**
 * convert-to-webp.mjs
 * Converts all JPG, JPEG, PNG images in public/images/ to WebP at quality 82.
 * - Preserves originals (no deletion, no overwrite)
 * - Skips images that already have a matching .webp alongside them
 * - Preserves EXIF orientation via sharp's withMetadata()
 * - Saves WebP files in-place beside originals
 * - Outputs a JSON report to scripts/webp-conversion-report.json
 */

import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_IMAGES = path.join(ROOT, "public", "images");
const REPORT_PATH = path.join(__dirname, "webp-conversion-report.json");
const QUALITY = 82;

function walkDir(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkDir(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results;
}

const CONVERTIBLE = new Set([".jpg", ".jpeg", ".png"]);

async function main() {
  const allFiles = walkDir(PUBLIC_IMAGES);
  const toConvert = allFiles.filter((f) =>
    CONVERTIBLE.has(path.extname(f).toLowerCase())
  );

  console.log(`Found ${toConvert.length} source images to process.\n`);

  const report = {
    quality: QUALITY,
    converted: [],
    skipped: [],
    errors: [],
    totalOriginalBytes: 0,
    totalWebpBytes: 0,
  };

  for (const srcPath of toConvert) {
    const ext = path.extname(srcPath);
    // Strip all extensions for files like "package -extras.jpg.jpeg"
    // but preserve the base name properly.
    const baseName = path.basename(srcPath, ext);
    const dir = path.dirname(srcPath);
    const webpPath = path.join(dir, baseName + ".webp");

    // Skip if .webp already exists alongside the original
    if (fs.existsSync(webpPath)) {
      const origSize = fs.statSync(srcPath).size;
      const webpSize = fs.statSync(webpPath).size;
      report.skipped.push({
        src: srcPath.replace(ROOT, ""),
        webp: webpPath.replace(ROOT, ""),
        reason: "webp_already_exists",
        originalBytes: origSize,
        webpBytes: webpSize,
      });
      report.totalOriginalBytes += origSize;
      report.totalWebpBytes += webpSize;
      console.log(`  SKIP  ${path.relative(PUBLIC_IMAGES, srcPath)} (WebP exists)`);
      continue;
    }

    try {
      const origSize = fs.statSync(srcPath).size;
      await sharp(srcPath)
        .withMetadata()          // preserves EXIF orientation, copyright, etc.
        .webp({ quality: QUALITY, effort: 4 })
        .toFile(webpPath);

      const webpSize = fs.statSync(webpPath).size;
      report.converted.push({
        src: srcPath.replace(ROOT, ""),
        webp: webpPath.replace(ROOT, ""),
        originalBytes: origSize,
        webpBytes: webpSize,
        savedBytes: origSize - webpSize,
        reductionPct: (((origSize - webpSize) / origSize) * 100).toFixed(1),
      });
      report.totalOriginalBytes += origSize;
      report.totalWebpBytes += webpSize;
      console.log(
        `  OK    ${path.relative(PUBLIC_IMAGES, srcPath)}` +
          `  →  ${(origSize / 1024).toFixed(0)} KB  →  ${(webpSize / 1024).toFixed(0)} KB` +
          `  (−${(((origSize - webpSize) / origSize) * 100).toFixed(1)}%)`
      );
    } catch (err) {
      const origSize = fs.statSync(srcPath).size;
      report.errors.push({
        src: srcPath.replace(ROOT, ""),
        error: String(err.message ?? err),
        originalBytes: origSize,
      });
      report.totalOriginalBytes += origSize;
      console.error(`  ERR   ${path.relative(PUBLIC_IMAGES, srcPath)}: ${err.message}`);
    }
  }

  fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2));

  const savedBytes = report.totalOriginalBytes - report.totalWebpBytes;
  const savedMB = (savedBytes / 1024 / 1024).toFixed(2);
  const origMB = (report.totalOriginalBytes / 1024 / 1024).toFixed(2);
  const webpMB = (report.totalWebpBytes / 1024 / 1024).toFixed(2);

  console.log("\n─────────────────────────────────────────");
  console.log(`Processed : ${toConvert.length} images`);
  console.log(`Converted : ${report.converted.length}`);
  console.log(`Skipped   : ${report.skipped.length} (WebP already present)`);
  console.log(`Errors    : ${report.errors.length}`);
  console.log(`Original  : ${origMB} MB`);
  console.log(`WebP      : ${webpMB} MB`);
  console.log(`Saved     : ${savedMB} MB (${(((savedBytes) / (report.totalOriginalBytes)) * 100).toFixed(1)}%)`);
  console.log("─────────────────────────────────────────");
  console.log(`Full report: ${REPORT_PATH}`);
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
