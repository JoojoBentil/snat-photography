import type { Metadata } from "next";
import Link from "next/link";
import { GalleryClient, type GalleryLocationFilter } from "@/components/GalleryClient";
import { SocialSection } from "@/components/SocialSection";
import { getGalleryImages } from "@/lib/media";
import type { GalleryCategory } from "@/types";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the SNAT Photography portfolio across Weddings, Pre-Wedding, Couple Shoots, Portraits, Family sessions, and Events captured in Accra, Ghana and beyond.",
};

export const dynamic = "force-dynamic";

interface GalleryPageProps {
  searchParams: Promise<{ category?: string; location?: string }>;
}

const VALID_CATEGORIES = new Set<GalleryCategory>([
  "weddings",
  "pre-wedding",
  "couple-shoot",
  "portraits",
  "family",
  "events",
]);

const VALID_LOCATIONS = new Set<GalleryLocationFilter>(["ghana", "nigeria"]);

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const params = await searchParams;
  const rawCategory = params.category?.toLowerCase().replace(/[\s_]+/g, "-");
  const normalizedCategory =
    rawCategory === "prewedding"
      ? "pre-wedding"
      : rawCategory === "coupleshoot" || rawCategory === "couples"
        ? "couple-shoot"
        : rawCategory;
  const initialCategory: "all" | GalleryCategory =
    normalizedCategory && VALID_CATEGORIES.has(normalizedCategory as GalleryCategory)
      ? (normalizedCategory as GalleryCategory)
      : "all";

  const rawLocation = params.location?.toLowerCase().trim();
  const initialLocation: GalleryLocationFilter =
    rawLocation && VALID_LOCATIONS.has(rawLocation as GalleryLocationFilter)
      ? (rawLocation as GalleryLocationFilter)
      : "all";

  const images = getGalleryImages();

  return (
    <>
      <section className="pt-32 pb-14 sm:pt-40 sm:pb-16 border-b border-hairline bg-stone/35">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 text-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
            Portfolio
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-obsidian leading-[1.04]">
            The Gallery
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
            A curated collection of weddings, pre-wedding stories, couple shoots, portraits,
            family sessions, and events—crafted with natural light, quiet honesty, and
            timeless editorial composition. Select any frame to view it in full screen.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <GalleryClient
            images={images}
            initialCategory={initialCategory}
            initialLocation={initialLocation}
          />
        </div>
      </section>

      <section className="py-16 border-t border-hairline bg-ivory text-center">
        <div className="mx-auto max-w-3xl px-5 space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl text-obsidian">
            Envisioning your own celebration or portrait story?
          </h2>
          <div className="flex flex-wrap justify-center gap-3.5 pt-1">
            <Link
              href="/services"
              className="border border-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-obsidian hover:bg-obsidian hover:text-ivory transition-colors"
            >
              Explore Packages
            </Link>
            <Link
              href="/booking"
              className="bg-obsidian text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>

      <SocialSection />
    </>
  );
}
