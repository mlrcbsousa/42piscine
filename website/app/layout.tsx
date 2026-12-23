import type { Metadata, Viewport } from "next";
import { color } from "@manuel-software/tokens";
import { siteIcons } from "@/lib/meta";
import { Host_Grotesk, JetBrains_Mono } from "next/font/google";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { Provider } from "@/components/provider";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";
import { site } from "@/site.config";
import "./global.css";

const sans = Host_Grotesk({ subsets: ["latin"], weight: "variable", variable: "--font-host", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(`${site.url}/`),
  title: { default: `${site.name} docs`, template: `%s | ${site.name}` },
  description: site.description,
  icons: siteIcons,
  authors: [{ name: "Manuel Sousa", url: "https://manuel.software" }],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: color.light.background },
    { media: "(prefers-color-scheme: dark)", color: color.dark.background },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Provider>
          <DocsLayout tree={source.getPageTree()} {...baseOptions()}>
            {children}
          </DocsLayout>
        </Provider>
      </body>
    </html>
  );
}
