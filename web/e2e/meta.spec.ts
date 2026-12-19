import { expect, test } from "@playwright/test";

// Link previews (WhatsApp, Slack, LinkedIn, X, iMessage, Discord) read these
// tags. Every public page must have them, with absolute URLs and a 1200×630
// image that actually loads.
const pages = ["", "c00/", "c12/", "testing/", "development/", "demo/"];
const SITE = (process.env.SITE_URL_CANONICAL ?? "https://mlrcbsousa.github.io/c-fundamentals").replace(/\/$/, "");

for (const path of pages)
  test(`/${path} has link-preview tags`, async ({ page, baseURL }) => {
    await page.goto(path);
    const meta = await page.evaluate(() => {
      const get = (sel: string) => document.querySelector(sel)?.getAttribute("content") ?? document.querySelector(sel)?.getAttribute("href") ?? null;
      return {
        title: get('meta[property="og:title"]'),
        description: get('meta[property="og:description"]'),
        url: get('meta[property="og:url"]'),
        image: get('meta[property="og:image"]'),
        width: get('meta[property="og:image:width"]'),
        height: get('meta[property="og:image:height"]'),
        alt: get('meta[property="og:image:alt"]'),
        siteName: get('meta[property="og:site_name"]'),
        card: get('meta[name="twitter:card"]'),
        canonical: get('link[rel="canonical"]'),
        description2: get('meta[name="description"]'),
        icon: get('link[rel~="icon"]'),
        apple: get('link[rel="apple-touch-icon"]'),
      };
    });
    expect(meta.title, "og:title").toBeTruthy();
    expect(meta.description?.length ?? 0, "og:description").toBeGreaterThan(40);
    expect(meta.description2, "meta description").toBeTruthy();
    expect(meta.siteName).toContain("manuel.software");
    expect(meta.card).toBe("summary_large_image");
    expect(meta.url).toBe(`${SITE}/${path}`);
    expect(meta.canonical).toBe(meta.url);
    expect(meta.image).toMatch(/^https:\/\//);
    expect([meta.width, meta.height]).toEqual(["1200", "630"]);
    expect(meta.alt).toBeTruthy();
    expect(meta.icon).toBeTruthy();
    expect(meta.apple).toBeTruthy();

    // The image loads and is 1200×630 (on PRs, map the public URL to the local build).
    const local = meta.image!.replace(SITE + "/", baseURL!);
    const size = await page.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      return [img.naturalWidth, img.naturalHeight];
    }, local);
    expect(size).toEqual([1200, 630]);
    const bytes = (await (await page.request.get(local)).body()).length;
    expect(bytes, "WhatsApp drops images over ~600 KB").toBeLessThan(600_000);
  });
