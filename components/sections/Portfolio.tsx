import { projects } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Portfolio ("Work" in the navigation, so the section id is #work), built
 * like the reference: a black field, a huge centred "NOVA DESIGN STUDIO"
 * heading, a short intro, bracketed labels, and a grid of rounded square
 * project photos (3 columns on desktop, 2 on tablet, 1 on phone).
 *
 * `data-nav="dark"` tells the Navbar to use its dark style over this section.
 */
export function Portfolio() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      data-nav="dark"
      className="bg-night py-14 text-cream md:py-20"
    >
      <Container>
        <Reveal>
          <h2
            id="work-title"
            className="text-center font-wide text-[clamp(3rem,10vw,9.5rem)] leading-[0.88] font-extrabold tracking-[-0.045em] text-[#dadada] uppercase"
          >
            NOVA
            <br />
            Design Studio
          </h2>
          <p className="mx-auto mt-8 max-w-[22rem] text-[15px] leading-snug text-cream/90 md:mt-10">
            <span className="inline-block w-10" aria-hidden="true" />
            We are an independent creative studio. We build brands, websites and products that
            need no introduction at all.
          </p>
        </Reveal>

        <div className="mt-12 flex items-center justify-between text-sm font-medium tracking-[0.06em] uppercase md:mt-14">
          <p>[ Featured projects ]</p>
          <a href="#contact" className="transition-colors hover:text-accent">
            [ Hire us ]
          </a>
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.title}>
              <Reveal delay={(index % 3) * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
