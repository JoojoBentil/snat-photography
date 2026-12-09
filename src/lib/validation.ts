import type { BookingFormValues, ContactFormValues } from "@/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your mobile number.";
  } else if (!isValidPhone(values.phone)) {
    errors.phone = "Please enter a valid mobile number (at least 9 digits).";
  }

  if (!values.servicePackage.trim()) {
    errors.servicePackage = "Please select a service or package.";
  }

  if (!values.serviceType.trim()) {
    errors.serviceType = "Please select the type of service.";
  }

  if (!values.eventLocation.trim()) {
    errors.eventLocation = "Please enter the event or session location.";
  }

  if (!values.date.trim()) {
    errors.date = "Please choose a preferred date.";
  }

  if (!values.time.trim()) {
    errors.time = "Please choose a preferred time.";
  }

  return errors;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.mobile.trim()) {
    errors.mobile = "Please enter your mobile number.";
  } else if (!isValidPhone(values.mobile)) {
    errors.mobile = "Please enter a valid mobile number (at least 9 digits).";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please enter an enquiry subject.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter your message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please share a little more detail about your enquiry.";
  }

  return errors;
}
