// Build one self-contained index.html: type-check, bundle with esbuild,
// inline the bundle into the page, stamp the version.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { build } from "esbuild";

// Version stamp: shown in the page and written to dist/version.json, so a
// test can check that the live site serves the commit that was deployed.
const git = (...a) => { try { return execFileSync("git", a, { encoding: "utf8" }).trim(); } catch { return ""; } };
const sha = process.env.GITHUB_SHA || git("rev-parse", "HEAD") || "unknown";
const version = git("describe", "--tags", "--always", "--dirty") || sha.slice(0, 7);
const stamp = { version, sha, built: new Date().toISOString() };
// Public URL for absolute link-preview URLs (og:image must be absolute).
const siteUrl = (process.env.SITE_URL ?? "https://mlrcbsousa.github.io/c-fundamentals").replace(/\/$/, "");

execFileSync("npx", ["tsc", "--noEmit"], { stdio: "inherit" });
mkdirSync("dist", { recursive: true });
const out = await build({ entryPoints: ["src/boot.ts"], bundle: true, format: "iife", minify: true, write: false, target: "es2022" });
const js = out.outputFiles[0].text.replace(/<\/script/g, "<\\/script");
const html = readFileSync("index.template.html", "utf8")
  .replace("/*BUNDLE*/", () => js)
  .replaceAll("__VERSION__", version)
  .replace("__SHA__", sha)
  .replaceAll("__SITE_URL__", siteUrl)
  .replaceAll("__REPO_URL__", `https://github.com/${process.env.GITHUB_REPOSITORY ?? "mlrcbsousa/c-fundamentals"}`);
writeFileSync("dist/index.html", html);
// The live Run: a worker that loads one program from bin/ (hub/wasm.mjs builds them).
await build({ entryPoints: ["src/program.worker.ts"], bundle: true, format: "iife", minify: true, outfile: "dist/worker.js", target: "es2022" });
rmSync("dist/bin", { recursive: true, force: true });
if (existsSync("bin")) {
  mkdirSync("dist/bin");
  const progs = readdirSync("bin").filter((f) => /\.(js|wasm)$/.test(f));
  for (const f of progs) copyFileSync(`bin/${f}`, `dist/bin/${f}`);
  console.log("dist/bin", progs.length / 2, "programs");
} else console.warn("no web/bin: the Run button needs `node hub/wasm.mjs` (emscripten) first");
try { copyFileSync("../docs/assets/og-demo.jpg", "dist/og.jpg"); } catch { console.warn("no og-demo.jpg yet: npm run og"); } // link-preview card
writeFileSync("dist/version.json", JSON.stringify(stamp, null, 2) + "\n");
console.log("dist/index.html", version, html.length, "bytes");
