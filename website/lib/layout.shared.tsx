import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { site } from "@/site.config";
import { Mark } from "@/components/brand";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="ms-nav-title">
          <Mark />
          <span className="ms-nav-title__path">
            <span className="ms-label__root">~/</span>
            {site.path}
          </span>
        </span>
      ),
    },
    githubUrl: `https://github.com/${site.repo}`,
    links: [
      ...(site.demo ? [{ text: "demo", url: `${base}/demo/`, external: true }] : []),
      { text: "manuel.software", url: site.portfolio, external: true },
    ],
  };
}
