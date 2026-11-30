# Design prototype (stands in for figma.md, D-002)

- **Review link (private artifact):** https://claude.ai/artifact/9Vm7ZoUgPTPDfJFmfQv8Hp (version 1796051510-db19, 2026-11-30)
- **Source:** `docs/design/prototype/index.html`. One file, about 60 KB. Fonts come from Google Fonts and icons from the Lucide UMD build on unpkg.
- **Captures** (`docs/design/comps/`, headless Chromium with SwiftShader WebGL, `?capture=1`):
  - `hero-desktop.png`: 1440 × 900
  - `full-desktop.png`: 1440 wide, full page
  - `dashboard-desktop.png`
  - `mobile-top.png`: 390 px. Rendered inside an iframe via `_phone.html`, because headless Chrome won't open a window that narrow.
- **Related docs:**
  - Logo: `docs/brand/logo-mark.svg` and `logo.md`
  - Visual direction: `visual-direction.md`
  - UX: `ux-spec.md`
  - Motion: `motion-spec.md`

## Design QA checklist (2026-11-30)
| Check | Result | Evidence |
|---|---|---|
| Desktop and mobile designs, with states, for every must-have section | ✅ | Hero, dashboard, features, how it works, pricing, FAQ, CTA and dialog, footer. States are in `ux-spec.md` |
| Text contrast meets WCAG AA (AC-7) | ✅ for the colour tokens | Computed on bg: text 18.4, muted 7.8, subtle ≈ 5.6, ember 6.5. Button text on ember: 6.35. Text over the glow is re-checked in phase 7 with axe |
| Reduced-motion and no-WebGL fallbacks (AC-3, AC-4) | ✅ designed | Both are in the code: a static CSS poster and a still-frame path. Capture mode runs the still-frame path |
| No sideways overflow at 390 and 1440 px (AC-2) | ✅ | Captures. 768, 1024 and 1920 px are tested in phase 7 with Playwright |
| Concept / demo labels (AC-9) | ✅ | Hero badge, dashboard caption, pricing note, FAQ 1, dialog, footer |
| Original, not copied from ref-01 (NFR-7) | ✅ | Different logo, headline, nav layout, hero object (the ring), dashboard (startup cockpit, icon rail, no solid-orange cards) and button style. See the comparison table in `visual-direction.md` |
| Licences (AC-10) | ✅ | `asset-register.csv` |
| Figures add up | ✅ | All derived in code. Cash $1,283,434 ÷ net burn $86,400 = 14.9 months of runway. The spend total equals November's outflow |

## Known limits of the prototype (fixed in the build)
- Icons load from unpkg (the build uses lucide-react). Fonts come from Google (self-hosted in the build).
- The Core's fps and LCP on real GPUs aren't measured yet (phase 7).
- `mailto:` may be blocked inside the claude.ai viewer, so the address is also shown as text.
