import { principles } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/** Text that runs around the rotating badge. */
const BADGE_TEXT = "Independent studio · Est. 2026 · ";

/**
 * A circular badge: the text follows an SVG circle (<textPath>) and the whole
 * badge turns slowly (CSS animation, switched off for reduced motion by the
 * global rule in globals.css). Decorative, so hidden from screen readers.
 */
function StudioBadge() {
  return (
    <div aria-hidden="true" className="flex flex-col items-center gap-5">
      <span className="h-14 w-px bg-ink/25 dark:bg-cream/25" />
      <div className="relative grid size-28 place-items-center">
        <svg viewBox="0 0 120 120" className="absolute inset-0 animate-[spin_24s_linear_infinite]">
          <defs>
            <path id="about-badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
          </defs>
          <text className="fill-ink text-[10.5px] dark:fill-cream font-medium tracking-[0.22em] uppercase">
            <textPath href="#about-badge-circle">{BADGE_TEXT}</textPath>
          </text>
        </svg>
        <span className="text-2xl font-bold tracking-tight">N.</span>
      </div>
      <span className="h-14 w-px bg-ink/25 dark:bg-cream/25" />
    </div>
  );
}

/** The orange pill with two overlapping dots, set inline in the headline. */
function HeadlinePill() {
  return (
    <span
      aria-hidden="true"
      className="mx-[0.12em] inline-flex h-[0.66em] w-[1.05em] items-center justify-center rounded-full bg-accent align-[-0.02em]"
    >
      <span className="size-[0.4em] rounded-full bg-ink" />
      <span className="-ml-[0.14em] size-[0.4em] rounded-full bg-ink" />
    </span>
  );
}

/**
 * About, laid out like the reference so it fits one desktop screen:
 * - Top: the rotating badge, the headline (with an inline pill) and the two
 *   studio paragraphs on the left; the three principles, each with a one-line
 *   summary between subtle dividers, on the right (where the reference shows
 *   its stats).
 * - Bottom: a giant condensed "NOVA" wordmark that fills the remaining height
 *   and is always shown whole.
 *
 * On desktop the section is exactly one screen tall (100dvh minus the 5rem
 * navbar). It is a flex column: the top block takes its natural height, and
 * the wordmark box takes the rest (`flex-1 min-h-0 overflow-hidden`), so it
 * can never push content onto the next screen. On phones and tablets the
 * section simply grows with its content.
 */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="overflow-hidden bg-apricot text-ink dark:bg-ember dark:text-cream lg:flex lg:h-[calc(100dvh-5rem)] lg:min-h-[36rem] lg:flex-col"
    >
      <Container className="pt-20 md:pt-24 lg:pt-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="hidden lg:col-span-2 lg:flex lg:justify-center">
            <StudioBadge />
          </div>

          <Reveal className="lg:col-span-6">
            <h2
              id="about-title"
              className="text-[clamp(2.5rem,4.6vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.035em]"
            >
              A small studio with <HeadlinePill />a sharp focus.
            </h2>
            <div className="mt-6 flex max-w-xl flex-col gap-4 text-[17px] leading-snug">
              <p>
                NOVA Studio is an independent team of designers, developers and strategists. We
                take on a small number of projects at a time, so every client works with senior
                people from the first workshop to launch day.
              </p>
              <p>
                Our work sits where brand meets product: identities that hold up on a phone screen,
                and websites that sound like the brand behind them.
              </p>
            </div>
          </Reveal>

          {/* The three principles, in the reference's stats spot */}
          <Reveal delay={0.1} className="lg:col-span-4">
            <ul className="border-b border-ink/20 dark:border-cream/20">
              {principles.map((principle) => (
                <li key={principle.title} className="border-t border-ink/20 py-4 dark:border-cream/20">
                  <h3 className="text-sm font-semibold tracking-[0.1em] uppercase">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-snug text-ink-soft dark:text-cream/70">{principle.summary}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>

      {/*
        Giant condensed wordmark: Archivo at 62% width ("font-stretch") and
        weight 900, sized in cqw (1% of this box's width) so it spans the full
        width. Line height 0.74 matches the capital letters' height, so the
        line box hugs the letters. On desktop this box fills whatever height is
        left and becomes a "size" container, so the type is also capped by the
        box height (135cqh × 0.74 ≈ 100% of the box) and the whole word stays
        visible on any screen.
      */}
      <Container className="mt-12 pb-6 md:mt-16 lg:mt-8 lg:min-h-0 lg:flex-1 lg:pb-5">
        <div
          aria-hidden="true"
          className="@container flex h-full items-end justify-center overflow-hidden lg:[container-type:size]"
        >
          <p className="text-center font-wide text-[48cqw] leading-[0.74] font-black tracking-[-0.02em] text-accent uppercase select-none [font-stretch:62%] lg:text-[min(48cqw,135cqh)]">
            NOVA
          </p>
        </div>
      </Container>
    </section>
  );
}
