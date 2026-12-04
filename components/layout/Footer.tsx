import type { ReactNode } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { services, siteConfig } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

const linkClass =
  "text-cream/75 underline-offset-4 transition-colors hover:text-accent hover:underline";

/** One titled column of footer links. */
function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold tracking-[0.14em] text-cream/50 uppercase">{title}</h2>
      <ul className="mt-5 flex flex-col gap-3 text-[15px]">{children}</ul>
    </div>
  );
}

/**
 * The page footer: a dark charcoal block that closes the page after the
 * peach contact band.
 * - Top: a large email line ("Have a project in mind?") and a pill button
 *   back to the contact form.
 * - Middle: the logo and studio blurb, then three link columns (Studio,
 *   Services, Contact with the email address and phone number).
 * - Bottom bar: copyright, the photo credit note and a "Back to top" link.
 *
 * `data-nav="dark"` tells the Navbar to switch to its dark style if the
 * footer ever sits under it.
 */
export function Footer() {
  return (
    <footer data-nav="dark" className="bg-night text-cream">
      <Container className="pt-16 md:pt-24">
        {/* Large email call to action */}
        <div className="flex flex-col gap-8 border-b border-cream/15 pb-14 md:pb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium tracking-[0.06em] text-cream/60 uppercase">
              Have a project in mind?
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-block font-display text-[clamp(2.25rem,6vw,5.5rem)] leading-[1] tracking-[-0.02em] break-all transition-colors hover:text-accent sm:break-normal"
            >
              {siteConfig.email}
            </a>
          </div>
          <a
            href="#contact"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-cream"
          >
            Start a project
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        {/* Logo, blurb and link columns */}
        <div className="grid gap-12 py-14 md:grid-cols-2 md:py-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-cream/75">
              {siteConfig.description}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid gap-10 sm:grid-cols-3 md:col-span-2 lg:col-span-7 lg:col-start-6"
          >
            <FooterColumn title="Studio">
              <li>
                <a href="#about" className={linkClass}>
                  About us
                </a>
              </li>
              <li>
                <a href="#work" className={linkClass}>
                  Work
                </a>
              </li>
              <li>
                <a href="#services" className={linkClass}>
                  Services
                </a>
              </li>
            </FooterColumn>

            <FooterColumn title="Services">
              {services.map((service) => (
                <li key={service.title}>
                  <a href="#services" className={linkClass}>
                    {service.title}
                  </a>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Contact">
              <li>
                <a href="#contact" className={linkClass}>
                  Contact form
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                {/* tel: links need the number without spaces */}
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className={linkClass}>
                  {siteConfig.phone}
                </a>
              </li>
            </FooterColumn>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-cream/15 py-8 text-sm text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {siteConfig.year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Photography via Unsplash, credited in the README.</p>
          <a
            href="#main"
            className="inline-flex w-fit items-center gap-2 text-cream transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
