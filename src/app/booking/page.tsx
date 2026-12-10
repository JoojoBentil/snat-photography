import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Globe, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BookingForm } from "@/components/BookingForm";
import { SITE_CONFIG } from "@/config/site";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Booking",
  description:
    "Request a photography booking with SNAT Photography in Accra, Ghana or internationally. Direct WhatsApp booking integration for weddings, portraits, and events.",
};

interface BookingPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const params = await searchParams;
  const initialService = params.service ?? "";

  return (
    <>
      <section className="pt-32 pb-14 sm:pt-40 sm:pb-16 border-b border-hairline bg-stone/35">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-5 animate-fade-in">
            <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
              Reservations &amp; Availability
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-obsidian leading-[1.04]">
              Book Your Session or Event.
            </h1>
            <p className="text-sm sm:text-lg text-muted leading-relaxed">
              Share your event details, preferred date, and service selection below. Once
              you submit, WhatsApp opens with your full booking brief ready to send
              directly to our studio.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Form Column */}
            <div className="lg:col-span-8 border border-hairline bg-stone/25 p-5 sm:p-10">
              <BookingForm initialService={initialService} />
            </div>

            {/* Sidebar Details */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="border border-hairline bg-stone/40 p-7 space-y-5">
                <p className="text-[11px] uppercase tracking-[0.26em] text-bronze font-semibold">
                  Booking Information
                </p>
                <div className="space-y-4 text-sm text-obsidian/85">
                  <div className="flex items-start gap-3">
                    <CalendarCheck
                      className="w-4 h-4 text-bronze shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <p className="leading-relaxed">
                      Submitting this form prepares your request in WhatsApp. Your date is
                      formally reserved only after availability is confirmed by our team.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="w-4 h-4 text-bronze shrink-0 mt-1" aria-hidden="true" />
                    <p className="leading-relaxed">
                      Based in {SITE_CONFIG.location}. {SITE_CONFIG.travelNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="theme-fixed-dark border border-hairline bg-obsidian text-ivory p-7 space-y-5">
                <p className="text-[11px] uppercase tracking-[0.26em] text-bronze-light font-semibold">
                  Direct Assistance
                </p>
                <p className="text-sm text-ivory/80 leading-relaxed">
                  Have a multi-day celebration or want to check official package sheets
                  before submitting?
                </p>
                <div className="space-y-3 text-sm">
                  <a
                    href={buildServiceEnquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 py-2.5 text-ivory hover:text-bronze-light transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-bronze-light" aria-hidden="true" />
                    <span>WhatsApp: {SITE_CONFIG.contact.whatsappLocal}</span>
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phoneInternational}`}
                    className="flex items-center gap-2.5 py-2.5 text-ivory hover:text-bronze-light transition-colors"
                  >
                    <Phone className="w-4 h-4 text-bronze-light" aria-hidden="true" />
                    <span>Phone: {SITE_CONFIG.contact.phoneLocal}</span>
                  </a>
                </div>
                <div className="pt-2 border-t border-ivory/15">
                  <Link
                    href="/services"
                    className="inline-block py-3 text-xs uppercase tracking-[0.2em] text-ivory/90 underline underline-offset-4 hover:text-bronze-light"
                  >
                    Review Official Package Sheets
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
