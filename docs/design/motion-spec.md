# Motion spec: FINTRIXITY

**Tokens:** ease-out `cubic-bezier(.16,1,.3,1)`, ease-in-out `cubic-bezier(.65,0,.35,1)`. Durations: 160 / 280 / 600 / 1200 ms.

**Global rule:** with `prefers-reduced-motion: reduce`, every transition and animation is off, final states show, and the Core renders one still frame. `?capture=1` (or `#capture`) does the same, with the Core frozen at t = 4.2 s, for screenshots.

| # | Effect | Trigger | Spec | Fallback | Cost |
|---|---|---|---|---|---|
| 1 | **The Core** | Load | WebGL1 fragment shader in one canvas behind the hero and the top of the dashboard. **Ring:** a tilted ring (projected-ellipse SDF, roll −0.42 rad ± 0.06, squash 0.34 ± 0.07) with a hot inner rim `#FFF4E6`, amber glow and ember halo; energy travels round it (3- and 7-lobe shimmer). **Beam:** falls from the ring centre to the dashboard's top edge, width 1.1 → 4.2 px, with sway and 7 Hz noise flicker. **Edge flare:** three Gaussian layers plus a hot point. **Cursor:** ring roll ±0.18 rad, squash ±0.08, beam sway 6 px (lerp 0.05). **Output:** exponential tone-map plus ±0.5/255 dither, so there's no banding | No WebGL: `.poster` CSS gradients. Reduced motion: one frame | ≈ 3.5 KB GLSL + JS. Canvas at DPR ≤ 1.5 × 0.6 scale, height = edge + 320 px. Paused off-screen and in hidden tabs |
| 2 | Edge light | Always | A 2 px gradient line on the frame's top edge, centred on the beam's x (`--bx`, measured), with a blurred amber pool | Static | CSS |
| 3 | Dashboard rise | Scroll, ≥ 900 px only | `rotateX` 14° → 0° as the frame enters. Progress = (vh − top) / 0.9 vh; perspective 1800 px; origin top | Flat | Transform only |
| 4 | Kinetic H1 | Load | Each line rises out of a mask (0.9 s, 0.12 s stagger). The accent word fades from muted to amber (1.2 s, 0.9 s delay). **Build change (LCP):** pure CSS keyframes that start at first paint; the lede paragraph is static and the CTAs fade up (0.2 s) | Static | CSS |
| 5 | Reveals | In view (IntersectionObserver, −8% bottom margin) | 24 px rise + fade, 600 ms, 60–160 ms stagger, once | Visible | CSS |
| 6 | Live numbers | Dashboard in view | Count-up 1.2 s ease-out-quart. Sparklines and chart lines draw in 1.4 s (`pathLength=1` dash). Forecast band and area fade in after 0.9 s. Bars scale over 0.9 s, staggered 50 ms | Final values | rAF ≤ 1.2 s |
| 7 | Period switch | Click 3M / 6M / 12M | The chart re-renders and re-draws (line draw 1.4 s) | Instant | — |
| 8 | Cursor light | Pointer over a bento tile | A radial ember glow (320 px) and a gradient hairline border (mask-composite) follow the pointer | None | CSS vars |
| 9 | Pricing roll | Toggle | The thumb slides (400 ms). Changed prices lift and fade (180 ms), then swap | Instant | CSS |
| 10 | FAQ | Click | `grid-template-rows` 0fr → 1fr over 400 ms. The plus becomes a minus and fills ember | Instant | CSS |
| 11 | Nav condense | Scroll > 24 px | The capsule's max-width goes 1240 → 880 px and it darkens (400 ms) | Instant | CSS |

## Build notes
- Port #1 to a lazy client component (`next/dynamic`, `ssr:false`), with the poster rendered on the server, so the H1 stays the LCP element.
- Keep the shader in its own module, under 15 KB (NFR-3).
- Measure fps and LCP in phase 7. Not measured yet: the captures used SwiftShader (CPU rendering), which isn't representative.
