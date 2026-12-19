import { expect, test, Page } from "@playwright/test";

// The live Run: the real programs, compiled to WebAssembly by hub/wasm.mjs,
// run in a worker. With the recorded arguments and input every run must give
// the recorded output (the same check as tests/run.mjs).
type Runner = { cases(): string[]; split(s: string): string[]; result(): { kind: string; text: string } };
const runner = (page: Page) => ({
  cases: () => page.evaluate(() => (globalThis as unknown as { runner: Runner }).runner.cases()),
  split: (s: string) => page.evaluate((s) => (globalThis as unknown as { runner: Runner }).runner.split(s), s),
});

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  (page as unknown as { errors: string[] }).errors = errors;
});
test.afterEach(async ({ page }) => { expect((page as unknown as { errors: string[] }).errors).toEqual([]); });

const result = (page: Page) => page.locator("#result");

test("every recorded run reproduces in the browser", async ({ page }) => {
  test.setTimeout(480_000);
  await page.goto("demo/");
  const cases = await runner(page).cases();
  expect(cases.length).toBeGreaterThanOrEqual(147);
  const bad: string[] = [];
  for (const c of cases) {
    await page.goto(`demo/#${c}`);
    await page.getByRole("button", { name: "Run", exact: true }).click();
    await expect(result(page)).not.toHaveAttribute("data-result", /^(running|)$/, { timeout: 15_000 });
    const kind = await result(page).getAttribute("data-result");
    if (kind !== "match") bad.push(`${c}: ${kind} ${await result(page).textContent()}`);
  }
  expect(bad).toEqual([]);
});

test("runs a function with my own arguments @mobile", async ({ page }) => {
  await page.goto("demo/#c05/ex06/defaults");
  const args = page.locator("#args");
  await expect(args).toHaveValue("");
  await args.fill("97 100 2147483629");
  await args.press("Enter");
  await expect(result(page)).toHaveAttribute("data-result", "ran");
  await expect(page.locator("#term")).toContainText("$ ./ft_is_prime 97 100 2147483629\nis_prime(97) = 1\nis_prime(100) = 0\nis_prime(2147483629) = 1\nexit 0");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(args).toHaveValue("");
  await expect(page.locator("#term")).toContainText("is_prime(561) = 0");
});

test("standard input goes to the program", async ({ page }) => {
  await page.goto("demo/#c10/ex03/stdin");
  await page.locator("#stdin").fill("hello from the browser\n");
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(result(page)).toHaveAttribute("data-result", "ran");
  await expect(page.locator("#term")).toContainText("|hello from the b|");
  await expect(page.locator("#term")).toContainText("exit 0");
});

test("argv[0] is the program name", async ({ page }) => {
  await page.goto("demo/#c06/ex00/run");
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await expect(result(page)).toHaveAttribute("data-result", "match");
  await expect(page.locator("#term")).toContainText("$ ./ft_print_program_name\n./ft_print_program_name");
});

test("arguments split like a shell", async ({ page }) => {
  await page.goto("demo/");
  const s = runner(page).split;
  expect(await s(`a "b c" 'd e' f\\ g "" ''`)).toEqual(["a", "b c", "d e", "f g", "", ""]);
  expect(await s(`"say \\"hi\\"" \\$x`)).toEqual(['say "hi"', "$x"]);
  expect(await s("  ")).toEqual([]);
});

test("inputs do not zoom on phones @mobile", async ({ page }) => {
  await page.goto("demo/#c10/ex01/stdin");
  for (const id of ["#args", "#stdin"]) {
    const size = await page.locator(id).evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
    expect(size).toBeGreaterThanOrEqual(16);
  }
});
