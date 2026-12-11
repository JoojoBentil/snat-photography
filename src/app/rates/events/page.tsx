import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarClock, Images, Sparkles } from "lucide-react";
import { EventRateCard, RateCardNavigation } from "@/components/RateCardComponents";
import { SocialSection } from "@/components/SocialSection";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  EVENT_CUSTOM_PACKAGE_NOTE,
  EVENT_INTRO_PARAGRAPHS,
  EVENT_PACKAGES,
  EVENT_SHOWCASE_IMAGE,
} from "@/data/rates";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Event Photography Rates",
  description:
    "Official SNAT Photography event photography rate card for intimate events, small events, corporate gatherings, and large celebrations in Accra, Ghana.",
};

export default function EventRatesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-14 sm:pt-40 sm:pb-16 border-b border-hairline bg-stone/35">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end animate-fade-in">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                Official Rate Card · Events
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-obsidian leading-[1.04]">
                Event Photography Rates
              </h1>
              <div className="space-y-3.5 text-sm sm:text-base text-muted leading-relaxed pt-1">
                {EVENT_INTRO_PARAGRAPHS.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] relative overflow-hidden border border-hairline bg-stone">
                <Image
                  src={EVENT_SHOWCASE_IMAGE.src}
                  alt={EVENT_SHOWCASE_IMAGE.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  style={{
                    objectPosition: EVENT_SHOWCASE_IMAGE.objectPosition,
                  }}
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Delivery Highlights */}
          <div className="grid gap-4 md:grid-cols-3 mt-10">
            <div className="border border-hairline bg-ivory p-5 sm:p-6 space-y-2">
              <div className="flex items-center gap-2 text-bronze">
                <Images className="w-4 h-4" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
                  200–600 Edited Images
                </span>
              </div>
              <p className="text-sm text-obsidian/85 leading-relaxed">
                Delivered via an online gallery covering your guests, atmosphere, and key
                celebration moments.
              </p>
            </div>
            <div className="border border-hairline bg-ivory p-5 sm:p-6 space-y-2">
              <div className="flex items-center gap-2 text-bronze">
                <CalendarClock className="w-4 h-4" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
                  5–10 Working Days
                </span>
              </div>
              <p className="text-sm text-obsidian/85 leading-relaxed">
                Your finished online gallery is ready within 5–10 working days after your event.
              </p>
            </div>
            <div className="border border-hairline bg-ivory p-5 sm:p-6 space-y-2">
              <div className="flex items-center gap-2 text-bronze">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
                  Prints &amp; Photo Books
                </span>
              </div>
              <p className="text-sm text-obsidian/85 leading-relaxed">
                Printed items such as frames and photo books can be ordered once your gallery is
                delivered.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RateCardNavigation activeSection="events" />

      {/* Event Packages */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid gap-6 md:grid-cols-3">
            {EVENT_PACKAGES.map((pkg) => (
              <EventRateCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          {/* Custom Package Note */}
          <div className="theme-fixed-dark border border-bronze/40 bg-obsidian text-ivory p-7 sm:p-10 text-center space-y-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze-light font-medium">
              Custom Event Coverage
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-ivory max-w-3xl mx-auto leading-snug">
              {EVENT_CUSTOM_PACKAGE_NOTE}
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-2">
              <Link
                href="/booking?service=Event%20Photography"
                className="inline-flex items-center justify-center bg-ivory text-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors"
              >
                Book Your Event
              </Link>
              <a
                href={buildServiceEnquiryUrl("Custom Event Photography Package")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 border border-ivory/35 text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:border-ivory hover:bg-ivory/10 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
                <span>Request Custom Package on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <SocialSection />
    </>
  );
}
