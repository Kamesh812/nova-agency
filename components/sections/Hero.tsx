import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroVisual } from "./HeroVisual";

/**
 * Hero: a full-screen dark stage. A huge, extra-wide uppercase headline sits
 * over a 3D render, framed by small labels in the four corners.
 *
 * Server Component: the headline and copy are rendered to HTML on the server,
 * so they are visible (and indexable) before any JavaScript runs. The text
 * entrance is a CSS animation (`animate-rise`), so it does not wait for
 * hydration either. Only <HeroVisual /> ships JavaScript.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      data-nav="dark"
      className="relative isolate flex min-h-[calc(100dvh-4rem)] flex-col overflow-hidden bg-ink text-cream md:min-h-[calc(100dvh-5rem)]"
    >
      <HeroVisual />

      <Container className="flex flex-1 flex-col justify-between py-6 md:py-8">
        {/* Corner labels, top */}
        <div className="flex justify-between text-xs font-medium tracking-[0.14em] text-cream/70 uppercase">
          <span>Design &amp; technology studio</span>
          <span>Est. {siteConfig.year}</span>
        </div>

        <div className="py-14 md:py-20">
          {/*
            Archivo at 125% width ("font-stretch"), weight 800, uppercase.
            The <br> keeps the two-line rhythm on large screens; on phones the
            words wrap naturally.
          */}
          <h1
            id="hero-title"
            className="animate-rise font-wide text-[clamp(2.5rem,6.6vw,6.25rem)] leading-[0.92] font-extrabold tracking-[-0.01em] uppercase [font-stretch:125%]"
          >
            Brands that
            <br />
            burn brighter.
          </h1>

          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
            <p
              className="max-w-md animate-rise text-lg leading-relaxed text-cream/85 md:col-span-5"
              style={{ animationDelay: "120ms" }}
            >
              <strong className="font-semibold text-cream">NOVA Studio</strong> is an independent
              creative studio. We design brands, websites and digital products for companies that
              are ready to be noticed.
            </p>

            <div
              className="flex animate-rise flex-col gap-3 sm:flex-row md:col-span-6 md:col-start-7 md:justify-end"
              style={{ animationDelay: "240ms" }}
            >
              <ButtonLink href="#contact" variant="accent" icon={<ArrowUpRight size={18} />}>
                Start a project
              </ButtonLink>
              <ButtonLink href="#work" variant="outline-light" icon={<ArrowDown size={18} />}>
                View our work
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Corner labels, bottom. On phones only the scroll hint shows, so the
            two labels never wrap into each other. */}
        <div className="flex justify-end text-xs font-medium tracking-[0.14em] text-cream/70 uppercase sm:justify-between">
          <span className="hidden sm:inline">Available for select projects</span>
          <a href="#services" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
            Scroll to explore
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
