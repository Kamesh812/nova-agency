"use server";

// A Server Action: this function runs only on the server. The browser calls
// it like a normal async function; Next.js turns the call into a POST request.

import { hasErrors, validateContact } from "@/lib/validation";
import type { ContactFormResult } from "@/types";

export async function submitContact(formData: FormData): Promise<ContactFormResult> {
  // Honeypot: a field real visitors never see. Bots that fill every input get
  // a normal-looking success response, and nothing else happens.
  if (formData.get("company")) {
    return { status: "success", name: "there" };
  }

  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  // Never trust the browser: validate again with the same rules.
  const errors = validateContact(values);
  if (hasErrors(errors)) {
    return { status: "error", message: "Please fix the highlighted fields.", errors };
  }

  // No email service is connected in this assignment, so nothing is sent.
  // In production this is where the message would be delivered (for example
  // with an email API such as Resend, or saved to a CRM), returning an error
  // result if that call fails.
  return { status: "success", name: values.name.trim() };
}
