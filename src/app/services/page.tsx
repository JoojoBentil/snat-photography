import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, CheckCircle2, Globe } from "lucide-react";
import { EventRateCard } from "@/components/RateCardComponents";
import { SocialSection } from "@/components/SocialSection";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SITE_CONFIG } from "@/config/site";
import {
  EVENT_CUSTOM_PACKAGE_NOTE,
  EVENT_INTRO_PARAGRAPHS,
  EVENT_PACKAGES,
} from "@/data/rates";
import { SERVICES } from "@/data/services";
import { getGalleryImages } from "@/lib/media";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Rate Card",
  description:
    "Explore SNAT Photography services and official rate cards for Wedding Photography, Portrait Photography, and Event Photography in Accra, Ghana and internationally.",
};

export const dynamic = "force-dynamic";

export default function ServicesPage() {
  const rateMetaByService = {
    weddings: {
      summary: "Official Wedding & Film Rate Card",
      ctaLabel: "Open Wedding Rate Card",
      href: "/rates/weddings",
    },
    portraits: {
      summary: "Official Portrait Rate Card",
      ctaLabel: "Open Portrait Rate Card",
      href: "/rates/portraits",
    },
    events: {
      summary: "Event Rates from GH₵1,000 / Hour",
      ctaLabel: "Open Event Rate Card",
      href: "/rates/events",
    },
  } as const;

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-14 sm:pt-40 sm:pb-16 border-b border-hairline bg-stone/35">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="max-w-3xl space-y-5 animate-fade-in">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              Rate Card
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-obsidian leading-[1.04]">
              Photography Crafted Around Your Story.
            </h1>
            <p className="text-sm sm:text-lg text-muted leading-relaxed">
              Browse our three core photography disciplines below, or view our interactive
              official rate cards for Portrait Photography, Wedding Photography, Photography
              &amp; Video Combos, Wedding Films, Full Video Coverage, and Extras.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/rates/portraits"
                className="inline-flex items-center gap-2 bg-obsidian text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors"
              >
                <span>Portrait Rates</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/rates/weddings"
                className="inline-flex items-center gap-2 border border-obsidian text-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-obsidian hover:text-ivory transition-colors"
              >
                <span>Wedding &amp; Film Rates</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/rates/events"
                className="inline-flex items-center gap-2 border border-obsidian text-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-obsidian hover:text-ivory transition-colors"
              >
                <span>Event Rates</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/rates/weddings#photo-video-combo"
                className="inline-flex items-center gap-1.5 border border-hairline bg-ivory text-obsidian/85 px-4 py-3.5 text-[11px] uppercase tracking-[0.18em] hover:border-obsidian hover:text-obsidian transition-colors"
              >
                <span>Photo &amp; Video</span>
              </Link>
              <Link
                href="/rates/weddings#wedding-films"
                className="inline-flex items-center gap-1.5 border border-hairline bg-ivory text-obsidian/85 px-4 py-3.5 text-[11px] uppercase tracking-[0.18em] hover:border-obsidian hover:text-obsidian transition-colors"
              >
                <span>Wedding Films</span>
              </Link>
              <Link
                href="/rates/weddings#full-video-coverage"
                className="inline-flex items-center gap-1.5 border border-hairline bg-ivory text-obsidian/85 px-4 py-3.5 text-[11px] uppercase tracking-[0.18em] hover:border-obsidian hover:text-obsidian transition-colors"
              >
                <span>Full Video</span>
              </Link>
              <Link
                href="/rates/weddings#wedding-extras"
                className="inline-flex items-center gap-1.5 border border-hairline bg-ivory text-obsidian/85 px-4 py-3.5 text-[11px] uppercase tracking-[0.18em] hover:border-obsidian hover:text-obsidian transition-colors"
              >
                <span>Extras</span>
              </Link>
            </div>
          </div>

          {/* Quick Jump & Comparison Overview */}
          <div className="grid gap-4 md:grid-cols-3 pt-2">
            {SERVICES.map((service, index) => {
              const rateMeta = rateMetaByService[service.id];
              return (
                <a
                  key={service.id}
                  href={`#${service.slug}`}
                  className="group border border-hairline bg-ivory p-6 hover:border-obsidian transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
                        0{index + 1}
                      </span>
                      <ArrowDownRight
                        className="w-4 h-4 text-muted group-hover:text-obsidian transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="font-serif text-2xl text-obsidian">{service.title}</h2>
                    <p className="text-xs text-muted leading-relaxed">{service.subtitle}</p>
                  </div>
                  <div className="pt-3 border-t border-hairline flex items-center justify-between text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-obsidian/80">{rateMeta.summary}</span>
                    <span className="text-bronze group-hover:underline">View Section</span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dedicated Service Sections */}
      <div className="divide-y divide-hairline bg-ivory">
        {SERVICES.map((service, idx) => {
          const allCategoryPhotos = getGalleryImages(service.id);
          const categoryPhotos =
            allCategoryPhotos.length >= 6
              ? allCategoryPhotos.slice(3, 6)
              : allCategoryPhotos.slice(0, 3);
          const rateMeta = rateMetaByService[service.id];

          return (
            <section
              key={service.id}
              id={service.slug}
              className="py-20 sm:py-28 scroll-mt-24"
            >
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-14">
                {/* Service Intro & Highlights */}
                <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                      0{idx + 1} / Service Category
                    </p>
                    <h2 className="font-serif text-3xl sm:text-5xl text-obsidian">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                      {service.introduction}
                    </p>
                  </div>

                  <div className="lg:col-span-5 border border-hairline bg-stone/35 p-6 space-y-3">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-obsidian font-semibold">
                      Focus Areas
                    </p>
                    <ul className="space-y-2.5 text-sm text-obsidian/85">
                      {service.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-bronze shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Relevant Photography Showcase */}
                {categoryPhotos.length > 0 && (
                  <div
                    className={`grid gap-6 ${
                      categoryPhotos.length === 1
                        ? "grid-cols-1"
                        : categoryPhotos.length === 2
                          ? "grid-cols-1 md:grid-cols-2"
                          : "grid-cols-1 md:grid-cols-3"
                    }`}
                  >
                    {categoryPhotos.slice(0, 3).map((photo) => (
                      <div
                        key={photo.id}
                        className="overflow-hidden border border-hairline bg-stone group"
                      >
                        <div className="aspect-[4/3] relative overflow-hidden">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="px-4 py-1.5 bg-ivory border-t border-hairline flex flex-wrap items-center justify-between gap-x-4">
                          <span className="font-serif text-lg text-obsidian py-1.5">
                            {photo.title}
                          </span>
                          <Link
                            href={`/gallery?category=${service.id}`}
                            className="py-3 text-[11px] uppercase tracking-[0.18em] text-bronze hover:underline"
                          >
                            View Gallery
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Official Interactive Rate Card & Enquiry Actions */}
                {service.id === "events" ? (
                  <div className="space-y-8">
                    <div className="border border-hairline bg-stone/35 p-6 sm:p-8 space-y-4">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
                        Official Rate Card · Event Photography
                      </p>
                      <h3 className="font-serif text-2xl sm:text-4xl text-obsidian">
                        Event Photography Rates
                      </h3>
                      <div className="space-y-3 text-sm sm:text-base text-muted leading-relaxed max-w-3xl">
                        {EVENT_INTRO_PARAGRAPHS.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                      {EVENT_PACKAGES.map((pkg) => (
                        <EventRateCard key={pkg.id} pkg={pkg} />
                      ))}
                    </div>

                    <div className="border border-bronze/45 bg-stone/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <p className="text-sm sm:text-base text-obsidian/90 leading-relaxed max-w-2xl">
                        {EVENT_CUSTOM_PACKAGE_NOTE}
                      </p>
                      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 shrink-0">
                        <Link
                          href={rateMeta.href}
                          className="inline-flex items-center justify-center gap-2 bg-obsidian text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors"
                        >
                          <span>{rateMeta.ctaLabel}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <a
                          href={buildServiceEnquiryUrl("Custom Event Photography Package")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 border border-obsidian text-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-obsidian hover:text-ivory transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
                          <span>WhatsApp Enquiry</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="border border-bronze/45 bg-stone/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-1.5">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-bronze font-medium">
                        Official Interactive Rate Card
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl text-obsidian">
                        {service.id === "weddings"
                          ? "View Full Wedding Photography, Film & Video Rates"
                          : "View Full Portrait Photography Rates & Extras"}
                      </h3>
                      <p className="text-sm text-muted max-w-2xl">
                        {service.id === "weddings"
                          ? "Compare Traditional & White Wedding, Kings, Ohemaa, Queens, Royals, Photo & Video Combos, Wedding Films, Full Video Coverage, and Wedding Extras."
                          : "Compare Studio & On-Location Single, Couples, and Family portrait packages (starting from GH₵1,500) plus Portrait Extras."}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 shrink-0">
                      <Link
                        href={rateMeta.href}
                        className="inline-flex items-center justify-center gap-2 bg-obsidian text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors"
                      >
                        <span>{rateMeta.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={buildServiceEnquiryUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-obsidian text-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-obsidian hover:text-ivory transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
                        <span>WhatsApp Enquiry</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Side-by-Side Service Comparison Strip */}
      <section className="py-16 sm:py-20 border-t border-hairline bg-stone/45">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] uppercase tracking-[0.26em] text-bronze font-medium">
              At a Glance
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-obsidian">
              Compare Our Photography Services
            </h2>
          </div>

          <div className="overflow-x-auto border border-hairline bg-ivory">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-hairline bg-stone/60">
                  <th className="py-4 px-5 text-xs uppercase tracking-[0.2em] text-obsidian font-semibold">
                    Service
                  </th>
                  <th className="py-4 px-5 text-xs uppercase tracking-[0.2em] text-obsidian font-semibold">
                    Ideal For
                  </th>
                  <th className="py-4 px-5 text-xs uppercase tracking-[0.2em] text-obsidian font-semibold">
                    Location &amp; Travel
                  </th>
                  <th className="py-4 px-5 text-xs uppercase tracking-[0.2em] text-obsidian font-semibold">
                    Next Step
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline text-sm">
                {SERVICES.map((service) => (
                  <tr key={service.id} className="hover:bg-stone/25 transition-colors">
                    <td className="py-4 px-5 font-serif text-xl text-obsidian">
                      {service.title}
                    </td>
                    <td className="py-4 px-5 text-muted">{service.subtitle}</td>
                    <td className="py-4 px-5 text-obsidian/85">
                      <span className="inline-flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-bronze" aria-hidden="true" />
                        <span>{SITE_CONFIG.location} &amp; Worldwide</span>
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <Link
                        href={`/booking?service=${encodeURIComponent(service.bookingServiceValue)}`}
                        className="inline-block py-3 text-xs uppercase tracking-[0.18em] text-obsidian font-medium underline underline-offset-4 hover:text-bronze"
                      >
                        Book Now
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <SocialSection />
    </>
  );
}
