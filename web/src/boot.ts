// The runner: pick a module, an exercise and a recorded run; replay its output
// next to the source, or run the real program, compiled to WebAssembly, with
// your own arguments and input. Data comes from hub/collect.mjs (data.gen.json),
// which reads each exercise's sources and the cases tests/run.mjs checks in CI;
// the programs come from hub/wasm.mjs (bin/). Shell exercises are replay-only.
import raw from "./data.gen.json";
import { highlight } from "./highlight";
import { normalise, applyFilter } from "./compare.mjs";
import type { RunResult } from "./program.worker";

type Case = { name: string; args: string[]; stdin?: string; cmd?: string; stdout: string; stderr: string; status: number; filtered?: boolean; filter?: string; wasm?: string; files?: Record<string, string>; produces?: Record<string, string> };
// What the terminal shows: a recording, or a live run.
type Shown = { args: string[]; stdin?: string; cmd?: string; files?: Record<string, string>; stdout: string; stderr: string; status: number; produces?: Record<string, string> };
type Exercise = { title: string; about: string; kind: "fn" | "prog" | "sh"; bin: string; live: boolean; files: Record<string, string>; cases: Case[] };
type Module = { title: string; summary: string; exercises: Record<string, Exercise> };
const data = raw as { modules: Record<string, Module> };

const $ = <T extends HTMLElement>(sel: string) => document.querySelector(sel) as T;
const el = (tag: string, cls?: string, text?: string) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};
const quote = (a: string) => (a === "" ? "''" : /^[\w./,+-]+$/.test(a) ? a : `"${a.replace(/(["\\$`])/g, "\\$1")}"`);

/** Split a command line like a shell does (quotes and backslashes; no variables or globs). */
export function split(line: string): string[] {
  const out: string[] = [];
  let cur = "", has = false, q = "";
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q === "'") { if (c === "'") q = ""; else cur += c; }
    else if (q === '"') {
      if (c === '"') q = "";
      else if (c === "\\" && i + 1 < line.length && '"\\$`'.includes(line[i + 1])) cur += line[++i];
      else cur += c;
    } else if (c === "'" || c === '"') { q = c; has = true; }
    else if (c === "\\" && i + 1 < line.length) { cur += line[++i]; has = true; }
    else if (/\s/.test(c)) { if (has || cur) out.push(cur); cur = ""; has = false; }
    else cur += c;
  }
  if (has || cur) out.push(cur);
  return out;
}

const state = { mod: "c00", ex: "ex00", run: 0, file: "" };
let timer = 0;

function chips(container: HTMLElement, items: [string, string, string?][], current: string, pick: (id: string) => void) {
  container.querySelectorAll("button").forEach((b) => b.remove());
  for (const [id, label, title] of items) {
    const b = el("button", "chip", label) as HTMLButtonElement;
    b.setAttribute("aria-pressed", String(id === current));
    b.dataset.id = id;
    if (title) b.title = title;
    b.addEventListener("click", () => pick(id));
    container.append(b);
  }
}

const mod = () => data.modules[state.mod];
const ex = () => mod().exercises[state.ex];
const run = () => ex().cases[state.run];

function render() {
  const m = mod(), e = ex();
  chips($("#modules"), Object.entries(data.modules).map(([n, mm]) => [n, n, mm.title]), state.mod, (n) => { state.mod = n; state.ex = Object.keys(data.modules[n].exercises)[0]; state.run = 0; state.file = ""; go(); });
  chips($("#exercises"), Object.entries(m.exercises).map(([id, x]) => [id, `${id} · ${x.title}`]), state.ex, (id) => { state.ex = id; state.run = 0; state.file = ""; go(); });
  chips($("#cases"), e.cases.map((c, i) => [String(i), c.name]), String(state.run), (i) => { state.run = Number(i); go(); });
  $("#about h2").textContent = `${state.mod} · ${m.title}`;
  $("#about p").textContent = `${e.title}: ${e.about}`;
  renderFiles();
  resetInput();
  // shell exercises have no WebAssembly build: replay only
  $("#runform").hidden = !e.live;
  ($("[data-live]") as HTMLButtonElement).hidden = !e.live;
  ($("[data-reset]") as HTMLButtonElement).hidden = !e.live;
  replay(false);
}

function renderFiles() {
  const e = ex(), names = Object.keys(e.files);
  if (!names.includes(state.file)) state.file = names[0];
  const bar = $("#files");
  bar.replaceChildren();
  for (const f of names) {
    const b = el("button", "", f) as HTMLButtonElement;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", String(f === state.file));
    b.addEventListener("click", () => { state.file = f; renderFiles(); });
    bar.append(b);
  }
  const code = $("#code");
  code.replaceChildren(...highlight(e.files[state.file], !/\.[ch]$|^test driver$/.test(state.file)));
  code.setAttribute("aria-label", `${state.file} source`);
}

// Terminal lines: command, input, output (one line at a time when animated).
function lines(c: Shown): [string, string][] {
  const e = ex();
  const out: [string, string][] = [];
  const given = c.files ? Object.keys(c.files) : [];
  for (const f of given) out.push(["dim", `$ cat ${f}`], ...c.files![f].replace(/\n$/, "").split("\n").map((l): [string, string] => ["dim", l]));
  if (c.cmd !== undefined) {
    // a shell exercise: the commands of the recorded run, comments dimmed
    for (const l of c.cmd.replace(/\n$/, "").split("\n")) out.push(l.startsWith("#") ? ["dim", l] : ["cmd", `$ ${l}`]);
  } else out.push(["cmd", `$ ./${e.bin}${c.args.map((a) => " " + quote(a)).join("")}${c.stdin ? " <<'EOF'" : ""}`]);
  if (c.stdin) out.push(...c.stdin.replace(/\n$/, "").split("\n").map((l): [string, string] => ["in", l]), ["in", "EOF"]);
  if (c.stdout) out.push(...c.stdout.replace(/\n$/, "").split("\n").map((l): [string, string] => ["", l]));
  if (c.stderr) out.push(...c.stderr.replace(/\n$/, "").split("\n").map((l): [string, string] => ["err", l]));
  for (const [f, body] of Object.entries(c.produces ?? {})) out.push(["cmd", `$ cat ${f}`], ...body.replace(/\n$/, "").split("\n").map((l): [string, string] => ["", l]));
  out.push(["dim", `exit ${c.status}`]);
  return out;
}

function replay(animate: boolean) {
  clearTimeout(timer);
  live = 0;
  if (worker) { worker.terminate(); worker = null; }
  setResult("", "");
  const term = $("#term"), ls = lines(run()), c = run();
  term.replaceChildren();
  term.dataset.done = "no";
  const notes: string[] = [];
  if (c.filtered) notes.push("addresses and other values that change every run are normalised in the recording");
  if (/0xADDRESS/.test(c.stdout)) notes.push("addresses change every run, so they are recorded as 0xADDRESS");
  $("#note").textContent = notes.length ? `Note: ${notes.join("; ")}.` : "";
  let i = 0;
  const step = () => {
    const n = animate ? Math.max(1, Math.ceil(ls.length / 60)) : ls.length;
    for (let k = 0; k < n && i < ls.length; k++, i++) {
      const [cls, text] = ls[i];
      term.append(cls ? el("span", cls, text) : document.createTextNode(text), "\n");
    }
    term.scrollTop = term.scrollHeight;
    if (i < ls.length) timer = window.setTimeout(step, 30);
    else term.dataset.done = "yes";
  };
  step();
}

// Live run: the real program in a worker (program.worker.ts). With the
// recorded arguments and input, the output is checked against the recording.
let worker: Worker | null = null, live = 0;
const argsBox = () => $<HTMLInputElement>("#args"), stdinBox = () => $<HTMLTextAreaElement>("#stdin");
const TIMEOUT = 10_000;

function resetInput() {
  const c = run();
  argsBox().value = c.args.map(quote).join(" ");
  stdinBox().value = c.stdin ?? "";
}

function setResult(kind: string, text: string) {
  const r = $("#result");
  r.dataset.result = kind;
  r.textContent = text;
}

function execute(args: string[], stdin: string, files: Record<string, string>): Promise<RunResult | null> {
  if (worker) worker.terminate();
  const w = (worker = new Worker("worker.js"));
  return new Promise((done) => {
    const stop = window.setTimeout(() => { w.terminate(); done(null); }, TIMEOUT);
    w.onmessage = (ev: MessageEvent<RunResult>) => { clearTimeout(stop); w.terminate(); done(ev.data); };
    w.onerror = () => { clearTimeout(stop); w.terminate(); done(null); };
    w.postMessage({ bin: `${state.mod}-${state.ex}`, name: ex().bin, args, stdin, files });
  });
}

/** Does a live run give what the recording says? (the same check as hub/wasm.mjs) */
function matches(c: Case, r: RunResult) {
  const got = applyFilter(normalise(r.stdout), c.filter);
  return got === (c.wasm ?? c.stdout) && r.stderr === c.stderr && r.status === c.status
    && Object.entries(c.produces ?? {}).every(([f, text]) => r.produced[f] === text);
}

async function runLive() {
  clearTimeout(timer);
  const c = run(), id = ++live;
  const args = split(argsBox().value), stdin = stdinBox().value;
  const recorded = args.join("\0") === c.args.join("\0") && stdin === (c.stdin ?? "");
  const term = $("#term");
  term.dataset.done = "no";
  $("#note").textContent = "";
  setResult("running", "Running the real program…");
  const r = await execute(args, stdin, c.files ?? {});
  if (id !== live) return; // a newer run or a replay took over
  if (!r) {
    setResult("error", `Stopped: no answer after ${TIMEOUT / 1000} s (a program waiting forever, or WebAssembly is off).`);
    term.dataset.done = "yes";
    return;
  }
  const shown: Shown = { args, stdin: stdin || undefined, files: c.files, stdout: r.stdout, stderr: r.stderr, status: r.status, produces: r.produced };
  term.replaceChildren();
  for (const [cls, text] of lines(shown)) term.append(cls ? el("span", cls, text) : document.createTextNode(text), "\n");
  term.dataset.done = "yes";
  if (!recorded) setResult("ran", `Ran in ${r.ms} ms with your arguments and input.`);
  else if (matches(c, r)) setResult("match", `Ran in ${r.ms} ms. Same output as the recorded run${c.filtered || /0xADDRESS/.test(c.stdout) ? " (after normalising addresses)" : ""}.`);
  else setResult("differs", `Ran in ${r.ms} ms. The output differs from the recorded run.`);
}

function go() {
  history.replaceState(null, "", `#${state.mod}/${state.ex}/${run()?.name ?? ""}`);
  render();
}

function fromHash() {
  const [m, e, c] = location.hash.slice(1).split("/");
  if (m && data.modules[m]) {
    state.mod = m;
    const exs = data.modules[m].exercises;
    state.ex = e && exs[e] ? e : Object.keys(exs)[0];
    const i = exs[state.ex].cases.findIndex((x) => x.name === c);
    state.run = i >= 0 ? i : 0;
  }
}

$("[data-run]").addEventListener("click", () => replay(true));
$("[data-live]").addEventListener("click", () => void runLive());
$("[data-reset]").addEventListener("click", () => { resetInput(); replay(false); });
$("#runform").addEventListener("submit", (ev) => { ev.preventDefault(); void runLive(); });
argsBox().addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); void runLive(); } });
$("[data-all]").addEventListener("click", () => replay(false));
$("[data-share]").addEventListener("click", async () => {
  const url = location.href;
  try {
    if (navigator.share) await navigator.share({ title: document.title, url });
    else { await navigator.clipboard.writeText(url); ($("[data-share]") as HTMLButtonElement).textContent = "Copied"; }
  } catch { /* cancelled */ }
});
window.addEventListener("hashchange", () => { fromHash(); render(); });
fromHash();
render();

// Probe for the Playwright tests.
(globalThis as unknown as { runner: unknown }).runner = {
  modules: () => Object.keys(data.modules),
  count: () => Object.values(data.modules).reduce((n, m) => n + Object.keys(m.exercises).length, 0),
  text: () => $("#term").textContent ?? "",
  state: () => ({ ...state, case: run()?.name }),
  result: () => ({ kind: $("#result").dataset.result ?? "", text: $("#result").textContent ?? "" }),
  // the cases the Run button can reproduce (shell exercises are replay-only)
  cases: () => Object.entries(data.modules).flatMap(([m, mm]) => Object.entries(mm.exercises).filter(([, x]) => x.live).flatMap(([e, x]) => x.cases.map((c) => `${m}/${e}/${c.name}`))),
  split,
};
