import Image from "next/image";
import type { Service } from "@/types";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  /** "light" = white card with charcoal text; "accent" = orange card. */
  tone?: "light" | "accent";
  className?: string;
};

/**
 * One service as a rounded card: title top-left, the service's icon in a
 * small circle top-right, the service photo in the middle and a short
 * description at the bottom.
 *
 * It receives a single typed `service` object (plus a colour `tone`) as props
 * and only displays it. The cards are not links, because there are no service
 * pages; that is why the circle holds the service's icon rather than an arrow.
 *
 * Contrast: on the orange card the large title is cream (WCAG AA for large
 * text) and the smaller description is charcoal (~5.3:1).
 */
export function ServiceCard({ service, tone = "light", className }: ServiceCardProps) {
  const { icon: Icon, title, description, image } = service;
  const isAccent = tone === "accent";

  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between gap-6 rounded-[20px] p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 md:p-7",
        isAccent ? "bg-accent" : "bg-white text-ink ring-1 ring-ink/10 dark:bg-ink-raised dark:text-cream dark:ring-cream/10",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h3
          className={cn(
            "text-[2.25rem] leading-[0.95] font-medium tracking-[-0.045em] md:text-[2.5rem]",
            isAccent && "text-cream",
          )}
        >
          {title}
        </h3>
        <span
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:-rotate-12",
            isAccent ? "bg-cream text-accent" : "bg-ink text-cream dark:bg-cream dark:text-ink",
          )}
        >
          <Icon aria-hidden="true" size={18} strokeWidth={2} />
        </span>
      </div>

      {/* Service photo: fixed 16:10 frame, cropped with object-cover; zooms
          slightly when the card is hovered. Lazy-loaded (below the fold). */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-ink/10">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 768px) 45vw, calc(100vw - 88px)"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
      </div>

      <p className={cn("max-w-[22rem] text-[15px] leading-snug", isAccent ? "text-ink" : "text-ink-soft dark:text-cream/70")}>
        {description}
      </p>
    </article>
  );
}
