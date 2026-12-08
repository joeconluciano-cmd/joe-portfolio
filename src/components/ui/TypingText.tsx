"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Props = { words: string[]; className?: string };

/**
 * Types each word, pauses, deletes it, then moves to the next.
 * Screen readers get the full list once (the animated text is aria-hidden),
 * and with reduced motion we simply show the first word.
 */
export function TypingText({ words, className }: Props) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    let delay = deleting ? 38 : 75;
    if (!deleting && text === word) delay = 1800; // hold the full word
    if (deleting && text === "") delay = 350;

    const t = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => window.clearTimeout(t);
  }, [text, deleting, index, words, reduce]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">
        {reduce ? words[0] : text}
        <span className="ml-0.5 inline-block w-[2px] translate-y-[0.12em] animate-pulse bg-current align-baseline">
          &nbsp;
        </span>
      </span>
    </span>
  );
}
