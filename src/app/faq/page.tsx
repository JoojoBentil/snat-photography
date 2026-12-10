import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SocialSection } from "@/components/SocialSection";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { FAQ_CATEGORIES } from "@/data/faq";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about booking weddings, portraits, and event photography with SNAT Photography in Accra, Ghana and internationally.",
};

export default function FaqPage() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_CATEGORIES.flatMap((category) =>
      category.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      }))
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />

      {/* Page Header */}
      <section className="pt-32 pb-14 sm:pt-40 sm:pb-16 border-b border-hairline bg-stone/35">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 text-center space-y-5 animate-fade-in">
          <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
            Client Guide
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-obsidian leading-[1.04]">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
            Everything you need to know before booking your photography experience with SNAT
            Photography.
          </p>
        </div>
      </section>

      {/* Accordion Sections */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <FaqAccordion categories={FAQ_CATEGORIES} />
        </div>
      </section>

      {/* Final Call-to-Action */}
      <section className="theme-fixed-dark py-16 sm:py-20 bg-obsidian text-ivory border-t border-ivory/10">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-bronze-light font-medium">
            Personal Assistance
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-ivory leading-tight">
            Still have questions?
          </h2>
          <p className="text-sm sm:text-base text-ivory/80 max-w-xl mx-auto leading-relaxed">
            Let us help you plan your perfect photography experience.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-3">
            <a
              href={buildServiceEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 border border-ivory/35 text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.2em] hover:border-ivory hover:bg-ivory/10 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
            <Link
              href="/booking"
              className="inline-flex items-center justify-center bg-ivory text-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>

      <SocialSection />
    </>
  );
}
