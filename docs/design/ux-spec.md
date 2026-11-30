# UX spec: FINTRIXITY (v1, design checkpoint)

The source of truth is `prototype/index.html`, a coded prototype (D-002). This spec records the interaction and state decisions so the build reproduces them.

## Page flow
Nav → Hero → Dashboard preview → Features (bento) → How it works (3 steps) → Pricing → FAQ → Get started CTA → Footer.

The "Get started" CTAs scroll to `#get-started`. The buttons there and on the plans open the **concept dialog** (US-6). It's a native `<dialog>`: it traps focus, closes on Esc, the × button or a backdrop click, and returns focus to the button that opened it.

## Components and states
| Component | States | Keyboard / a11y |
|---|---|---|
| Glass nav | default; condensed (scroll > 24 px: narrower capsule, darker); link hover | Skip link first. Links are a `<nav>` list and collapse below 1100 px, leaving only the brand, Concept tag and CTA |
| Buttons (primary ember, ghost) | default; hover (lift + glow); focus-visible (amber 2 px ring); pressed | ≥ 44 px targets. Near-black text on ember, 6.35:1 |
| KPI tile | count-up; final; delta good/bad (green/red with sign + text, not colour alone) | Values are text. The sparkline is `aria-hidden` |
| Cash-flow chart | draw-in; hover (crosshair, dot, tooltip); period 3M / 6M / 12M | The period switch is buttons with `aria-pressed`. The chart is `role="img"` with a written summary that updates per period |
| Spend bars | grow-in; final | Amounts as text |
| Transactions | Cleared (grey); Pending (amber); Failed (red) | Status is text. On phone the status pill hides and the amount stays |
| Bento tile | rest; hover (cursor-follow glow + gradient hairline) | Not focusable (no action in v1) |
| Pricing toggle | Monthly / Yearly; sliding thumb; prices roll | Native radio group (arrow keys) with visible focus. Yearly shows "$N billed yearly" |
| FAQ item | collapsed; expanded (the first is open by default) | `<button aria-expanded aria-controls>` inside an `<h3>`. The region is hidden from assistive tech when collapsed (visibility) |
| Concept dialog | open; closed | The email is shown as text too, because mailto can fail in some viewers |

## Breakpoints
- **≥ 1100:** full dashboard, with transactions, accounts and savings, and investments in 3 columns.
- **900–1100:** KPIs 2×2, transactions full width, the nav links hide.
- **< 900:** the hero stacks (copy, then a Core zone 300 px tall, then the dashboard). The dashboard tilt is off. Pricing, steps, FAQ and section heads become one column.
- **< 760:** the dashboard becomes a phone layout. The rail, search and bell hide. KPIs become a horizontal snap scroller (78% cards), everything stacks, and the demo caption moves under the frame so the beam doesn't cross it.
- **< 600:** 16 px gutters, full-width CTAs, a 240 px Core zone.

Verified in headless captures at 1440 × 900, 1440 full page and 390 px (inside a frame): no horizontal overflow (`comps/`).

## Content rules
- All data comes from the one fixture object `D`. Derived figures (cash in USD, net burn, runway, deltas) are computed, never typed in. FX rates are demo rates: EUR 1.08, GBP 1.27.
- Fictional names only: Northbeam Labs, Northwind Cloud, Lumen & Co, Bluepeak Ads, Quillstack.
- Concept labels appear in the hero badge, the dashboard caption, the pricing note, FAQ #1, the dialog and the footer (AC-9).
