"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE_CONFIG } from "@/config/site";
import { buildServiceEnquiryUrl } from "@/lib/whatsapp";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const useTransparentHeroStyle = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          useTransparentHeroStyle
            ? "theme-fixed-dark bg-gradient-to-b from-obsidian/70 via-obsidian/35 to-transparent text-ivory"
            : "bg-ivory/95 backdrop-blur-md text-obsidian border-b border-hairline"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
            <BrandLogo variant={useTransparentHeroStyle ? "light" : "dark"} />

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-7">
              {SITE_CONFIG.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href === "/services"
                      ? pathname.startsWith("/services") || pathname.startsWith("/rates")
                      : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-[11px] xl:text-xs uppercase tracking-[0.14em] xl:tracking-[0.18em] whitespace-nowrap transition-colors duration-200 editorial-link ${
                      isActive
                        ? useTransparentHeroStyle
                          ? "text-ivory font-semibold"
                          : "text-bronze font-semibold"
                        : useTransparentHeroStyle
                          ? "text-ivory/85 hover:text-ivory"
                          : "text-obsidian/80 hover:text-obsidian"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <ThemeToggle variant={useTransparentHeroStyle ? "hero" : "default"} />
              <a
                href={buildServiceEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] border transition-colors duration-300 ${
                  useTransparentHeroStyle
                    ? "border-ivory/40 text-ivory hover:bg-ivory hover:text-obsidian"
                    : "border-hairline text-obsidian hover:border-obsidian"
                }`}
              >
                <WhatsAppIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/booking"
                className={`inline-flex items-center px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  useTransparentHeroStyle
                    ? "bg-ivory text-obsidian hover:bg-stone"
                    : "bg-obsidian text-ivory hover:bg-charcoal"
                }`}
              >
                Book Now
              </Link>
            </div>

            <div className="lg:hidden flex items-center gap-2">
              <ThemeToggle
                variant={useTransparentHeroStyle ? "hero" : "default"}
                className="w-11 h-11"
              />
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className={`inline-flex items-center justify-center w-11 h-11 border transition-colors cursor-pointer ${
                  useTransparentHeroStyle
                    ? "border-ivory/35 text-ivory hover:bg-ivory/10"
                    : "border-hairline text-obsidian hover:bg-stone/70"
                }`}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="theme-fixed-dark fixed inset-0 z-30 bg-obsidian text-ivory pt-20 pb-[max(2.5rem,env(safe-area-inset-bottom))] px-6 flex flex-col justify-between overflow-y-auto overscroll-contain lg:hidden animate-fade-in"
        >
          <nav aria-label="Mobile navigation links" className="flex flex-col divide-y divide-ivory/10">
            {SITE_CONFIG.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/services"
                    ? pathname.startsWith("/services") || pathname.startsWith("/rates")
                    : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`py-4 font-serif text-3xl tracking-wide transition-colors ${
                    isActive ? "text-bronze-light italic" : "text-ivory/90 hover:text-ivory"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-10 pt-8 border-t border-ivory/15 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/booking"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center bg-ivory text-obsidian py-3.5 px-6 text-xs uppercase tracking-[0.2em] font-medium hover:bg-stone transition-colors"
              >
                Book Now
              </Link>
              <a
                href={buildServiceEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 border border-ivory/30 text-ivory py-3.5 px-6 text-xs uppercase tracking-[0.2em] hover:border-ivory transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp {SITE_CONFIG.contact.whatsappLocal}</span>
              </a>
            </div>
            <p className="text-xs text-ivory/65 tracking-wide">
              {SITE_CONFIG.location} · {SITE_CONFIG.travelNote}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
