import { Search, Sparkles } from "lucide-react";
import type { Project } from "@/data/content";

/**
 * Small illustrated previews for project cards, drawn with HTML/CSS
 * (no screenshots needed). Swap for real screenshots later via next/image.
 */
export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  const frame = "relative h-full w-full overflow-hidden rounded-2xl border border-line bg-surface-strong";

  if (kind === "guide") {
    const topics = ["Wi-Fi / Network", "Printer", "Password / Account", "Email", "Slow computer", "Software"];
    return (
      <div className={`${frame} p-5`}>
        <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-muted">
          <Search className="size-4" aria-hidden="true" />
          <span>Printer won&apos;t print…</span>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {topics.map((t, i) => (
            <li
              key={t}
              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                i === 1 ? "border-[var(--glow)] bg-glow-soft" : "border-line bg-surface"
              }`}
            >
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-4 hidden rounded-xl border border-line bg-surface p-3.5 text-xs leading-5 sm:block">
          <p className="font-semibold">Printer won&apos;t print</p>
          <ol className="mt-1 list-decimal pl-4 text-muted">
            <li>Check it&apos;s on, online and has paper.</li>
            <li>Clear stuck jobs from the print queue.</li>
            <li>Restart the printer and your computer.</li>
          </ol>
        </div>
      </div>
    );
  }

  if (kind === "framer") {
    return (
      <div className={frame}>
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate text-xs text-muted">joeluciano.framer.website</span>
        </div>
        <div className="grid grid-cols-5 gap-3 p-4" aria-hidden="true">
          <div className="col-span-3 space-y-2">
            <div className="h-4 w-4/5 rounded bg-fg/70" />
            <div className="h-4 w-3/5 rounded bg-fg/70" />
            <div className="h-2.5 w-full rounded bg-fg/15" />
            <div className="h-2.5 w-5/6 rounded bg-fg/15" />
            <div className="mt-3 h-7 w-24 rounded-full bg-primary" />
          </div>
          <div className="col-span-2 rounded-xl bg-gradient-to-br from-[var(--glow)] to-[var(--gold)] opacity-70" />
        </div>
      </div>
    );
  }

  if (kind === "code") {
    return (
      <div className={`${frame} p-5 font-mono text-[0.8rem] leading-6`} aria-hidden="true">
        <p><span className="text-link">export function</span> <span className="font-bold">Sky</span>() {"{"}</p>
        <p className="pl-4"><span className="text-link">const</span> mix = theme === <span className="text-gold">&quot;day&quot;</span> ? 1 : 0;</p>
        <p className="pl-4">drawStars(ctx, 1 - mix);</p>
        <p className="pl-4">drawClouds(ctx, mix);</p>
        <p>{"}"}</p>
      </div>
    );
  }

  // chatbot (coming soon)
  return (
    <div className={`${frame} flex flex-col justify-end gap-2 p-5`} aria-hidden="true">
      <div className="ml-auto max-w-[75%] rounded-2xl rounded-br-md bg-primary px-4 py-2 text-sm text-on-primary">
        What does Joe do day to day?
      </div>
      <div className="flex max-w-[75%] items-center gap-2 rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-2.5">
        <Sparkles className="size-4 text-gold" />
        <span className="flex gap-1">
          <span className="size-1.5 animate-bounce rounded-full bg-fg/60 [animation-delay:-0.3s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-fg/60 [animation-delay:-0.15s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-fg/60" />
        </span>
      </div>
    </div>
  );
}
