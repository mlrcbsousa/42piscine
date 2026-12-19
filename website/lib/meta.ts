import type { Metadata } from "next";
import { site } from "@/site.config";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Link previews for every page: Open Graph (WhatsApp, LinkedIn, Slack,
// Facebook, Discord, iMessage) and Twitter/X cards, with absolute URLs.
export function pageMeta({ title, description, path = "" }: { title: string; description?: string; path?: string }): Metadata {
  const url = `${site.url}/${path}`;
  const image = { url: `${site.url}/${site.ogImage}`, width: 1200, height: 630, alt: site.ogAlt, type: "image/jpeg" };
  const desc = description ?? site.description;
  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description: desc, siteName: `${site.name} · manuel.software`, locale: "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description: desc, images: [image.url] },
  };
}

export const siteIcons: Metadata["icons"] = {
  icon: [
    { url: `${base}/favicon-light.svg`, type: "image/svg+xml", media: "(prefers-color-scheme: light)" },
    { url: `${base}/favicon-dark.svg`, type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
    { url: `${base}/favicon-32.png`, sizes: "32x32", type: "image/png" },
  ],
  apple: [{ url: `${base}/apple-touch-icon.png`, sizes: "180x180" }],
};
