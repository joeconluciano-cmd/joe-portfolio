"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently in the middle of the screen,
 * so the navbar can highlight it. Uses IntersectionObserver (no scroll
 * listeners, so it's cheap).
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A thin band across the middle of the viewport decides the winner.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
