import Image from "next/image";
import { Download, Gamepad2 } from "lucide-react";
import { hero, site, timeline } from "@/data/content";
import { ButtonLink } from "@/components/ui/Button";
import { TypingText } from "@/components/ui/TypingText";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  const current = timeline[0];
  const [first, ...rest] = site.name.split(" ");

  return (
    <section id="top" aria-label="Introduction" className="relative px-5 pt-28 pb-20 sm:pt-32 lg:min-h-[100svh] lg:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Text */}
        <div className="lg:col-span-7">
          <p className="rise text-lg font-medium text-muted sm:text-xl" style={delay(0)}>
            {hero.greeting}
          </p>
          <h1 className="text-display mt-2 font-black tracking-[-0.055em]">
            <span className="rise block" style={delay(80)}>
              {first}
            </span>
            <span className="rise block pl-[0.6em] sm:pl-[1em]" style={delay(180)}>
              {rest.join(" ")}
              <span className="text-gold">.</span>
            </span>
          </h1>

          <p className="rise mt-6 min-h-[2.5em] text-2xl font-semibold tracking-tight text-link sm:text-3xl" style={delay(320)}>
            <TypingText words={hero.roles} />
          </p>

          <p className="rise mt-4 max-w-[46ch] text-lg leading-relaxed text-pretty text-muted" style={delay(420)}>
            {hero.intro}
          </p>

          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={delay(520)}>
            <ButtonLink href="#projects">View projects</ButtonLink>
            <ButtonLink
              href={site.resume}
              download="Joe-Luciano-Resume.pdf"
              variant="glass"
              icon={<Download className="size-4" aria-hidden="true" />}
            >
              Download resume
            </ButtonLink>
          </div>

          <p className="rise mt-8 flex items-center gap-2 text-sm text-muted" style={delay(620)}>
            <Gamepad2 className="size-4" aria-hidden="true" />
            Online as <span className="font-semibold text-fg">{site.alias}</span>
          </p>
        </div>

        {/* Photo: full portrait, framed (not cropped to a circle) */}
        <div className="rise relative mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none" style={delay(240)}>
          <div className="glass relative rounded-[2.25rem] p-2.5 shadow-[0_30px_80px_-30px_var(--glow)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
              <Image
                src={hero.photo.src}
                alt={hero.photo.alt}
                fill
                priority
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 448px, 92vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Current role badge */}
          <div className="glass absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-surface-strong px-4 py-3 shadow-lg sm:-left-6">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm leading-tight">
              <span className="block text-muted">Currently at</span>
              <span className="block font-semibold">{current.org}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
