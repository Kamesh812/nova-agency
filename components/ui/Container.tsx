import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  /** Render as another element, e.g. <Container as="nav">. Defaults to div. */
  as?: "div" | "section" | "header" | "footer" | "nav";
};

/**
 * The page's one frame: the same max width and the same outer margins
 * (20px phone, 32px tablet, 48px desktop) in every section.
 */
export function Container({ as = "div", className, ...props }: ContainerProps) {
  const Component: ElementType = as;
  return (
    <Component
      className={cn("mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12", className)}
      {...props}
    />
  );
}
