# Inspiration Board: FINTRIXITY

The freelancer's own inspirations come first in design decisions. Every item is reviewed in `design-research` and either adopted, adapted or set aside, so the final design can be traced back to what inspired it.

> Reference files are internal inspiration only. They are never shipped, published or copied as a whole, and `docs/design/inspiration/*` is git-ignored because this repo is public (D-004).

## 1. Freelancer inspirations

| # | Link or file | Category | What exactly inspires you | Strength | Notes / where you picture it |
|---|---|---|---|---|---|
| 1 | `inspiration/ref-01-dark-fintech-orange-beam.jpeg` (third-party concept; likely Al Razi Siam on Contra) | Overall vibe, lighting, layout | Dark fintech site; a glowing orange vertical light beam hitting the top of a dashboard; floating pill nav; large financial dashboard preview | ★★★ | Hero + dashboard preview, the main attractions |
| 2 | In words | Colour palette | Near-black and charcoal; vibrant orange and warm amber; white and soft-grey type | ★★★ | Global tokens |
| 3 | In words | Typography | Large modern editorial headlines (the reference uses a two-tone grey/white headline) | ★★★ | Hero H1, section titles |
| 4 | In words | Light and gradients | Glowing orange light effects, orange-to-amber gradients | ★★★ | Hero beam, CTA glow, card highlights |
| 5 | In words | Surfaces | Glassmorphism, subtle transparency, rounded cards, refined hairline borders | ★★ | Nav, dashboard cards, pricing cards |
| 6 | In words | Data visualisation | Beautiful financial charts and data visualisations | ★★★ | Dashboard preview, feature bento |
| 7 | In words | Motion | Immersive glowing 3D orange object / energy beam in the hero | ★★★ | Hero |
| 8 | In words | Motion | Smooth scroll-triggered animations, subtle parallax, smooth section transitions | ★★ | Whole page |
| 9 | In words | Motion | Animated dashboard statistics and charts | ★★★ | Dashboard preview |
| 10 | In words | Micro-interactions | Beautiful hover interactions and micro-interactions | ★★ | Buttons, cards, nav, pricing toggle |
| 11 | In words | Background pattern | Faint grid visible behind the beam in ref-01 | ★ | Hero background |

**Things to avoid:**
- Looking like a generic SaaS template.
- Unnecessary complexity, and heavy effects that hurt performance.
- Copying ref-01: its logo, the "Unlock The Power Of Finance Analytics" headline, its exact nav and dashboard composition, and the name collision (D-005).

## 2. Analysis (filled in by `design-research`, phase 2)

| # | Element pulled out | Why it works | How we adapt it (not copy) | Fits? | Effort | Perf / a11y risk and fallback | Decision |
|---|---|---|---|---|---|---|---|
| 1 | Light source hitting the product UI | One focal light makes the dashboard the subject | The light comes from a 3D ring (the Core), not a bare beam; the flare spreads along the edge | Yes | M | GPU: half-res, paused off-screen; CSS poster | Adopted (adapted) |
| 2–3 | Dark palette, orange/amber, editorial type | Premium, high contrast | Tokens in visual-direction.md; italic serif accent instead of a two-tone grey headline | Yes | S | Contrast computed | Adopted |
| 5 | Glass + rounded cards | Depth without noise | Glass only on the nav, frame and badges; solid cards for contrast | Yes | S | backdrop-filter fallback = solid | Adopted |
| 6, 9 | Charts + animated stats | Proof the product is real | Live chart with a forecast band, count-ups, a working period switch | Yes | M | Final values under reduced motion | Adopted |
| 11 | Grid behind the light | Adds depth | 72 px grid, masked, 35% | Yes | S | Static | Adopted |

## 3. Studio-found references (phase 2)

| # | URL | Date accessed | Element | Why it works | Proposed use | Decision |
|---|---|---|---|---|---|---|
| S1–S6 | See docs/competitor-analysis.md (Mercury, Brex, Ramp, Fathom, Float, Puzzle) | 2026-11-30 | Section patterns, dashboard metrics, pricing shapes | Category conventions | Dashboard metrics (cash, burn, runway, MRR); FAQ themes; no trust strip | Adopted as content patterns only |

## 4. Delight backlog (first draft; ranked in phase 2)

| Effect | Source | Where it appears | Priority | Effort | Reduced-motion / fallback | Status |
|---|---|---|---|---|---|---|
| Orange energy beam (shader: volumetric core, bloom, slow flicker, cursor-reactive) landing on the dashboard's top edge with a light splash | #1, #4, #7 | Hero | Must | M | Static CSS radial/linear gradient | Prototyped |
| Dashboard rises and tilts into place on scroll (subtle 3D perspective → flat) | #1, #8 | Hero → dashboard | Must | S | No transform; shown flat | Prototyped |
| Count-up balances and chart line draw-in when in view | #9 | Dashboard | Must | S | Final values shown immediately | Prototyped |
| Glass pill nav that condenses on scroll, with an animated active-pill indicator | #1, #5, #10 | Nav | Should | S | Instant state change | Prototyped |
| Cursor-follow glow on cards and gradient hairline borders | #4, #5, #10 | Features, pricing | Should | S | Static border | Prototyped |
| Two-tone kinetic headline reveal (line mask) | #3 | Hero H1 | Should | S | Static text | Prototyped |
| Faint perspective grid that fades with scroll / parallax | #11, #8 | Hero background | Nice | S | Static grid | Prototyped |
| Pricing toggle with a sliding thumb and numbers rolling between monthly and yearly | #10 | Pricing | Nice | S | Instant swap | Prototyped |

## 5. Traceability: inspiration → final design
Filled in by `visual-direction` and `ui-ux-design`, and checked at design QA.

| Inspiration # | Adopted as (token, component, effect) | Where | Implemented and verified? |
|---|---|---|---|
| 1, 4, 7 | The Core (WebGL ring + beam + edge flare) | Hero | Prototype ✅ (capture) |
| 3 | Geist + Instrument Serif italic accent | Headings | Prototype ✅ |
| 5, 10 | Glass nav capsule; cursor-light tiles | Nav, bento | Prototype ✅ |
| 6, 9 | Cash-flow chart, KPI count-ups, sparklines | Dashboard | Prototype ✅ |
| 8 | Reveals, dashboard rise | Whole page | Prototype ✅ |
| 11 | Masked grid | Hero | Prototype ✅ |
