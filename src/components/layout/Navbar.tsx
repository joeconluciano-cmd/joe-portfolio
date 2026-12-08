"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/content";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { LogoMark } from "@/components/ui/LogoMark";

// "top" (the hero) is watched too, so no link is highlighted at the top of the page.
const ids = ["top", ...navLinks.map((l) => l.id)];

export function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main"
        className="glass mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full pr-2 pl-5 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.35)]"
      >
        <a href="#top" className="flex items-center gap-2 font-bold tracking-tight" onClick={() => setOpen(false)}>
          <LogoMark className="size-6 text-fg" />
          <span>{site.name}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id} className="relative">
                {isActive && (
                  <m.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-fg/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                    isActive ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-fg/10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="glass mx-auto mt-2 max-w-6xl rounded-3xl bg-[var(--surface-strong)] p-3 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((link, i) => (
                <m.li
                  key={link.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === link.id ? "location" : undefined}
                    className={`block rounded-2xl px-4 py-3 text-lg font-medium ${
                      active === link.id ? "bg-fg/10 text-fg" : "text-muted"
                    }`}
                  >
                    {link.label}
                  </a>
                </m.li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
