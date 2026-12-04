import { siteConfig } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "./ContactForm";
import { ContactTitle } from "./ContactTitle";

/**
 * Contact, built like the reference: giant tumbling "CONTACT us" letters on
 * cream, then a full-width peach band with the form on the left and a short
 * invitation with the studio email on the right.
 *
 * It carries id="contact" so every "Contact" and "Start a project" link
 * scrolls here. The big letters are its heading (id "contact-title").
 */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="overflow-hidden pt-24 md:pt-32 lg:pt-40"
    >
      <Container>
        <ContactTitle />
      </Container>

      <div className="bg-peach dark:bg-ember">
        {/* Top padding leaves room for the letters that dip into the band */}
        <Container className="grid gap-12 pt-[calc(6%+2.5rem)] pb-16 md:pb-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <ContactForm email={siteConfig.email} />
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:col-start-8">
            <p className="text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.15] font-medium tracking-[-0.02em]">
              Unleash your brand&apos;s full potential with an independent studio for brands,
              websites and digital products.
            </p>
            <div className="text-[15px]">
              <p className="text-ink-soft dark:text-cream/70">Prefer email?</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-1 inline-block text-lg font-semibold underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
