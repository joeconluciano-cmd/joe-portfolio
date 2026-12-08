"use client";

import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import type { ReactNode } from "react";

/**
 * LazyMotion + the small `m` component (instead of `motion`) keeps the
 * Framer Motion bundle lean. `reducedMotion="user"` makes every animation
 * respect the visitor's "reduce motion" OS setting automatically.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
