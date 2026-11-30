import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const HOME = "./";

test.describe("FINTRIXITY landing page", () => {
  test("loads with the hero, no console errors and no third-party requests (AC-1, AC-11, NFR-4)", async ({ page, baseURL }) => {
    const errors: string[] = [];
    const foreign: string[] = [];
    const origin = new URL(baseURL!).origin;
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      const u = new URL(r.url());
      if (!["data:", "blob:"].includes(u.protocol) && u.origin !== origin) foreign.push(r.url());
    });
    const res = await page.goto(HOME);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("See where your money moves.");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
    expect(foreign).toEqual([]);
  });

  test("reads as a product, with the sample workspace and advice disclaimer kept (AC-9 rev. D-012)", async ({ page }) => {
    await page.goto(HOME);
    await expect(page.getByText("Interactive preview · sample workspace")).toBeVisible();
    await expect(page.getByText("Figures shown come from a sample workspace", { exact: false })).toBeAttached();
    await expect(page.locator("footer").getByText("Not financial advice", { exact: false })).toBeAttached();
    await expect(page.locator("body")).not.toContainText(/fictional|concept project|demo data/i);
  });

  for (const width of [360, 768, 1024, 1440, 1920]) {
    test(`has no horizontal overflow at ${width}px (AC-2)`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${HOME}?capture=1`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("shows final dashboard values under reduced motion (AC-4)", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(HOME);
    await expect(page.locator("[data-f=months]")).toHaveText("14.9 mo");
    await expect(page.locator(".kpi.hot .val")).toHaveText("$1,283,434");
  });

  test("counts KPIs up to their final values when scrolled into view (AC-4)", async ({ page }) => {
    await page.goto(HOME);
    await page.locator("#dmain").scrollIntoViewIfNeeded();
    await expect(page.locator("[data-f=months]")).toHaveText("14.9 mo", { timeout: 5000 });
  });

  test("falls back to the CSS poster without WebGL (AC-3)", async ({ page }) => {
    await page.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext;
      const stub = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
        if (type.startsWith("webgl")) return null;
        return (orig as (...a: unknown[]) => unknown).call(this, type, ...rest);
      };
      HTMLCanvasElement.prototype.getContext = stub as typeof orig;
    });
    await page.goto(HOME);
    await expect(page.locator("#stage")).toHaveClass(/no-gl/);
    await expect(page.locator(".poster")).toHaveCSS("opacity", "1");
  });

  test("pricing toggle switches all plans and works with the keyboard (AC-5)", async ({ page }) => {
    await page.goto(`${HOME}?capture=1`);
    const growth = page.locator('[data-plan="Growth"] .price .num');
    const scale = page.locator('[data-plan="Scale"] .price .num');
    await expect(growth).toHaveText("$29");
    await page.locator("label[for=b-y]").click();
    await expect(growth).toHaveText("$23");
    await expect(scale).toHaveText("$63");
    await expect(page.locator('[data-plan="Growth"] .bill')).toHaveText("$276 billed yearly");
    await page.locator("#b-y").focus();
    await page.keyboard.press("ArrowLeft");
    await expect(page.locator("#b-m")).toBeChecked();
    await expect(growth).toHaveText("$29");
  });

  test("FAQ accordion works with the keyboard (AC-6)", async ({ page }) => {
    await page.goto(`${HOME}?capture=1`);
    const first = page.getByRole("button", { name: "Can FINTRIXITY move money from my accounts?" });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("it can never initiate a payment or transfer", { exact: false })).toBeVisible();
    const q = page.getByRole("button", { name: "How is runway calculated?" });
    await q.focus();
    await page.keyboard.press("Enter");
    await expect(q).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("divided by the latest month", { exact: false })).toBeVisible();
    await page.keyboard.press("Space");
    await expect(q).toHaveAttribute("aria-expanded", "false");
  });

  test("cash-flow period switch re-draws the chart", async ({ page }) => {
    await page.goto(`${HOME}?capture=1`);
    await page.getByRole("button", { name: "3M" }).click();
    await expect(page.getByRole("button", { name: "3M" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".r2 .card").first().locator(".meta")).toContainText("3M");
    await expect(page.getByRole("img", { name: /last 3 months/ })).toBeAttached();
  });

  test("get started opens the early-access dialog, Escape closes it (US-6)", async ({ page }) => {
    await page.goto(`${HOME}?capture=1`);
    await page.locator("#get-started").getByRole("button", { name: /Get started/ }).click();
    const dlg = page.getByRole("dialog", { name: "Let’s set up your workspace." });
    await expect(dlg).toBeVisible();
    await expect(dlg.getByRole("link", { name: "Request access" })).toHaveAttribute("href", /^mailto:/);
    await page.keyboard.press("Escape");
    await expect(dlg).toBeHidden();
  });

  test("serves SEO files (AC-11)", async ({ request }) => {
    for (const path of ["robots.txt", "sitemap.xml", "og.png", "icon.svg"]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
  });

  for (const width of [390, 1440]) {
    test(`has no WCAG 2.1 AA violations at ${width}px (AC-7)`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${HOME}?capture=1`);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}`)).toEqual([]);
    });
  }
});
