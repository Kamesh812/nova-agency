import type { LucideIcon } from "lucide-react";

/** A link in the main navigation. `href` points at a section id on the page. */
export type NavLink = {
  label: string;
  href: `#${string}`;
};

export type SiteConfig = {
  name: string;
  tagline: string;
  description: string;
  email: string;
  /** Phone number as shown to visitors, e.g. "+91 98765 43210". */
  phone: string;
  /** Absolute URL of the deployed site; used for SEO metadata and the sitemap. */
  url: string;
  /** Shown in the footer. Fixed, not `new Date()`, so the page stays fully static. */
  year: number;
};

/** A service card. `icon` is the Lucide component itself, not a string. */
export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables: string[];
  /** Photo shown at the top of the card. `src` is a path inside /public. */
  image: {
    src: `/images/${string}`;
    alt: string;
  };
};

/** A portfolio project. `image` is a path inside /public. */
export type Project = {
  title: string;
  category: string;
  year: number;
  description: string;
  image: {
    src: `/images/${string}`;
    alt: string;
  };
};

/** A working principle shown in the About section. */
export type Principle = {
  title: string;
  description: string;
  /** One-line version shown in the compact About layout. */
  summary: string;
};

/** The three fields of the contact form. */
export type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

/** One error message per invalid field; a missing key means the field is valid. */
export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

/**
 * What the server action returns. A "discriminated union": checking `status`
 * tells TypeScript which other properties exist.
 */
export type ContactFormResult =
  | { status: "success"; name: string }
  | { status: "error"; message: string; errors?: ContactFormErrors };
