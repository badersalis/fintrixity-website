# FINTRIXITY: Project Brief

> Name confirmed: FINTRIXITY (D-005, option B). GO approved 2026-11-30 (D-006).

---

## Launch Brief (v1, 2026-11-30)

### Summary
FINTRIXITY is a fictional financial-analytics SaaS. The deliverable is a **premium marketing website** for it. The site's job is to show visually that the product helps startups, entrepreneurs and small businesses see their financial performance, understand cash flow and make better decisions. The two centrepieces are an immersive hero (a glowing orange 3D energy beam) and a realistic, animated **dashboard preview** that runs on fictional data. It is a self-initiated portfolio showcase for bader.salis, and every page labels the product and its data as a concept/demo.

### Users
- **Primary (in the story):** founders, finance leads and owners of small and mid-sized businesses in the USA, UK and Europe who want a clear view of their cash flow.
- **Real audience:** prospective clients and studios viewing the Behance case study and the live site, who judge the visual design and front-end craft.

### Must-have features (v1)
1. **Hero:** floating glass navigation, a large editorial headline, an orange energy beam (WebGL with a CSS fallback), a primary CTA, and a "concept" badge.
2. **Dashboard preview:** a large, detailed dashboard frame with balance cards, a wallet/currency block, a cash-flow chart, an income/expense breakdown, savings and investment widgets, and a transactions table. Charts and numbers animate in. All data is static and fictional.
3. **Features section:** analytics, cash-flow monitoring, savings and investment insights, in a bento layout with small animated visuals.
4. **Pricing:** three fictional plans with a monthly/yearly toggle.
5. **FAQ** (accessible accordion), **get-started/contact** section and **footer** with the concept disclaimer and the credit "Designed & built by bader.salis".

### Out of scope (v1)
Backend, database, accounts/auth, real payments or banking, AI features, CMS, blog, multiple languages, analytics/tracking scripts, newsletter or form submission to a server. The contact CTA links to `mailto:` or the freelancer's profile; nothing is stored.

### Acceptance criteria (testable)
- AC-1: The site builds as a static export and the live GitHub Pages URL returns 200 for `/`, with every asset loading under the `/fintrixity-website` base path (Playwright smoke test against the live URL).
- AC-2: All five sections (hero, dashboard preview, features, pricing, FAQ/get-started) render with no horizontal overflow at 360, 768, 1024, 1440 and 1920 px.
- AC-3: The hero beam renders with WebGL. When WebGL is unavailable or `prefers-reduced-motion: reduce` is set, a static CSS gradient fallback shows and nothing breaks.
- AC-4: Dashboard numbers count up and charts draw in once they enter the viewport. With reduced motion they show their final values straight away.
- AC-5: The pricing toggle switches all three plans between monthly and yearly. It works with the keyboard and announces its state (`aria-pressed` or a radio group).
- AC-6: The FAQ accordion works with keyboard alone (Enter/Space), shows visible focus, and uses correct `aria-expanded`.
- AC-7: All body text and UI text meet WCAG AA contrast against its actual background, including text over glows and glass.
- AC-8: Lighthouse on the production build, mobile profile: Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. LCP ≤ 2.5 s, CLS ≤ 0.05.
- AC-9 (revised by D-012): The site reads as a real product. No "concept", "fictional" or "demo data" labels. The dashboard caption says "sample workspace" and the footer says figures come from a sample workspace and are not financial advice. There are no real company logos, customers, partner names, testimonials, performance claims or real people.
- AC-10: Fonts, icons and imagery are original or carry a verified free licence, recorded in `docs/design/asset-register.csv`. No pixels, logo or copy come from the reference image.
- AC-11: There's a sitemap.xml, robots.txt, metadata, an Open Graph image and a favicon. No cookies or trackers are set, so no consent banner is needed.
- AC-12: Lint, typecheck, unit tests (formatters, data) and Playwright e2e all pass in CI before every merge to `main`.

### Stack and integrations
| Area | Choice |
|---|---|
| Design | **No Figma** (D-002). Design is delivered as a **coded high-fidelity design prototype**: a visual-direction doc, a style tile (colour, type, components), and full-page desktop and mobile comps of the hero and dashboard. It's reviewed at the design checkpoint as a private claude.ai artifact link, with PNG captures in `docs/design/comps/`. |
| App | Next.js (App Router) **static export**, TypeScript, Tailwind CSS |
| Motion | CSS and `motion` (Framer Motion) for scroll reveals and micro-interactions. A small WebGL shader (OGL or raw WebGL, chosen in architecture) for the beam. Custom SVG charts, no heavy charting library. |
| Repo | `badersalis/fintrixity-website`, **public** |
| Hosting | GitHub Pages via GitHub Actions → `https://badersalis.github.io/fintrixity-website/` |
| Backend | **None.** No Supabase (D-001). |
| AI | **None** in v1. The local Llama model isn't used, so the AI deployment note doesn't apply. |
| Tests | Vitest, Playwright (local and live URL), Lighthouse CI |

### Checkpoints, showcase and credit
- **Checkpoint:** after design. The autopilot stops after the design prototype for your review and continues only on your approval.
- **Showcase:** **Behance only.** The case study package and device-mockup images are drafted and never published by me. LinkedIn and Instagram are out of scope (you handle them).
- **Restrictions:** no real customers, banks, partners, logos, testimonials or performance claims. The site is presented as a real product (D-012); figures are labelled as a sample workspace.
- **Credit line:** "Designed & built by bader.salis". **CTA:** awesomebss39@gmail.com (from your profile).

### Name decision (required before GO)
The reference image is an existing designer's published concept called **"Fintrixity"**: same name, a finance-analytics brief, an orange beam and a dashboard hero. It appears on Contra (Al Razi Siam, "Finance Analytics Landing Page"). If a Behance project used the same name and concept, it could look like a copy of their work and hurt your portfolio's credibility. Options:
- **A (recommended):** rename the product. Unvetted ideas: *Emberline*, *Northflare*, *Lumora*. Keep the same direction (dark, orange light, editorial) with an original layout, logo and copy.
- **B:** keep FINTRIXITY and accept the risk. Only the general mood is reused. Logo, headline, layout and copy are all original.

Whatever the name, the reference is used only for its mood. The logo, wordmark, headline wording, nav layout and dashboard composition are created fresh.

### What GO authorises (concrete for this project)
1. Run phases 1–2 and the design part of 3: requirements, design research, visual direction, original logo/wordmark, a coded design prototype in `D:\fintrixity-website`, and a **private** claude.ai artifact for review. **Then stop at the design checkpoint.**
2. After you approve the design: build the site in `D:\fintrixity-website`, install free open-source npm dependencies (and Playwright), and run lint, tests and Lighthouse.
3. Create the **public** GitHub repo `badersalis/fintrixity-website`, push, create `feat/*` branches, open PRs and merge them once CI is green.
4. Add GitHub Actions workflows, enable GitHub Pages, and deploy to `https://badersalis.github.io/fintrixity-website/`.
5. Use free-licence fonts (OFL, e.g. Google Fonts/Fontshare) and icons (e.g. Lucide, ISC), each logged in the asset register.
6. Write the deliverables bundle, local device-mockup renders, and the **Behance case-study draft** in `docs/content/`.

**Hard gates that still apply (I ask first):** publishing to Behance or anywhere else; spending money or adding paid services or fonts; adding analytics, cookies or trackers; deleting repos or resources; changing scope; committing or publishing the third-party reference image (it's git-ignored); a custom domain.

### Pre-flight (2026-11-30, re-run after the intake answers were confirmed)
| Check | Status | Note |
|---|---|---|
| GitHub | ✅ | New fine-grained token, saved as the user `GH_TOKEN` and in the `gh` keyring (git credential helper set). Both log in as `badersalis`. Permissions (repo create, Contents, Workflows, Pages, Actions) are unverified until phase 5 |
| Figma | n/a | Not used (D-002). The plugin is authenticated anyway |
| Supabase | n/a | Not used (D-001) |
| Local Llama | n/a | No AI in v1 (Ollama is installed but not running, which is fine) |
| Node.js / npm | ✅ | Node 24.11.1, npm 11.6.2 |
| Playwright | ⏳ | Installed inside the project at build time |

Outstanding: the name decision (D-005), settled at GO. Recommended: rotate the GitHub token later, because it was pasted in chat.

---|---|---|
| GitHub | ✅ | The new token is saved as a user `GH_TOKEN` and logs in as `badersalis`. **Restart Claude Code** so the session picks it up. The fine-grained permissions (Administration, Contents, Workflows, Pages, Actions = read/write) are unverified, so the autopilot will report at phase 5 if any is missing. |
| Figma | n/a | Not used (D-002) |
| Supabase | n/a | Not used (D-001) |
| Local Llama | n/a | No AI in v1 |
| Node.js / npm | ✅ | Node 24.11.1, npm 11.6.2 |
| Playwright | ⏳ | Installed inside the project at build time |

Outstanding fixes: restart Claude Code (GitHub token) and decide the name.

---

## Overview
- Project name: FINTRIXITY (confirmed, D-005)
- Client/company: none. Self-initiated showcase, fictional concept, public showcase allowed.
- Industry: fintech / financial analytics (fictional)
- Geography: global, focused on English speakers in the USA, UK and Europe. English only.
- Stage: concept / portfolio

## Problem and users
- Problem: startups and small businesses struggle to see their financial performance and cash flow clearly, so decisions get made late or on instinct.
- Primary user (story): founders and finance leads of SMBs. Real audience: prospective clients judging the freelancer's design and build quality.
- Evidence: none needed. This is a fictional concept, and no market claims are made.

## Business goals
- Desired outcome: a standout Behance case study and live site that bring in design and development enquiries.
- Success metrics: AC-1 to AC-12 met. Behance draft ready for the freelancer's approval.
- Budget/time: €0 (free tiers and OSS only). No deadline.

## Product scope
See the Launch Brief above.

## Brand inputs
None provided. An original identity is created (see `docs/brand/brand-inputs.md`).

## Risk and constraints
- Sensitive data: none (demo data only).
- Payments/fintech/regulated: **none functionally.** Fintech is only the theme. No real banking or payments, and no financial claims or advice. The site carries a concept/demo disclaimer.
- Privacy: no cookies, trackers or forms that store data.
- Third-party reference: internal only, git-ignored, not copied. Name collision flagged above.
