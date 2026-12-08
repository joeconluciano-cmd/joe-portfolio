"use client";

import { Copy, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { contact, site, socials } from "@/data/content";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Toast } from "@/components/ui/Toast";

export function Contact() {
  const copy = useCopyToClipboard();
  const [toast, setToast] = useState<string | null>(null);

  // Hide the toast after a moment.
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  async function onCopy() {
    const ok = await copy(site.email);
    setToast(ok ? "Email copied to clipboard" : "Couldn't copy. Select the address above instead.");
  }

  const social = "grid size-12 place-items-center rounded-full glass transition-transform hover:-translate-y-0.5 hover:bg-surface-strong";

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-5 py-24 md:py-32">
      <Reveal className="mx-auto max-w-6xl">
        <div className="glass relative overflow-hidden rounded-[2.25rem] px-6 py-14 sm:px-12 sm:py-20">
          {/* Soft glow in the corner, tinted by the theme */}
          <div aria-hidden="true" className="absolute -top-32 -right-32 size-96 rounded-full bg-[var(--glow)] opacity-25 blur-3xl" />

          <div className="relative max-w-3xl">
            <h2 id="contact-title" className="text-title font-bold tracking-[-0.035em] text-balance">
              {contact.title}
            </h2>
            <p className="mt-4 text-lg text-muted">{contact.text}</p>

            <a
              href={`mailto:${site.email}`}
              className="mt-8 inline-block text-2xl font-bold tracking-tight break-all underline decoration-[var(--glow)] decoration-2 underline-offset-8 transition-[text-decoration-color] hover:decoration-[var(--gold)] sm:text-4xl"
            >
              {site.email}
            </a>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href={`mailto:${site.email}`} icon={<Mail className="size-4" aria-hidden="true" />}>
                Send an email
              </ButtonLink>
              <button
                type="button"
                onClick={onCopy}
                className="glass inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full px-6 font-semibold transition-transform hover:-translate-y-0.5 hover:bg-surface-strong"
              >
                <Copy className="size-4" aria-hidden="true" />
                Copy email
              </button>
              <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className={social}>
                <GithubIcon className="size-5" />
              </a>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className={social}>
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
      <Toast message={toast} />
    </section>
  );
}
