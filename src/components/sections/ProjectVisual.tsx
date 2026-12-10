import { Search, Sparkles } from "lucide-react";
import type { Project } from "@/data/content";

/**
 * Small illustrated previews for project cards, drawn with HTML/CSS
 * (no screenshots needed). Swap for real screenshots later via next/image.
 */
export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  const frame = "relative w-full overflow-hidden rounded-2xl border border-line bg-surface-strong";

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

  if (kind === "helpdesk") {
    const kpis = [
      { label: "Open", value: "14" },
      { label: "Urgent", value: "3" },
      { label: "Avg. fix", value: "6.2h" },
    ];
    // Opened (primary) vs resolved (gold) per day, as heights in %.
    const days = [
      [40, 30], [65, 50], [35, 45], [80, 60], [55, 70], [70, 55], [45, 60],
    ];
    const rows = [
      { ref: "AY-1082", title: "Printer offline on 3F", status: "Open" },
      { ref: "AY-1081", title: "VPN keeps disconnecting", status: "In progress" },
      { ref: "AY-1079", title: "Reset Outlook password", status: "Resolved" },
    ];
    return (
      <div className={`${frame} p-5`} aria-hidden="true">
        <div className="grid grid-cols-3 gap-2">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-xl border border-line bg-surface px-3 py-2">
              <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted">{k.label}</p>
              <p className="text-lg font-bold">{k.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-20 items-end gap-2 rounded-xl border border-line bg-surface px-3 pt-3 pb-2">
          {days.map(([opened, resolved], i) => (
            <div key={i} className="flex h-full flex-1 items-end justify-center gap-0.5">
              <span className="w-1/3 rounded-t bg-primary" style={{ height: `${opened}%` }} />
              <span className="w-1/3 rounded-t bg-[var(--gold)]" style={{ height: `${resolved}%` }} />
            </div>
          ))}
        </div>
        <ul className="mt-3 hidden space-y-1.5 sm:block">
          {rows.map((r) => (
            <li key={r.ref} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-2 text-xs">
              <span className="font-mono text-muted">{r.ref}</span>
              <span className="flex-1 truncate font-semibold">{r.title}</span>
              <span className="rounded-full bg-fg/[0.07] px-2 py-0.5 font-semibold">{r.status}</span>
            </li>
          ))}
        </ul>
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
