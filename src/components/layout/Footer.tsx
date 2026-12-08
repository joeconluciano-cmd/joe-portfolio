import { site } from "@/data/content";
import { LogoMark } from "@/components/ui/LogoMark";

// This is a static site, so the year is set when the site is built.
// Every push to GitHub triggers a new Vercel build, which keeps it current.
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="px-5 pt-10 pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line pt-8 text-sm text-muted sm:flex-row">
        <p className="flex items-center gap-2">
          <LogoMark className="size-4 text-fg" />
          Designed &amp; coded by {site.name}
        </p>
        <p>© {year}</p>
      </div>
    </footer>
  );
}
