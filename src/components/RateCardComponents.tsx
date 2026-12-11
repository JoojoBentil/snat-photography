import Image from "next/image";
import Link from "next/link";
import { Camera, Check, Clock, Film, Sparkles, Users } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { EventRatePackage, RateExtra, RatePackage } from "@/data/rates";
import { buildPackageEnquiryUrl } from "@/lib/whatsapp";

interface RateCardNavigationProps {
  activeSection: "portraits" | "weddings" | "events";
}

export function RateCardNavigation({ activeSection }: RateCardNavigationProps) {
  const extrasHref =
    activeSection === "portraits" ? "#portrait-extras" : "/rates/weddings#wedding-extras";

  const items = [
    {
      label: "Portrait Rates",
      href: "/rates/portraits",
      isActive: activeSection === "portraits",
    },
    {
      label: "Wedding Photography",
      href: "/rates/weddings#wedding-photography",
      isActive: activeSection === "weddings",
    },
    {
      label: "Photography & Video",
      href: "/rates/weddings#photo-video-combo",
      isActive: false,
    },
    {
      label: "Wedding Films",
      href: "/rates/weddings#wedding-films",
      isActive: false,
    },
    {
      label: "Full Video Coverage",
      href: "/rates/weddings#full-video-coverage",
      isActive: false,
    },
    {
      label: "Event Rates",
      href: "/rates/events",
      isActive: activeSection === "events",
    },
    {
      label: "Extras",
      href: extrasHref,
      isActive: false,
    },
  ];

  return (
    <nav
      aria-label="Rate card categories"
      className="border-b border-hairline bg-ivory/95 backdrop-blur-sm sticky top-16 sm:top-20 z-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="no-scrollbar flex items-center gap-2 sm:gap-3 overflow-x-auto py-3.5">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`shrink-0 px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                item.isActive
                  ? "bg-obsidian text-ivory border-obsidian"
                  : "border-hairline text-obsidian/80 hover:border-obsidian hover:text-obsidian bg-ivory"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

interface PortraitRateCardProps {
  pkg: RatePackage;
}

export function PortraitRateCard({ pkg }: PortraitRateCardProps) {
  const whatsappUrl = buildPackageEnquiryUrl(pkg.name, pkg.categoryLabel);
  const bookingUrl = `/booking?service=${encodeURIComponent(pkg.bookingServiceValue)}`;

  return (
    <article className="border border-hairline bg-ivory p-6 sm:p-8 flex flex-col justify-between gap-7 hover:border-bronze/60 transition-colors">
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
          <div className="space-y-1.5">
            <p className="text-[10px] uppercase tracking-[0.24em] text-bronze font-medium">
              {pkg.categoryLabel}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-obsidian leading-tight">
              {pkg.name}
            </h3>
          </div>
          <p className="font-serif text-2xl sm:text-3xl text-obsidian font-semibold tabular-nums shrink-0">
            {pkg.price}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5 border border-hairline bg-stone/40 px-3 py-1.5 text-obsidian/85">
            <Clock className="w-3.5 h-3.5 text-bronze shrink-0" aria-hidden="true" />
            <span>{pkg.duration}</span>
          </span>
        </div>

        <ul className="space-y-2.5 text-sm text-obsidian/85">
          {pkg.inclusions.map((item) => (
            <li key={item} className="flex items-start gap-2.5 leading-relaxed">
              <Check className="w-4 h-4 text-bronze shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-5 border-t border-hairline flex flex-col gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-obsidian text-ivory px-5 py-3 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>
        <Link
          href={bookingUrl}
          className="inline-flex items-center justify-center border border-hairline text-obsidian px-5 py-3 text-[11px] uppercase tracking-[0.2em] hover:border-obsidian transition-colors"
        >
          Request Booking
        </Link>
      </div>
    </article>
  );
}

interface WeddingRateCardProps {
  pkg: RatePackage;
}

export function WeddingRateCard({ pkg }: WeddingRateCardProps) {
  const whatsappUrl = buildPackageEnquiryUrl(pkg.name, pkg.categoryLabel);
  const bookingUrl = `/booking?service=${encodeURIComponent(pkg.bookingServiceValue)}`;

  if (pkg.featured) {
    return (
      <article className="theme-fixed-dark border border-bronze/50 bg-obsidian text-ivory overflow-hidden lg:col-span-2">
        <div className="grid lg:grid-cols-12">
          {pkg.image && (
            <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] lg:min-h-full overflow-hidden bg-charcoal">
              <Image
                src={pkg.image.src}
                alt={pkg.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-[50%_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-obsidian/30" />
            </div>
          )}

          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 border border-bronze-light/50 bg-bronze/20 text-bronze-light px-3 py-1 text-[10px] uppercase tracking-[0.24em] font-medium">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{pkg.badge ?? "Signature Collection"}</span>
                </span>
                <span className="text-[11px] uppercase tracking-[0.22em] text-ivory/65">
                  {pkg.categoryLabel}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-ivory/15 pb-6">
                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory leading-tight">
                  {pkg.name}
                </h3>
                <p className="font-serif text-3xl sm:text-4xl text-bronze-light font-semibold tabular-nums shrink-0">
                  {pkg.price}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 border border-ivory/20 bg-ivory/5 px-3.5 py-1.5 text-ivory/90">
                  <Clock className="w-3.5 h-3.5 text-bronze-light shrink-0" aria-hidden="true" />
                  <span>{pkg.duration}</span>
                </span>
                {pkg.crew && (
                  <span className="inline-flex items-center gap-1.5 border border-ivory/20 bg-ivory/5 px-3.5 py-1.5 text-ivory/90">
                    <Users className="w-3.5 h-3.5 text-bronze-light shrink-0" aria-hidden="true" />
                    <span>{pkg.crew}</span>
                  </span>
                )}
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-bronze-light font-medium mb-4">
                  Package Includes
                </p>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-ivory/85">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                      <Check
                        className="w-4 h-4 text-bronze-light shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-ivory/15 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-ivory text-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
              <Link
                href={bookingUrl}
                className="inline-flex items-center justify-center border border-ivory/35 text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.2em] hover:border-ivory hover:bg-ivory/10 transition-colors"
              >
                Check Availability
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="border border-hairline bg-ivory overflow-hidden flex flex-col justify-between hover:border-bronze/60 transition-colors">
      <div>
        {pkg.image && (
          <div className="aspect-[16/10] relative overflow-hidden bg-stone">
            <Image
              src={pkg.image.src}
              alt={pkg.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[50%_20%]"
            />
            {pkg.badge && (
              <span className="theme-fixed-dark absolute top-4 left-4 inline-flex items-center gap-1.5 bg-obsidian/90 text-ivory px-3 py-1.5 text-[10px] uppercase tracking-[0.22em]">
                {pkg.isCombo && (
                  <>
                    <Camera className="w-3.5 h-3.5 text-bronze-light" aria-hidden="true" />
                    <Film className="w-3.5 h-3.5 text-bronze-light" aria-hidden="true" />
                  </>
                )}
                <span>{pkg.badge}</span>
              </span>
            )}
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-hairline pb-5">
            <div className="space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.24em] text-bronze font-medium">
                {pkg.categoryLabel}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-obsidian leading-tight">
                {pkg.name}
              </h3>
            </div>
            <p className="font-serif text-2xl sm:text-3xl text-obsidian font-semibold tabular-nums shrink-0">
              {pkg.price}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 border border-hairline bg-stone/40 px-3 py-1.5 text-obsidian/85">
              <Clock className="w-3.5 h-3.5 text-bronze shrink-0" aria-hidden="true" />
              <span>{pkg.duration}</span>
            </span>
            {pkg.crew && (
              <span className="inline-flex items-center gap-1.5 border border-hairline bg-stone/40 px-3 py-1.5 text-obsidian/85">
                <Users className="w-3.5 h-3.5 text-bronze shrink-0" aria-hidden="true" />
                <span>{pkg.crew}</span>
              </span>
            )}
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted font-medium mb-3">
              Package Includes
            </p>
            <ul className="space-y-2.5 text-sm text-obsidian/85">
              {pkg.inclusions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                  <Check className="w-4 h-4 text-bronze shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-hairline flex flex-col sm:flex-row gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-obsidian text-ivory px-5 py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>
        <Link
          href={bookingUrl}
          className="inline-flex items-center justify-center border border-hairline text-obsidian px-5 py-3.5 text-[11px] uppercase tracking-[0.2em] hover:border-obsidian transition-colors"
        >
          Request Booking
        </Link>
      </div>
    </article>
  );
}

interface ExtrasPriceListProps {
  title: string;
  eyebrow: string;
  description?: string;
  extras: RateExtra[];
}

export function ExtrasPriceList({
  title,
  eyebrow,
  description,
  extras,
}: ExtrasPriceListProps) {
  return (
    <div className="space-y-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-[11px] uppercase tracking-[0.28em] text-bronze font-medium">
          {eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl text-obsidian leading-tight">{title}</h2>
        {description && (
          <p className="text-sm sm:text-base text-muted leading-relaxed">{description}</p>
        )}
      </div>

      <div className="border border-hairline bg-ivory">
        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:gap-x-0">
          {extras.map((extra, index) => (
            <div
              key={extra.name}
              className={`flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-hairline ${
                index % 2 === 0 ? "md:border-r" : ""
              }`}
            >
              <span className="text-sm text-obsidian/90 leading-snug">{extra.name}</span>
              <span className="font-serif text-lg sm:text-xl text-obsidian font-semibold tabular-nums shrink-0">
                {extra.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface EventRateCardProps {
  pkg: EventRatePackage;
}

export function EventRateCard({ pkg }: EventRateCardProps) {
  const whatsappUrl = buildPackageEnquiryUrl(pkg.name, pkg.categoryLabel);
  const bookingUrl = `/booking?service=${encodeURIComponent(pkg.bookingServiceValue)}`;

  return (
    <article className="border border-hairline bg-ivory overflow-hidden flex flex-col justify-between hover:border-bronze/60 transition-colors">
      <div>
        {pkg.image && (
          <div className="aspect-[16/10] relative overflow-hidden bg-stone">
            <Image
              src={pkg.image.src}
              alt={pkg.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              style={{
                objectPosition: pkg.image.objectPosition ?? "50% 25%",
              }}
              className="object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-5">
          <div className="space-y-3 border-b border-hairline pb-5">
            <p className="text-[10px] uppercase tracking-[0.24em] text-bronze font-medium">
              {pkg.categoryLabel}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-obsidian leading-tight">
              {pkg.name}
            </h3>
            <p className="font-serif text-2xl sm:text-3xl text-obsidian font-semibold tabular-nums">
              {pkg.price}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 border border-hairline bg-stone/40 px-3 py-1.5 text-obsidian/85">
              <Users className="w-3.5 h-3.5 text-bronze shrink-0" aria-hidden="true" />
              <span>{pkg.guestCapacity}</span>
            </span>
          </div>

          <p className="text-sm text-muted leading-relaxed">{pkg.description}</p>

          <ul className="space-y-2.5 text-sm text-obsidian/85">
            {pkg.inclusions.map((item) => (
              <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                <Check className="w-4 h-4 text-bronze shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-5 border-t border-hairline flex flex-col gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-obsidian text-ivory px-5 py-3 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>
        <Link
          href={bookingUrl}
          className="inline-flex items-center justify-center border border-hairline text-obsidian px-5 py-3 text-[11px] uppercase tracking-[0.2em] hover:border-obsidian transition-colors"
        >
          Request Booking
        </Link>
      </div>
    </article>
  );
}
