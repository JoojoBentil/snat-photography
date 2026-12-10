"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileImage, X, ZoomIn, ZoomOut } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";
import type { PackageSheetImage, ServiceDefinition } from "@/types";

interface PackageViewerProps {
  service: ServiceDefinition;
  packageImages: PackageSheetImage[];
}

export function PackageViewer({ service, packageImages }: PackageViewerProps) {
  const [activePackage, setActivePackage] = useState<PackageSheetImage | null>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!activePackage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePackage(null);
        setZoomed(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePackage]);

  const openModal = (pkg: PackageSheetImage) => {
    setActivePackage(pkg);
    setZoomed(false);
  };

  const closeModal = () => {
    setActivePackage(null);
    setZoomed(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 border-b border-hairline pb-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
            Official Rate Card &amp; Packages
          </p>
          <h3 className="font-serif text-2xl text-obsidian mt-1">
            {service.title} Packages
          </h3>
        </div>
        {packageImages.length > 0 && (
          <span className="hidden md:inline text-xs text-muted">
            Click any package sheet to zoom &amp; read details
          </span>
        )}
        {packageImages.length > 1 && (
          <span className="md:hidden text-xs text-muted">
            Swipe to browse {packageImages.length} sheets · tap to zoom
          </span>
        )}
      </div>

      {packageImages.length > 0 ? (
        <div
          className={`no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory overscroll-x-contain -mx-5 px-5 pb-3 sm:-mx-8 sm:px-8 md:mx-0 md:px-0 md:pb-0 md:grid md:gap-6 md:overflow-visible ${
            packageImages.length === 1 ? "md:grid-cols-1 md:max-w-2xl" : "md:grid-cols-2"
          }`}
          tabIndex={0}
          aria-label={`${service.title} package sheets`}
        >
          {packageImages.map((pkg) => (
            <div
              key={pkg.id}
              className={`group border border-hairline bg-white dark:bg-stone shadow-xs overflow-hidden flex flex-col snap-center shrink-0 md:shrink md:w-auto ${
                packageImages.length === 1 ? "w-full" : "w-[84%] sm:w-[62%]"
              }`}
            >
              <button
                type="button"
                onClick={() => openModal(pkg)}
                aria-label={`Zoom into ${pkg.label}`}
                className="relative w-full bg-stone/30 p-3 sm:p-4 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-bronze"
              >
                {/* Using standard img with natural aspect ratio & object-contain guarantees zero distortion or cropping */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={pkg.src}
                  alt={pkg.alt}
                  className="w-full h-auto max-h-[680px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="theme-fixed-dark absolute bottom-5 right-5 inline-flex items-center gap-1.5 bg-obsidian/85 text-ivory px-3 py-1.5 text-[11px] uppercase tracking-[0.16em]">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Zoom</span>
                </span>
              </button>

              <div className="px-4 py-2 border-t border-hairline bg-ivory flex items-center justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.16em] text-obsidian font-medium">
                  {pkg.label}
                </span>
                <button
                  type="button"
                  onClick={() => openModal(pkg)}
                  className="py-3 pl-2 whitespace-nowrap text-xs text-bronze hover:text-obsidian underline underline-offset-4 cursor-pointer"
                >
                  Open Full View
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="border border-hairline bg-stone/45 p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-4">
            <div className="p-3 border border-hairline bg-ivory text-bronze shrink-0">
              <FileImage className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h4 className="font-serif text-xl sm:text-2xl text-obsidian">
                Official {service.title} Package Sheet
              </h4>
              <p className="text-sm text-muted leading-relaxed max-w-2xl">
                Official package sheets and pricing images for {service.title} are published
                directly by SNAT Photography. Request the current official package sheet
                directly on WhatsApp or proceed to book your preferred date.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-2">
        <Link
          href={`/booking?service=${encodeURIComponent(service.bookingServiceValue)}`}
          className="inline-flex items-center justify-center bg-obsidian text-ivory px-6 py-4 sm:py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors"
        >
          Book This Package
        </Link>
        <a
          href={buildServiceEnquiryUrl(service.title)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-obsidian text-obsidian px-6 py-4 sm:py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-obsidian hover:text-ivory transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>

      {/* Zoomable Package Modal */}
      {activePackage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Official package sheet: ${activePackage.label}`}
          className="theme-fixed-dark fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-sm text-ivory flex flex-col p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6 animate-fade-in"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-ivory/15">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-bronze-light">
                {service.title}
              </p>
              <h4 className="font-serif text-xl sm:text-2xl text-ivory">
                {activePackage.label}
              </h4>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                className="inline-flex items-center gap-2 border border-ivory/30 px-3.5 py-3 sm:py-2 text-xs uppercase tracking-[0.16em] text-ivory hover:bg-ivory hover:text-obsidian transition-colors cursor-pointer"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    <span>Fit Screen</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    <span>Zoom In</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close package preview"
                className="inline-flex items-center gap-2 border border-ivory/30 px-3.5 py-3 sm:py-2 text-xs uppercase tracking-[0.16em] text-ivory hover:bg-ivory hover:text-obsidian transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto my-4 flex touch-pan-x touch-pan-y touch-pinch-zoom">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePackage.src}
              alt={activePackage.alt}
              onClick={() => setZoomed((prev) => !prev)}
              className={`h-auto m-auto transition-all duration-300 select-none ${
                zoomed
                  ? "w-[240%] sm:w-[175%] max-w-none cursor-zoom-out shrink-0"
                  : "max-h-[76dvh] w-auto max-w-full object-contain cursor-zoom-in"
              }`}
            />
          </div>

          <div className="pt-4 border-t border-ivory/15 flex flex-wrap items-center justify-between gap-3">
            <p className="hidden sm:block text-xs text-ivory/70">
              Official package image — click image to toggle zoom or scroll to inspect details.
            </p>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 w-full sm:w-auto">
              <Link
                href={`/booking?service=${encodeURIComponent(service.bookingServiceValue)}`}
                onClick={closeModal}
                className="bg-ivory text-obsidian px-5 py-3.5 sm:py-2.5 text-center text-xs uppercase tracking-[0.18em] font-medium hover:bg-stone transition-colors"
              >
                Book This Package
              </Link>
              <a
                href={buildServiceEnquiryUrl(`${service.title} (${activePackage.label})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-ivory/35 text-ivory px-5 py-3.5 sm:py-2.5 text-xs uppercase tracking-[0.18em] hover:border-ivory transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
