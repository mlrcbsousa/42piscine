import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();
const basePath = process.env.DOCS_BASE_PATH ?? "/c-fundamentals";

/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true, // /usage/ -> usage/index.html, as GitHub Pages serves it
  images: { unoptimized: true },
  reactStrictMode: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default withMDX(config);
