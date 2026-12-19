// Per-repo settings. Everything else in website/ is the shared docs template
// (templates/docs-fumadocs in the pipeline repo); keep repo-specific values here.
export const site = {
  name: "c-fundamentals",
  repo: process.env.GITHUB_REPOSITORY ?? "mlrcbsousa/c-fundamentals",
  branch: "main",
  // label shown as ~/<path> in the header, lowercase like the design system
  path: "c-fundamentals",
  description: "130 small C and shell exercises in 18 modules, from write(2) and pointers to malloc, files, function pointers, linked lists and binary trees, each tested under AddressSanitizer, with a runner that runs the real C in your browser.",
  // GitHub Pages project path; overridden by DOCS_BASE_PATH (empty for a custom domain)
  basePath: process.env.DOCS_BASE_PATH ?? "/c-fundamentals",
  // the browser demo lives at <basePath>/demo/ (web/dist copied in by scripts/sync.mjs)
  demo: true,
  portfolio: "https://manuel.software/projects/c-fundamentals",
  // public URL of the site (for absolute link-preview URLs); no trailing slash
  url: process.env.SITE_URL ?? "https://mlrcbsousa.github.io/c-fundamentals",
  // 1200×630 link-preview card, rendered by web/scripts/og.mjs into docs/assets/
  ogImage: "assets/og.jpg",
  ogAlt: "C exercise runner: source code next to a terminal running a C exercise compiled to WebAssembly",
};
