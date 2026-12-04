import { ArrowUpRight, ChevronDown } from "lucide-react";
import { services } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";

/*
 * Where each card sits in the desktop grid (4 columns × 2 rows), in the same
 * order as `services` in lib/data.ts. The offset pattern mirrors the
 * reference design: two cards top-left, two cards bottom-right.
 * Full class names are written out so Tailwind can find them in the source.
 */
const PLACEMENT = [
  { className: "lg:col-start-1 lg:row-start-1", tone: "light" }, // UI/UX Design
  { className: "lg:col-start-3 lg:row-start-2", tone: "light" }, // Web Development
  { className: "lg:col-start-2 lg:row-start-1", tone: "accent" }, // Branding
  { className: "lg:col-start-4 lg:row-start-2", tone: "accent" }, // Digital Strategy
] as const;

/**
 * Services: a warm cream (linen) field with a right-aligned two-tone heading
 * and an offset grid of white and orange cards.
 * Desktop: 4×2 grid with the cards offset diagonally, a short note in an empty
 * cell, and the intro + "View our work" bottom-left.
 * Tablet: 2 columns. Phone: 1 column, then the intro and button.
 *
 * It is a light section, so it has no `data-nav="dark"` marker and the Navbar
 * keeps its light style here.
 */
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="bg-linen py-20 text-ink md:py-28 dark:bg-dusk dark:text-cream"
    >
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-ink/25 px-3 py-1 text-xs dark:border-cream/25">
            <ChevronDown size={12} aria-hidden="true" className="text-accent" />
            Services
          </span>

          <Reveal>
            <h2
              id="services-title"
              className="text-[clamp(2.5rem,5.4vw,5rem)] leading-[0.92] font-medium tracking-[-0.05em] lg:text-right"
            >
              <span className="text-accent">Four disciplines,</span>
              <br />
              one studio.
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-3 md:mt-16 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              delay={index * 0.08}
              className={PLACEMENT[index]?.className}
            >
              <ServiceCard service={service} tone={PLACEMENT[index]?.tone ?? "light"} />
            </Reveal>
          ))}

          {/* A short note in the empty cell, as in the reference (desktop only) */}
          <p className="hidden self-center justify-self-center text-[15px] leading-tight text-ink/80 lg:col-start-3 dark:text-cream/80 lg:row-start-1 lg:block">
            You don&apos;t need everything —
            <br />
            just what works.
          </p>

          {/* Intro and call to action, bottom-left on desktop */}
          <div className="mt-8 flex flex-col items-start justify-end gap-8 md:col-span-2 lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:pr-16">
            <p className="max-w-md text-[17px] leading-snug text-ink dark:text-cream">
              Strategy, design and engineering under one roof, so your brand, your website and your
              product speak with the same voice. Everything we do is focused on clarity and real
              results.
            </p>
            <a
              href="#work"
              className="group inline-flex items-center gap-4 rounded-full border border-ink/40 py-1.5 pr-1.5 pl-5 text-[15px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-cream dark:border-cream/40 dark:hover:border-cream dark:hover:bg-cream dark:hover:text-ink"
            >
              View our work
              <span className="grid size-9 place-items-center rounded-full bg-ink text-accent transition-transform dark:bg-cream duration-300 group-hover:rotate-45">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
