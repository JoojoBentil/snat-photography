import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="SNAT Photography Home"
      className={`inline-flex items-center py-1.5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze ${className}`}
    >
      <Image
        src="/images/logo/snat logo .webp"
        alt="SNAT Photography — Wedding & Lifestyle Creatives"
        width={1676}
        height={489}
        priority
        className={`h-9 sm:h-11 w-auto object-contain transition-all duration-300 group-hover:opacity-85 ${
          variant === "light" ? "brightness-0 invert" : "dark:brightness-0 dark:invert"
        }`}
      />
    </Link>
  );
}
