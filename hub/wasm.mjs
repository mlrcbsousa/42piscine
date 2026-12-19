// Compile every C exercise (with its test driver) to WebAssembly with
// emscripten, so the runner can run the real programs in the browser, then
// check that each recorded case (tests/cases) gives the same output.
//
//   node hub/wasm.mjs           build into web/bin/ and check every case
//   node hub/wasm.mjs --check   check only (needs a previous build)
//
// Needs emcc on PATH (emsdk). Shell exercises are replay-only.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { exercises, root } from "./exercises.mjs";
import { normalise, applyFilter } from "../web/src/compare.mjs";

const out = join(root, "web/bin");
// The same warnings as tests/run.mjs (emcc is clang: see the note there on -std).
const FLAGS = ["-Wall", "-Wextra", "-Werror", "-std=gnu17", "-Wno-deprecated-non-prototype", "-Oz"];
const LINK = ["-sMODULARIZE=1", "-sEXPORT_NAME=Program", "-sINVOKE_RUN=0", "-sEXIT_RUNTIME=1",
  "-sFORCE_FILESYSTEM=1", "-sENVIRONMENT=worker,node", "-sALLOW_MEMORY_GROWTH=1", "-sSTACK_SIZE=1048576",
  "-sEXPORTED_RUNTIME_METHODS=callMain,FS",
  // Data and stack from 1 MiB up, so addresses have 6+ hex digits and become
  // 0xADDRESS like the native recordings do.
  "-sGLOBAL_BASE=1048576"];

const checkOnly = process.argv.includes("--check");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
mkdirSync(out, { recursive: true });
const require = createRequire(import.meta.url);
const read = (p) => (existsSync(p) ? readFileSync(p, "utf8") : null);
const lines = (s) => (s ?? "").split("\n").filter((l, i, a) => !(i === a.length - 1 && l === ""));
const filesIn = (d) => (existsSync(d) ? Object.fromEntries(readdirSync(d, { recursive: true }).filter((f) => statSync(join(d, f)).isFile()).map((f) => [f, readFileSync(join(d, f), "utf8")])) : {});

// Run one program like the browser worker does (web/src/program.worker.ts).
async function run(js, bin, c) {
  const Program = require(js);
  const outB = [], errB = [];
  let status = 0;
  const input = new TextEncoder().encode(c.stdin ?? "");
  let at = 0;
  const m = await Program({
    thisProgram: `./${bin}`,
    // Byte streams, not print(): print() adds a newline to an unfinished last line.
    preRun: [(mod) => mod.FS.init(() => (at < input.length ? input[at++] : null), (b) => { if (b !== null) outB.push(b); }, (b) => { if (b !== null) errB.push(b); })],
    onExit: (code) => { status = code; }, quit: (code) => { status = code; },
  });
  const text = (a) => new TextDecoder().decode(new Uint8Array(a));
  m.FS.mkdir("/work"); m.FS.chdir("/work");
  for (const [f, body] of Object.entries(c.files)) {
    const parts = f.split("/");
    for (let i = 1; i < parts.length; i++) try { m.FS.mkdir(parts.slice(0, i).join("/")); } catch { /* exists */ }
    m.FS.writeFile(f, body);
  }
  let crash = "";
  try { m.callMain(c.args); } catch (e) { if (!(e && e.name === "ExitStatus")) { crash = String(e) + "\n"; status = 134; } }
  return { stdout: text(outB), stderr: text(errB) + crash, status };
}

let built = 0, checked = 0;
const bad = [];
for (const x of exercises()) {
  if (x.e.kind === "sh") continue;
  if (only.length && !only.some((o) => o === x.mod || o === `${x.mod}/${x.ex}`)) continue;
  const name = `${x.mod}-${x.ex}`, js = join(out, `${name}.js`);
  if (!checkOnly) {
    const srcs = [...x.csrc, ...(x.driver ? [x.driver] : [])].map((f) => join(root, f));
    execFileSync("emcc", [...FLAGS, ...x.inc.flatMap((d) => ["-I", join(root, d)]), ...srcs, "-o", js, ...LINK], { stdio: "inherit" });
    writeFileSync(js.replace(/\.js$/, ".cjs"), readFileSync(js)); // node needs .cjs in this ESM package
    built++;
  }
  const casesDir = join(root, "tests/cases", x.mod, x.ex);
  for (const cname of existsSync(casesDir) ? readdirSync(casesDir).sort() : []) {
    const cd = join(casesDir, cname);
    if (!statSync(cd).isDirectory() || !existsSync(join(cd, "stdout"))) continue;
    const c = { args: lines(read(join(cd, "args"))), stdin: read(join(cd, "stdin")) ?? undefined, files: filesIn(join(cd, "files")) };
    const r = await run(js.replace(/\.js$/, ".cjs"), x.bin, c);
    const got = applyFilter(normalise(r.stdout), read(join(cd, "filter")));
    const why = [];
    if (got !== read(join(cd, "stdout"))) why.push("stdout");
    if (r.stderr !== (read(join(cd, "stderr.expected")) ?? "")) why.push(`stderr ${JSON.stringify(r.stderr.slice(0, 200))}`);
    if (r.status !== Number(read(join(cd, "status")) ?? 0)) why.push(`status ${r.status}`);
    checked++;
    if (why.length) { bad.push(`${name}/${cname}: ${why.join(", ")}`); if (process.env.VERBOSE) console.log({ got, want: read(join(cd, "stdout")) }); }
  }
}
console.log(`${built} programs built, ${checked} cases checked, ${bad.length} differ`);
for (const b of bad) console.log("  differs:", b);
process.exit(bad.length ? 1 : 0);
