"use client";

import { m, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { useRef } from "react";
import { timeline } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  // The glowing line "draws" itself as you scroll through the timeline.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="experience" title="Where I've been" lead="Newest first." />

        <ol ref={listRef} className="relative max-w-3xl space-y-8 pl-12 sm:pl-16">
          {/* Track + animated fill */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[1.05rem] w-0.5 rounded-full bg-line sm:left-[1.55rem]" />
          <m.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute top-2 bottom-2 left-[1.05rem] w-0.5 origin-top rounded-full bg-gradient-to-b from-[var(--glow)] to-[var(--gold)] shadow-[0_0_12px_var(--glow)] sm:left-[1.55rem]"
          />

          {timeline.map((item, i) => {
            const Icon = item.kind === "education" ? GraduationCap : Briefcase;
            return (
              <Reveal as="li" key={item.title} delay={i * 0.06} className="relative">
                <span
                  aria-hidden="true"
                  className="glass absolute top-5 -left-12 grid size-9 place-items-center rounded-full bg-surface-strong text-link sm:-left-16 sm:size-[3.25rem]"
                >
                  <Icon className="size-4 sm:size-5" />
                </span>
                <div className="glass rounded-3xl p-6 sm:p-7">
                  <p className="text-sm font-semibold text-link">{item.period}</p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">{item.title}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 font-medium">
                    {item.org}
                    {item.place && (
                      <span className="inline-flex items-center gap-1 text-sm text-muted">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {item.place}
                      </span>
                    )}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-muted">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-[var(--glow)]" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
