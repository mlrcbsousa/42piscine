// Collect every exercise into the runner and the docs: sources, the test
// driver of function exercises, and the cases tests/run.mjs checks in CI.
//
//   node hub/collect.mjs
//
// Writes web/src/data.gen.json (the runner) and docs/<module>.mdx (one page per module).
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { exercises, meta, root } from "./exercises.mjs";

const repo = process.env.GITHUB_REPOSITORY ?? "mlrcbsousa/42piscine";
const read = (p) => (existsSync(p) ? readFileSync(p, "utf8") : null);
const lines = (s) => (s ?? "").split("\n").filter((l, i, a) => !(i === a.length - 1 && l === ""));
const filesIn = (d) => (existsSync(d) ? Object.fromEntries(readdirSync(d, { recursive: true }).filter((f) => statSync(join(d, f)).isFile()).map((f) => [f, readFileSync(join(d, f), "utf8")])) : undefined);

// The school's file header (11 lines of ASCII art, author and dates) is noise
// in the runner and the docs: drop it from what is shown.
function stripHeader(src) {
  return src
    .replace(/^\/\* \*{60,} \*\/\n(?:\/\*.*\*\/\n)*?\/\* \*{60,} \*\/\n\n?/, "")
    .replace(/^# \*{60,} #\n(?:#.*#\n)*?# \*{60,} #\n\n?/, "");
}

const data = { modules: {} };
for (const x of exercises()) {
  const m = (data.modules[x.mod] ??= { title: meta[x.mod].title, summary: meta[x.mod].summary, exercises: {} });
  const files = {};
  const names = x.e.src.length ? x.e.src : readdirSync(join(root, x.dir)).filter((f) => statSync(join(root, x.dir, f)).isFile());
  for (const f of names) {
    const p = join(root, x.dir, f);
    // archives are binary: the recorded run lists them instead
    files[f] = /\.tar$/.test(f) ? "(a tar archive: see the recorded run)\n" : stripHeader(readFileSync(p, "utf8"));
  }
  if (x.driver) files["test driver"] = readFileSync(join(root, x.driver), "utf8");
  const cases = [];
  const casesDir = join(root, "tests/cases", x.mod, x.ex);
  for (const c of existsSync(casesDir) ? readdirSync(casesDir).sort() : []) {
    const cd = join(casesDir, c);
    if (!statSync(cd).isDirectory() || !existsSync(join(cd, "stdout"))) continue;
    cases.push({
      name: c,
      args: lines(read(join(cd, "args"))),
      stdin: read(join(cd, "stdin")) ?? undefined,
      cmd: read(join(cd, "cmd")) ?? undefined,
      stdout: read(join(cd, "stdout")),
      stderr: read(join(cd, "stderr.expected")) ?? "",
      status: Number(read(join(cd, "status")) ?? 0),
      filter: read(join(cd, "filter")) ?? undefined,
      filtered: existsSync(join(cd, "filter")) || undefined,
      files: filesIn(join(cd, "files")),
    });
  }
  m.exercises[x.ex] = { title: x.e.title, about: x.e.about, kind: x.e.kind, dir: x.dir, bin: x.bin, live: x.e.kind !== "sh", files, cases };
}
writeFileSync(join(root, "web/src/data.gen.json"), JSON.stringify(data));

// ---- docs pages ----------------------------------------------------------
const esc = (s) => s.replace(/[<>{}]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "{": "&#123;", "}": "&#125;" })[c]);
const q = (a) => (a === "" ? "''" : /^[\w./,+-]+$/.test(a) ? a : `'${a.replace(/'/g, "'\\''")}'`);
const fence = (s) => "```text\n" + s.replace(/\n$/, "") + "\n```";
let total = 0;
for (const [n, m] of Object.entries(data.modules)) {
  const out = [];
  out.push("---", `title: "${n}: ${m.title}"`, `description: "${m.summary.replace(/"/g, "'")}"`, "---", "");
  out.push(esc(m.summary), "");
  const kinds = new Set(Object.values(m.exercises).map((e) => e.kind));
  if (kinds.has("fn")) out.push("Function exercises have no `main`: each one is linked with a small test driver (shown in the runner) that calls it with every argument and prints the result, next to what the C library gives where there is an equivalent.", "");
  if (kinds.has("sh")) out.push("Shell exercises are replayed: each recorded run sets up a folder and runs the script with bash in CI.", "");
  for (const [ex, e] of Object.entries(m.exercises)) {
    total++;
    out.push(`## ${ex} · ${esc(e.title)}`, "", esc(e.about), "");
    const src = Object.keys(e.files).filter((f) => f !== "test driver");
    const link = (f) => `[\`${f}\`](https://github.com/${repo}/blob/main/${encodeURI(`${e.dir}/${f}`).replace(/\?/g, "%3F").replace(/#/g, "%23")})`;
    out.push(`${src.length ? `Files: ${src.map(link).join(", ")}. ` : ""}[Open in the runner](/demo/#${n}/${ex}).`, "");
    for (const c of e.cases.slice(0, 2)) {
      let shown = c.cmd !== undefined
        ? c.cmd.replace(/\n$/, "").split("\n").map((l) => (l.startsWith("#") ? l : `$ ${l}`)).join("\n") + "\n" + c.stdout + c.stderr
        : `$ ./${e.bin}${c.args.map((a) => " " + q(a)).join("")}${c.stdin ? " < input" : ""}\n` + c.stdout + c.stderr;
      const ls = shown.split("\n");
      if (ls.length > 30) shown = ls.slice(0, 26).join("\n") + `\n… ${ls.length - 26} more lines in the runner`;
      if (e.cases.length > 1) out.push(`**${c.name}**`, "");
      out.push(fence(shown.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, ".")), "");
    }
    if (e.cases.length > 2) out.push(`${e.cases.length - 2} more recorded runs in the [runner](/demo/#${n}/${ex}).`, "");
  }
  writeFileSync(join(root, `docs/${n}.mdx`), out.join("\n"));
}
console.log(`collected ${Object.keys(data.modules).length} modules, ${total} exercises`);
