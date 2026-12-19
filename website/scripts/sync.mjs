// Copy the repo's docs and demo into the Next app before a build:
//   ../docs/*.mdx       -> content/docs/   (the pages)
//   ../docs/assets/     -> public/assets/  (also served at <base>/assets/)
//   ../web/dist/        -> public/demo/    (if the repo has a browser demo)
import { cpSync, existsSync, rmSync, mkdirSync } from "node:fs";

for (const d of ["content/docs", "public/assets", "public/demo"]) rmSync(d, { recursive: true, force: true });
mkdirSync("content", { recursive: true });
cpSync("../docs", "content/docs", { recursive: true, filter: (p) => !/requirements\.txt$/.test(p) });
if (existsSync("../docs/assets")) cpSync("../docs/assets", "public/assets", { recursive: true });
if (existsSync("../web/dist/index.html")) cpSync("../web/dist", "public/demo", { recursive: true });
console.log("synced docs", existsSync("public/demo") ? "+ demo" : "");
