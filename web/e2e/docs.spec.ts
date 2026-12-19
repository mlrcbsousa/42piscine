import { expect, test } from "@playwright/test";

const pages = ["", "shell00/", "shell01/", "c00/", "c01/", "c02/", "c03/", "c04/", "c05/", "c06/", "c07/", "c08/", "c09/", "c10/", "c11/", "c12/", "c13/", "rush00/", "rush01/", "testing/", "development/"];

test.describe("docs site", () => {
  for (const path of pages)
    test(`/${path} renders with working images @mobile`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();
      const broken = await page.locator("article img").evaluateAll((imgs) =>
        (imgs as HTMLImageElement[]).filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
      expect(broken).toEqual([]);
    });

  test("internal links in every page resolve", async ({ page, request }) => {
    const bad: string[] = [];
    for (const path of pages) {
      await page.goto(path);
      const links = await page.locator("article a[href]").evaluateAll((as) =>
        (as as HTMLAnchorElement[]).map((a) => a.href).filter((h) => h.startsWith(location.origin)));
      for (const link of new Set(links.map((l) => l.split("#")[0]))) {
        const status = (await request.get(link)).status();
        if (status !== 200) bad.push(`${path} -> ${link} (${status})`);
      }
    }
    expect(bad).toEqual([]);
  });

  test("home links to the demo and it resolves", async ({ page, request }) => {
    await page.goto("");
    const href = await page.locator('a[href*="demo/"]').first().getAttribute("href");
    expect(href).toBeTruthy();
    const url = new URL(href!, page.url()).toString();
    expect((await request.get(url)).status()).toBe(200);
  });

  test("hero image and preview cards are served", async ({ request }) => {
    for (const asset of ["assets/og.jpg", "assets/og-demo.jpg", "assets/runner.png"])
      expect((await request.get(asset)).status(), asset).toBe(200);
  });
});
