import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BrandLogo } from "@/components/BrandLogo";
import { SocialLinks } from "@/components/SocialLinks";
import { SITE_CONFIG } from "@/config/site";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="theme-fixed-dark bg-obsidian text-ivory border-t border-ivory/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" />
            <p className="text-sm text-ivory/75 leading-relaxed max-w-sm">
              Founded by {SITE_CONFIG.founder}, SNAT Photography brings over 10 years of
              experience capturing real emotion and effortless elegance across weddings,
              portraits, and events.
            </p>
            <div className="flex items-start gap-2.5 text-xs text-ivory/70">
              <MapPin className="w-4 h-4 text-bronze-light shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {SITE_CONFIG.location}. {SITE_CONFIG.travelNote}
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.26em] text-bronze-light font-semibold">
              Explore
            </h3>
            <ul className="space-y-0 lg:space-y-1.5 text-sm text-ivory/80">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-2.5 lg:py-1 hover:text-ivory transition-colors editorial-link"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Contact Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <h3 className="font-sans text-[11px] uppercase tracking-[0.26em] text-bronze-light font-semibold">
                Direct Enquiries
              </h3>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 text-sm">
                <a
                  href={buildServiceEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-ivory/90 hover:text-ivory border border-ivory/20 px-4 py-3.5 sm:py-2.5 hover:border-bronze-light transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-bronze-light" aria-hidden="true" />
                  <span>WhatsApp: {SITE_CONFIG.contact.whatsappLocal}</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneInternational}`}
                  className="inline-flex items-center gap-2.5 text-ivory/90 hover:text-ivory border border-ivory/20 px-4 py-3.5 sm:py-2.5 hover:border-bronze-light transition-colors"
                >
                  <Phone className="w-4 h-4 text-bronze-light" aria-hidden="true" />
                  <span>Phone: {SITE_CONFIG.contact.phoneLocal}</span>
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.26em] text-bronze-light font-semibold">
                Social ({SITE_CONFIG.socialHandle})
              </p>
              <SocialLinks variant="light" showHandles={false} />
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/55">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <a
            href="mailto:bentilowususamuel@gmail.com"
            className="hover:text-ivory transition-colors"
          >
            Created by JBen IT Consultant
          </a>
          <p>{SITE_CONFIG.displayDomain}</p>
        </div>
      </div>
    </footer>
  );
}
