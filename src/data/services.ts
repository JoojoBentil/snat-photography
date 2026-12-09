import type { ServiceDefinition } from "@/types";

/**
 * Service definitions intentionally avoid inventing package names, prices,
 * inclusions, or durations. Official package sheets are supplied exclusively
 * via uploaded package images in public/images/packages/.
 */
export const SERVICES: ServiceDefinition[] = [
  {
    id: "weddings",
    slug: "weddings",
    title: "Wedding Photography",
    subtitle: "Traditional Engagements, White Weddings & Destination Celebrations",
    introduction:
      "Documentary elegance and unhurried artistry for couples who want every glance, family blessing, and celebration preserved with timeless grace across Ghana and abroad.",
    highlights: [
      "Natural-light & editorial reception coverage",
      "Traditional ceremonies & white weddings",
      "Available across Ghana & international destinations",
    ],
    bookingServiceValue: "Wedding Photography",
  },
  {
    id: "portraits",
    slug: "portraits",
    title: "Portrait Photography",
    subtitle: "Editorial Portraits, Couples, Personal Branding & Studio Sessions",
    introduction:
      "Clean, luminous portraiture crafted around natural expression, thoughtful direction, and refined light—designed for individuals, couples, and creative leaders.",
    highlights: [
      "Studio & outdoor natural-light sessions",
      "Personal brand & executive imagery",
      "Engagement & milestone portrait stories",
    ],
    bookingServiceValue: "Portrait Photography",
  },
  {
    id: "events",
    slug: "events",
    title: "Event Photography",
    subtitle: "Galas, Corporate Summits, Cultural Gatherings & Private Celebrations",
    introduction:
      "Discreet, sharp visual storytelling that captures the atmosphere, key moments, and human connection of milestone celebrations and brand gatherings.",
    highlights: [
      "Corporate conferences & executive summits",
      "Private dinners, galas & milestone celebrations",
      "Consistent editorial color & fast delivery workflow",
    ],
    bookingServiceValue: "Event Photography",
  },
];

export const BOOKING_SERVICE_OPTIONS = [
  "Wedding Photography",
  "Portrait Photography",
  "Event Photography",
  "Custom / Multi-Day Photography",
] as const;

export const BOOKING_TYPE_OPTIONS = [
  "Traditional & White Wedding",
  "Traditional Engagement Only",
  "White Wedding Only",
  "Destination Wedding / Travel",
  "Studio Portrait Session",
  "Outdoor / Lifestyle Portrait",
  "Couple / Engagement Session",
  "Personal Brand / Executive Portrait",
  "Corporate Event / Conference",
  "Private Celebration / Gala",
] as const;
