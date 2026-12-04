"use client";

// Client Component: it holds the form's state (values, errors, submission
// status) and reacts to typing. Validation rules live in lib/validation.ts.

import { useState, useTransition, type ChangeEvent, type FormEvent } from "react";
import { CircleCheck, CircleExclamationPoint, LoaderCircle } from "lucide-react";
import { submitContact } from "@/app/actions/contact";
import { CONTACT_LIMITS, hasErrors, validateContact, validateField } from "@/lib/validation";
import { cn } from "@/lib/utils";
import type { ContactFormErrors, ContactFormResult, ContactFormValues } from "@/types";

type FieldName = keyof ContactFormValues;

const EMPTY: ContactFormValues = { name: "", email: "", message: "" };
const FIELD_ORDER: FieldName[] = ["name", "email", "message"];

type ContactFormProps = {
  /** Fallback address shown if the submission fails. Passed in by the parent
   *  Server Component, so this client bundle does not import all site data. */
  email: string;
};

export function ContactForm({ email }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(EMPTY);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  // A field shows its error only after the visitor has left it once,
  // so nobody is scolded for a field they have not reached yet.
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [result, setResult] = useState<ContactFormResult | null>(null);
  // useTransition gives us `isPending` while the server action runs.
  const [isPending, startTransition] = useTransition();

  function updateFieldError(field: FieldName, value: string) {
    setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as FieldName;
    const { value } = event.target;
    setValues((current) => ({ ...current, [field]: value }));
    if (touched[field]) updateFieldError(field, value); // re-check live once touched
    if (result) setResult(null); // editing again clears the old status message
  }

  function handleBlur(field: FieldName) {
    setTouched((current) => ({ ...current, [field]: true }));
    updateFieldError(field, values[field]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // 1. Validate everything in the browser first.
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    if (hasErrors(nextErrors)) {
      // Move keyboard and screen-reader focus to the first problem.
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    // 2. Send to the server action, which validates again.
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      try {
        const response = await submitContact(formData);
        setResult(response);
        if (response.status === "success") {
          setValues(EMPTY);
          setTouched({});
          setErrors({});
        } else if (response.errors) {
          setErrors(response.errors);
        }
      } catch {
        setResult({
          status: "error",
          message: `Something went wrong. Please try again, or email us at ${email}.`,
        });
      }
    });
  }

  // Only show errors for fields the visitor has already visited.
  const visibleError = (field: FieldName) => (touched[field] ? errors[field] : undefined);

  return (
    <form onSubmit={handleSubmit} noValidate aria-describedby="contact-required" className="flex flex-col gap-3">
      <p id="contact-required" className="sr-only">
        All fields are required.
      </p>

      <Field
        id="contact-name"
        name="name"
        label="Name"
        autoComplete="name"
        value={values.name}
        error={visibleError("name")}
        onChange={handleChange}
        onBlur={() => handleBlur("name")}
      />

      <Field
        id="contact-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        value={values.email}
        error={visibleError("email")}
        onChange={handleChange}
        onBlur={() => handleBlur("email")}
      />

      <Field
        id="contact-message"
        name="message"
        label="Message"
        multiline
        hint={`At least ${CONTACT_LIMITS.messageMin} characters. ${values.message.trim().length}/${CONTACT_LIMITS.messageMax}`}
        value={values.message}
        error={visibleError("message")}
        onChange={handleChange}
        onBlur={() => handleBlur("message")}
      />

      {/* Honeypot: hidden from people and assistive technology, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="mt-2 inline-flex h-13 w-full items-center justify-center gap-2 rounded-[6px] bg-accent px-8 text-[19px] font-bold tracking-wide text-white uppercase transition-colors duration-300 hover:bg-ink active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
      >
        {isPending ? (
          <>
            <LoaderCircle size={18} aria-hidden="true" className="animate-spin" />
            Sending…
          </>
        ) : (
          "Contact us"
        )}
      </button>

      {/* Status region: screen readers announce whatever appears here. */}
      <div role="status" aria-live="polite">
        {result?.status === "success" && (
          <div className="flex gap-3 rounded-[4px] bg-ink p-5 text-cream">
            <CircleCheck size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
            <p className="leading-relaxed">
              <strong className="font-semibold">Thanks, {result.name}.</strong> Your message passed
              validation on the server. This demo has no email service connected, so nothing was
              actually sent.
            </p>
          </div>
        )}
        {result?.status === "error" && (
          <div className="flex gap-3 rounded-[4px] bg-error/10 p-5 text-error dark:text-error-light">
            <CircleExclamationPoint size={22} aria-hidden="true" className="mt-0.5 shrink-0" />
            <p className="leading-relaxed">{result.message}</p>
          </div>
        )}
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  name: FieldName;
  label: string;
  value: string;
  error?: string;
  hint?: string;
  type?: "text" | "email";
  multiline?: boolean;
  autoComplete?: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: () => void;
};

/**
 * One labelled input (or textarea) with its hint and error message.
 * The error and hint are linked with aria-describedby, so a screen reader
 * reads them together with the label when the field gets focus.
 */
function Field({ id, name, label, value, error, hint, type = "text", multiline, autoComplete, onChange, onBlur }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  const shared = {
    id,
    name,
    value,
    onChange,
    onBlur,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: cn(
      "w-full rounded-[6px] border-2 bg-white px-4 py-2.5 text-[15px] text-ink transition-colors duration-200 placeholder:text-ink-soft focus:outline-none focus-visible:outline-none dark:bg-coal dark:text-cream dark:placeholder:text-cream/60",
      error
        ? "border-error focus:border-error dark:border-error-light"
        : "border-transparent hover:border-sand focus:border-ink dark:hover:border-cream/25 dark:focus:border-cream",
    ),
  };

  return (
    <div className="flex flex-col gap-1.5">
      {/* Visually hidden label (the placeholder shows the field name, as in the
          design); screen readers still announce it. */}
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} placeholder={label} rows={4} className={cn(shared.className, "resize-y")} />
      ) : (
        <input {...shared} type={type} placeholder={label} autoComplete={autoComplete} />
      )}
      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-[15px] font-medium text-error dark:text-error-light">
          <CircleExclamationPoint size={16} aria-hidden="true" className="shrink-0" />
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className="sr-only">
          {hint}
        </p>
      )}
    </div>
  );
}
