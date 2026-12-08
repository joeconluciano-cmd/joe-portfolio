import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = { id: string; title: string; lead?: ReactNode };

/** Section title + one-line lead. The h2 id labels the <section> for screen readers. */
export function SectionHeading({ id, title, lead }: Props) {
  return (
    <Reveal className="mb-10 max-w-2xl md:mb-14">
      <h2 id={`${id}-title`} className="text-title font-bold tracking-[-0.035em] text-balance">
        {title}
      </h2>
      {lead && <p className="mt-4 text-lg text-pretty text-muted">{lead}</p>}
    </Reveal>
  );
}
