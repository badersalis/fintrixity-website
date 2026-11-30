# Visual Direction: FINTRIXITY

**Idea: "Light from the core."** Your money has a centre of gravity. FINTRIXITY finds it and lights it up. A single glowing ring, *the Core*, floats in the dark and casts a beam of light onto your numbers. Everything else is calm, precise and nearly black, so the light (and the data it hits) is the only thing that shouts.

Vibe: **futuristic, premium, powerful**. It should read like an international fintech, not a template: editorial type, restrained surfaces, one light source.

## How this differs from ref-01 (D-004, D-005, NFR-7)
| ref-01 | FINTRIXITY |
|---|---|
| A plain vertical beam from the top of the page | **A 3D glowing ring (the Core)** is the hero object. The beam is its emission and lands on the dashboard edge with a horizontal flare |
| An orange rounded-square logo with a "Z"-like glyph | **An original mark:** a ring cut by a vertical slit of light (the Core, reduced to an icon) + a custom-spaced wordmark |
| A two-tone grey/white grotesk headline, "Unlock the power…" | A grotesk headline with an **italic serif accent word** in amber. Original copy: "See where your money **moves**." |
| A centred tab-pill nav, Discord + Sign-up | **One floating glass capsule:** logo, links, a "Concept" tag and a CTA together, left-aligned to the content grid |
| Sidebar with labels, three balance cards (one solid orange), wallet, cash flow | **Startup-finance cockpit:** icon rail, 4 KPI tiles (cash, burn, runway, MRR) with sparklines, a 12-month cash-flow chart with a **forecast band**, spend categories, savings goals, investments, transactions. Orange is reserved for light and data highlights, never for whole cards |
| Orange buttons with white text | **Ember buttons with near-black text** (6.35:1 contrast) and an inner highlight |

## Colour tokens (dark only)
| Token | Value | Use | Contrast on `bg` |
|---|---|---|---|
| `--bg` | `#07070A` | Page | — |
| `--bg-2` | `#0C0C10` | Alternate sections | — |
| `--surface` | `#121216` | Cards, dashboard panels | — |
| `--raised` | `#1A1A1F` | Hover, inputs, nested cards | — |
| `--line` | `rgba(255,255,255,.08)` | Hairline borders | — |
| `--line-strong` | `rgba(255,255,255,.14)` | Focus outlines on glass, dividers | — |
| `--text` | `#F5F5F4` | Headings, values | 18.4 |
| `--muted` | `#A1A1AA` | Body copy, labels | 7.8 |
| `--subtle` | `#8B8B94` | Captions, axis labels (≥ 12 px) | ≈ 5.6 |
| `--ember` | `#FF5A1F` | Primary actions, key data line, active states | 6.5 |
| `--flame` | `#FF7A2F` | Gradient midpoint, hover | 7.7 |
| `--amber` | `#FFB347` | Accent word, forecast band, highlights | 11.3 |
| `--core` | `#FFF4E6` | The hottest point of the light only | — |
| `--pos` | `#34D399` | Positive deltas | 10.5 |
| `--neg` | `#F87171` | Negative deltas | 7.3 |
| `--on-ember` | `#0A0A0A` | Text on ember buttons | 6.35 on ember |

Gradients:
- `--grad-light: linear-gradient(180deg, #FFF4E6 0%, #FFB347 18%, #FF5A1F 55%, transparent 100%)` for the beam and CTA glints.
- `--grad-ember: linear-gradient(135deg, #FF7A2F, #FF5A1F 60%, #D9430E)` for buttons and active chips.
- `--glow-ember: 0 0 0 1px rgba(255,90,31,.35), 0 8px 40px -8px rgba(255,90,31,.55)` for button and card glow.

Surfaces ("glass"): `background: rgba(18,18,22,.62); backdrop-filter: blur(16px) saturate(140%); border: 1px solid var(--line);` plus a 1 px top inner highlight `inset 0 1px 0 rgba(255,255,255,.06)`. Glass is used only for the nav, the dashboard chrome and floating chips. Cards are solid `--surface`, which keeps text contrast predictable.

## Typography (all SIL OFL, self-hosted)
| Role | Font | Settings |
|---|---|---|
| Display / H1–H2 | **Geist** 500–600 | H1 clamp(44px, 7.2vw, 104px) / 0.95 / -0.045em. H2 clamp(34px, 4.4vw, 60px) / 1.0 / -0.035em |
| Accent word | **Instrument Serif** Italic 400 | Same size as the host heading, amber, -0.01em. One accent per heading, at most |
| Body / UI | **Geist** 400–500 | 16/1.6 body, 14/1.45 UI, 12/1.4 caption (+0.01em) |
| Numbers | **Geist Mono** 500 | `font-variant-numeric: tabular-nums` for all money values |
| Eyebrows | Geist Mono 500 | 12px, uppercase, +0.12em, `--subtle` |

## Layout
- 12-column grid, max content width 1240 px, gutter 24 px (16 on mobile), section padding clamp(96px, 12vw, 160px).
- Radius: `--r-sm 8`, `--r-md 12`, `--r-lg 16`, `--r-xl 24` (dashboard frame), `--r-pill 999`.
- Spacing on a 4 px scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.

## Motion
| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` | Reveals, count-ups |
| `--ease-inout` | `cubic-bezier(.65,0,.35,1)` | Toggles, accordion |
| `--dur-1/2/3/4` | 160 / 280 / 600 / 1200 ms | Micro / UI / reveal / data |
| Reveal | 24 px rise + fade, 60 ms stagger, once | Sections, cards |
| Data | Count-up 1.2 s, line draw 1.4 s, bars 0.9 s staggered 40 ms | Dashboard, features |

Reduced motion: every transform and count-up is skipped and the final states show. The Core renders one still frame.

## Signature effects (delight backlog, ranked)
1. **The Core** (must): a WebGL ring, beam and edge flare. Prototype: `prototypes/hero-core/`.
2. **Dashboard rise** (must): the dashboard sits slightly tilted (rotateX 14°) and flattens as you scroll into it, with the flare tracking its top edge.
3. **Live numbers** (must): count-ups, line draw-in, forecast band fading in after the line.
4. **Cursor light** (should): cards show a radial ember glow under the pointer and a gradient hairline border.
5. **Kinetic H1** (should): lines rise out of a mask, then the italic accent word ignites (colour sweep from muted to amber).
6. **Rolling prices** (nice): digits roll when the pricing toggle changes.
7. **Perspective grid** (nice): a faint grid behind the Core that fades as you scroll.

## Iconography and imagery
- Icons: **Lucide** (ISC), 1.5 px stroke, 16/20 px. No photos: the product UI *is* the imagery.
- Avatar in the dashboard: an initials disc ("MO"), not a photo of a person.
- Fictional merchants are invented names only (e.g. "Northwind Cloud", "Bluepeak Ads", "Quillstack"). No real brand logos.

## Logo
The mark is a ring with a vertical slit of light passing through it, built from 2 geometric shapes on a 24-unit grid, with the slit in the `--grad-light` gradient. It works at 16 px as a favicon. The wordmark is "FINTRIXITY" in Geist 600, uppercase, +0.08em tracking. Specification and SVG: `docs/brand/logo.svg` (made in phase 3).
