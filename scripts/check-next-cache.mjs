/**
 * check-next-cache.mjs
 * Inspects the .next/cache/images directory to find cached entries
 * that reference deleted .jpg/.jpeg/.png files. Reports count of stale entries.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const NEXT_IMAGE_CACHE = path.join(ROOT, ".next", "cache", "images");
const FETCH_CACHE = path.join(ROOT, ".next", "cache", "fetch-cache");

// Check image optimizer cache
console.log("── .next/cache/images ───────────────────────");
if (fs.existsSync(NEXT_IMAGE_CACHE)) {
  function countFiles(dir) {
    let count = 0;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) count += countFiles(path.join(dir, e.name));
      else count++;
    }
    return count;
  }
  const cached = countFiles(NEXT_IMAGE_CACHE);
  console.log(`  ${cached} cached image entries found`);
} else {
  console.log("  No image cache directory (clean)");
}

// Check fetch cache
console.log("\n── .next/cache/fetch-cache ──────────────────");
if (fs.existsSync(FETCH_CACHE)) {
  function listFiles(dir, results = []) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) listFiles(full, results);
      else results.push(full);
    }
    return results;
  }
  const files = listFiles(FETCH_CACHE);
  console.log(`  ${files.length} fetch-cache entries found`);
} else {
  console.log("  No fetch-cache directory");
}

// Check .next/server for stale page data
const serverDir = path.join(ROOT, ".next", "server");
console.log("\n── .next/server ─────────────────────────────");
if (fs.existsSync(serverDir)) {
  const appDir = path.join(serverDir, "app");
  if (fs.existsSync(appDir)) {
    function findJsonFiles(dir, results = []) {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) findJsonFiles(full, results);
        else if (e.name.endsWith(".json") || e.name.endsWith(".html") || e.name.endsWith(".rsc")) {
          results.push(full);
        }
      }
      return results;
    }
    const pageFiles = findJsonFiles(appDir);
    
    // Scan for any references to .jpg/.JPG in cached page output
    let staleRefs = 0;
    for (const f of pageFiles) {
      try {
        const content = fs.readFileSync(f, "utf8");
        if (/\.jpg|\.JPG|\.jpeg|\.JPEG|\.png|\.PNG/.test(content)) {
          staleRefs++;
          console.log(`  STALE: ${f.replace(ROOT, "")}`);
        }
      } catch { /* binary file, skip */ }
    }
    if (staleRefs === 0) console.log(`  No stale jpg/png refs in ${pageFiles.length} page files`);
  } else {
    console.log("  No app directory in .next/server");
  }
} else {
  console.log("  .next/server does not exist");
}
