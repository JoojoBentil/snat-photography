import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Film, Info, Video } from "lucide-react";
import {
  ExtrasPriceList,
  RateCardNavigation,
  WeddingRateCard,
} from "@/components/RateCardComponents";
import { SocialSection } from "@/components/SocialSection";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  FULL_VIDEO_COVERAGE_PACKAGES,
  PHOTO_VIDEO_COMBO_PACKAGES,
  WEDDING_EXTRAS,
  WEDDING_FILM_INTRO_PARAGRAPHS,
  WEDDING_FILM_PACKAGES,
  WEDDING_FILM_SHOWCASE_IMAGE,
  WEDDING_PHOTOGRAPHY_COLLECTIONS,
  WEDDING_POLICIES,
  WEDDING_VIDEO_VS_FILM,
} from "@/data/rates";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Wedding Photography, Film & Video Rates",
  description:
    "Official SNAT Photography wedding rate card: Traditional & White Wedding packages, Kings, Ohemaa, Queens, Royals, Photography & Video combos, Wedding Films, Full Video Coverage, and Extras.",
};

export default function WeddingRatesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-14 sm:pt-40 sm:pb-16 border-b border-hairline bg-stone/35">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-5 animate-fade-in">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              Official Rate Card · Weddings
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-obsidian leading-[1.04]">
              Wedding Photography, Film &amp; Video Packages
            </h1>
            <p className="text-sm sm:text-lg text-muted leading-relaxed">
              Explore our official collections for Traditional Engagements, White Weddings,
              Same-Day and Separate-Day celebrations, Photography &amp; Video Combos, Cinematic
              Wedding Films, Full Video Coverage, and Wedding Extras.
            </p>
          </div>
        </div>
      </section>

      <RateCardNavigation activeSection="weddings" />

      {/* Section 2: Wedding Photography Packages */}
      <div id="wedding-photography" className="divide-y divide-hairline bg-ivory scroll-mt-36">
        {WEDDING_PHOTOGRAPHY_COLLECTIONS.map((collection) => (
          <section key={collection.id} id={collection.id} className="py-16 sm:py-24 scroll-mt-36">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-10">
              <div className="max-w-3xl space-y-3">
                <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                  Collection {collection.code} · Wedding Photography
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-obsidian leading-tight">
                  {collection.title}
                </h2>
                {collection.subtitle && (
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {collection.subtitle}
                  </p>
                )}
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                {collection.packages.map((pkg) => (
                  <WeddingRateCard key={pkg.id} pkg={pkg} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Section 3: Photography & Video Combo Packages */}
      <section
        id="photo-video-combo"
        className="py-16 sm:py-24 border-t border-hairline bg-stone/35 scroll-mt-36"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              Combined Coverage · Photography + Videography
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-obsidian leading-tight">
              Photography &amp; Video Combo Packages
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Unified photography and videography teams working seamlessly together to document
              both still frames and motion across your wedding celebration.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {PHOTO_VIDEO_COMBO_PACKAGES.map((pkg) => (
              <WeddingRateCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Wedding Film Packages */}
      <section
        id="wedding-films"
        className="py-16 sm:py-24 border-t border-hairline bg-ivory scroll-mt-36"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                Cinematic Storytelling
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-obsidian leading-tight">
                Wedding Film Packages
              </h2>
              <div className="space-y-3.5 text-sm sm:text-base text-muted leading-relaxed">
                {WEDDING_FILM_INTRO_PARAGRAPHS.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-2">
                <a
                  href={buildServiceEnquiryUrl("Wedding Film Sample & Packages")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-obsidian px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-obsidian hover:bg-obsidian hover:text-ivory transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Request Wedding Film Sample on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="theme-fixed-dark relative aspect-[16/10] overflow-hidden border border-hairline bg-obsidian">
                <Image
                  src={WEDDING_FILM_SHOWCASE_IMAGE.src}
                  alt={WEDDING_FILM_SHOWCASE_IMAGE.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[50%_20%] opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent flex items-end p-6">
                  <div className="space-y-1 text-ivory">
                    <p className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-bronze-light">
                      <Film className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>SNAT Wedding Films</span>
                    </p>
                    <p className="font-serif text-2xl">
                      Emotion, sound design &amp; timeless wedding storytelling
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {WEDDING_FILM_PACKAGES.map((pkg) => (
              <WeddingRateCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Full Video Coverage */}
      <section
        id="full-video-coverage"
        className="py-16 sm:py-24 border-t border-hairline bg-stone/35 scroll-mt-36"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              Complete Documentary Video
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-obsidian leading-tight">
              Full Video Coverage
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Comprehensive two-videographer coverage capturing every key moment from dress-up
              through the reception.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {FULL_VIDEO_COVERAGE_PACKAGES.map((pkg) => (
              <WeddingRateCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Educational Content — Wedding Video vs Wedding Film */}
      <section className="py-16 sm:py-24 border-t border-hairline bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              Choosing Your Coverage
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-obsidian leading-tight">
              {WEDDING_VIDEO_VS_FILM.heading}
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <article className="border border-hairline bg-stone/35 p-7 sm:p-10 space-y-5">
              <div className="flex items-center gap-3 border-b border-hairline pb-4">
                <Video className="w-5 h-5 text-bronze shrink-0" aria-hidden="true" />
                <h3 className="font-serif text-2xl sm:text-3xl text-obsidian">
                  {WEDDING_VIDEO_VS_FILM.weddingVideo.title}
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-obsidian/85 leading-relaxed">
                {WEDDING_VIDEO_VS_FILM.weddingVideo.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>

            <article className="border border-hairline bg-stone/35 p-7 sm:p-10 space-y-5">
              <div className="flex items-center gap-3 border-b border-hairline pb-4">
                <Film className="w-5 h-5 text-bronze shrink-0" aria-hidden="true" />
                <h3 className="font-serif text-2xl sm:text-3xl text-obsidian">
                  {WEDDING_VIDEO_VS_FILM.weddingFilm.title}
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-obsidian/85 leading-relaxed">
                {WEDDING_VIDEO_VS_FILM.weddingFilm.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 7: Wedding Extras */}
      <section
        id="wedding-extras"
        className="py-16 sm:py-24 border-t border-hairline bg-stone/35 scroll-mt-36"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ExtrasPriceList
            eyebrow="Optional Enhancements"
            title="Wedding Photography & Videography Extras"
            description="Customise your wedding coverage with pre-wedding shoots, extra photographers, reels, photobooks, frames, drone coverage, or express delivery."
            extras={WEDDING_EXTRAS}
          />
        </div>
      </section>

      {/* Section 8: Important Information */}
      <section className="py-16 sm:py-20 border-t border-hairline bg-ivory">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <div className="border border-bronze/50 bg-stone/40 p-7 sm:p-10 space-y-6">
            <div className="flex items-center gap-3 border-b border-hairline pb-4">
              <Info className="w-5 h-5 text-bronze shrink-0" aria-hidden="true" />
              <h2 className="font-serif text-2xl sm:text-4xl text-obsidian">
                Important Information
              </h2>
            </div>
            <ul className="space-y-4 text-base sm:text-lg text-obsidian/90 leading-relaxed">
              {WEDDING_POLICIES.map((policy) => (
                <li key={policy} className="flex items-start gap-3">
                  <span
                    className="mt-2.5 w-1.5 h-1.5 rounded-full bg-bronze shrink-0"
                    aria-hidden="true"
                  />
                  <span>{policy}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="theme-fixed-dark py-16 sm:py-20 bg-obsidian text-ivory border-t border-ivory/10">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-bronze-light font-medium">
            Wedding Enquiries
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-ivory leading-tight">
            Planning your wedding celebration?
          </h2>
          <p className="text-sm sm:text-base text-ivory/80 max-w-xl mx-auto leading-relaxed">
            Share your wedding date, location, and preferred package so our team can confirm
            availability and guide you through booking.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-3">
            <Link
              href="/booking?service=Wedding%20Photography"
              className="inline-flex items-center justify-center bg-ivory text-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors"
            >
              Book Your Wedding
            </Link>
            <a
              href={buildServiceEnquiryUrl("Wedding Photography & Film Packages")}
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
