import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#faf8f5",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "SNAT Photography | Wedding, Portrait & Event Photographer in Accra, Ghana",
    template: "%s | SNAT Photography",
  },
  description:
    "SNAT Photography by Shadrack Nii Armah Tagoe — over 10 years of luxury wedding, editorial portrait, and event photography in Accra, Ghana and internationally.",
  keywords: [
    "SNAT Photography",
    "Shadrack Nii Armah Tagoe",
    "Ghana Wedding Photographer",
    "Accra Photographer",
    "Portrait Photography Ghana",
    "Event Photography Accra",
    "snatstudios",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.brandName,
    title: "SNAT Photography | Timeless Wedding, Portrait & Event Photography",
    description:
      "Over 10 years of refined wedding, portrait, and event storytelling based in Accra, Ghana. Available across Ghana and internationally.",
    images: [
      {
        url: "/images/weddings/IMG_4726.webp",
        width: 1536,
        height: 1112,
        alt: "SNAT Photography — Luxury editorial wedding photography in Accra, Ghana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SNAT Photography | Accra, Ghana & International",
    description:
      "Capturing real emotion and effortless elegance through weddings, portraits, and events.",
    images: ["/images/weddings/IMG_4726.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${jakarta.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem("snat-theme")==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-ivory text-obsidian antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-obsidian focus:text-ivory focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
