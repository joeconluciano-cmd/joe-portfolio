"use client";

import { AnimatePresence, m } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { chat } from "@/data/content";

type Message = { role: "user" | "assistant"; text: string; error?: boolean };

const MAX_CHARS = 500;
const MAX_QUESTIONS = 20; // per page visit

/** Turns URLs and email addresses in a reply into clickable links. */
function linkify(text: string): ReactNode {
  const parts = text.split(/(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g);
  return parts.map((part, i) => {
    const clean = part.replace(/[.,]$/, "");
    const trail = part.slice(clean.length);
    if (/^https?:\/\//.test(part))
      return (
        <Fragment key={i}>
          <a href={clean} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
            {clean}
          </a>
          {trail}
        </Fragment>
      );
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part))
      return (
        <Fragment key={i}>
          <a href={`mailto:${clean}`} className="font-semibold underline underline-offset-2">
            {clean}
          </a>
          {trail}
        </Fragment>
      );
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/**
 * The chat window itself. ChatWidget loads this file on demand the first
 * time the visitor opens the chat, so it adds nothing to the initial page load.
 */
export default function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", text: chat.greeting }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const asked = messages.filter((msg) => msg.role === "user").length;
  const showSuggestions = asked === 0;

  // Focus the input when opening; keep the newest message in view.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const question = text.trim().slice(0, MAX_CHARS);
    if (!question || loading) return;
    if (asked >= MAX_QUESTIONS) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "That's the question limit for this visit. Email Joe for anything else!", error: true },
      ]);
      return;
    }

    // Error bubbles are for the visitor only; they aren't sent back to the AI.
    const history = [...messages.filter((msg) => !msg.error), { role: "user" as const, text: question }];
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The greeting is ours, not the model's, so it is left out.
        body: JSON.stringify({ messages: history.slice(1) }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      setMessages((prev) => [
        ...prev,
        data.reply
          ? { role: "assistant", text: data.reply }
          : { role: "assistant", text: data.error ?? "Something went wrong. Please try again.", error: true },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "You seem to be offline. Check your connection and try again.", error: true },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="chat-panel"
          role="dialog"
          aria-label={chat.title}
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 340, damping: 30 }}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          style={{ transformOrigin: "bottom right" }}
          className="glass fixed right-3 bottom-24 z-50 flex h-[min(34rem,calc(100dvh-8rem))] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl bg-[var(--surface-strong)] shadow-2xl backdrop-blur-2xl sm:right-5 sm:w-96"
        >
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-line px-5 py-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold leading-tight">{chat.title}</p>
              <p className="truncate text-xs text-muted">{chat.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close chat"
              className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-fg/10"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "rounded-br-md bg-primary text-on-primary"
                      : msg.error
                        ? "rounded-bl-md border border-[var(--gold)] bg-surface text-fg"
                        : "rounded-bl-md bg-fg/[0.08] text-fg"
                  }`}
                >
                  <span className="sr-only">{msg.role === "user" ? "You: " : "Assistant: "}</span>
                  {msg.role === "assistant" ? linkify(msg.text) : msg.text}
                </p>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start" role="status" aria-label="Assistant is typing">
                <span className="flex gap-1 rounded-2xl rounded-bl-md bg-fg/[0.08] px-4 py-3.5" aria-hidden="true">
                  <span className="size-1.5 animate-bounce rounded-full bg-fg/60 [animation-delay:-0.3s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-fg/60 [animation-delay:-0.15s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-fg/60" />
                </span>
              </div>
            )}

            {showSuggestions && (
              <div className="flex flex-wrap gap-2 pt-1">
                {chat.suggestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void send(q)}
                    className="cursor-pointer rounded-full border border-line bg-surface px-3 py-1.5 text-left text-sm font-medium transition-colors hover:border-[var(--glow)]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={onSubmit} className="border-t border-line p-3">
            <div className="flex items-center gap-2">
              <label htmlFor="chat-input" className="sr-only">
                Your question
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={MAX_CHARS}
                autoComplete="off"
                placeholder="Ask a question…"
                className="min-h-11 flex-1 rounded-full border border-line bg-surface px-4 text-[0.95rem] text-fg placeholder:text-muted focus:border-[var(--glow)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send question"
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-on-primary transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="size-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 px-1 text-[0.7rem] leading-snug text-muted">{chat.privacyNote}</p>
          </form>
        </m.div>
      )}
    </AnimatePresence>
  );
}
