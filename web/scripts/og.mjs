// Render 1200×630 link-preview cards (Open Graph / Twitter / WhatsApp / Slack /
// LinkedIn) in the manuel.software layout: lockup top-left, the title in the
// display style, a mono line, and a crop of the project's own picture in the
// right 38%. Output is committed to docs/assets/, so builds need no browser.
//   node scripts/og.mjs            (needs Playwright's Chromium)
import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Colours come from @manuel-software/tokens, installed by the docs site (../website).
const tokensEntry = createRequire(resolve("../website/package.json")).resolve("@manuel-software/tokens");
const { color } = await import(pathToFileURL(tokensEntry).href);
const t = color.light;

const cards = JSON.parse(readFileSync(resolve("og.cards.json"), "utf8"));
const MARK = readFileSync(resolve("scripts/mark.svg"), "utf8");
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const dataUri = (p) => `data:image/${p.endsWith(".png") ? "png" : p.endsWith(".gif") ? "gif" : "jpeg"};base64,${readFileSync(resolve(p)).toString("base64")}`;

const html = (c) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400&display=block" rel="stylesheet">
<style>
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;background:${t.background};color:${t.foreground};font-family:"Host Grotesk",sans-serif;display:grid;grid-template-columns:744px 456px;overflow:hidden}
  .text{display:flex;flex-direction:column;justify-content:space-between;padding:56px 48px 52px 64px;border-right:1px solid ${t.border}}
  .lockup{display:flex;align-items:center;gap:16px;font-weight:700;font-size:26px;letter-spacing:-.02em}
  .lockup svg{height:40px;width:auto}
  .label{font-family:"JetBrains Mono",monospace;font-size:20px;color:${t["muted-foreground"]};margin-bottom:18px}
  .label b{color:${t["accent-text"]};font-weight:400}
  h1{font-size:${c.size ?? 84}px;line-height:.92;letter-spacing:-.05em;font-weight:600}
  .meta{font-family:"JetBrains Mono",monospace;font-size:18px;color:${t.faint};letter-spacing:.06em;text-transform:uppercase}
  .pic{background:${t.foreground} url(${dataUri(c.image)}) ${c.position ?? "center"}/cover no-repeat}
  .mark-box{fill:none;stroke:${t.foreground}}.mark-ink{fill:${t.foreground}}.mark-cursor{fill:${t.accent}}
</style></head><body>
<div class="text">
  <div class="lockup">${MARK}<span>manuel.software</span></div>
  <div><div class="label"><b>~/</b>${esc(c.path)}</div><h1>${c.title.map(esc).join("<br>")}</h1></div>
  <div class="meta">${esc(c.meta)}</div>
</div>
<div class="pic"></div>
</body></html>`;

const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const c of cards) {
  await page.setContent(html(c), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const jpg = await page.screenshot({ type: "jpeg", quality: 86 });
  writeFileSync(resolve(c.out), jpg);
  console.log(c.out, Math.round(jpg.length / 1024), "KB");
}
await browser.close();
