import { defineConfig, devices } from "@playwright/test";

/**
 * Local: runs against the static export served on :4173.
 * Live smoke: BASE_URL=https://badersalis.github.io/fintrixity-website/ npx playwright test
 */
const live = !!process.env.BASE_URL;
const baseURL = process.env.BASE_URL ?? "http://localhost:4173/";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: live ? undefined : { command: "npx serve out -l 4173 --no-clipboard", url: "http://localhost:4173/", reuseExistingServer: true, timeout: 60_000 },
});
