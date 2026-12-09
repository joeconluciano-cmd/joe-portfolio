/**
 * POST /api/chat: the chatbot's server side.
 *
 * Runs on Vercel's servers, never in the visitor's browser, so the
 * GEMINI_API_KEY environment variable stays secret. The browser only sends
 * the conversation and gets back the reply text.
 */
import { systemPrompt } from "@/lib/chat-knowledge";
import { loadGuides } from "@/lib/guides-feed";

// ---- Limits that keep usage (and abuse) small ----
const MAX_MESSAGE_CHARS = 500; // per visitor message
const MAX_HISTORY = 10; // only the last N messages are sent to the model
const MAX_OUTPUT_TOKENS = 1024; // room for a short reply (and the model's thinking)
const RATE_LIMIT = 12; // messages per visitor...
const RATE_WINDOW_MS = 10 * 60 * 1000; // ...per 10 minutes

/*
 * Models to try, in order. "-latest" aliases always point at Google's newest
 * version, so this keeps working when Google releases new models. You can
 * force a specific model by adding a GEMINI_MODEL variable in Vercel.
 */
const MODELS = [process.env.GEMINI_MODEL, "gemini-flash-lite-latest", "gemini-flash-latest"].filter(
  (m): m is string => Boolean(m),
);
const API_BASE = process.env.GEMINI_API_BASE ?? "https://generativelanguage.googleapis.com/v1beta";

type ChatMessage = { role: "user" | "assistant"; text: string };

/*
 * Simple in-memory rate limit per IP address. Each Vercel server instance
 * keeps its own copy, so it is a speed bump rather than a wall; Google's
 * free-tier quota is the hard ceiling (and on the free tier there is no bill).
 */
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // never let the map grow unbounded
  return recent.length > RATE_LIMIT;
}

function reply(body: { reply?: string; error?: string }, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/** Accepts only a well-formed, size-limited conversation. */
function parseMessages(input: unknown): ChatMessage[] | null {
  if (!input || typeof input !== "object" || !Array.isArray((input as { messages?: unknown }).messages)) return null;
  const raw = (input as { messages: unknown[] }).messages;
  const messages: ChatMessage[] = [];
  for (const m of raw.slice(-MAX_HISTORY)) {
    if (!m || typeof m !== "object") return null;
    const { role, text } = m as { role?: unknown; text?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof text !== "string") return null;
    const trimmed = text.trim().slice(0, MAX_MESSAGE_CHARS);
    if (trimmed) messages.push({ role, text: trimmed });
  }
  // The conversation must end with the visitor's question.
  if (!messages.length || messages[messages.length - 1].role !== "user") return null;
  // Gemini expects the conversation to start with a user turn.
  while (messages.length && messages[0].role !== "user") messages.shift();
  return messages;
}

export async function POST(request: Request) {
  // Only accept calls from this website's own pages.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      /* malformed Origin header: treated as foreign below */
    }
    if (originHost !== host) return reply({ error: "This chat only works on Joe's website." }, 403);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return reply({ error: "The chat isn't set up yet. Please email Joe instead." }, 503);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return reply({ error: "That's a lot of questions! Please wait a few minutes and try again." }, 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply({ error: "Invalid request." }, 400);
  }
  const messages = parseMessages(body);
  if (!messages) return reply({ error: "Invalid request." }, 400);

  const payload = {
    systemInstruction: { parts: [{ text: systemPrompt(await loadGuides()) }] },
    contents: messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.text }],
    })),
    generationConfig: { maxOutputTokens: MAX_OUTPUT_TOKENS, temperature: 0.4 },
  };

  for (const model of MODELS) {
    let res: Response;
    try {
      res = await fetch(`${API_BASE}/models/${encodeURIComponent(model)}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20_000),
      });
    } catch {
      return reply({ error: "The assistant took too long to answer. Please try again." }, 504);
    }

    // Model name not available (renamed or retired): try the next one.
    if (res.status === 404) continue;

    if (res.status === 429) {
      return reply({ error: "The assistant is resting (daily limit reached). Please try again later or email Joe." }, 429);
    }
    if (!res.ok) {
      // Logged on Vercel (Logs tab) to help debugging; never sent to visitors.
      console.error(`Gemini error ${res.status} (${model}):`, (await res.text()).slice(0, 500));
      return reply({ error: "The assistant is unavailable right now. Please email Joe instead." }, 502);
    }

    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
    };
    const text = (data.candidates?.[0]?.content?.parts ?? [])
      .filter((p) => !p.thought && typeof p.text === "string")
      .map((p) => p.text)
      .join("")
      .trim();

    return reply({
      reply: text || "Sorry, I couldn't come up with an answer. Try asking another way, or email Joe.",
    });
  }

  console.error("No Gemini model available. Tried:", MODELS.join(", "));
  return reply({ error: "The assistant is unavailable right now. Please email Joe instead." }, 502);
}
