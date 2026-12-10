import { SITE_CONFIG } from "@/config/site";
import type { BookingFormValues, ContactFormValues } from "@/types";

/**
 * Normalizes a Ghanaian or international phone string into digits-only
 * WhatsApp click-to-chat format (defaults to Ghana country code 233).
 */
export function formatWhatsAppNumber(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length === 10) {
    return `233${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Builds a properly URL-encoded WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(
  message: string,
  whatsappNumber: string = SITE_CONFIG.contact.whatsappInternational
): string {
  const target = formatWhatsAppNumber(whatsappNumber);
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export const FLOATING_WHATSAPP_MESSAGE =
  "Hello SNAT Photography, I visited your website and would like to make an enquiry about your photography services.";

/**
 * Builds the pre-filled WhatsApp URL for the floating contact button.
 */
export function buildFloatingWhatsAppUrl(): string {
  return buildWhatsAppUrl(FLOATING_WHATSAPP_MESSAGE);
}

/**
 * Builds a package-specific WhatsApp enquiry URL matching the official rate-card message format.
 */
export function buildPackageEnquiryUrl(
  packageName: string,
  photographyCategory: string
): string {
  const message = `Hello SNAT Photography, I am interested in the ${packageName} under ${photographyCategory}. Please provide more information about availability and booking.`;
  return buildWhatsAppUrl(message);
}

/**
 * Formats a general or service-specific WhatsApp enquiry message.
 */
export function buildServiceEnquiryUrl(serviceTitle?: string): string {
  const message = serviceTitle
    ? `Hello SNAT Photography, I would like to enquire about ${serviceTitle} and request official package availability.`
    : `Hello SNAT Photography, I would like to enquire about your photography services and availability.`;

  return buildWhatsAppUrl(message);
}

/**
 * Formats all validated Booking form details into a structured WhatsApp message.
 */
export function buildBookingWhatsAppMessage(values: BookingFormValues): string {
  const lines = [
    "Hello SNAT Photography, I would like to submit a booking request:",
    "",
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone Number: ${values.phone.trim()}`,
    `Service / Package: ${values.servicePackage.trim()}`,
    `Type of Service: ${values.serviceType.trim()}`,
    `Event Location: ${values.eventLocation.trim()}`,
    `Preferred Date: ${values.date.trim()}`,
    `Preferred Time: ${values.time.trim()}`,
    `Additional Details: ${values.message.trim() || "None provided"}`,
    "",
    "Sent via www.snatphotography.com",
  ];

  return lines.join("\n");
}

/**
 * Formats all validated Contact enquiry details into a structured WhatsApp message.
 */
export function buildContactWhatsAppMessage(values: ContactFormValues): string {
  const lines = [
    "Hello SNAT Photography, I have a new enquiry:",
    "",
    `Full Name: ${values.fullName.trim()}`,
    `Email Address: ${values.email.trim()}`,
    `Mobile Number: ${values.mobile.trim()}`,
    `Subject: ${values.subject.trim()}`,
    `Message: ${values.message.trim()}`,
    "",
    "Sent via www.snatphotography.com",
  ];

  return lines.join("\n");
}
