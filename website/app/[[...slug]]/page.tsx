import { source } from "@/lib/source";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import { notFound } from "next/navigation";
import { createRelativeLink } from "fumadocs-ui/mdx";
import type { Metadata } from "next";
import { getMDXComponents } from "@/components/mdx";
import { site } from "@/site.config";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug?: string[] }> };

export default async function Page(props: Props) {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const { body: MDX, toc } = await page.data.load();
  const home = !slug?.length;

  return (
    <DocsPage
      toc={toc}
      full={page.data.full || home}
    >
      {home ? null : (
        <>
          <DocsTitle>{page.data.title}</DocsTitle>
          <DocsDescription>{page.data.description}</DocsDescription>
        </>
      )}
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
      <a className="ms-edit" href={`https://github.com/${site.repo}/edit/${site.branch}/docs/${page.path}`}>edit this page on github</a>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const title = slug?.length ? `${page.data.title} | ${site.name}` : `${site.name}: ${page.data.title}`;
  return { ...pageMeta({ title, description: page.data.description, path: slug?.length ? `${slug.join("/")}/` : "" }), title: { absolute: title } };
}
