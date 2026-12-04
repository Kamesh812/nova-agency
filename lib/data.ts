import { CodeXml, Compass, Palette, PenTool } from "lucide-react";
import type { NavLink, Principle, Project, Service, SiteConfig } from "@/types";

/**
 * All site content lives here, separate from the components that display it.
 * Changing copy or adding a nav item never requires touching JSX.
 */
export const siteConfig: SiteConfig = {
  name: "NOVA Studio",
  tagline: "Brands that burn brighter",
  description:
    "NOVA Studio is an independent creative studio for branding, UI/UX design, web development and digital strategy.",
  email: "NovaStudio@gmail.com",
  phone: "+91 98765 43210", // placeholder number: replace with the real one before launch
  // Set NEXT_PUBLIC_SITE_URL in Vercel to the live URL (e.g. https://nova-agency.vercel.app)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  year: 2026,
};

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const services: Service[] = [
  {
    title: "UI/UX Design",
    icon: PenTool,
    description:
      "Interfaces people understand at first glance. We study how your users think, then design flows and screens that make the next step obvious.",
    deliverables: ["User research", "Wireframes", "Prototypes", "Design systems"],
    image: {
      src: "/images/services/ui-ux-design.webp",
      alt: "Two designers sketching website wireframes on paper beside a laptop showing interface concepts and colourful sticky notes.",
    },
  },
  {
    title: "Web Development",
    icon: CodeXml,
    description:
      "Fast, accessible websites built with Next.js and React, in clean code your team can keep working on long after launch.",
    deliverables: ["Marketing sites", "Web apps", "CMS setup", "Performance"],
    image: {
      src: "/images/services/web-development.webp",
      alt: "A laptop on a dark desk with a code editor open, showing JavaScript in a dark theme.",
    },
  },
  {
    title: "Branding",
    icon: Palette,
    description:
      "Identities with a point of view: the name, logo, type and colour that make you recognisable in a crowded market.",
    deliverables: ["Brand strategy", "Logo & identity", "Guidelines", "Packaging"],
    image: {
      src: "/images/services/branding.webp",
      alt: "Blank stationery on a beige backdrop with dried copper palm leaves and a ribbed glass holder, ready for a new identity.",
    },
  },
  {
    title: "Digital Strategy",
    icon: Compass,
    description:
      "A clear plan before the first pixel. We define your audience, your position and the numbers that tell you it is working.",
    deliverables: ["Market research", "Positioning", "Content plan", "Analytics"],
    image: {
      src: "/images/services/digital-strategy.webp",
      alt: "A spiral planner open on a wooden desk with “Content Strategy” handwritten on the page, beside a keyboard.",
    },
  },
];

// Fictional sample projects for the assignment. Photos are free-licence images
// (Unsplash) cropped to 4:5 and compressed into /public/images/portfolio. The Moneta screen
// is an original UI composited onto a real phone photo. Credits: README.md.
export const projects: Project[] = [
  {
    title: "Aura Skincare",
    category: "Branding & packaging",
    year: 2026,
    description:
      "A calm identity for a plant-based skincare line: a soft serif wordmark, rounded forms and packaging that feels like morning light.",
    image: {
      src: "/images/portfolio/aura-skincare.jpg",
      alt: "Three serum bottles on a travertine block against a soft beige backdrop, with dried wildflowers.",
    },
  },
  {
    title: "Forma Architects",
    category: "Web design & development",
    year: 2025,
    description:
      "A portfolio website for an architecture practice, built around large photographs and a layout grid borrowed from their floor plans.",
    image: {
      src: "/images/portfolio/forma-architects.jpg",
      alt: "A cantilevered concrete volume projecting from a dark facade, with a sunlit staircase below.",
    },
  },
  {
    title: "Ground Coffee",
    category: "Brand identity",
    year: 2025,
    description:
      "A bold identity for a specialty roaster, carried from coffee bags and cup sleeves to the sign above the door.",
    image: {
      src: "/images/portfolio/ground-coffee.jpg",
      alt: "Freshly roasted coffee beans turning in the cooling tray of a drum roaster, lit by a warm lamp.",
    },
  },
  {
    title: "Moneta Finance",
    category: "UI/UX design",
    year: 2026,
    description:
      "A personal finance app that turns a week of spending into one clear picture, designed for people who avoid spreadsheets.",
    image: {
      src: "/images/portfolio/moneta-finance.jpg",
      alt: "A hand holding a smartphone showing the Moneta app: total balance, quick actions, a weekly spending chart and recent transactions.",
    },
  },
  {
    title: "Halo Audio",
    category: "Product identity",
    year: 2025,
    description:
      "A quiet visual language for an independent audio brand: matte surfaces, a single ring of light and calm, confident typography.",
    image: {
      src: "/images/portfolio/halo-audio.webp",
      alt: "Close-up of a matte grey headphone ear cup with a white ring, with soft plant and window light behind.",
    },
  },
  {
    title: "Terra Ceramics",
    category: "E-commerce & art direction",
    year: 2026,
    description:
      "An online shop and photography direction for a small ceramics studio, letting the texture of each handmade piece lead.",
    image: {
      src: "/images/portfolio/terra-ceramics.webp",
      alt: "Black-and-white close-up of three broken clay vessels in a row, lit softly from the side.",
    },
  },
];

export const principles: Principle[] = [
  {
    title: "One team, start to finish",
    description:
      "The people who shape your strategy also design and build it, so nothing gets lost in a hand-off.",
    summary: "The people who plan it also design and build it.",
  },
  {
    title: "Strategy before pixels",
    description:
      "Every project starts with your audience and your goals. The design follows from them, not the other way round.",
    summary: "Your audience and goals first; the design follows.",
  },
  {
    title: "Built to last",
    description:
      "Accessible, fast and documented work that your own team can keep improving long after launch.",
    summary: "Accessible, fast work your team can keep improving.",
  },
];

// Unsplash photographers whose images are on the page, credited in the footer
// and (with sources and edit notes) in the README.
export const photoCredits = [
  { name: "ilgmyzin", url: "https://unsplash.com/photos/hROoLloTfWQ" },
  { name: "UX Indonesia", url: "https://unsplash.com/photos/pqzRfBhd9r0" },
  { name: "AltumCode", url: "https://unsplash.com/photos/PNbDkQ2DDgM" },
  { name: "Andrzej Gdula", url: "https://unsplash.com/photos/-Bwt4GfHW1k" },
  { name: "Walls.io", url: "https://unsplash.com/photos/Z1Sh0Ti7bqQ" },
  { name: "Aleksandrs Karevs", url: "https://unsplash.com/photos/V2Ks2FTkdEk" },
  { name: "Ivan Rohovchenko", url: "https://unsplash.com/photos/l2IVoh04Fco" },
  { name: "Scott Soltys-Curry", url: "https://unsplash.com/photos/7p4SmQtWFHU" },
  { name: "David Dvořáček", url: "https://unsplash.com/photos/19-rJG0QENU" },
  { name: "Petr Macháček", url: "https://unsplash.com/photos/btxp7v1WNCo" },
  { name: "Bret Lama", url: "https://unsplash.com/photos/-R49cJT8VTI" },
];
