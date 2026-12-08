"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * LazyMotion + the small `m` component (instead of `motion`) keeps the
 * Framer Motion bundle lean. `reducedMotion="user"` makes every animation
 * respect the visitor's "reduce motion" OS setting automatically.
 * The features are imported lazily (a separate chunk loaded after the page
 * is interactive) to keep the initial load fast.
 */
const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
