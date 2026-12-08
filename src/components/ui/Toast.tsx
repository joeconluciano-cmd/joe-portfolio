"use client";

import { AnimatePresence, m } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

type Props = { message: string | null };

/**
 * Small confirmation bubble at the bottom of the screen. The live region is
 * always mounted so screen readers announce the message when it appears.
 */
export function Toast({ message }: Props) {
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <m.div
            key={message}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="glass flex items-center gap-2 rounded-full bg-surface-strong px-5 py-3 font-medium shadow-lg"
          >
            <CheckCircle2 className="size-5 text-link" aria-hidden="true" />
            {message}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
