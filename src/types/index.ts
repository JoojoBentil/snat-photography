export type ServiceCategory = "weddings" | "portraits" | "events";

export type GalleryCategory =
  | ServiceCategory
  | "family"
  | "pre-wedding"
  | "couple-shoot";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: GalleryCategory;
  location?: string;
  aspectRatio: "landscape" | "portrait" | "square";
  featured?: boolean;
}

export interface PackageSheetImage {
  id: string;
  src: string;
  alt: string;
  label: string;
  category: ServiceCategory;
}

export interface ServiceDefinition {
  id: ServiceCategory;
  slug: ServiceCategory;
  title: string;
  subtitle: string;
  introduction: string;
  highlights: string[];
  bookingServiceValue: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
  category: ServiceCategory;
}

export interface SocialPlatformConfig {
  id: "instagram" | "facebook" | "tiktok" | "youtube";
  name: string;
  handle: string;
  /**
   * Configure the official social profile URL here when ready.
   * Leave empty ("") if not yet linked.
   */
  url: string;
}

export interface BookingFormValues {
  name: string;
  email: string;
  phone: string;
  servicePackage: string;
  serviceType: string;
  eventLocation: string;
  date: string;
  time: string;
  message: string;
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}
