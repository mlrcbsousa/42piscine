import defaultMdxComponents from "fumadocs-ui/mdx";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { Callout } from "fumadocs-ui/components/callout";
import type { MDXComponents } from "mdx/types";
import type { AnchorHTMLAttributes } from "react";
import { Mermaid } from "./mermaid";
import { Hero, Spec } from "./home";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Links that leave the Next app (the demo, assets) must be plain anchors with
// the base path, not client-side <Link>s, or the router 404s on them.
function StaticLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} />;
}
export const isOutsideApp = (href = "") => /(^|\/)(demo|assets)(\/|$)/.test(href);
export const appHref = (href: string) => {
  const clean = href.replace(/^(\.\.\/|\.\/)+/, "").replace(/^\//, "");
  return `${base}/${clean}`;
};

// A design-system button; demo/asset hrefs get the base path.
function ButtonLink({ href, primary, children }: { href: string; primary?: boolean; children: React.ReactNode }) {
  const url = isOutsideApp(href) && !/^[a-z]+:/.test(href) ? appHref(href) : href;
  return <a className={`ms-btn not-prose ${primary ? "ms-btn--primary" : "ms-btn--secondary"}`} href={url}>{children}</a>;
}

export function getMDXComponents(components?: MDXComponents) {
  const A = (components?.a ?? defaultMdxComponents.a) as (p: AnchorHTMLAttributes<HTMLAnchorElement>) => React.ReactNode;
  return {
    ...defaultMdxComponents,
    ...components,
    a: (p: AnchorHTMLAttributes<HTMLAnchorElement>) =>
      isOutsideApp(p.href) && !/^[a-z]+:/.test(p.href ?? "") ? <StaticLink {...p} href={appHref(p.href!)} /> : <A {...p} />,
    Tab, Tabs, Callout, Mermaid, Hero, Spec, ButtonLink,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
