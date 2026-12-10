"use client";

import { useState } from "react";
import { ExternalLink, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SITE_CONFIG } from "@/config/site";
import { validateContactForm, type ContactFormErrors } from "@/lib/validation";
import { buildContactWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { ContactFormValues } from "@/types";

const EMPTY_VALUES: ContactFormValues = {
  fullName: "",
  email: "",
  mobile: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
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

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedWhatsAppUrl(null);
      const firstInvalid = Object.keys(validationErrors)[0];
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const formatted = buildContactWhatsAppMessage(values);
    const url = buildWhatsAppUrl(
      formatted,
      SITE_CONFIG.contact.whatsappInternational
    );

    setErrors({});
    setSubmittedWhatsAppUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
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
          className="border border-bronze bg-stone/70 p-5 space-y-3 animate-fade-in"
        >
          <div className="flex items-start gap-3">
            <WhatsAppIcon className="w-5 h-5 text-bronze shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h3 className="font-serif text-xl text-obsidian">
                Enquiry Prepared in WhatsApp
              </h3>
              <p className="text-sm text-obsidian/85 leading-relaxed">
                WhatsApp has opened with your message addressed to{" "}
                <span className="font-medium">{SITE_CONFIG.contact.whatsappLocal}</span>.
                Tap send in WhatsApp so our studio can reply to you directly.
              </p>
            </div>
          </div>
          <a
            href={submittedWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-obsidian text-ivory px-4 py-2.5 text-xs uppercase tracking-[0.18em] hover:bg-charcoal transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open WhatsApp Chat</span>
          </a>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <label
            htmlFor="contact-fullName"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Full Name <span className="text-bronze">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={values.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
            className={`${inputBase} ${errors.fullName ? errorInput : ""}`}
          />
          {errors.fullName && (
            <p id="contact-fullName-error" className="text-xs text-red-700">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Email Address <span className="text-bronze">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Your email address"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${inputBase} ${errors.email ? errorInput : ""}`}
          />
          {errors.email && (
            <p id="contact-email-error" className="text-xs text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-mobile"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Mobile Number <span className="text-bronze">*</span>
          </label>
          <input
            id="contact-mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            required
            placeholder="Your mobile number"
            value={values.mobile}
            onChange={(e) => handleChange("mobile", e.target.value)}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? "contact-mobile-error" : undefined}
            className={`${inputBase} ${errors.mobile ? errorInput : ""}`}
          />
          {errors.mobile && (
            <p id="contact-mobile-error" className="text-xs text-red-700">
              {errors.mobile}
            </p>
          )}
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <label
            htmlFor="contact-subject"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Email Subject <span className="text-bronze">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            placeholder="What is your enquiry about?"
            value={values.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className={`${inputBase} ${errors.subject ? errorInput : ""}`}
          />
          {errors.subject && (
            <p id="contact-subject-error" className="text-xs text-red-700">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="block text-xs uppercase tracking-[0.18em] text-obsidian font-medium"
          >
            Your Message <span className="text-bronze">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="Tell us about your wedding, photoshoot, event, preferred date, location, or any questions you have."
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={`${inputBase} ${errors.message ? errorInput : ""}`}
          />
          {errors.message && (
            <p id="contact-message-error" className="text-xs text-red-700">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-obsidian text-ivory px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium hover:bg-charcoal transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>Send Message</span>
      </button>
    </form>
  );
}
