import type { ContactFormErrors, ContactFormValues } from "@/types";

/**
 * Contact form rules, written once and used in two places:
 *  - in the browser (ContactForm) for instant feedback while typing;
 *  - on the server (submitContact) because browser checks can be bypassed.
 * Plain TypeScript with no library, so every rule is easy to read and explain.
 */

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  messageMin: 20,
  messageMax: 2000,
} as const;

// Something@something.something — strict enough to catch typos,
// loose enough not to reject real addresses.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns an error message for one field, or undefined if it is valid. */
export function validateField(
  field: keyof ContactFormValues,
  rawValue: string,
): string | undefined {
  const value = rawValue.trim();

  switch (field) {
    case "name":
      if (!value) return "Please enter your name.";
      if (value.length < CONTACT_LIMITS.nameMin) return "Your name looks too short.";
      if (value.length > CONTACT_LIMITS.nameMax)
        return `Please keep your name under ${CONTACT_LIMITS.nameMax} characters.`;
      return undefined;

    case "email":
      if (!value) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(value)) return "Please enter a valid email, like name@company.com.";
      return undefined;

    case "message":
      if (!value) return "Please tell us a little about your project.";
      if (value.length < CONTACT_LIMITS.messageMin)
        return `Please write at least ${CONTACT_LIMITS.messageMin} characters.`;
      if (value.length > CONTACT_LIMITS.messageMax)
        return `Please keep your message under ${CONTACT_LIMITS.messageMax} characters.`;
      return undefined;
  }
}

/** Validates every field and returns only the ones with errors. */
export function validateContact(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  for (const field of Object.keys(values) as Array<keyof ContactFormValues>) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

export function hasErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
