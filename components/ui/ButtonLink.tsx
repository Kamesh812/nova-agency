import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "accent" | "outline-light";

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: Variant;
  /** Optional icon shown after the label; it shifts slightly on hover. */
  icon?: ReactNode;
};

/*
 * Contrast note: white text on the orange accent is only ~3:1 and fails WCAG AA for
 * normal text. So the primary button is charcoal with cream text, and turns
 * orange with charcoal text (~5.3:1) on hover.
 */
const variants: Record<Variant, string> = {
  primary: "bg-ink text-cream hover:bg-accent hover:text-ink",
  secondary: "bg-sand text-ink hover:bg-ink hover:text-cream",
  // For dark backgrounds (the hero): orange with charcoal text (~5.3:1),
  // and a cream outline that fills on hover.
  accent: "bg-accent text-ink hover:bg-cream",
  "outline-light": "border-2 border-cream/40 text-cream hover:border-cream hover:bg-cream hover:text-ink",
};

/**
 * A link styled as a button. It navigates (to a section or a page), so it is
 * an <a>, not a <button>; buttons are for actions such as submitting a form.
 */
export function ButtonLink({
  variant = "primary",
  icon,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium",
        "transition-colors duration-300 active:scale-[0.98]",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
      {icon && (
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          {icon}
        </span>
      )}
    </a>
  );
}
