import { expect, test } from "@playwright/test";

// Phone checks that apply to every demo. iOS Safari zooms into a focused field
// whose font is under 16px and leaves the page zoomed and shifted sideways, so
// every field must be at least 16px on touch screens. Fix in CSS with
//   @media (pointer: coarse) { input, select, textarea { font-size: max(16px, 1em); } }
// and never with maximum-scale=1 / user-scalable=no (that blocks pinch zoom).

test("demo form fields are 16px or larger, so iOS does not zoom on focus @mobile", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "phones only");
  await page.goto("demo/");
  const small = await page.locator("input:not([type=range]):not([type=checkbox]):not([type=radio]), select, textarea").evaluateAll((els) =>
    els.map((e) => [e.id || e.getAttribute("aria-label") || e.tagName, parseFloat(getComputedStyle(e).fontSize)] as const)
      .filter(([, px]) => px < 16));
  expect(small).toEqual([]);
});

test("demo does not scroll sideways on a phone @mobile", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "phones only");
  await page.goto("demo/");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
