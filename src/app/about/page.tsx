import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Camera, Globe, Sparkles } from "lucide-react";
import { SocialSection } from "@/components/SocialSection";
import { SITE_CONFIG } from "@/config/site";
import { getFounderPortrait, getGalleryImages } from "@/lib/media";

export const metadata: Metadata = {
  title: "About Us | Meet Shadrack Nii Armah Tagoe",
  description:
    "Meet Shadrack Nii Armah Tagoe, founder of SNAT Photography in Accra, Ghana—wedding, portrait, and event photographer with over 10 years of experience.",
};

export const dynamic = "force-dynamic";

export default function AboutPage() {
  const founderPortrait = getFounderPortrait();
  const gallery = getGalleryImages();
  const featuredWork = gallery.slice(0, 3);

  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20 border-b border-hairline bg-stone/35">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-5 animate-fade-in">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              About SNAT Photography
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-obsidian leading-[1.04]">
              Meet the face behind the brand.
            </h1>
            <p className="text-sm sm:text-lg text-muted leading-relaxed">
              {SITE_CONFIG.founder} — Wedding, Portrait &amp; Event Photographer based in{" "}
              {SITE_CONFIG.location}. {SITE_CONFIG.travelNote}
            </p>
          </div>
        </div>
      </section>

      {/* Main Biography Layout */}
      <section className="py-20 sm:py-28 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Portrait / Identity Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              {founderPortrait ? (
                <div className="border border-hairline bg-stone overflow-hidden">
                  <div className="aspect-[4/5] relative">
                    <Image
                      src={founderPortrait}
                      alt={`${SITE_CONFIG.founder}, Founder & Creative Director of ${SITE_CONFIG.brandName}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-5 bg-ivory border-t border-hairline">
                    <p className="font-serif text-2xl text-obsidian">{SITE_CONFIG.founder}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-bronze mt-1">
                      Founder &amp; Creative Director · {SITE_CONFIG.brandName}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="theme-fixed-dark border border-hairline bg-obsidian text-ivory p-8 sm:p-10 space-y-8">
                  <div className="flex items-center justify-between border-b border-ivory/15 pb-6">
                    <span className="text-[11px] uppercase tracking-[0.26em] text-bronze-light">
                      Founder Profile
                    </span>
                    <Camera className="w-5 h-5 text-bronze-light" aria-hidden="true" />
                  </div>

                  <div className="space-y-3 py-4">
                    <p className="font-serif text-4xl sm:text-5xl leading-[1.08] text-ivory">
                      {SITE_CONFIG.founder}
                    </p>
                    <p className="text-xs uppercase tracking-[0.22em] text-bronze-light">
                      Founder &amp; Creative Director · {SITE_CONFIG.brandName}
                    </p>
                  </div>

                  {featuredWork[0] && (
                    <div className="border border-ivory/15 overflow-hidden">
                      <div className="aspect-[16/10] relative">
                        <Image
                          src={featuredWork[0].src}
                          alt={featuredWork[0].alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover object-[50%_20%]"
                        />
                      </div>
                      <p className="px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-ivory/70 bg-charcoal">
                        Signature Editorial Frame · Accra, Ghana
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-ivory/15 text-xs">
                    <div>
                      <p className="text-ivory/55 uppercase tracking-[0.18em]">Experience</p>
                      <p className="text-ivory font-medium mt-1">Over 10 Years</p>
                    </div>
                    <div>
                      <p className="text-ivory/55 uppercase tracking-[0.18em]">Base</p>
                      <p className="text-ivory font-medium mt-1">{SITE_CONFIG.location}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Credentials */}
              <div className="grid grid-cols-3 gap-3 border border-hairline bg-stone/40 p-5 text-center">
                <div className="space-y-1">
                  <Award className="w-4 h-4 text-bronze mx-auto" aria-hidden="true" />
                  <p className="font-serif text-xl text-obsidian">10+ Yrs</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    Experience
                  </p>
                </div>
                <div className="space-y-1 border-x border-hairline px-2">
                  <Globe className="w-4 h-4 text-bronze mx-auto" aria-hidden="true" />
                  <p className="font-serif text-xl text-obsidian">Global</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    Ready to Travel
                  </p>
                </div>
                <div className="space-y-1">
                  <Sparkles className="w-4 h-4 text-bronze mx-auto" aria-hidden="true" />
                  <p className="font-serif text-xl text-obsidian">Mentor</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    {SITE_CONFIG.socialHandle}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Story Column */}
            <div className="lg:col-span-7 space-y-14">
              {/* Who I Am */}
              <article className="space-y-5 border-b border-hairline pb-12">
                <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                  01 / Who I Am
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-obsidian">
                  Preserving Truth &amp; Connection
                </h2>
                <div className="space-y-4 text-base text-obsidian/85 leading-relaxed">
                  <p>
                    I&apos;m Shadrack Nii Armah Tagoe, a wedding, portrait and event
                    photographer based in Ghana with over 10 years&apos; experience and
                    founder of SNAT Photography.
                  </p>
                  <p>
                    My focus is on capturing real emotion and effortless elegance through a
                    clean, modern approach.
                  </p>
                  <p>
                    Photography, for me, is more than images—it&apos;s a way of preserving
                    truth and connection.
                  </p>
                </div>
              </article>

              {/* My Philosophy */}
              <article className="space-y-5 border-b border-hairline pb-12">
                <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                  02 / My Philosophy
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-obsidian">
                  Natural, Unforced &amp; Full of Meaning
                </h2>
                <div className="space-y-4 text-base text-obsidian/85 leading-relaxed">
                  <p>
                    I believe every moment deserves to be seen as it is—natural, unforced,
                    and full of meaning.
                  </p>
                  <p>
                    I pay attention to the quiet details: laughter, glances, and gestures
                    that often go unnoticed.
                  </p>
                  <p>
                    Each photograph is crafted with care, guided by natural light and
                    refined editing that brings out genuine emotion.
                  </p>
                </div>
              </article>

              {/* What I Do */}
              <article className="space-y-5">
                <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
                  03 / What I Do
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-obsidian">
                  Craft, Storytelling &amp; Mentorship
                </h2>
                <div className="space-y-4 text-base text-obsidian/85 leading-relaxed">
                  <p>
                    I&apos;ve had the privilege of documenting weddings and portraits across
                    Ghana and beyond, working with couples and brands who value
                    authenticity and simplicity.
                  </p>
                  <p>
                    Beyond photography, I mentor upcoming creatives—teaching lighting,
                    composition, and the art of building a consistent, elevated style
                    through my YouTube and mentorship programs.
                  </p>
                  <p className="font-serif text-2xl text-obsidian italic pt-2">
                    My goal is to create visuals that last—images that still feel alive
                    years from now.
                  </p>
                </div>

                <div className="pt-6 flex flex-wrap gap-3.5">
                  <Link
                    href="/gallery"
                    className="bg-obsidian text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
                  >
                    View Portfolio
                  </Link>
                  <Link
                    href="/services"
                    className="border border-obsidian text-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-obsidian hover:text-ivory transition-colors"
                  >
                    Explore Packages
                  </Link>
                  <Link
                    href="/booking"
                    className="bg-bronze text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-bronze-light transition-colors"
                  >
                    Book a Session
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Editorial Works Strip */}
      {featuredWork.length > 0 && (
        <section className="py-16 sm:py-20 border-t border-hairline bg-stone/35">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-bronze">
                  Selected Frames
                </p>
                <h2 className="font-serif text-3xl text-obsidian mt-1">
                  Through the Lens of SNAT
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-block py-3 text-xs uppercase tracking-[0.2em] text-obsidian editorial-link"
              >
                Full Gallery
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {featuredWork.map((photo) => (
                <Link
                  key={photo.id}
                  href={`/gallery?category=${photo.category}`}
                  className="group overflow-hidden border border-hairline bg-ivory"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-bronze">
                      {photo.category}
                    </p>
                    <p className="font-serif text-xl text-obsidian mt-0.5">{photo.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SocialSection />
    </>
  );
}
