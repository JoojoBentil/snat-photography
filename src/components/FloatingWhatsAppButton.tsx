"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buildFloatingWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsAppButton() {
  const pathname = usePathname();

  // Never display on admin routes if an admin area exists.
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const href = buildFloatingWhatsAppUrl();

  return (
    <div className="fixed right-4 sm:right-6 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-20 pointer-events-none">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SNAT Photography on WhatsApp"
        className="group pointer-events-auto relative inline-flex items-center focus-visible:outline-none"
      >
        {/* Desktop hover/focus tooltip */}
        <span
          aria-hidden="true"
          className="hidden md:inline-flex items-center mr-3 px-3.5 py-2 rounded-full bg-obsidian text-ivory border border-ivory/15 shadow-lg text-xs tracking-wide whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-300 pointer-events-none"
        >
          Chat with us
        </span>

        {/* Circular WhatsApp button */}
        <span className="inline-flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-all duration-300 ease-out group-hover:bg-[#1ebe5d] group-hover:scale-105 group-hover:shadow-xl group-active:scale-95 group-focus-visible:ring-2 group-focus-visible:ring-bronze group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-ivory">
          <WhatsAppIcon color="#ffffff" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
