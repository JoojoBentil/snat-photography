/**
 * inspect-nft.mjs
 * Checks .nft.json files for references to our deleted image files specifically.
 * Also checks whether any of those references still exist on disk.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const nftFiles = [
  ".next/server/app/about/page.js.nft.json",
  ".next/server/app/gallery/page.js.nft.json",
  ".next/server/app/page.js.nft.json",
  ".next/server/app/services/page.js.nft.json",
];

for (const rel of nftFiles) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) { console.log(`MISSING: ${rel}`); continue; }

  const data = JSON.parse(fs.readFileSync(full, "utf8"));
  const files = data.files || [];

  // Filter to only entries that reference our public/images path and have
  // legacy extensions
  const imageRefs = files.filter((f) =>
    /images[/\\]/.test(f) && /\.(jpg|JPG|jpeg|JPEG|png|PNG)$/.test(f)
  );

  console.log(`\n${rel}`);
  if (imageRefs.length === 0) {
    console.log("  ✓ No legacy image refs in file trace");
  } else {
    for (const ref of imageRefs) {
      // nft paths are relative to the .next/server/app/<page>/ directory
      const absRef = path.resolve(path.dirname(full), ref);
      const exists = fs.existsSync(absRef);
      console.log(`  ${exists ? "EXISTS (unexpected)" : "MISSING (stale)"}: ${ref}`);
    }
  }
}
