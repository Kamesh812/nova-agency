"use client";

// A small wrapper that fades and lifts its children into place the first time
// they scroll into view. Any section can use it, server components included:
// a server component can render a client component and pass children to it.

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  /** Seconds to wait before animating; use it to stagger items in a list. */
  delay?: number;
  className?: string;
};

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      // With reduced motion, `initial={false}` renders the final state directly.
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      // `once`: animate the first time only. `amount`: 20% must be visible.
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
