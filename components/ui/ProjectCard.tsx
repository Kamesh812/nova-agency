import Image from "next/image";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
};

/**
 * One project as a rounded square photo with its name in brackets at the
 * bottom-left, like the reference design. On hover (or keyboard focus) the
 * photo darkens slightly and the category, year and description slide up.
 *
 * It only displays the typed `project` it receives. The card is not a link,
 * because these sample projects have no case-study pages yet; it is still
 * focusable (tabIndex 0) so keyboard users can reveal the details too.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const { title, category, year, description, image } = project;

  return (
    <article
      tabIndex={0}
      className="group relative aspect-square overflow-hidden rounded-[20px] bg-ink-raised outline-offset-4"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        // The real displayed width, so the browser downloads the smallest file
        // that is sharp enough: the screen width minus the page margins and the
        // gaps between cards. Three columns from 1024px (capped by the 1440px
        // container), two from 640px, one on phones.
        sizes="(min-width: 1440px) 440px, (min-width: 1024px) calc(33vw - 40px), (min-width: 640px) calc(50vw - 38px), calc(100vw - 40px)"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-focus-visible:scale-[1.05]"
      />

      {/* Neutral scrim at the bottom so the white label stays readable on any photo */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/75 via-black/25 to-transparent transition-opacity duration-500 lg:opacity-70 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100"
      />

      <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
        {/* Details: always visible on touch screens, revealed on hover/focus on desktop */}
        <div className="mb-3 translate-y-0 opacity-100 transition-all duration-500 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
          <p className="text-xs font-medium tracking-[0.12em] uppercase">
            <span className="sr-only">Category: </span>
            {category} · {year}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-snug text-white/90">{description}</p>
        </div>

        <h3 className="text-base font-bold tracking-wide uppercase md:text-lg">
          <span aria-hidden="true">[ </span>
          {title}
          <span aria-hidden="true"> ]</span>
        </h3>
      </div>
    </article>
  );
}
