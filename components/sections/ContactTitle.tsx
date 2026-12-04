"use client";

// Client Component: the letters animate in when they scroll into view and
// react to the mouse, which needs Framer Motion in the browser.

import { motion, useReducedMotion } from "framer-motion";

/**
 * Each letter is placed by hand inside a box with a fixed 2.8:1 ratio:
 * `left`/`top` are percentages of that box, `size` is in `cqw` (1% of the
 * box's width, a CSS container query unit), so the whole composition scales
 * as one piece on every screen. Letters overlap on purpose, like the
 * reference; later letters sit on top of earlier ones.
 */
const LETTERS = [
  { char: "C", left: 0, top: 16, size: 30, rotate: -6 },
  { char: "O", left: 17, top: 8, size: 28, rotate: -3 },
  { char: "N", left: 34, top: 20, size: 24, rotate: -14 },
  { char: "T", left: 49, top: 0, size: 22, rotate: 8 },
  { char: "A", left: 52, top: 20, size: 32, rotate: 14 },
  { char: "C", left: 70, top: 2, size: 22, rotate: -12 },
  { char: "T", left: 80, top: 12, size: 27, rotate: 6 },
] as const;

const letterClass =
  "absolute inline-block cursor-default leading-none select-none " +
  // An outline in the page colour drawn behind the fill, so overlapping
  // letters stay legible (cream in light mode, near-black in dark mode)
  "[-webkit-text-stroke:0.07em_var(--page-bg)] [paint-order:stroke_fill]";

/**
 * "CONTACT us" as giant, tossed, overlapping letters (matching the reference).
 *
 * Accessibility: the visible letters are decorative and hidden from screen
 * readers; a visually hidden "Contact us" gives the heading its real name.
 * Motion: the letters drop in with a spring, one after another, the first time
 * the heading scrolls into view, and straighten up when hovered. With reduced
 * motion they simply appear in their resting positions.
 */
export function ContactTitle() {
  const reduce = useReducedMotion();

  return (
    <h2
      id="contact-title"
      // `@container` makes this box the reference for the `cqw` units below.
      // The negative bottom margin lets the "A" and "us" dip into the peach band.
      className="@container relative z-10 -mb-[6%] aspect-[2.8/1] w-full font-round font-extrabold text-accent uppercase"
    >
      <span className="sr-only">Contact us</span>

      <span aria-hidden="true">
        {LETTERS.map((letter, index) => (
          <motion.span
            key={index}
            className={letterClass}
            style={{
              left: `${letter.left}%`,
              top: `${letter.top}%`,
              fontSize: `${letter.size}cqw`,
              rotate: letter.rotate,
            }}
            initial={reduce ? false : { opacity: 0, y: -80, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: letter.rotate }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "spring", stiffness: 140, damping: 14, delay: index * 0.06 }}
            whileHover={reduce ? undefined : { rotate: 0, scale: 1.05 }}
          >
            {letter.char}
          </motion.span>
        ))}

        <motion.span
          className={`${letterClass} normal-case`}
          style={{ left: "26%", top: "57%", fontSize: "15cqw" }}
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.5 }}
        >
          us
        </motion.span>
      </span>
    </h2>
  );
}
