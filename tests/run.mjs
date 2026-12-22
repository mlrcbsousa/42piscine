#!/usr/bin/env node
// Builds every exercise and checks it against its recorded runs.
//
//   node tests/run.mjs                    every exercise
//   node tests/run.mjs c02 c05/ex08       some modules or exercises
//   node tests/run.mjs --update ...       re-record the expected output (review the diff!)
//   CC=clang node tests/run.mjs           another compiler
//
// C exercises are built with -Wall -Wextra -Werror plus AddressSanitizer,
// LeakSanitizer and UBSan. A function exercise is linked with its driver,
// tests/drivers/<module>/<exercise>.c, which is its main(). Shell exercises
// run their case's `cmd` with bash.
//
// A case is a folder tests/cases/<module>/<exercise>/<case>/ with:
//   args      optional, one argument per line
//   stdin     optional, fed to the program
//   files/    optional, copied into the empty working directory first
//   cmd       shell exercises: the bash script to run ($EX is the exercise folder)
//   stdout    expected standard output
//   stderr.expected  expected standard error (default: empty)
//   filter    optional, sed script applied to stdout first (addresses, dates)
//   status    expected exit code (default 0)
// Anything on stderr that is not in stderr.expected fails the case, so every
// sanitizer report fails the run. Addresses (0x + 6 or more hex digits) become 0xADDRESS.
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { exercises, root } from "../hub/exercises.mjs";

const args = process.argv.slice(2);
const update = args[0] === "--update" && args.shift();
const only = args;
const cc = process.env.CC || "cc";
// C17: the list exercises keep the prototype they were given, int (*cmp)(),
// which C23 reads as a function taking no arguments; clang also warns about it
// in every standard.
const STD = ["-std=gnu17", ...(/clang/.test(cc) ? ["-Wno-deprecated-non-prototype"] : [])];
const SANITIZE = ["-g", "-fsanitize=address,undefined", "-fno-omit-frame-pointer", "-fno-sanitize-recover=all"];
const FLAGS = ["-Wall", "-Wextra", "-Werror", ...STD, ...(process.env.NO_SANITIZE ? [] : SANITIZE)];
const env = { ...process.env, ASAN_OPTIONS: "detect_leaks=1:halt_on_error=1", UBSAN_OPTIONS: "print_stacktrace=1:halt_on_error=1", LC_ALL: "C" };
const read = (p) => (existsSync(p) ? readFileSync(p, "utf8") : null);
const lines = (s) => (s ?? "").split("\n").filter((l, i, a) => !(i === a.length - 1 && l === ""));
const red = (s) => (process.stdout.isTTY ? `\x1b[31m${s}\x1b[0m` : s);

let pass = 0, fail = 0;
const failed = [];
for (const x of exercises()) {
  if (only.length && !only.some((o) => o === x.mod || o === `${x.mod}/${x.ex}`)) continue;
  const label = `${x.mod}/${x.ex}`;
  const casesDir = join(root, "tests/cases", x.mod, x.ex);
  const cases = existsSync(casesDir) ? readdirSync(casesDir).filter((c) => statSync(join(casesDir, c)).isDirectory()).sort() : [];
  const build = mkdtempSync(join(tmpdir(), "c-fundamentals-"));
  let bin = null;
  if (x.e.kind !== "sh") {
    bin = join(build, x.bin);
    const srcs = [...x.csrc, ...(x.driver ? [x.driver] : [])].map((f) => join(root, f));
    const r = spawnSync(cc, [...FLAGS, ...x.inc.flatMap((d) => ["-I", join(root, d)]), ...srcs, "-o", bin], { encoding: "utf8" });
    if (r.status !== 0) {
      fail++; failed.push(`${label}: build`);
      console.log(red(`FAIL  ${label}: build`));
      console.log((r.stderr || r.error?.message || "").split("\n").slice(0, 20).map((l) => "      " + l).join("\n"));
      rmSync(build, { recursive: true, force: true });
      continue;
    }
  }
  if (!cases.length) console.log(red(`FAIL  ${label}: no recorded cases`)), fail++, failed.push(`${label}: no cases`);
  for (const c of cases) {
    const cd = join(casesDir, c);
    const work = mkdtempSync(join(tmpdir(), "case-"));
    if (existsSync(join(cd, "files"))) cpSync(join(cd, "files"), work, { recursive: true });
    const stdin = existsSync(join(cd, "stdin")) ? readFileSync(join(cd, "stdin")) : "";
    let r;
    if (x.e.kind === "sh") {
      r = spawnSync("bash", ["-c", read(join(cd, "cmd")) ?? ""], { cwd: work, input: stdin, encoding: "utf8", timeout: 20000, env: { ...env, EX: join(root, x.dir) } });
    } else {
      // argv[0] is ./<bin>, as when run from its folder
      cpSync(bin, join(work, ".bin"));
      r = spawnSync(join(work, ".bin"), lines(read(join(cd, "args"))), { cwd: work, input: stdin, encoding: "utf8", timeout: 10000, env, argv0: `./${x.bin}` });
    }
    let stdout = (r.stdout ?? "").replace(/0x[0-9a-fA-F]{6,}/g, "0xADDRESS");
    if (existsSync(join(cd, "filter"))) stdout = execFileSync("sed", ["-f", join(cd, "filter")], { input: stdout, encoding: "utf8" });
    const stderr = r.stderr ?? "";
    const status = r.status ?? 128 + 9;
    if (update && !/Sanitizer|runtime error:/.test(stderr)) {
      writeFileSync(join(cd, "stdout"), stdout);
      if (stderr) writeFileSync(join(cd, "stderr.expected"), stderr); else rmSync(join(cd, "stderr.expected"), { force: true });
      if (status) writeFileSync(join(cd, "status"), `${status}\n`); else rmSync(join(cd, "status"), { force: true });
    }
    const why = [];
    if (stdout !== read(join(cd, "stdout"))) why.push("stdout differs");
    if (stderr !== (read(join(cd, "stderr.expected")) ?? "")) why.push(`stderr: ${stderr.slice(0, 600)}`);
    if (status !== Number(read(join(cd, "status")) ?? 0)) why.push(`exit ${status}, want ${Number(read(join(cd, "status")) ?? 0)}`);
    if (/DIFFERS/.test(stdout)) why.push("the driver found a difference from the C library");
    if (!why.length) { pass++; console.log(`ok    ${label}/${c}`); }
    else {
      fail++; failed.push(`${label}/${c}`);
      console.log(red(`FAIL  ${label}/${c}: ${why.join("; ")}`));
      const want = lines(read(join(cd, "stdout"))), got = lines(stdout);
      for (let i = 0, shown = 0; i < Math.max(want.length, got.length) && shown < 6; i++)
        if (want[i] !== got[i]) { console.log(`      want: ${want[i] ?? "(nothing)"}\n      got:  ${got[i] ?? "(nothing)"}`); shown++; }
    }
    rmSync(work, { recursive: true, force: true });
  }
  rmSync(build, { recursive: true, force: true });
}
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
