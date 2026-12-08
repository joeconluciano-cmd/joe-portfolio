import Image from "next/image";
import { about } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="about" title={about.title} />

        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Circular photo with a glowing, slowly rotating ring */}
          <Reveal className="mx-auto lg:col-span-4 lg:mx-0">
            <div className="relative size-60 sm:size-72">
              <div className="ring-glow absolute -inset-2 rounded-full opacity-90 blur-md" aria-hidden="true" />
              <div className="ring-glow absolute -inset-1 rounded-full" aria-hidden="true" />
              <div className="relative size-full overflow-hidden rounded-full border-4 border-[var(--surface-strong)]">
                <Image src={about.photo.src} alt={about.photo.alt} fill sizes="288px" className="object-cover" />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="glass rounded-3xl p-6 sm:p-9">
              <div className="space-y-5 text-lg leading-relaxed text-pretty">
                {about.story.map((p, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <p className={i === 0 ? "text-fg" : "text-muted"}>{p}</p>
                  </Reveal>
                ))}
              </div>

              <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-line pt-7 sm:grid-cols-2">
                {about.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-sm text-muted">{f.label}</dt>
                    <dd className="mt-0.5 font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
