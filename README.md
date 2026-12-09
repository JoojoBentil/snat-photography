# SNAT Photography Website

Official web application for **SNAT Photography** (Accra, Ghana), built with Next.js 16.4.6 (App Router), React 19.3.0, TypeScript 5, Tailwind CSS 4.3.3, and Lucide React 1.81.0.

## Managing Official Package Images

Official package names, prices, durations, and inclusions are sourced exclusively from uploaded package sheet images.

To add or replace package images without modifying any page components:

1. Place your official package image files (`.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`) in:
   - `public/images/packages/weddings/` for Wedding Photography
   - `public/images/packages/portraits/` for Portrait Photography
   - `public/images/packages/events/` for Event Photography
   - Or directly in `public/images/packages/` using filenames starting with `wedding-`, `portrait-`, or `event-`.
2. Alternatively, register custom paths and labels in `src/data/packages.ts`.

## Managing Portfolio & Founder Photos

- **Gallery photos**: Add images to `public/images/weddings/`, `public/images/portraits/`, or `public/images/events/`. Curated metadata can also be updated in `src/data/gallery.ts`.
- **Founder portrait**: Place `founder-shadrack.jpg` (or `.png` / `.webp`) in `public/images/portraits/` to display on the About Us page.

## Configuring Social Media URLs (`@snatstudios`)

Update `src/config/site.ts` or set environment variables:

```env
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_FACEBOOK_URL=
NEXT_PUBLIC_TIKTOK_URL=
NEXT_PUBLIC_YOUTUBE_URL=
```

## Development & Verification

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
