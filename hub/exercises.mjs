// The exercise list (hub/exercises.json) and how each one builds; shared by
// tests/run.mjs, hub/collect.mjs and hub/wasm.mjs.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const meta = JSON.parse(readFileSync(join(root, "hub/exercises.json"), "utf8"));

/**
 * One entry per exercise: its folder, the C files to compile (with the test
 * driver, tests/drivers/<module>/<exercise>.c, as main() for a function
 * exercise), include folders and the program name used in recorded runs.
 */
export function exercises() {
  const out = [];
  for (const [mod, mm] of Object.entries(meta))
    for (const [ex, e] of Object.entries(mm.exercises)) {
      const dir = e.dir ?? `${mod}/${ex}`;
      const driver = e.kind === "fn" ? `tests/drivers/${e.driver ?? `${mod}/${ex}.c`}` : null;
      const csrc = e.src.filter((f) => f.endsWith(".c")).map((f) => `${dir}/${f}`);
      const inc = [dir, ...(e.inc ?? [])];
      const bin = e.bin ?? (e.kind === "fn" ? e.title.replace(/\W.*$/, "") : ex);
      out.push({ mod, ex, e, dir, driver, csrc, inc, bin });
    }
  return out;
}
