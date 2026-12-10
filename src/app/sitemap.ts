import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/rates/portraits",
    "/rates/weddings",
    "/rates/events",
    "/gallery",
    "/booking",
    "/contact",
    "/faq",
  ];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE_CONFIG.domain}${route}`,
    lastModified,
    changeFrequency: route === "/gallery" || route === "/services" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
