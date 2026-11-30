// Lighthouse (mobile + desktop) via Playwright Chromium. Not a project dependency (keeps npm audit clean):
//   npm i --no-save lighthouse@12 && node scripts/lighthouse.mjs [url]
import { chromium } from "@playwright/test";
import lighthouse from "lighthouse";
import desktop from "lighthouse/core/config/desktop-config.js";
import { writeFileSync, mkdirSync } from "node:fs";

const url = process.argv[2] ?? "http://localhost:4173/";
const port = 9334;
const browser = await chromium.launch({ args: [`--remote-debugging-port=${port}`] });
mkdirSync("docs/qa", { recursive: true });
for (const [name, config] of [["mobile", undefined], ["desktop", desktop]]) {
  const r = await lighthouse(url, { port, output: ["json", "html"], logLevel: "error" }, config);
  writeFileSync(`docs/qa/lighthouse-${name}.report.json`, r.report[0]);
  writeFileSync(`docs/qa/lighthouse-${name}.report.html`, r.report[1]);
  const c = Object.fromEntries(Object.entries(r.lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
  const a = r.lhr.audits;
  console.log(name, JSON.stringify(c), "LCP", a["largest-contentful-paint"].displayValue, "CLS", a["cumulative-layout-shift"].displayValue, "TBT", a["total-blocking-time"].displayValue);
  for (const [k, v] of Object.entries(a)) if (v.score !== null && v.score < 0.9 && ["binary", "numeric", "metricSavings"].includes(v.scoreDisplayMode)) console.log("  -", k, v.displayValue ?? "");
}
await browser.close();
