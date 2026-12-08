"use client";

import { m, type Variants } from "framer-motion";
import { Bot, Code2, Database, LayoutTemplate, Network, Wrench, type LucideIcon } from "lucide-react";
import { skills, type SkillGroup } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  wrench: Wrench,
  network: Network,
  code: Code2,
  database: Database,
  bot: Bot,
  layout: LayoutTemplate,
};

// Parent staggers its children: chips pop in one after another.
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.045 } } };
const chip: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 320, damping: 24 } },
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="skills"
          title="What I work with"
          lead="Day-to-day support skills on one side, the developer toolkit I'm growing on the other."
        />

        {/* One glass panel, one row per category: easier to scan than a wall of cards. */}
        <div className="glass divide-y divide-line overflow-hidden rounded-3xl">
          {skills.map((group) => {
            const Icon = icons[group.icon];
            return (
              <div
                key={group.category}
                className="grid gap-5 p-6 transition-colors hover:bg-fg/[0.03] sm:p-8 lg:grid-cols-12 lg:gap-8"
              >
                <div className="flex gap-4 lg:col-span-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-fg/[0.07] text-link">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight">{group.category}</h3>
                    <p className="mt-1 text-sm text-muted">{group.blurb}</p>
                  </div>
                </div>

                <m.ul
                  className="flex flex-wrap content-start gap-2 lg:col-span-8"
                  variants={list}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  {group.items.map((item) => (
                    <m.li
                      key={item}
                      variants={chip}
                      className="rounded-full border border-line bg-surface-strong px-3.5 py-1.5 text-[0.95rem] font-medium transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--glow)]"
                    >
                      {item}
                    </m.li>
                  ))}
                </m.ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
