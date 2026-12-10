"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import type { SocialPlatformConfig } from "@/types";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YouTubeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

function TikTokIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function getSocialIcon(id: SocialPlatformConfig["id"]) {
  switch (id) {
    case "instagram":
      return <InstagramIcon className="w-4 h-4" />;
    case "facebook":
      return <FacebookIcon className="w-4 h-4" />;
    case "youtube":
      return <YouTubeIcon className="w-4 h-4" />;
    case "tiktok":
      return <TikTokIcon className="w-4 h-4" />;
  }
}

interface SocialLinksProps {
  variant?: "light" | "dark";
  showHandles?: boolean;
}

export function SocialLinks({ variant = "dark", showHandles = true }: SocialLinksProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const baseClasses =
    variant === "light"
      ? "border-ivory/20 text-ivory/85 hover:border-bronze-light hover:text-ivory"
      : "border-hairline text-obsidian/85 hover:border-bronze hover:text-obsidian bg-white/60 dark:bg-stone/60";

  const handleCopyHandle = async (social: SocialPlatformConfig) => {
    try {
      await navigator.clipboard.writeText(social.handle);
      setCopiedId(social.id);
      setTimeout(() => setCopiedId((prev) => (prev === social.id ? null : prev)), 2200);
    } catch {
      setCopiedId(social.id);
      setTimeout(() => setCopiedId((prev) => (prev === social.id ? null : prev)), 2200);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {SITE_CONFIG.socials.map((social) => {
        const isConfigured = Boolean(social.url && social.url.trim().length > 0);
        const isCopied = copiedId === social.id;

        if (isConfigured) {
          return (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.name} (${social.handle})`}
              className={`inline-flex items-center gap-2.5 border px-4 py-3.5 sm:py-2.5 text-xs tracking-[0.14em] uppercase transition-colors duration-300 ${baseClasses}`}
            >
              {getSocialIcon(social.id)}
              <span>{social.name}</span>
              {showHandles && (
                <span className="opacity-65 normal-case tracking-normal">{social.handle}</span>
              )}
            </a>
          );
        }

        return (
          <button
            key={social.id}
            type="button"
            onClick={() => handleCopyHandle(social)}
            title={`Copy ${social.name} handle ${social.handle}`}
            aria-label={`Copy ${social.name} handle ${social.handle}`}
            className={`inline-flex items-center gap-2.5 border px-4 py-3.5 sm:py-2.5 text-xs tracking-[0.14em] uppercase transition-colors duration-300 cursor-pointer ${baseClasses}`}
          >
            {isCopied ? (
              <Check className="w-4 h-4 text-bronze" aria-hidden="true" />
            ) : (
              getSocialIcon(social.id)
            )}
            <span>{isCopied ? "Handle Copied" : social.name}</span>
            {showHandles && !isCopied && (
              <span className="opacity-65 normal-case tracking-normal">{social.handle}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
