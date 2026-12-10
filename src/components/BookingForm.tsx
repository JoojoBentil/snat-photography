"use client";

import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SITE_CONFIG } from "@/config/site";
import { BOOKING_SERVICE_OPTIONS, BOOKING_TYPE_OPTIONS } from "@/data/services";
import { validateBookingForm, type BookingFormErrors } from "@/lib/validation";
import { buildBookingWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { BookingFormValues } from "@/types";

interface BookingFormProps {
  initialService?: string;
}

const EMPTY_VALUES: BookingFormValues = {
  name: "",
  email: "",
  phone: "",
  servicePackage: "",
  serviceType: "",
  eventLocation: "",
  date: "",
  time: "",
  message: "",
};

export function BookingForm({ initialService = "" }: BookingFormProps) {
  const [values, setValues] = useState<BookingFormValues>({
    ...EMPTY_VALUES,
    servicePackage: initialService,
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setValues((prev) => ({
        ...prev,
        servicePackage: prev.servicePackage || initialService,
      }));
    }
  }, [initialService]);

  const handleChange = (
    field: keyof BookingFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateBookingForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedWhatsAppUrl(null);
      const firstInvalidField = Object.keys(validationErrors)[0];
      const element = document.getElementById(`booking-${firstInvalidField}`);
      element?.focus();
      return;
    }

    const formattedMessage = buildBookingWhatsAppMessage(values);
    const whatsappUrl = buildWhatsAppUrl(
      formattedMessage,
      SITE_CONFIG.contact.whatsappInternational
    );

    setErrors({});
    setSubmittedMessage(formattedMessage);
    setSubmittedWhatsAppUrl(whatsappUrl);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    "w-full bg-white dark:bg-stone border border-hairline px-4 py-3 text-sm text-obsidian placeholder:text-muted/65 focus:outline-none focus:border-obsidian transition-colors";

  const errorInput = "border-red-700 focus:border-red-800";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submittedWhatsAppUrl && (
        <div
          role="status"
          aria-live="polite"
          className="border border-bronze bg-stone/70 p-5 sm:p-6 space-y-3 animate-fade-in"
        >
          <div className="flex items-start gap-3">
            <WhatsAppIcon className="w-5 h-5 text-bronze shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <h3 className="font-serif text-xl sm:text-2xl text-obsidian">
                Booking Request Ready in WhatsApp
              </h3>
              <p className="text-sm text-obsidian/85 leading-relaxed">
                WhatsApp has been opened with your prefilled booking details for{" "}
                <span className="font-medium">{SITE_CONFIG.contact.whatsappLocal}</span>.
                Please tap send inside WhatsApp to deliver your request. Note that your
                date is not confirmed until our team reviews availability and replies.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={submittedWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-obsidian text-ivory px-4 py-2.5 text-xs uppercase tracking-[0.18em] hover:bg-charcoal transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open WhatsApp Chat</span>
            </a>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 border border-obsidian/30 bg-white dark:bg-stone px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-obsidian hover:border-obsidian transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-bronze" aria-hidden="true" />
                  <span>Details Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Name */}
        <div className="space-y-1.5 sm:col-span-2">
          <label
            htmlFor="booking-name"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Name <span className="text-bronze">*</span>
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "booking-name-error" : undefined}
            className={`${inputBase} ${errors.name ? errorInput : ""}`}
          />
          {errors.name && (
            <p id="booking-name-error" className="text-xs text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-email"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Email <span className="text-bronze">*</span>
          </label>
          <input
            id="booking-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Your email address"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "booking-email-error" : undefined}
            className={`${inputBase} ${errors.email ? errorInput : ""}`}
          />
          {errors.email && (
            <p id="booking-email-error" className="text-xs text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-phone"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Phone Number <span className="text-bronze">*</span>
          </label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="Your mobile number"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "booking-phone-error" : undefined}
            className={`${inputBase} ${errors.phone ? errorInput : ""}`}
          />
          {errors.phone && (
            <p id="booking-phone-error" className="text-xs text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Service / Package */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-servicePackage"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Service / Package <span className="text-bronze">*</span>
          </label>
          <select
            id="booking-servicePackage"
            name="servicePackage"
            required
            value={values.servicePackage}
            onChange={(e) => handleChange("servicePackage", e.target.value)}
            aria-invalid={Boolean(errors.servicePackage)}
            aria-describedby={
              errors.servicePackage ? "booking-servicePackage-error" : undefined
            }
            className={`${inputBase} ${errors.servicePackage ? errorInput : ""}`}
          >
            <option value="">Select Service / Package</option>
            {BOOKING_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.servicePackage && (
            <p id="booking-servicePackage-error" className="text-xs text-red-700">
              {errors.servicePackage}
            </p>
          )}
        </div>

        {/* Type of Service */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-serviceType"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Type of Service <span className="text-bronze">*</span>
          </label>
          <select
            id="booking-serviceType"
            name="serviceType"
            required
            value={values.serviceType}
            onChange={(e) => handleChange("serviceType", e.target.value)}
            aria-invalid={Boolean(errors.serviceType)}
            aria-describedby={errors.serviceType ? "booking-serviceType-error" : undefined}
            className={`${inputBase} ${errors.serviceType ? errorInput : ""}`}
          >
            <option value="">Select Type of Service</option>
            {BOOKING_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.serviceType && (
            <p id="booking-serviceType-error" className="text-xs text-red-700">
              {errors.serviceType}
            </p>
          )}
        </div>

        {/* Event Location */}
        <div className="space-y-1.5 sm:col-span-2">
          <label
            htmlFor="booking-eventLocation"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Event Location <span className="text-bronze">*</span>
          </label>
          <input
            id="booking-eventLocation"
            name="eventLocation"
            type="text"
            required
            placeholder="Event location (city or venue)"
            value={values.eventLocation}
            onChange={(e) => handleChange("eventLocation", e.target.value)}
            aria-invalid={Boolean(errors.eventLocation)}
            aria-describedby={
              errors.eventLocation ? "booking-eventLocation-error" : undefined
            }
            className={`${inputBase} ${errors.eventLocation ? errorInput : ""}`}
          />
          {errors.eventLocation && (
            <p id="booking-eventLocation-error" className="text-xs text-red-700">
              {errors.eventLocation}
            </p>
          )}
        </div>

        {/* Date */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-date"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Date <span className="text-bronze">*</span>
          </label>
          <input
            id="booking-date"
            name="date"
            type="date"
            required
            value={values.date}
            onChange={(e) => handleChange("date", e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "booking-date-error" : undefined}
            className={`${inputBase} ${errors.date ? errorInput : ""}`}
          />
          {errors.date && (
            <p id="booking-date-error" className="text-xs text-red-700">
              {errors.date}
            </p>
          )}
        </div>

        {/* Time */}
        <div className="space-y-1.5">
          <label
            htmlFor="booking-time"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Time <span className="text-bronze">*</span>
          </label>
          <input
            id="booking-time"
            name="time"
            type="time"
            required
            value={values.time}
            onChange={(e) => handleChange("time", e.target.value)}
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? "booking-time-error" : undefined}
            className={`${inputBase} ${errors.time ? errorInput : ""}`}
          />
          {errors.time && (
            <p id="booking-time-error" className="text-xs text-red-700">
              {errors.time}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="space-y-1.5 sm:col-span-2">
          <label
            htmlFor="booking-message"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Message
          </label>
          <textarea
            id="booking-message"
            name="message"
            rows={4}
            placeholder="Extra information such as budget, number of days, event details, package preference or special requests."
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            className={inputBase}
          />
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 bg-obsidian text-ivory px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium hover:bg-charcoal transition-colors cursor-pointer"
        >
          <WhatsAppIcon className="w-4 h-4" aria-hidden="true" />
          <span>Book Now</span>
        </button>
        <p className="text-xs text-muted">
          Clicking Book Now validates your details and opens WhatsApp ({SITE_CONFIG.contact.whatsappLocal})
          with your message ready to send.
        </p>
      </div>
    </form>
  );
}
