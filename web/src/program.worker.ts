declare function importScripts(...urls: string[]): void;
// Runs one exercise, compiled to WebAssembly by hub/wasm.mjs, in a worker so a
// long or stuck program never blocks the page (the page terminates it after a
// timeout). One worker per run: the program's memory starts fresh each time.
//
// in:  { bin: "c00-ex00", name, args, stdin, files }  (bin/<bin>.js + .wasm; argv[0] is ./<name>)
// out: { stdout, stderr, status, produced }      produced = files it wrote in its folder
export type RunRequest = { bin: string; name: string; args: string[]; stdin: string; files: Record<string, string> };
export type RunResult = { stdout: string; stderr: string; status: number; produced: Record<string, string>; ms: number };

type FS = {
  init(i: () => number | null, o: (b: number | null) => void, e: (b: number | null) => void): void;
  mkdir(p: string): void; chdir(p: string): void; readdir(p: string): string[];
  writeFile(p: string, d: string): void; readFile(p: string, o: { encoding: "utf8" }): string;
  isFile(mode: number): boolean; stat(p: string): { mode: number };
};
type Mod = { FS: FS; callMain(args: string[]): number };
type Factory = (o: object) => Promise<Mod>;

self.onmessage = async (ev: MessageEvent<RunRequest>) => {
  const { bin, name, args, stdin, files } = ev.data;
  const t0 = performance.now();
  const out: number[] = [], err: number[] = [];
  const input = new TextEncoder().encode(stdin);
  let at = 0, status = 0;
  try {
    importScripts(`bin/${bin}.js`);
    const Program = (self as unknown as { Program: Factory }).Program;
    const m = await Program({
      locateFile: (p: string) => `bin/${p}`,
      thisProgram: `./${name}`,
      // Byte streams, not print(): print() adds a newline to an unfinished last line.
      preRun: [(mod: Mod) => mod.FS.init(() => (at < input.length ? input[at++] : null), (b) => { if (b !== null) out.push(b); }, (b) => { if (b !== null) err.push(b); })],
      onExit: (code: number) => { status = code; },
      quit: (code: number) => { status = code; },
      print: () => {}, printErr: () => {},
    });
    m.FS.mkdir("/work"); m.FS.chdir("/work");
    for (const [f, text] of Object.entries(files)) {
      // a case's files may sit in folders (dir/.keep)
      const parts = f.split("/");
      for (let i = 1; i < parts.length; i++) try { m.FS.mkdir(parts.slice(0, i).join("/")); } catch { /* exists */ }
      m.FS.writeFile(f, text);
    }
    let crash = "";
    try { m.callMain(args); } catch (e) {
      if (!(e && (e as { name?: string }).name === "ExitStatus")) { crash = `${e}\n`; status = 134; }
    }
    const produced: Record<string, string> = {};
    for (const f of m.FS.readdir("/work")) {
      if (f === "." || f === ".." || !m.FS.isFile(m.FS.stat(f).mode)) continue;
      const text = m.FS.readFile(f, { encoding: "utf8" });
      if (files[f] !== text) produced[f] = text;
    }
    const dec = (a: number[]) => new TextDecoder().decode(new Uint8Array(a));
    postMessage({ stdout: dec(out), stderr: dec(err) + crash, status, produced, ms: Math.round(performance.now() - t0) } satisfies RunResult);
  } catch (e) {
    postMessage({ stdout: "", stderr: `could not start the program: ${e}\n`, status: 127, produced: {}, ms: 0 } satisfies RunResult);
  }
};
