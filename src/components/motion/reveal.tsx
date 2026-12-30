"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** Position in a row, so items follow one another. */
  order?: number;
  className?: string;
}

/** Slides content up a little as it scrolls into view. Text stays readable throughout. */
export function Reveal({ children, order = 0, className }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ y: 28 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.5, delay: order * 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
