"use client";

import dynamic from "next/dynamic";
import { MessageCircle, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { chat } from "@/data/content";

/** Fire this event from anywhere (e.g. a "Try it" button) to open the chat. */
export const OPEN_CHAT_EVENT = "open-chat";

// The chat window's code is downloaded only when it's first needed,
// keeping the first page load fast (important for the mobile score).
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });

/** The floating chat bubble (bottom-right) that opens the assistant. */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false); // stays true once the panel has been loaded
  const buttonRef = useRef<HTMLButtonElement>(null);

  const show = useCallback(() => {
    setLoaded(true);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus(); // return focus to the bubble for keyboard users
  }, []);

  // Open from anywhere on the page (the project card's "Try it" button).
  useEffect(() => {
    window.addEventListener(OPEN_CHAT_EVENT, show);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, show);
  }, [show]);

  return (
    <>
      {loaded && <ChatPanel open={open} onClose={close} />}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? close() : show())}
        // Start downloading the chat window as soon as the visitor shows interest.
        onPointerEnter={() => void import("./ChatPanel")}
        onFocus={() => void import("./ChatPanel")}
        aria-label={open ? "Close chat" : chat.title}
        aria-expanded={open}
        aria-controls={open ? "chat-panel" : undefined}
        className="fixed right-3 bottom-5 z-50 grid size-14 cursor-pointer place-items-center rounded-full bg-primary text-on-primary shadow-[0_12px_32px_-8px_var(--glow)] transition-transform hover:-translate-y-0.5 sm:right-5"
      >
        {open ? <X className="size-6" aria-hidden="true" /> : <MessageCircle className="size-6" aria-hidden="true" />}
      </button>
    </>
  );
}
