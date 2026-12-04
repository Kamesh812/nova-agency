import type { Metadata, Viewport } from "next";
import { Archivo, DM_Sans, Instrument_Serif, Poppins } from "next/font/google";
import { siteConfig } from "@/lib/data";
import { themeScript } from "@/lib/theme-script";
import { scrollScript } from "@/lib/scroll-script";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

// next/font downloads the fonts at build time and serves them from our own
// domain: no request to Google from the visitor's browser, no layout shift.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400", // Instrument Serif is not a variable font, so a weight is required
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap", // variable font: every weight from one file
});

// Hero headline only: Archivo is a variable font with a width ("wdth") axis,
// so one file gives us the extra-wide, heavy style of the reference design.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

// Contact title only: the chunky, rounded geometric capitals of the reference.
// Poppins is not a variable font, so we load just the one weight we use.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: "800",
  display: "swap",
});

const title = `${siteConfig.name} — ${siteConfig.tagline}`;

// SEO metadata. Next.js turns this object into <title>, <meta> and Open Graph
// tags in the <head>. The share image comes from app/opengraph-image.jpg and
// the favicon from app/icon.svg (file conventions, no code needed).
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url), // makes relative URLs absolute
  title: {
    default: title,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "creative agency",
    "design studio",
    "branding",
    "UI/UX design",
    "web development",
    "digital strategy",
    "Next.js",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

// Browser UI colour (mobile address bar): the site starts in light mode
export const viewport: Viewport = {
  themeColor: "#f7f5f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${dmSans.variable} ${archivo.variable} ${poppins.variable}`}
      // The head script may add the "dark" class before React loads, so the
      // class list on <html> can differ from the server HTML on purpose.
      suppressHydrationWarning
    >
      <head>
        {/* Before the first paint: apply a saved dark-mode choice (no flash) and
            make every fresh load start at the top of the page */}
        <script dangerouslySetInnerHTML={{ __html: `${themeScript};${scrollScript}` }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
