import { expect, test, Page } from "@playwright/test";

// The runner: data collected from every exercise, replaying recorded runs.
type Runner = { modules(): string[]; count(): number; text(): string; state(): { mod: string; ex: string; run: number; file: string; case?: string } };
const probe = (page: Page) => ({
  modules: () => page.evaluate(() => (globalThis as unknown as { runner: Runner }).runner.modules()),
  count: () => page.evaluate(() => (globalThis as unknown as { runner: Runner }).runner.count()),
  text: () => page.evaluate(() => (globalThis as unknown as { runner: Runner }).runner.text()),
  state: () => page.evaluate(() => (globalThis as unknown as { runner: Runner }).runner.state()),
});

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  (page as unknown as { errors: string[] }).errors = errors;
});
test.afterEach(async ({ page }) => { expect((page as unknown as { errors: string[] }).errors).toEqual([]); });

const MODULES = ["shell00", "shell01", "c00", "c01", "c02", "c03", "c04", "c05", "c06", "c07", "c08", "c09", "c10", "c11", "c12", "c13", "rush00", "rush01"];

test("has all 18 modules and 131 exercises", async ({ page }) => {
  await page.goto("demo/");
  const r = probe(page);
  expect(await r.modules()).toEqual(MODULES);
  expect(await r.count()).toBe(131);
  await expect(page.locator("#modules button")).toHaveCount(18);
});

test("replays a function exercise through its driver @mobile", async ({ page }) => {
  await page.goto("demo/#c04/ex03/defaults");
  await expect(page.locator("#term")).toContainText("$ ./ft_atoi");
  await expect(page.locator("#term")).toContainText('"-2147483648" -> -2147483648');
  await page.getByRole("button", { name: "Replay" }).click();
  await expect(page.locator("#term")).toHaveAttribute("data-done", "yes");
  await expect(page.locator("#term")).toContainText("exit 0");
  await page.getByRole("tab", { name: "test driver" }).click();
  await expect(page.locator("#code")).toContainText("int\tft_atoi(char *str);");
});

test("a program shows the files it reads and its errors", async ({ page }) => {
  await page.goto("demo/#c10/ex01/missing");
  const term = page.locator("#term");
  await expect(term).toContainText("$ cat one.txt\nfirst file");
  await expect(term).toContainText("ft_cat: nofile.txt: No such file or directory");
  await expect(term).toContainText("exit 1");
  await page.locator("#cases button", { hasText: "stdin" }).click();
  expect(page.url()).toContain("#c10/ex01/stdin");
  await expect(term).toContainText("from standard input");
});

test("shell exercises replay their commands and cannot be run", async ({ page }) => {
  await page.goto("demo/#shell01/ex08/add");
  await expect(page.locator("#term")).toContainText("Salut");
  await expect(page.locator("#term")).toContainText('$ FT_NBR1=');
  await expect(page.getByRole("button", { name: "Run", exact: true })).toBeHidden();
  await expect(page.locator("#runform")).toBeHidden();
  await page.locator("#modules button", { hasText: "c00" }).click();
  await expect(page.getByRole("button", { name: "Run", exact: true })).toBeVisible();
});

test("picking a module and an exercise updates the address and the source", async ({ page }) => {
  await page.goto("demo/");
  await page.locator("#modules button", { hasText: "c12" }).click();
  await page.locator("#exercises button", { hasText: "ex14" }).click();
  expect(page.url()).toMatch(/#c12\/ex14\//);
  await page.getByRole("tab", { name: "ft_list.h" }).click();
  await expect(page.locator("#code")).toContainText("s_list");
  await expect(page.locator("#code .k").first()).toBeVisible();
  await expect(page.locator("#about h2")).toHaveText("c12 · Linked lists");
});

test("addresses are shown normalised", async ({ page }) => {
  await page.goto("demo/#c02/ex12/defaults");
  await expect(page.locator("#term")).toContainText("ADDRESS: 426f 6e6a");
  await expect(page.locator("#note")).toContainText("normalised");
});

test("source has no school file header", async ({ page }) => {
  for (const hash of ["#c00/ex00", "#c10/ex03", "#rush01/ex00"]) {
    await page.goto(`demo/${hash}`);
    await expect(page.locator("#code")).not.toContainText(":+:");
    await expect(page.locator("#code")).not.toContainText("By: ");
  }
});

test("version stamp", async ({ request }) => {
  const v = await (await request.get("demo/version.json")).json();
  expect(v.sha).toMatch(/^[0-9a-f]{7,40}$/);
  if (process.env.EXPECT_SHA) expect(v.sha).toBe(process.env.EXPECT_SHA);
});
