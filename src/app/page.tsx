import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Quote } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SocialSection } from "@/components/SocialSection";
import { SITE_CONFIG } from "@/config/site";
import { SERVICES } from "@/data/services";
import { TESTIMONIALS } from "@/data/testimonials";
import { getGalleryImages, getOfficialPackageImages } from "@/lib/media";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const weddings = getGalleryImages("weddings");
  const portraits = getGalleryImages("portraits");
  const events = getGalleryImages("events");
  const officialPackages = getOfficialPackageImages();

  const heroImage =
    weddings.find((item) => item.aspectRatio === "landscape") ??
    weddings[0] ??
    portraits[0] ??
    events[0];
  const featuredWeddingMain =
    weddings.find((item) => item.id === "wedding-4732") ??
    weddings.find((item) => item.aspectRatio === "landscape" && item.id !== heroImage?.id) ??
    weddings[0];
  const featuredWeddingSide = weddings
    .filter((item) => item.id !== featuredWeddingMain?.id && item.id !== heroImage?.id)
    .slice(0, 2);

  return (
    <>
      {/* 1. Cinematic Hero */}
      <section className="relative min-h-[88svh] sm:min-h-[92vh] flex items-end bg-obsidian text-ivory overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[28%_22%] sm:object-[50%_22%] scale-[1.01]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/60 to-obsidian/35 sm:from-obsidian/90 sm:via-obsidian/45 sm:to-obsidian/30"
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 pt-28 sm:pt-36 pb-12 sm:pb-24">
          <div className="max-w-3xl space-y-6 animate-fade-in">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.3em] text-ivory/90 sm:text-bronze-light font-medium">
              Accra, Ghana · Available Worldwide · Over 10 Years
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.03] text-ivory">
              Capturing Real Emotion &amp;{" "}
              <span className="italic font-normal text-stone">
                Effortless Elegance.
              </span>
            </h1>
            <p className="text-sm sm:text-lg text-ivory/85 max-w-2xl leading-relaxed">
              SNAT Photography is the studio of{" "}
              <span className="text-ivory font-medium">{SITE_CONFIG.founder}</span>—crafting
              timeless wedding, editorial portrait, and event imagery across Ghana and
              international destinations.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-3.5">
              <Link
                href="/gallery"
                className="text-center bg-ivory text-obsidian px-7 py-4 sm:py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors"
              >
                View Gallery
              </Link>
              <Link
                href="/services"
                className="text-center border border-ivory/50 text-ivory px-7 py-4 sm:py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-ivory hover:text-obsidian transition-colors"
              >
                Explore Packages
              </Link>
              <Link
                href="/booking"
                className="text-center bg-bronze text-ivory px-7 py-4 sm:py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-bronze-light transition-colors"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Introduction */}
      <section className="py-20 sm:py-28 border-b border-hairline bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                SNAT Photography
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-obsidian leading-[1.08]">
                Visual storytelling rooted in natural light, quiet details, and truth.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                With over a decade behind the lens, we document weddings, intimate
                portraits, and milestone events with a clean, unforced approach—creating
                photographs that feel just as alive decades from now.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-1 text-xs uppercase tracking-[0.18em] text-obsidian">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 py-3 lg:py-0 editorial-link font-medium"
                >
                  <span>Meet Shadrack</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <span className="inline-flex items-center gap-2 text-muted">
                  <Globe className="w-3.5 h-3.5 text-bronze" aria-hidden="true" />
                  <span>Ghana &amp; International</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Weddings */}
      <section className="py-20 sm:py-28 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-hairline pb-6">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                01 / Featured Weddings
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-obsidian">
                Weddings &amp; Traditional Engagements
              </h2>
            </div>
            <Link
              href="/gallery?category=weddings"
              className="inline-flex items-center gap-2 py-3 lg:py-0 text-xs uppercase tracking-[0.2em] text-obsidian hover:text-bronze transition-colors editorial-link self-start sm:self-auto"
            >
              <span>Explore Wedding Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            {featuredWeddingMain && (
              <Link
                href="/gallery?category=weddings"
                className="md:col-span-7 group relative overflow-hidden bg-stone border border-hairline/70 flex flex-col justify-between"
              >
                <div className="aspect-[16/11] relative overflow-hidden">
                  <Image
                    src={featuredWeddingMain.src}
                    alt={featuredWeddingMain.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 58vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex items-center justify-between bg-ivory border-t border-hairline">
                  <div>
                    <p className="font-serif text-2xl text-obsidian">
                      {featuredWeddingMain.title}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {featuredWeddingMain.location}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-bronze transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            )}

            <div className="md:col-span-5 grid gap-6 sm:grid-cols-2 md:grid-cols-1">
              {featuredWeddingSide.map((item) => (
                <Link
                  key={item.id}
                  href="/gallery?category=weddings"
                  className="group relative overflow-hidden bg-stone border border-hairline/70 flex flex-col"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between bg-ivory border-t border-hairline">
                    <div>
                      <p className="font-serif text-xl text-obsidian">{item.title}</p>
                      <p className="text-xs text-muted">{item.location}</p>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-bronze transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Portraits */}
      <section className="py-20 sm:py-28 bg-stone/45 border-y border-hairline">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                02 / Featured Portraits
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-obsidian leading-[1.08]">
                Luminous, Unforced Portraiture
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Whether an intimate coastal couple session, studio portrait, or personal
                brand study, every frame is guided by natural expression and sculpted light.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/gallery?category=portraits"
                  className="bg-obsidian text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
                >
                  View Portraits
                </Link>
                <Link
                  href="/booking?service=Portrait+Photography"
                  className="border border-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-obsidian hover:bg-obsidian hover:text-ivory transition-colors"
                >
                  Book a Session
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              {portraits[0] && (
                <Link
                  href="/gallery?category=portraits"
                  className="block group overflow-hidden border border-hairline bg-ivory"
                >
                  <div className="aspect-[4/3] sm:aspect-[3/2] relative overflow-hidden">
                    <Image
                      src={portraits[0].src}
                      alt={portraits[0].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="px-5 py-4 flex items-center justify-between border-t border-hairline">
                    <div>
                      <p className="font-serif text-2xl text-obsidian">{portraits[0].title}</p>
                      <p className="text-xs text-muted mt-0.5">{portraits[0].location}</p>
                    </div>
                    <span className="text-xs uppercase tracking-[0.18em] text-bronze">
                      Portrait Series
                    </span>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Events */}
      <section className="py-20 sm:py-28 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-hairline pb-6">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                03 / Featured Events
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-obsidian">
                Galas, Summits &amp; Celebrations
              </h2>
            </div>
            <Link
              href="/gallery?category=events"
              className="inline-flex items-center gap-2 py-3 lg:py-0 text-xs uppercase tracking-[0.2em] text-obsidian hover:text-bronze transition-colors editorial-link self-start sm:self-auto"
            >
              <span>Explore Event Gallery</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {events.slice(0, 2).map((item) => (
              <Link
                key={item.id}
                href="/gallery?category=events"
                className="group overflow-hidden border border-hairline bg-stone/30 flex flex-col"
              >
                <div className="aspect-[3/2] relative overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex items-center justify-between bg-ivory border-t border-hairline">
                  <div>
                    <p className="font-serif text-2xl text-obsidian">{item.title}</p>
                    <p className="text-xs text-muted mt-0.5">{item.location}</p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-bronze transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Photography Packages */}
      <section className="py-20 sm:py-28 bg-obsidian text-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-ivory/15 pb-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.28em] text-bronze-light font-medium">
                Services &amp; Official Packages
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-ivory">
                Tailored Coverage Across Three Disciplines
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-ivory text-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors self-start lg:self-auto"
            >
              <span>Explore Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {SERVICES.map((service) => {
              const sheetCount = officialPackages[service.id].length;
              const previewSheet = officialPackages[service.id][0];

              return (
                <article
                  key={service.id}
                  className="border border-ivory/15 bg-charcoal/50 p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-bronze-light">
                      {service.subtitle}
                    </p>
                    <h3 className="font-serif text-3xl text-ivory">{service.title}</h3>
                    <p className="text-sm text-ivory/75 leading-relaxed">
                      {service.introduction}
                    </p>

                    {previewSheet ? (
                      <div className="border border-ivory/15 bg-obsidian/60 p-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={previewSheet.src}
                          alt={previewSheet.alt}
                          className="w-full h-48 object-contain"
                        />
                        <p className="text-[11px] text-ivory/65 text-center pt-2">
                          {sheetCount} official package sheet{sheetCount > 1 ? "s" : ""} available
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-ivory/60 border-t border-ivory/10 pt-4">
                        Official rate cards are displayed on our Services &amp; Packages
                        page and available directly on WhatsApp.
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2.5 pt-2">
                    <Link
                      href={`/services#${service.slug}`}
                      className="text-center border border-ivory/35 text-ivory py-3 px-4 text-xs uppercase tracking-[0.18em] hover:bg-ivory hover:text-obsidian transition-colors"
                    >
                      Explore Packages
                    </Link>
                    <Link
                      href={`/booking?service=${encodeURIComponent(service.bookingServiceValue)}`}
                      className="text-center bg-bronze text-ivory py-3 px-4 text-xs uppercase tracking-[0.18em] hover:bg-bronze-light transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Client Testimonials */}
      <section className="py-20 sm:py-28 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              Client Words
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-obsidian">
              Trusted by Couples, Creatives &amp; Brands
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="border border-hairline bg-stone/35 p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <Quote className="w-5 h-5 text-bronze" aria-hidden="true" />
                  <p className="font-serif text-xl sm:text-2xl text-obsidian leading-snug">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="pt-4 border-t border-hairline">
                  <p className="text-sm font-medium text-obsidian">{item.author}</p>
                  <p className="text-xs text-muted mt-0.5">{item.context}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Social Media & Final Booking CTA */}
      <SocialSection />

      <section className="py-20 sm:py-24 bg-ivory border-t border-hairline">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
            Reserve Your Date
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-obsidian leading-[1.08]">
            Ready to tell your story with clarity and elegance?
          </h2>
          <p className="text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
            Based in Accra, Ghana and available to travel across Ghana and internationally.
            Reach out today to discuss your wedding, portrait session, or upcoming event.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/booking"
              className="bg-obsidian text-ivory px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors"
            >
              Book Now
            </Link>
            <a
              href={buildServiceEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-obsidian text-obsidian px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-obsidian hover:text-ivory transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
