import { defineConfig } from "fumadocs-mdx/config";
import { remarkMdxMermaid } from "fumadocs-core/mdx-plugins/remark-mdx-mermaid";

// ```mermaid code blocks become <Mermaid chart="..." /> (components/mermaid.tsx)
export default defineConfig({
  mdxOptions: { remarkPlugins: [remarkMdxMermaid] },
});
