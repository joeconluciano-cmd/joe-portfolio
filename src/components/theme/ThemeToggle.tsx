"use client";

import { m } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const spring = { type: "spring", stiffness: 220, damping: 18 } as const;

/**
 * One SVG that morphs between a sun and a moon:
 * - the core circle grows (small sun → full moon),
 * - a "shadow" circle slides in to carve the crescent,
 * - the rays rotate away and fade out.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      aria-label={isDark ? "Switch to day theme" : "Switch to night theme"}
      title={isDark ? "Switch to day theme" : "Switch to night theme"}
      className="group relative grid size-11 cursor-pointer place-items-center rounded-full text-fg transition-colors hover:bg-fg/10"
    >
      <svg viewBox="0 0 24 24" className="size-6 overflow-visible" aria-hidden="true">
        <mask id="moon-mask">
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <m.circle
            r="9"
            fill="black"
            initial={false}
            animate={isDark ? { cx: 17, cy: 7 } : { cx: 30, cy: 0 }}
            transition={spring}
          />
        </mask>

        <m.circle
          cx="12"
          cy="12"
          fill="currentColor"
          mask="url(#moon-mask)"
          initial={false}
          animate={{ r: isDark ? 9 : 5 }}
          transition={spring}
        />

        <m.g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ originX: "12px", originY: "12px" }}
          initial={false}
          animate={isDark ? { rotate: -90, scale: 0.4, opacity: 0 } : { rotate: 0, scale: 1, opacity: 1 }}
          transition={spring}
        >
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <line
                key={i}
                x1={12 + Math.cos(a) * 8}
                y1={12 + Math.sin(a) * 8}
                x2={12 + Math.cos(a) * 10.5}
                y2={12 + Math.sin(a) * 10.5}
              />
            );
          })}
        </m.g>
      </svg>
    </button>
  );
}
