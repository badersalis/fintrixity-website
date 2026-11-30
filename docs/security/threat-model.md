# Threat model (light): FINTRIXITY v1

**Scope:** a static marketing site on GitHub Pages. It has no user accounts, no data collection, no backend and no secrets in the app. The sensitive data in play is **none** (demo data only). Fintech is the theme, not the function: no payments, banking or advice.

| # | Asset / surface | Threat | Likelihood | Impact | Mitigation | Residual |
|---|---|---|---|---|---|---|
| T1 | npm dependency tree | Malicious or vulnerable package (supply chain) | Medium | Medium (code runs in visitors' browsers and in CI) | Small dependency set (`npm audit`: 0 vulnerabilities, 2026-11-30; Lighthouse kept out of the tree); lockfile committed; `npm ci`; `npm audit --omit=dev` in CI (fail on high/critical); Dependabot alerts on; actions pinned to major versions from GitHub/verified creators | Low |
| T2 | GitHub account / token | A stolen PAT pushes malicious content to the live site | Low | High (defacement) | The fine-grained PAT is stored only locally (user env + gh keyring) and never in the repo or CI. The deploy uses the Actions `GITHUB_TOKEN` with `pages: write` + `id-token: write` only. **Recommend rotating the PAT, since it was pasted in chat** | Low–Medium until rotated |
| T3 | XSS | Injection via content | Very low | Medium | No user input is rendered; all content is static and typed; the only `dangerouslySetInnerHTML` is a constant bootstrap string in the layout (no data); the chart SVG is built as React elements | Very low |
| T4 | Third-party requests / privacy | Tracking, IP leakage to font or icon CDNs | Low | Low | Fonts are self-hosted via next/font; icons are bundled; no analytics or cookies (NFR-4). Checked in phase 7 by inspecting the network log | Very low |
| T5 | Misrepresentation | Visitors think it's a real financial service, or read the figures as claims | Medium | Medium (reputation, consumer-protection optics) | Concept labels in 6 places, fictional names, no yields or APY, FAQ "Is FINTRIXITY real?", footer disclaimer (AC-9) | Low |
| T6 | IP / originality | The design is seen as copying the ref-01 concept that shares the name | Medium | Medium (portfolio credibility) | D-005 accepted by the freelancer; original logo, copy, layout and hero object; ref-01 is git-ignored and never published (D-004) | Accepted by the freelancer (D-005) |
| T7 | Clickjacking / headers | Pages can't set CSP or frame headers | Low | Low (no sensitive actions) | No sensitive actions to hijack. A meta CSP isn't added because Next's inline bootstrap scripts would need `unsafe-inline`, which adds little. Documented | Low (accepted, standard for Pages) |

**Outcome:** no high or critical risks. No specialist review is needed, because no regulated function is implemented. If FINTRIXITY ever became a real product, a full review would be needed (financial promotions rules in the UK/EU/US, data protection, open-banking regulation).
