import type { Metadata } from "next";
import { Globe, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";
import { SITE_CONFIG } from "@/config/site";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with SNAT Photography in Accra, Ghana. Available to travel across Ghana and internationally. Reach us via WhatsApp, phone, or our enquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-14 sm:pt-40 sm:pb-16 border-b border-hairline bg-stone/35">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-5 animate-fade-in">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              Contact SNAT Photography
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-obsidian leading-[1.04]">
              Get in Touch.
            </h1>
            <p className="text-sm sm:text-lg text-muted leading-relaxed">
              Tell us a little about your event, session, or idea, and we&apos;ll get back to
              you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-7 border border-hairline bg-stone/25 p-5 sm:p-10">
              <ContactForm />
            </div>

            {/* Studio Contact Details */}
            <aside className="lg:col-span-5 space-y-8">
              <div className="border border-hairline bg-stone/40 p-7 sm:p-8 space-y-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-bronze font-semibold">
                    Studio &amp; Direct Lines
                  </p>
                  <h2 className="font-serif text-3xl text-obsidian mt-1">
                    {SITE_CONFIG.brandName}
                  </h2>
                </div>

                <dl className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <WhatsAppIcon
                      className="w-4 h-4 text-bronze shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-muted">
                        WhatsApp
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={buildServiceEnquiryUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block py-2.5 text-obsidian font-medium hover:text-bronze transition-colors"
                        >
                          {SITE_CONFIG.contact.whatsappLocal}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-bronze shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-muted">
                        Phone
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`tel:${SITE_CONFIG.contact.phoneInternational}`}
                          className="inline-block py-2.5 text-obsidian font-medium hover:text-bronze transition-colors"
                        >
                          {SITE_CONFIG.contact.phoneLocal}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="w-4 h-4 text-bronze shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-muted">
                        Location
                      </dt>
                      <dd className="mt-0.5 text-obsidian font-medium">
                        {SITE_CONFIG.location}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Globe className="w-4 h-4 text-bronze shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-muted">
                        Travel Availability
                      </dt>
                      <dd className="mt-0.5 text-obsidian/85">
                        Available to travel. Across Ghana and international destinations.
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="border border-hairline bg-ivory p-7 sm:p-8 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.26em] text-bronze font-semibold">
                  Follow {SITE_CONFIG.socialHandle}
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  Connect with SNAT Photography across Instagram, Facebook, TikTok, and
                  YouTube.
                </p>
                <SocialLinks variant="dark" showHandles />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
