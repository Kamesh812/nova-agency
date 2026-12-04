"use client";

import type { ReactNode } from "react";
import { LazyMotion, domAnimation } from "framer-motion";

/**
 * Loads Framer Motion's smaller "lazy" build for the whole page.
 *
 * Components use the lightweight `m.div` instead of `motion.div`, and only the
 * features this site needs are bundled: `domAnimation` covers animate, exit,
 * whileInView and whileHover. That is roughly half the JavaScript of the full
 * `motion` component. `strict` throws an error if a full `motion.*` component
 * is used by mistake, so the saving cannot be lost silently.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
