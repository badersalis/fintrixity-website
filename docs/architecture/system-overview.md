# Architecture: FINTRIXITY marketing site (v1)

**Shape:** a static single-page marketing site with a client-side dashboard demo. There's no backend, data store, auth or AI (D-001). It's served from GitHub Pages and built by GitHub Actions.

```
GitHub repo (main) ──push──▶ Actions: lint · typecheck · vitest · build (next export) · playwright
                                         │
                                         ▼
                          upload-pages-artifact (out/) ──▶ GitHub Pages
                                                         https://badersalis.github.io/fintrixity-website/
Browser ◀── static HTML/CSS/JS + self-hosted fonts (no third-party requests, no cookies)
```

## Stack (versions as of 2026-11-30)
| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 16 (App Router), `output: "export"`, React 19, TypeScript strict | `trailingSlash: true`, `images.unoptimized`. `basePath` comes from `NEXT_PUBLIC_BASE_PATH` (`/fintrixity-website` in CI, empty locally) |
| Styling | Tailwind CSS 4 for design tokens (`@theme`) and utilities. The section styles are **ported 1:1 from the approved prototype** into `src/styles/*.css` (D-010) | Keeps pixel parity with the approved design and avoids re-authoring the bespoke effects in utility classes |
| Fonts | `next/font/google`: Geist, Geist Mono, Instrument Serif (italic) | Self-hosted at build time, so the browser makes no request to Google (NFR-4) |
| Icons | `lucide-react` (ISC), imported per icon | Tree-shaken |
| Motion | CSS transitions + 2 small hooks (`useInView`, `useCountUp`). **No animation library** (D-010) | Saves about 40 KB vs. Motion; the prototype proved CSS is enough |
| Hero effect | `CoreCanvas` client component: raw WebGL1, loaded with `next/dynamic({ ssr: false })` after first paint. A CSS poster is server-rendered underneath | H1 text stays the LCP element (NFR-2/3) |
| Data | `src/data/fixture.ts` (typed, fictional) → `src/lib/finance.ts` (derived: cash in USD, net burn, runway, deltas) → components | Pure functions with unit tests |
| Tests | Vitest (lib), Playwright (e2e on the static build via `npx serve out`; smoke against the live URL), Lighthouse CI (`@lhci/cli`, phase 7) | |
| SEO | `metadata` in the layout, `app/sitemap.ts`, `app/robots.ts` (force-static), `app/icon.svg`, a static `opengraph-image.png` | AC-11 |

## Source layout
```
src/
  app/            layout.tsx (fonts, metadata) · page.tsx (section order) · not-found.tsx · sitemap.ts · robots.ts · icon.svg · globals.css
  components/
    layout/       Nav, Footer, SkipLink
    hero/         Hero, CoreCanvas (+ core-shader.ts), CorePoster
    dashboard/    DashboardPreview, KpiCard, Sparkline, CashFlowChart, SpendBars, Transactions, Accounts, Investments
    sections/     Features (bento + mini visuals), HowItWorks, Pricing, Faq, GetStarted, ConceptDialog
    ui/           Button, Badge, Logo
  data/           fixture.ts
  lib/            finance.ts, format.ts, use-in-view.ts, use-count-up.ts, reduced-motion.ts
  styles/         tokens.css, base.css, nav.css, hero.css, dashboard.css, sections.css
tests/            e2e/*.spec.ts · unit tests sit next to lib files (*.test.ts)
```

## Key decisions
- **Static export only.** Nothing needs a server. The contact path is `mailto:` plus a Behance link; there's no form backend.
- **One light source, measured from the DOM.** CoreCanvas measures the core slot and the dashboard frame (`getBoundingClientRect`) once per frame, only while the frame moves, and draws behind them. The edge highlight is CSS, positioned from the same measurement.
- **Capture mode:** `?capture=1` freezes the Core at t = 4.2 s and shows final animation states. It's used by Playwright for deterministic screenshots and by phase 10.
- **Client components only where needed:** CoreCanvas, CashFlowChart (hover, period switch), Pricing (toggle), Faq, ConceptDialog, Nav (condense), and the count-up/reveal wrappers. Everything else is a server component and renders to static HTML, so content reads without JS.

## Environments
| | Local dev | CI | GitHub Pages |
|---|---|---|---|
| `NEXT_PUBLIC_BASE_PATH` | empty | from `configure-pages` (`/fintrixity-website`) | baked in |
| Data | fixture | fixture | fixture |
| Secrets | none | none (uses `GITHUB_TOKEN` from Actions only) | none |
