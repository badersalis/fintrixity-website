# Production readiness: FINTRIXITY v1 (2026-11-30, local production build)

| Item | Status | Evidence |
|---|---|---|
| sitemap.xml | ✅ | `src/app/sitemap.ts` → `out/sitemap.xml`; e2e 200 |
| robots.txt (allow all + sitemap) | ✅ | `src/app/robots.ts`; e2e 200 |
| Metadata: title, description, canonical | ✅ | `layout.tsx`; Lighthouse SEO 100 |
| Open Graph + Twitter card (1200×630 `og.png`) | ✅ | `public/og.png` (from a capture of the built hero) |
| Favicon | ✅ | `src/app/icon.svg` (original mark) |
| hreflang | n/a | English only |
| 404 page | ✅ | `src/app/not-found.tsx` → `out/404.html` (Pages serves it) |
| Performance budgets | ⚠️ mostly | Lighthouse mobile Perf 90–93 (≥ 85 ✅), CLS 0.001 ✅, **LCP 2.5–2.7 s (target ≤ 2.5)**; desktop 100 / LCP 0.6 s. JS ≈ 190 KB transferred on first load. Core shader ≈ 3.5 KB (budget 15 KB ✅) |
| Accessibility | ✅ | axe WCAG 2.1 AA 0 violations (390/1440); Lighthouse A11y 100; keyboard e2e |
| Cookies / consent banner | n/a | No cookies, storage, analytics or trackers (e2e: no third-party requests). **No banner needed** |
| Privacy policy page | n/a | No personal data is collected or processed. The footer states it's a concept with demo data. If analytics or a form are added later, a policy and consent become required |
| Security headers | Accepted limitation | GitHub Pages can't set CSP or frame headers (threat model T7) |
| Live URL verification | ❌ blocked | GitHub Actions locked (billing). Re-run on the live URL after deploy |
