# Requirements: FINTRIXITY marketing site (v1)

Source: Launch Brief v1 (`project-brief.md`), D-001 to D-006. Scope is a **static marketing site with a front-end-only dashboard demo**. Nothing here adds scope; anything new goes through `change-request`.

## 1. Personas (light, labelled)

| Persona | Type | Goal on the site | What convinces them |
|---|---|---|---|
| **Maya, seed-stage founder** (story user) | Assumption, fictional | Understand in 10 seconds whether FINTRIXITY shows runway, burn and cash flow without a spreadsheet | A believable dashboard, clear plan prices, a free tier |
| **Tom, SMB finance lead** (story user) | Assumption, fictional | Check whether the product covers cash-flow monitoring, categories, savings and investments | Feature detail, FAQ on data and security |
| **Prospective client / studio** (real audience) | Fact (Launch Brief) | Judge bader.salis's design and front-end craft | Visual polish, motion quality, performance, accessibility, a working live URL |

Jobs to be done (story): *"When I review my company's finances, I want one calm view of cash, runway and spend, so I can decide what to cut or invest in without waiting for month-end."*

## 2. Information architecture (single page)

`Nav` → `#hero` → `#dashboard` (preview) → `#features` → `#how-it-works` (3 steps) → `#pricing` → `#faq` → `#get-started` (CTA) → `footer`

The nav links are Product, Features, Pricing and FAQ, plus a primary "Get started" button. All anchors use smooth scroll, with no smoothing under reduced motion.

## 3. User stories and acceptance criteria

IDs map to the Launch Brief ACs (AC-n).

### US-1 Hero (must)
*As a visitor, I want an immediate, premium first impression that says what FINTRIXITY does, so that I keep scrolling.*
- 1.1 The H1 states the value in ≤ 8 words, with a sub-headline of ≤ 25 words and one primary CTA ("Get started", which scrolls to `#get-started`) plus a secondary CTA ("Explore the dashboard", which scrolls to `#dashboard`).
- 1.2 A "Concept project · fictional data" badge is visible above the fold (AC-9).
- 1.3 The signature "Core" effect (a glowing ring emitting a beam onto the dashboard edge) renders with WebGL, with a static CSS poster when WebGL fails and a still frame under `prefers-reduced-motion` (AC-3).
- 1.4 The hero text is readable over the glow: WCAG AA ≥ 4.5:1 for the sub-headline (AC-7).
- 1.5 The glass nav floats, condenses after 24 px of scroll, and is fully keyboard-accessible, with a skip link to `#main`.
- 1.6 Mobile (≤ 640 px): the headline is ≤ 4 lines, both CTAs are full-width and stacked, and the effect is scaled down.

### US-2 Dashboard preview (must)
*As a visitor, I want to see a realistic product UI, so that I believe the product exists and looks great.*
- 2.1 A large framed dashboard (app chrome, icon rail, top bar with search, period switch, avatar) shows:
  - KPI cards: Cash balance, Monthly burn, Runway (months), Net revenue (MRR);
  - a cash-flow chart (inflow and outflow, 12 months, with a forecast band for the next 3);
  - a spend-by-category breakdown;
  - a savings goals block and an investments mini-portfolio;
  - a recent transactions list (6 rows: merchant, category, date, amount, status).
- 2.2 All data comes from one typed fixture file. Merchants and companies are fictional. Currency is USD with EUR/GBP balances in a wallet block.
- 2.3 When the dashboard enters the viewport: numbers count up (≤ 1.2 s), chart lines draw in, and bars grow. Under reduced motion, final values show immediately (AC-4).
- 2.4 The dashboard frame shows a "Demo data" label (AC-9).
- 2.5 Responsive: on desktop it's a full composition; on tablet it scales with a 2-column grid; on mobile it becomes a stacked "phone" layout (KPIs in a horizontal snap scroller, then the chart, then transactions). No horizontal page overflow (AC-2).
- 2.6 Charts have text alternatives: a visually hidden summary for each chart (e.g. "Cash flow, last 12 months: inflow up 18%…").
- 2.6b The cash-flow chart has a working period switch (3M / 6M / 12M) that re-draws the chart from the fixture. This is the dashboard's one real interaction (competitor-analysis.md).
- 2.7 The preview is decorative-interactive only. Hover states and tooltips on chart points work, but no control leads to a dead page. Controls that do nothing are not focusable, or are marked `aria-disabled` with a "demo" tooltip.

### US-3 Features (must)
*As a visitor, I want to scan what the product does.*
- 3.1 A bento grid of ≥ 4 tiles: Real-time analytics, Cash-flow monitoring (with forecasting), Savings insights, Investment insights. Optional tiles: Smart categories, Alerts.
- 3.2 Each tile has a title, ≤ 20 words of copy and a small animated visual (SVG/CSS) that respects reduced motion.
- 3.3 Hover: a cursor-follow glow and a gradient hairline border. There's an equivalent focus style when tiles are focusable (they aren't links in v1).

### US-4 Pricing (must)
*As a visitor, I want to compare plans quickly.*
- 4.1 Three fictional plans: **Starter $0**, **Growth $29/mo**, **Scale $79/mo** (D-007, defaults to review at the checkpoint). The middle plan is highlighted.
- 4.2 A monthly/yearly toggle (yearly = 20% off, shown as a per-month price with "billed yearly") updates all three plans. It's a keyboard-operable radio group with its state announced (AC-5).
- 4.3 Each plan has 4–6 features. Its CTA scrolls to `#get-started`. There is no checkout.
- 4.4 The note "Fictional pricing for a concept project" is visible under the plans.

### US-5 FAQ (must)
- 5.1 6–8 questions in an accordion built on a native `<button aria-expanded>` with an `aria-controls` region. Enter and Space toggle it, and focus is visible (AC-6).
- 5.2 One answer states clearly that FINTRIXITY is a concept and doesn't connect to real bank accounts.

### US-6 Get started / contact (must)
- 6.1 A final CTA section with a headline, one line of copy, and a primary button "Get started" that leads to the concept explainer. Because there's no product, it opens a small dialog/sheet: "FINTRIXITY is a design concept by bader.salis", with a "Hire the designer" button that opens `mailto:awesomebss39@gmail.com` and a Behance link.
- 6.2 No form posts anywhere. No data is stored.

### US-7 Footer (must)
- 7.1 Wordmark, nav repeat, fictional legal links that are omitted or marked inert, the concept disclaimer (AC-9), and "Designed & built by bader.salis" linking to Behance.

### NFRs
| ID | Requirement |
|---|---|
| NFR-1 | Static export; works under the base path `/fintrixity-website` (AC-1) |
| NFR-2 | Lighthouse mobile: Perf ≥ 85, A11y ≥ 95, BP ≥ 95, SEO ≥ 95. LCP ≤ 2.5 s, CLS ≤ 0.05 (AC-8). The hero H1 is the LCP element (text, not canvas). |
| NFR-3 | Hero effect: ≤ 15 KB of JS+GLSL, lazy-initialised after first paint, paused off-screen and in hidden tabs, DPR capped |
| NFR-4 | No cookies, trackers or third-party requests except self-hosted fonts (AC-11) |
| NFR-5 | Free licences only, recorded in `docs/design/asset-register.csv` (AC-10) |
| NFR-6 | Reduced motion honoured everywhere. No content depends on animation to be read. |
| NFR-7 | Originality: no logo, headline, nav composition, dashboard composition or copy from ref-01 (D-004, D-005). Checked at design QA. |

No trust strip or stats band: AC-9 bans customer counts, logos and performance claims.

## 4. Out of scope (v1)
Real accounts, login, data storage, payments, bank connections, AI, CMS/blog, i18n, analytics, newsletter, server forms, dark/light toggle (dark only), extra pages beyond the single landing page and a 404.

## 5. Traceability
| Launch Brief AC | Stories |
|---|---|
| AC-1 | NFR-1 |
| AC-2 | 1.6, 2.5 |
| AC-3 | 1.3 |
| AC-4 | 2.3 |
| AC-5 | 4.2 |
| AC-6 | 5.1 |
| AC-7 | 1.4 + global token contrast |
| AC-8 | NFR-2, NFR-3 |
| AC-9 | 1.2, 2.4, 4.4, 5.2, 7.1 |
| AC-10 | NFR-5, NFR-7 |
| AC-11 | NFR-4 |
| AC-12 | Build phase (CI) |
