import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarClock, Images, Sparkles } from "lucide-react";
import {
  ExtrasPriceList,
  PortraitRateCard,
  RateCardNavigation,
} from "@/components/RateCardComponents";
import { SocialSection } from "@/components/SocialSection";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  PORTRAIT_EXTRAS,
  PORTRAIT_INTRO_PARAGRAPHS,
  PORTRAIT_RATE_GROUPS,
} from "@/data/rates";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Portrait Photography Rates",
  description:
    "Official SNAT Photography portrait rate card for studio, on-location, couples, and family photography sessions in Accra, Ghana.",
};

export default function PortraitRatesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-14 sm:pt-40 sm:pb-16 border-b border-hairline bg-stone/35">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-5 animate-fade-in">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              Official Rate Card · Portraits
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-obsidian leading-[1.04]">
              Portrait Photography Packages
            </h1>
            <div className="space-y-3.5 text-sm sm:text-base text-muted leading-relaxed pt-1">
              {PORTRAIT_INTRO_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Unedited Gallery vs Edited Selection Distinction */}
          <div className="grid gap-4 md:grid-cols-3 mt-10">
            <div className="border border-hairline bg-ivory p-5 sm:p-6 space-y-2">
              <div className="flex items-center gap-2 text-bronze">
                <Images className="w-4 h-4" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
                  All Unedited Photos
                </span>
              </div>
              <p className="text-sm text-obsidian/85 leading-relaxed">
                Delivered via an online gallery so you can review your session and choose your
                favourite frames.
              </p>
            </div>
            <div className="border border-hairline bg-ivory p-5 sm:p-6 space-y-2">
              <div className="flex items-center gap-2 text-bronze">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
                  Professionally Edited Selection
                </span>
              </div>
              <p className="text-sm text-obsidian/85 leading-relaxed">
                You select the exact number of photographs included in your chosen package for
                professional editing and retouching.
              </p>
            </div>
            <div className="border border-hairline bg-ivory p-5 sm:p-6 space-y-2">
              <div className="flex items-center gap-2 text-bronze">
                <CalendarClock className="w-4 h-4" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
                  5–7 Working Days
                </span>
              </div>
              <p className="text-sm text-obsidian/85 leading-relaxed">
                Your finished photographs are ready within 5–7 working days after your session.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RateCardNavigation activeSection="portraits" />

      {/* Portrait Rate Groups A–F */}
      <div className="divide-y divide-hairline bg-ivory">
        {PORTRAIT_RATE_GROUPS.map((group) => (
          <section key={group.id} id={group.id} className="py-16 sm:py-24 scroll-mt-36">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7 space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                    Section {group.code} · Portrait Rates
                  </p>
                  <h2 className="font-serif text-3xl sm:text-5xl text-obsidian leading-tight">
                    {group.title}
                  </h2>
                  {group.subtitle && (
                    <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed">
                      {group.subtitle}
                    </p>
                  )}
                  {group.note && (
                    <p className="inline-block border border-bronze/40 bg-stone/50 px-3.5 py-1.5 text-xs uppercase tracking-[0.18em] text-obsidian font-medium">
                      {group.note}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-5">
                  <div className="aspect-[16/10] relative overflow-hidden border border-hairline bg-stone">
                    <Image
                      src={group.featuredImage.src}
                      alt={group.featuredImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      style={{
                        objectPosition: group.featuredImage.objectPosition ?? "50% 20%",
                      }}
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div
                className={`grid gap-6 ${
                  group.packages.length === 3
                    ? "md:grid-cols-2 lg:grid-cols-3"
                    : "md:grid-cols-2"
                }`}
              >
                {group.packages.map((pkg) => (
                  <PortraitRateCard key={pkg.id} pkg={pkg} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Section G: Additional Services & Extras */}
      <section
        id="portrait-extras"
        className="py-16 sm:py-24 border-t border-hairline bg-stone/35 scroll-mt-36"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ExtrasPriceList
            eyebrow="Section G · Portrait Add-Ons"
            title="Additional Services & Extras"
            description="Enhance your portrait session with extra looks, additional coverage, fine-art frames, or a consultation call."
            extras={PORTRAIT_EXTRAS}
          />
        </div>
      </section>

      {/* Portrait CTA */}
      <section className="theme-fixed-dark py-16 sm:py-20 bg-obsidian text-ivory border-t border-ivory/10">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-bronze-light font-medium">
            Portrait Sessions
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-ivory leading-tight">
            BOOK A SESSION NOW!
          </h2>
          <p className="text-sm sm:text-base text-ivory/80 max-w-xl mx-auto leading-relaxed">
            Reserve your preferred studio or on-location slot, or message our studio on WhatsApp
            to discuss your session details and availability.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-3">
            <Link
              href="/booking?service=Portrait%20Photography"
              className="inline-flex items-center justify-center bg-ivory text-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors"
            >
              Book Your Portrait Session
            </Link>
            <a
              href={buildServiceEnquiryUrl("Portrait Photography")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 border border-ivory/35 text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:border-ivory hover:bg-ivory/10 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </section>

      <SocialSection />
    </>
  );
}
