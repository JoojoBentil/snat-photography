"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Expand, MapPin, RotateCcw, X } from "lucide-react";
import type { GalleryCategory, GalleryImage } from "@/types";

type FilterValue = "all" | GalleryCategory;
export type GalleryLocationFilter = "all" | "ghana" | "nigeria";

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Works" },
  { value: "weddings", label: "Weddings" },
  { value: "pre-wedding", label: "Pre-Wedding" },
  { value: "couple-shoot", label: "Couple Shoot" },
  { value: "portraits", label: "Portraits" },
  { value: "family", label: "Family" },
  { value: "events", label: "Events" },
];

const LOCATION_OPTIONS: { value: GalleryLocationFilter; label: string }[] = [
  { value: "all", label: "All Locations" },
  { value: "ghana", label: "Ghana" },
  { value: "nigeria", label: "Nigeria" },
];

const GHANA_LOCATION_TOKENS = [
  "ghana",
  "accra",
  "kumasi",
  "takoradi",
  "tema",
  "cape coast",
  "tamale",
  "osu",
];

const NIGERIA_LOCATION_TOKENS = [
  "nigeria",
  "lagos",
  "abuja",
  "port harcourt",
  "ibadan",
  "kano",
];

/**
 * Resolves a gallery image's country purely from its `location` metadata field.
 * Images with missing or unrecognised locations return `null` and are never
 * falsely assigned to Ghana or Nigeria.
 */
function resolveImageLocationCountry(location?: string): "ghana" | "nigeria" | null {
  if (!location || !location.trim()) return null;
  const normalized = location.toLowerCase();
  if (GHANA_LOCATION_TOKENS.some((token) => normalized.includes(token))) {
    return "ghana";
  }
  if (NIGERIA_LOCATION_TOKENS.some((token) => normalized.includes(token))) {
    return "nigeria";
  }
  return null;
}

const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  weddings: "Weddings",
  "pre-wedding": "Pre-Wedding",
  "couple-shoot": "Couple Shoot",
  portraits: "Portraits",
  family: "Family",
  events: "Events",
};

interface GalleryClientProps {
  images: GalleryImage[];
  initialCategory?: FilterValue;
  initialLocation?: GalleryLocationFilter;
}

export function GalleryClient({
  images,
  initialCategory = "all",
  initialLocation = "all",
}: GalleryClientProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>(initialCategory);
  const [activeLocation, setActiveLocation] = useState<GalleryLocationFilter>(initialLocation);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredImages = useMemo(() => {
    return images.filter((img) => {
      const matchesCategory = activeFilter === "all" || img.category === activeFilter;
      const matchesLocation =
        activeLocation === "all" || resolveImageLocationCountry(img.location) === activeLocation;
      return matchesCategory && matchesLocation;
    });
  }, [activeFilter, activeLocation, images]);

  const activeImage =
    lightboxIndex !== null && filteredImages[lightboxIndex]
      ? filteredImages[lightboxIndex]
      : null;

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null || filteredImages.length === 0) return null;
      return (current - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null || filteredImages.length === 0) return null;
      return (current + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrevious, showNext]);

  const handleFilterChange = (nextFilter: FilterValue) => {
    setActiveFilter(nextFilter);
    setLightboxIndex(null);
  };

  const handleLocationChange = (nextLocation: GalleryLocationFilter) => {
    setActiveLocation(nextLocation);
    setLightboxIndex(null);
  };

  const handleResetFilters = () => {
    setActiveFilter("all");
    setActiveLocation("all");
    setLightboxIndex(null);
  };

  const hasActiveFilters = activeFilter !== "all" || activeLocation !== "all";

  return (
    <div>
      {/* Filter Controls */}
      <div className="space-y-5 mb-10 sm:mb-14">
        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.value;
            const count = images.filter((item) => {
              const matchesLocation =
                activeLocation === "all" ||
                resolveImageLocationCountry(item.location) === activeLocation;
              const matchesCategory = option.value === "all" || item.category === option.value;
              return matchesLocation && matchesCategory;
            }).length;

            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(option.value)}
                className={`px-3 sm:px-5 py-3.5 sm:py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] border transition-all duration-300 cursor-pointer ${
                  option.value === "all" ? "col-span-2 sm:col-span-1" : ""
                } ${
                  isSelected
                    ? "bg-obsidian text-ivory border-obsidian"
                    : "bg-transparent text-obsidian/80 border-hairline hover:border-obsidian hover:text-obsidian"
                }`}
              >
                {option.label}
                <span className="ml-2 opacity-60 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Location Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-muted">
            <MapPin className="w-3.5 h-3.5 text-bronze" aria-hidden="true" />
            <span>Location</span>
          </div>
          <div
            role="group"
            aria-label="Gallery location filter"
            className="inline-flex flex-wrap items-center justify-center border border-hairline bg-stone/35 p-1 gap-1"
          >
            {LOCATION_OPTIONS.map((option) => {
              const isSelected = activeLocation === option.value;
              const count = images.filter((item) => {
                const matchesCategory =
                  activeFilter === "all" || item.category === activeFilter;
                const matchesLocation =
                  option.value === "all" ||
                  resolveImageLocationCountry(item.location) === option.value;
                return matchesCategory && matchesLocation;
              }).length;

              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleLocationChange(option.value)}
                  className={`px-3.5 sm:px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-obsidian text-ivory"
                      : "bg-transparent text-obsidian/80 hover:text-obsidian hover:bg-ivory/70"
                  }`}
                >
                  {option.label}
                  <span className="ml-1.5 opacity-60 tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Results Summary */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted">
          <p aria-live="polite" className="tabular-nums">
            Showing <span className="text-obsidian font-medium">{filteredImages.length}</span>{" "}
            {filteredImages.length === 1 ? "photograph" : "photographs"}
            {activeFilter !== "all" ? ` · ${CATEGORY_LABELS[activeFilter]}` : ""}
            {activeLocation !== "all"
              ? ` · ${LOCATION_OPTIONS.find((o) => o.value === activeLocation)?.label}`
              : ""}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-bronze hover:text-obsidian transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Editorial Masonry Grid */}
      {filteredImages.length > 0 ? (
        <div className="columns-2 lg:columns-3 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
          {filteredImages.map((image, idx) => (
            <figure
              key={image.id}
              className="break-inside-avoid group relative overflow-hidden bg-stone border border-hairline/70 animate-fade-in"
            >
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                aria-label={`Open ${image.title} in lightbox`}
                className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-bronze"
              >
                <div className="relative w-full overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1200}
                    height={image.aspectRatio === "portrait" ? 1600 : 800}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="theme-fixed-dark absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/25 transition-colors duration-500 flex items-end justify-between p-4 sm:p-5">
                    <div className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400 text-ivory">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-ivory/80">
                        {CATEGORY_LABELS[image.category]}
                      </p>
                      <p className="font-serif text-xl">{image.title}</p>
                    </div>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-obsidian/70 text-ivory p-2 rounded-full">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
              <figcaption className="px-3 sm:px-4 py-2.5 sm:py-3.5 flex items-center justify-between gap-3 bg-ivory border-t border-hairline/70">
                <div>
                  <p className="font-serif text-base sm:text-lg text-obsidian leading-tight">{image.title}</p>
                  {image.location && (
                    <p className="hidden sm:flex text-[11px] text-muted mt-0.5 items-center gap-1">
                      <MapPin className="w-3 h-3 text-bronze" aria-hidden="true" />
                      <span>{image.location}</span>
                    </p>
                  )}
                </div>
                <span className="hidden sm:inline text-[10px] uppercase tracking-[0.22em] text-bronze shrink-0">
                  {CATEGORY_LABELS[image.category]}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="border border-hairline bg-stone/40 px-6 py-16 text-center space-y-4">
          <p className="font-serif text-2xl sm:text-3xl text-obsidian">
            No photographs found for this selection. Try another filter.
          </p>
          <p className="text-sm text-muted max-w-md mx-auto">
            Reset your filters to browse the full SNAT Photography portfolio, or reach out to
            request private client galleries.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 bg-obsidian text-ivory px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
            <Link
              href="/contact"
              className="inline-block border border-obsidian px-6 py-3 text-xs uppercase tracking-[0.2em] text-obsidian hover:bg-obsidian hover:text-ivory transition-colors"
            >
              Request Private Gallery
            </Link>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {activeImage && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeImage.title} lightbox viewer`}
          className="theme-fixed-dark fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-sm text-ivory flex flex-col justify-between p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6 animate-fade-in touch-pan-y"
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (Math.abs(delta) > 45) {
              if (delta > 0) showPrevious();
              else showNext();
            }
            touchStartX.current = null;
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs tracking-[0.2em] uppercase text-ivory/75">
              <span className="text-bronze-light">{CATEGORY_LABELS[activeImage.category]}</span>
              <span className="mx-2.5 text-ivory/30">/</span>
              <span className="tabular-nums">
                {lightboxIndex + 1} of {filteredImages.length}
              </span>
            </div>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="inline-flex items-center gap-2 border border-ivory/25 px-3.5 py-3 sm:py-2 text-xs uppercase tracking-[0.18em] text-ivory hover:bg-ivory hover:text-obsidian transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>

          {/* Center Image + Nav Arrows */}
          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            {filteredImages.length > 1 && (
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous photograph"
                className="absolute left-1 sm:left-4 z-10 p-3.5 sm:p-3 bg-obsidian/60 sm:bg-obsidian/75 border border-ivory/25 text-ivory hover:bg-ivory hover:text-obsidian transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}

            <div className="relative max-h-[75dvh] max-w-5xl w-full h-full flex items-center justify-center px-0 sm:px-16">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={1600}
                height={1200}
                priority
                sizes="(max-width: 640px) 100vw, 90vw"
                className="max-h-[75dvh] w-auto h-auto max-w-full object-contain select-none"
              />
            </div>

            {filteredImages.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-1 sm:right-4 z-10 p-3.5 sm:p-3 bg-obsidian/60 sm:bg-obsidian/75 border border-ivory/25 text-ivory hover:bg-ivory hover:text-obsidian transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Bottom Caption */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-t border-ivory/15 pt-4">
            <div>
              <h3 className="font-serif text-2xl text-ivory">{activeImage.title}</h3>
              {activeImage.location && (
                <p className="text-xs text-ivory/70 mt-1">{activeImage.location}</p>
              )}
            </div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ivory/50">
              <span className="sm:hidden">Swipe to navigate</span>
              <span className="hidden sm:inline">Use arrow keys or swipe to navigate</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
