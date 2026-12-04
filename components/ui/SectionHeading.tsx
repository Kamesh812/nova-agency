import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Used as the h2's id, so the <section> can point to it with aria-labelledby. */
  id: string;
  title: string;
  description?: ReactNode;
  /**
   * "stacked" (default): paragraph under the heading, in a narrow column.
   * "split": on desktop, heading on the left and paragraph on the right,
   * so a full-width section header has no empty half.
   */
  layout?: "stacked" | "split";
  className?: string;
};

/**
 * The shared heading for every section after the hero: a large serif h2 and
 * an optional supporting paragraph. Colour is inherited from the section, so
 * it works on both the cream and the charcoal backgrounds.
 */
export function SectionHeading({
  id,
  title,
  description,
  layout = "stacked",
  className,
}: SectionHeadingProps) {
  const isSplit = layout === "split";

  return (
    <div
      className={cn(
        isSplit ? "grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10" : "max-w-xl",
        className,
      )}
    >
      <h2
        id={id}
        className={cn(
          "font-display text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[0.95] tracking-[-0.02em]",
          isSplit && "lg:col-span-6",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-lg leading-relaxed",
            isSplit ? "max-w-xl lg:col-span-5 lg:col-start-8" : "mt-6",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
