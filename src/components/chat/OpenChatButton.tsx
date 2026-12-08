"use client";

import { MessageCircle } from "lucide-react";
import { OPEN_CHAT_EVENT } from "./ChatWidget";

/** "Try it" link on the chatbot project card: opens the chat window. */
export function OpenChatButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))}
      className="group/link inline-flex cursor-pointer items-center gap-1.5 font-semibold text-link"
    >
      <MessageCircle className="size-4" aria-hidden="true" />
      Try it now
    </button>
  );
}
