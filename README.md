# Joe Luciano: Portfolio

My personal portfolio, hand-coded with Next.js. It's the coded version of my
[Framer portfolio](https://joeluciano.framer.website/), built around a
**"Day & Night Sky"** idea: a living constellation at night and drifting clouds
in the sun by day, with a sun/moon toggle that sweeps between the two.

I'm an IT Support Technician (WeSupport Incorporated, assigned at UnionDigital
Bank) working toward web development and building AI agents.

## Screenshots

| Night | Day |
| --- | --- |
| ![Night theme on desktop](docs/screenshots/desktop-night.png) | ![Day theme on desktop](docs/screenshots/desktop-day.png) |
| ![Night theme on mobile](docs/screenshots/mobile-night.png) | ![Day theme on mobile](docs/screenshots/mobile-day.png) |

## Features

- Animated sky on a single `<canvas>`: twinkling, drifting constellation that
  reacts to the mouse, moonlight glow, the odd shooting star; clouds and sun by day
- Sun ⇄ moon toggle with a circular "sunrise" reveal (View Transitions API),
  remembers your choice and defaults to your system theme
- Glassmorphism UI with color tokens for both themes, WCAG AA contrast
- Typing effect, scroll reveals, 3D tilt project cards, scroll-drawn timeline
- Copy-email button with toast, sticky glass navbar with active-section highlight
- **AI chat assistant** (Google Gemini) that answers questions about me in English
  or Tagalog, using only this site's content; the API key stays on the server
- Respects `prefers-reduced-motion` (the sky becomes a still image)
- SEO: metadata, generated Open Graph image, favicon, sitemap, robots.txt
- Lighthouse: 100 / 100 / 100 / 100 on desktop, about 90 performance on mobile

## Tech stack

- [Next.js](https://nextjs.org) (App Router, static output) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) for UI animation
- HTML Canvas 2D for the sky (no 3D library needed)
- [lucide-react](https://lucide.dev) icons, `next/image` for optimized photos
- [Google Gemini API](https://ai.google.dev) for the chat assistant (via a Next.js API route)

## Run it locally (macOS)

You need [Node.js](https://nodejs.org) 20.9 or newer (`node -v` to check).

```bash
git clone https://github.com/joeconluciano-cmd/joe-portfolio.git
cd joe-portfolio
npm install
npm run dev
```

Open http://localhost:3000. Edits reload instantly.

Other scripts:

```bash
npm run build   # production build (also type-checks)
npm start       # serve the production build
npm run lint    # check code style and common mistakes
```

## Make it yours

| What | Where |
| --- | --- |
| All text, links, skills, projects, timeline | `src/data/content.ts` |
| Hero photo (full portrait, about 4:5) | `public/images/hero.jpg` |
| About photo (square, shown in a circle) | `public/images/about.jpg` |
| Resume | `public/resume.pdf` |
| Colors for both themes | `src/app/globals.css` (`:root` = day, `.dark` = night) |
| Site URL for SEO | `site.url` in `src/data/content.ts` |

**Chat assistant:** it reads everything from `src/data/content.ts`, so it stays
up to date automatically. It needs a free Gemini API key from
[Google AI Studio](https://aistudio.google.com/apikey):

- On Vercel: Project → Settings → Environment Variables → add `GEMINI_API_KEY`.
- To test the chat locally: create a file named `.env.local` in the project
  folder containing `GEMINI_API_KEY=your-key`. It is git-ignored, never commit it.
- Optional: set `GEMINI_MODEL` to force a specific model.

It also helps with common IT problems: it reads the guide list from my
[IT Fix Guide](https://it-fix-guide-v2.vercel.app) (`/guides.json`, cached for a
day), gives the first steps and links the matching guide page, in English or
Tagalog. If the guide site can't be reached, the chat still works without it.
Set `GUIDES_URL` to use a different guide list.

**Optional font:** download **Satoshi** for free from
[fontshare.com](https://www.fontshare.com/fonts/satoshi), and copy
`Satoshi-Variable.woff2` into `public/fonts/`. Without it the site uses
Segoe UI (Windows) or the system font (macOS/iOS).

## Project structure

```
src/
├── app/                 layout (SEO, theme script), page, global styles, icon, OG image
│   └── api/chat/        server route that talks to Gemini (keeps the key secret)
├── lib/chat-knowledge.ts  builds the assistant's instructions from content.ts
├── data/content.ts      ← all editable content
├── components/
│   ├── sky/             SkyCanvas + stars.ts + clouds.ts (the animated background)
│   ├── theme/           ThemeProvider (saved theme) + ThemeToggle (sun/moon)
│   ├── layout/          Navbar, Footer
│   ├── chat/            ChatWidget (bubble) + ChatPanel (window, loaded on demand)
│   ├── sections/        Hero, About, Skills, Projects, Experience, Contact
│   └── ui/              Reveal, ButtonLink, TiltCard, TypingText, Toast, …
└── hooks/               useActiveSection, useCopyToClipboard
```

### How the sky works

One fixed canvas sits behind the page. A single number, `mix`, goes from 0
(night) to 1 (day). Every frame the gradient is blended between night and day
colors, stars are drawn at opacity `1 - mix` and clouds at `mix`. When you flip
the theme, `mix` eases to its new value, so the morph comes for free. To stay
light it caps the number of stars, runs at 30fps on phones, starts only after
the page has loaded, and pauses when the tab is hidden.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new), then add
the `GEMINI_API_KEY` environment variable for the chat. Every push to `main`
redeploys automatically.

---

Designed & coded by Joe Luciano.
