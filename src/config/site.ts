import type { SocialPlatformConfig } from "@/types";

export const SITE_CONFIG = {
  brandName: "SNAT Photography",
  shortName: "SNAT",
  tagline: "Timeless Imagery, Crafted With Intention",
  domain: "https://www.snatphotography.com",
  displayDomain: "www.snatphotography.com",
  founder: "Shadrack Nii Armah Tagoe",
  experienceYears: "Over 10 years",
  location: "Accra, Ghana",
  travelNote: "Available to travel across Ghana and internationally.",
  socialHandle: "@snatstudios",
  contact: {
    whatsappLocal: "0268350870",
    whatsappInternational: "233268350870",
    phoneLocal: "0530674739",
    phoneInternational: "+233530674739",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Rate Card", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Booking", href: "/booking" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
  /**
   * Configurable social profile URLs for @snatstudios.
   * Add your official links below without modifying any page components.
   */
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "@snat_phootography",
      url:
        process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
        "https://www.instagram.com/snat_phootography?dmpr=ZnE0eWlyNDMwZzQ1&utm_source=qr",
    },
    {
      id: "facebook",
      name: "Facebook",
      handle: "@snatstudios",
      url:
        process.env.NEXT_PUBLIC_FACEBOOK_URL ||
        "https://www.facebook.com/share/1ASy7XxjB6/?mibextid=wwXIfr",
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@snatstudios",
      url:
        process.env.NEXT_PUBLIC_TIKTOK_URL ||
        "https://www.tiktok.com/@snatstudios?_r=1&_t=ZS-9C4wpGFOW6n",
    },
    {
      id: "youtube",
      name: "YouTube",
      handle: "@SNAT_PHOTOGRAPHY",
      url:
        process.env.NEXT_PUBLIC_YOUTUBE_URL ||
        "https://www.youtube.com/@SNAT_PHOTOGRAPHY",
    },
  ] satisfies SocialPlatformConfig[],
} as const;
