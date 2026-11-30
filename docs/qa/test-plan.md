# Test plan and results: FINTRIXITY v1

**Environment:** local production build (`next build` static export, served by `serve` on :4173), Windows 11, Node 24, Playwright 1.57 Chromium (build 1200), 2026-11-30. **CI hasn't run yet:** GitHub Actions is locked on the account (billing issue, see pipeline-status).

## Automated results (2026-11-30)
| Suite | Command | Result |
|---|---|---|
| Lint | `npm run lint` | ✅ 0 problems |
| Types | `npm run typecheck` | ✅ |
| Unit (Vitest) | `npm test` | ✅ **10/10**: cash in USD, net burn, runway, KPI deltas, yearly pricing, category totals, formatting |
| E2E (Playwright) | `npm run e2e` | ✅ **17/17** (listed below) |
| Dependency audit | `npm audit` (all deps) | ✅ 0 vulnerabilities |
| Lighthouse mobile (simulated slow 4G, 4× CPU) | `npm run lighthouse` | Perf **90–93**, A11y **100**, BP **100**, SEO **100**; CLS 0.001; TBT 230–290 ms; **LCP 2.5–2.7 s** (see known issues) |
| Lighthouse desktop | same | **100 / 100 / 100 / 100**; LCP 0.6 s; CLS 0 |

Reports: `docs/qa/lighthouse-mobile.report.html`, `docs/qa/lighthouse-desktop.report.html`.

## E2E coverage → acceptance criteria
| Test | AC |
|---|---|
| Loads with 200, H1 text correct, **no console errors, no third-party requests** | AC-1, AC-11, NFR-4 |
| Concept / demo labels present | AC-9 |
| No horizontal overflow at 360 / 768 / 1024 / 1440 / 1920 px | AC-2 |
| Final values under reduced motion; count-up reaches final values | AC-4 |
| No WebGL → `.no-gl` poster shown | AC-3 |
| Pricing toggle: Growth $29 → $23, Scale $63, "$276 billed yearly"; arrow keys switch back | AC-5 |
| FAQ: first item open; Enter opens, Space closes; answer visible | AC-6 |
| Cash-flow 3M switch: `aria-pressed`, meta and chart summary update | US-2.6b |
| Get started opens the concept dialog with a mailto link; Escape closes it | US-6 |
| robots.txt, sitemap.xml, og.png, icon.svg return 200 | AC-11 |
| **axe WCAG 2.1 A/AA: 0 violations** at 390 and 1440 px | AC-7 |

## Bugs found and fixed during QA
1. **H1 read as "See where yourmoney"** by assistive tech: the line spans had no space between them. Fixed in `Hero.tsx`.
2. **First FAQ answer never showed:** the sibling selector didn't match because the button is inside an `<h3>`. Fixed with `.qa:has(...)`. The prototype had the same bug and is also fixed.
3. **24 px horizontal overflow at 1024 px** from the dashboard edge light. Fixed: `.stage{overflow-x:clip}`.
4. **Mobile KPI scroller not keyboard reachable** (axe `scrollable-region-focusable`). Fixed: `role="region"`, label, `tabIndex=0`.
5. **Hero LCP waited for JS hydration** (the reveal depended on IntersectionObserver). Fixed: CSS-only entrance for the H1 and CTAs; the lede paragraph is static. LCP went from 2.8 s to 2.5–2.7 s.
6. **Pricing roll-in** re-key fix and a React lint error (`set-state-in-effect`) fixed by moving to a keyed CSS animation.

## Manual / pending
- Live-URL smoke test (`BASE_URL=https://badersalis.github.io/fintrixity-website/ npm run e2e`): **blocked** until GitHub Actions can deploy.
- Real-GPU fps of the Core: not measured. The headless runs use SwiftShader (CPU), so the numbers aren't representative. To check: open the live site on a mid-range laptop and use DevTools › Performance.
