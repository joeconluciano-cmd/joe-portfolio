/**
 * Loads the guide list from the IT Fix Guide site (/guides.json), so the
 * chatbot can point visitors to the right troubleshooting page.
 *
 * Cached for a day. If the guide site can't be reached, the chatbot still
 * works; it just won't know the individual guides.
 */
const GUIDES_URL = process.env.GUIDES_URL ?? "https://it-fix-guide-v2.vercel.app/guides.json";
const ONE_DAY = 60 * 60 * 24;

type GuideText = { title: string; url: string; steps: string[]; escalate: string };
export type FeedGuide = { slug: string; category: string; en: GuideText; tl: GuideText };

function isGuideText(v: unknown): v is GuideText {
  const g = v as GuideText;
  return (
    !!g &&
    typeof g.title === "string" &&
    typeof g.url === "string" &&
    /^https?:\/\//.test(g.url) &&
    Array.isArray(g.steps) &&
    g.steps.every((s) => typeof s === "string") &&
    typeof g.escalate === "string"
  );
}

let memory: { at: number; guides: FeedGuide[] } | null = null;

export async function loadGuides(): Promise<FeedGuide[]> {
  if (memory && Date.now() - memory.at < ONE_DAY * 1000) return memory.guides;
  try {
    const res = await fetch(GUIDES_URL, { next: { revalidate: ONE_DAY }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { guides?: unknown };
    if (!Array.isArray(data.guides)) throw new Error("unexpected format");
    const guides = data.guides.filter(
      (g): g is FeedGuide =>
        !!g && typeof g.slug === "string" && typeof g.category === "string" && isGuideText(g.en) && isGuideText(g.tl),
    );
    memory = { at: Date.now(), guides };
    return guides;
  } catch (err) {
    console.error("Could not load IT Fix Guide list:", err instanceof Error ? err.message : err);
    return memory?.guides ?? [];
  }
}
