// Shared by the runner and hub/wasm.mjs: make a run comparable with its
// recording, the way each repo's tests/run.sh does.

/** Addresses change between runs: tests/run.sh writes 0xADDRESS for 0x + 6 or more hex digits. */
export function normalise(text) {
  return text.replace(/0x[0-9a-fA-F]{6,}/g, "0xADDRESS");
}

/**
 * Apply a case's `filter`: a sed script of s/// commands, with an optional line
 * range (`1,2s/...`), in POSIX basic regular expressions. Covers what the
 * recorded cases use (timestamps, random results).
 */
export function applyFilter(text, script) {
  if (!script) return text;
  const cmds = script.split("\n").filter((l) => l.trim()).map(parse);
  const ls = text.split("\n");
  const last = ls.length - 1; // text ends with "\n": the last element is ""
  return ls.map((line, i) => (i === last ? line : cmds.reduce((l, c) => (c.from && (i + 1 < c.from || i + 1 > c.to) ? l : l.replace(c.re, c.rep)), line))).join("\n");
}

function parse(cmd) {
  const m = /^(?:(\d+)(?:,(\d+))?)?s(.)/.exec(cmd);
  if (!m) throw new Error(`filter: unsupported command ${cmd}`);
  const d = m[3];
  const parts = [];
  let cur = "", i = m[0].length;
  for (; i < cmd.length && parts.length < 2; i++) {
    if (cmd[i] === "\\" && cmd[i + 1] === d) { cur += d; i++; } else if (cmd[i] === d) { parts.push(cur); cur = ""; } else cur += cmd[i];
  }
  const flags = cmd.slice(i);
  return { from: m[1] ? Number(m[1]) : 0, to: m[2] ? Number(m[2]) : Number(m[1] ?? 0), re: new RegExp(bre(parts[0]), flags.includes("g") ? "g" : ""), rep: parts[1].replace(/\$/g, "$$$$").replace(/\\(\d)/g, "$$$1").replace(/&/g, "$$&") };
}

/** POSIX basic regex to JavaScript: \{ \} \( \) are special, bare ( ) { } + ? | are literal. */
function bre(p) {
  let s = "";
  for (let i = 0; i < p.length; i++) {
    const c = p[i];
    if (c === "\\" && i + 1 < p.length) {
      const n = p[++i];
      s += "{}()".includes(n) ? n : "\\" + n;
    } else s += "(){}+?|".includes(c) ? "\\" + c : c;
  }
  return s;
}
