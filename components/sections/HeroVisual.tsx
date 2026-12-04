"use client";

// Client Component: Framer Motion animates in the browser.

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
// Static import: Next.js reads the size at build time (no layout shift) and
// generates a tiny blurred placeholder.
import heroRender from "@/public/images/hero/hero-render.webp";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The 3D render behind the hero headline.
 *
 * - Decorative: the wrapper is aria-hidden and the image has an empty alt,
 *   so screen readers skip it and read the headline instead.
 * - A radial mask fades the render's edges into the charcoal background, so
 *   there is never a visible rectangle where the image ends.
 * - It settles in with a gentle scale, then drifts very slowly up and down.
 *   Both are switched off for visitors who prefer reduced motion.
 * - On phones it sits behind the text at reduced opacity, keeping the
 *   headline readable; from tablet width up it moves to the right.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center md:justify-end"
    >
      <motion.div
        className="relative aspect-square w-[120vw] max-w-[920px] opacity-60 [mask-image:radial-gradient(closest-side,black_60%,transparent)] md:mr-[-6vw] md:w-[64vw] md:opacity-100"
        initial={reduce ? false : { scale: 0.92 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease }}
      >
        <motion.div
          className="absolute inset-0"
          animate={reduce ? undefined : { y: [0, -16, 0], rotate: [0, 2, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={heroRender}
            alt=""
            fill
            preload // load early: it is the main visual of the first screen
            placeholder="blur"
            // Rendered at 64vw (max 920px) from tablet up. On phones the box is
            // 120vw but faded at the edges and at 60% opacity, so a full-screen
            // width is plenty.
            sizes="(min-width: 768px) min(64vw, 920px), 100vw"
            // Decorative, masked and partly transparent: a lower quality is invisible
            quality={60}
            className="object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
