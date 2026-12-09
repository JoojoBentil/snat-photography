import { SocialLinks } from "@/components/SocialLinks";
import { SITE_CONFIG } from "@/config/site";

export function SocialSection() {
  return (
    <section className="border-t border-hairline bg-stone/50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              Follow the Journal
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-obsidian leading-[1.1]">
              Behind the lens &amp; recent stories{" "}
              <span className="italic text-bronze">{SITE_CONFIG.socialHandle}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed">
              Explore recent wedding celebrations, portrait studies, lighting breakdowns, and
              creative mentorship across Instagram, Facebook, TikTok, and YouTube.
            </p>
          </div>

          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <SocialLinks variant="dark" showHandles />
          </div>
        </div>
      </div>
    </section>
  );
}
