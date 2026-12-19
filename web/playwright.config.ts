// Regression tests for the docs site and the browser demo.
// - Locally and on PRs: serves ../site (built by `make docs`) on :8000 under
//   the same base path as GitHub Pages (/c-fundamentals/), so links are tested as deployed.
// - After a deploy: SITE_URL=https://mlrcbsousa.github.io/c-fundamentals/ tests the live site,
//   and EXPECT_SHA makes it check that the live build is the deployed commit.
import { defineConfig, devices } from "@playwright/test";

const live = process.env.SITE_URL;
const base = (process.env.DOCS_BASE_PATH ?? "/c-fundamentals").replace(/\/$/, "");
export default defineConfig({
  testDir: "e2e",
  timeout: 30_000,
  retries: live ? 2 : 0, // a fresh Pages deploy can take a moment to propagate
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: live ?? `http://localhost:8000${base}/`,
    trace: "off",
    launchOptions: process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {},
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] }, grep: /@mobile/ },
  ],
  webServer: live ? undefined : {
    command: `mkdir -p ../.serve && ln -sfn ../site ../.serve${base || "/root"} && python3 -m http.server 8000 --directory ../.serve${base ? "" : "/root"}`,
    url: `http://localhost:8000${base}/`,
    reuseExistingServer: true,
  },
});
