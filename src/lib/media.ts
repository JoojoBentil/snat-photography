import fs from "node:fs";
import path from "node:path";
import { CURATED_GALLERY_ITEMS } from "@/data/gallery";
import { CONFIGURED_PACKAGE_IMAGES } from "@/data/packages";
import type { GalleryCategory, GalleryImage, PackageSheetImage, ServiceCategory } from "@/types";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

function isImageFile(filename: string): boolean {
  return IMAGE_EXTENSIONS.has(path.extname(filename).toLowerCase());
}

function publicFileExists(publicPath: string): boolean {
  const normalized = publicPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(PUBLIC_DIR, normalized));
}

/**
 * Reads image dimensions from PNG, JPEG, or WebP headers without external dependencies
 * so discovered photos automatically match landscape vs portrait aspect ratios.
 */
function detectAspectRatio(publicPath: string): "landscape" | "portrait" | "square" {
  try {
    const filePath = path.join(PUBLIC_DIR, publicPath.replace(/^\/+/, ""));
    const fd = fs.openSync(filePath, "r");
    const buffer = Buffer.alloc(65536);
    const bytesRead = fs.readSync(fd, buffer, 0, buffer.length, 0);
    fs.closeSync(fd);

    const ext = path.extname(filePath).toLowerCase();

    // PNG header
    if (ext === ".png" && bytesRead >= 24 && buffer.toString("ascii", 1, 4) === "PNG") {
      const width = buffer.readUInt32BE(16);
      const height = buffer.readUInt32BE(20);
      if (width === height) return "square";
      return width > height ? "landscape" : "portrait";
    }

    // JPEG SOF marker scan
    if ((ext === ".jpg" || ext === ".jpeg") && bytesRead >= 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
      let offset = 2;
      while (offset + 9 < bytesRead) {
        if (buffer[offset] !== 0xff) break;
        const marker = buffer[offset + 1];
        // Skip padding 0xFF bytes
        if (marker === 0xff) {
          offset += 1;
          continue;
        }
        // SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15
        const isSof =
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf);
        if (isSof) {
          const height = buffer.readUInt16BE(offset + 5);
          const width = buffer.readUInt16BE(offset + 7);
          if (width === height) return "square";
          return width > height ? "landscape" : "portrait";
        }
        if (marker === 0xd9 || marker === 0xda) break;
        const segmentLength = buffer.readUInt16BE(offset + 2);
        if (segmentLength < 2) break;
        offset += 2 + segmentLength;
      }
    }

    // WebP: RIFF....WEBP VP8 /VP8L/VP8X headers
    if (ext === ".webp" && bytesRead >= 30) {
      const isRiff = buffer.toString("ascii", 0, 4) === "RIFF";
      const isWebP = buffer.toString("ascii", 8, 12) === "WEBP";
      if (isRiff && isWebP) {
        const chunkType = buffer.toString("ascii", 12, 16);
        if (chunkType === "VP8 " && bytesRead >= 30) {
          // Lossy: width and height stored at bytes 26-29 (14-bit each, little-endian)
          const width = (buffer.readUInt16LE(26) & 0x3fff) + 1;
          const height = (buffer.readUInt16LE(28) & 0x3fff) + 1;
          if (width === height) return "square";
          return width > height ? "landscape" : "portrait";
        }
        if (chunkType === "VP8L" && bytesRead >= 25) {
          // Lossless: packed into 4 bytes starting at byte 21
          const bits = buffer.readUInt32LE(21);
          const width = (bits & 0x3fff) + 1;
          const height = ((bits >> 14) & 0x3fff) + 1;
          if (width === height) return "square";
          return width > height ? "landscape" : "portrait";
        }
        if (chunkType === "VP8X" && bytesRead >= 34) {
          // Extended: canvas width-1 at bytes 24-26, height-1 at bytes 27-29 (24-bit LE)
          const width = (buffer[24] | (buffer[25] << 8) | (buffer[26] << 16)) + 1;
          const height = (buffer[27] | (buffer[28] << 8) | (buffer[29] << 16)) + 1;
          if (width === height) return "square";
          return width > height ? "landscape" : "portrait";
        }
      }
    }
  } catch {
    // Fallback below
  }

  return "portrait";
}

function formatFilenameTitle(filename: string, category?: ServiceCategory): string {
  const base = path.basename(filename, path.extname(filename));
  const cameraMatch = /^IMG[_-]?(\d+)$/i.exec(base);
  if (cameraMatch) {
    const labelMap: Record<ServiceCategory, string> = {
      weddings: "Wedding Story",
      portraits: "Portrait Study",
      events: "Event Frame",
    };
    const prefix = category ? labelMap[category] : "Editorial Frame";
    return `${prefix} · ${cameraMatch[1]}`;
  }

  return base
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function readDirectoryImages(relativeDir: string): string[] {
  const targetDir = path.join(PUBLIC_DIR, relativeDir);
  if (!fs.existsSync(targetDir)) return [];

  try {
    const entries = fs
      .readdirSync(targetDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && isImageFile(entry.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    // Build a map keyed by stem (filename without extension) so that when both
    // a .jpg/.png and a .webp exist for the same photo, the .webp wins.
    const stemMap = new Map<string, string>();
    const PREFER_EXTS = new Set([".webp", ".avif"]); // modern formats take priority

    for (const entry of entries) {
      const ext = path.extname(entry.name).toLowerCase();
      const stem = entry.name.slice(0, entry.name.length - ext.length);
      const src = `/${relativeDir.replace(/\\/g, "/")}/${entry.name}`;

      if (!stemMap.has(stem)) {
        stemMap.set(stem, src);
      } else if (PREFER_EXTS.has(ext)) {
        // Replace legacy format with the modern one
        stemMap.set(stem, src);
      }
    }

    return Array.from(stemMap.values());
  } catch {
    return [];
  }
}

/**
 * Returns verified gallery images for the website.
 * Curated items appear first (if their image files exist on disk), followed
 * automatically by any additional photos uploaded to public/images/{category}/.
 */
export function getGalleryImages(category?: GalleryCategory): GalleryImage[] {
  const curated = CURATED_GALLERY_ITEMS.filter((item) => publicFileExists(item.src));
  const seenSrcs = new Set(curated.map((item) => item.src));
  // Keep dedicated founder portrait exclusive to About Us unless explicitly added to gallery
  seenSrcs.add("/images/portraits/founder-shadrack.png");
  seenSrcs.add("/images/portraits/founder-shadrack.jpg");
  seenSrcs.add("/images/portraits/founder-shadrack.webp");

  const categories: ServiceCategory[] = ["weddings", "events"];
  const discovered: GalleryImage[] = [];

  for (const cat of categories) {
    const files = readDirectoryImages(path.join("images", cat));
    for (const src of files) {
      if (seenSrcs.has(src)) continue;
      seenSrcs.add(src);
      const title = formatFilenameTitle(src, cat);
      discovered.push({
        id: `${cat}-${path.basename(src, path.extname(src))}`,
        src,
        alt: `${title} — SNAT Photography`,
        title,
        category: cat,
        location: "Accra, Ghana",
        aspectRatio: detectAspectRatio(src),
        featured: false,
      });
    }
  }

  const combined = [...curated, ...discovered];
  return category ? combined.filter((item) => item.category === category) : combined;
}

/**
 * Infers which service category a package image placed directly in
 * public/images/packages/ belongs to based on its filename prefix/keywords.
 */
function inferPackageCategory(filename: string): ServiceCategory | "general" {
  const lower = filename.toLowerCase();
  if (lower.includes("wedding") || lower.includes("bridal") || lower.includes("engagement")) {
    return "weddings";
  }
  if (lower.includes("portrait") || lower.includes("studio") || lower.includes("headshot")) {
    return "portraits";
  }
  if (lower.includes("event") || lower.includes("gala") || lower.includes("corporate")) {
    return "events";
  }
  return "general";
}

/**
 * Loads official package images from CONFIGURED_PACKAGE_IMAGES and automatically
 * discovers any package sheets placed in public/images/packages/ (or subfolders).
 */
export function getOfficialPackageImages(): Record<ServiceCategory, PackageSheetImage[]> {
  const result: Record<ServiceCategory, PackageSheetImage[]> = {
    weddings: [],
    portraits: [],
    events: [],
  };

  const seen = new Set<string>();

  for (const item of CONFIGURED_PACKAGE_IMAGES) {
    if (!publicFileExists(item.src)) continue;
    const key = `${item.category}:${item.src}`;
    if (seen.has(key)) continue;
    seen.add(key);
    result[item.category].push(item);
  }

  const categories: ServiceCategory[] = ["weddings", "portraits", "events"];

  // 1. Subfolder discovery: public/images/packages/{category}/
  for (const cat of categories) {
    const files = readDirectoryImages(path.join("images", "packages", cat));
    for (const src of files) {
      const key = `${cat}:${src}`;
      if (seen.has(key)) continue;
      seen.add(key);
      result[cat].push({
        id: `pkg-${cat}-${path.basename(src, path.extname(src))}`,
        src,
        alt: `Official SNAT Photography ${cat} package sheet`,
        label: formatFilenameTitle(src),
        category: cat,
      });
    }
  }

  // 2. Root discovery: public/images/packages/
  const rootFiles = readDirectoryImages(path.join("images", "packages"));
  for (const src of rootFiles) {
    const inferred = inferPackageCategory(path.basename(src));
    const targetCategories: ServiceCategory[] =
      inferred === "general" ? categories : [inferred];

    for (const cat of targetCategories) {
      const key = `${cat}:${src}`;
      if (seen.has(key)) continue;
      seen.add(key);
      result[cat].push({
        id: `pkg-${cat}-${path.basename(src, path.extname(src))}`,
        src,
        alt: `Official SNAT Photography ${cat} package details`,
        label: formatFilenameTitle(src),
        category: cat,
      });
    }
  }

  return result;
}

/**
 * Checks if a dedicated founder portrait has been placed in public/images/portraits/.
 */
export function getFounderPortrait(): string | null {
  const candidates = [
    "/images/portraits/founder-shadrack.webp",
    "/images/portraits/founder-shadrack.jpg",
    "/images/portraits/founder-shadrack.png",
  ];
  for (const candidate of candidates) {
    if (publicFileExists(candidate)) {
      return candidate;
    }
  }
  return null;
}
