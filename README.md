# FINTRIXITY: see where your money moves

> **Concept project.** FINTRIXITY is a fictional financial-analytics product. Every company, figure and price on the site is demo data. No real financial services.

![FINTRIXITY hero: a glowing ring casts a beam of light onto a startup-finance dashboard](docs/design/comps/hero-desktop.png)

**Live site:** https://badersalis.github.io/fintrixity-website/

A premium marketing site for an imaginary fintech: an immersive WebGL hero ("the Core", a ring of light that lands on the product) and a realistic, animated dashboard preview with working interactions. Designed & built by **[bader.salis](https://www.behance.net/theawesomebss)**, product designer and full-stack product engineer.

## What's inside
- **The Core:** an original WebGL1 fragment shader (about 3.5 KB). A tilted energy ring emits a beam that flares across the dashboard's top edge and reacts to the cursor. It's lazy-loaded, paused off-screen, capped DPR, with a CSS fallback and a still frame under reduced motion.
- **Dashboard preview:** cash, net burn, runway and MRR with count-ups and sparklines; a cash-flow chart with a forecast range, hover tooltips and a 3M/6M/12M switch; spend categories, transactions, multi-currency accounts, savings goals and investments. Every figure is derived from one typed fixture (`src/data/fixture.ts` → `src/lib/finance.ts`).
- **Sections:** bento features with micro-visuals and cursor light, how it works, pricing with a monthly/yearly toggle, an accessible FAQ, and a concept dialog.
- **Quality:** static export, no cookies or trackers, self-hosted fonts, WCAG AA contrast, keyboard support, `prefers-reduced-motion` everywhere.

## Stack
Next.js 16 (static export) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react · Vitest · Playwright · GitHub Actions → GitHub Pages.

## Run it
```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static export to out/
npm run serve      # serve out/ on :4173
npm test           # unit tests (finance + formatting)
npm run e2e        # Playwright against the static export
```
Add `?capture=1` to any URL to freeze animations for deterministic screenshots.

## Project docs
The design and delivery record is in [`docs/`](docs/): brief, requirements, visual direction, UX and motion specs, the approved [design prototype](docs/design/prototype/index.html), architecture, threat model and decision log.

---
Designed & built by **bader.salis** · [Behance](https://www.behance.net/theawesomebss) · [LinkedIn](https://www.linkedin.com/in/bader-sa%C3%A2dou-salissou-16443b420/) · Want something like this? awesomebss39@gmail.com
