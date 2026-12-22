"use client";
import { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";
import { color } from "@manuel-software/tokens";

type Palette = (typeof color)["light"] | (typeof color)["dark"];

// Diagram colours from the shared tokens: popover boxes, input-grey borders.
const diagramTheme = (c: Palette) => ({
  background: c.background,
  primaryColor: c.popover,
  primaryTextColor: c.foreground,
  primaryBorderColor: c.input,
  lineColor: c["muted-foreground"],
  secondaryColor: c.secondary,
  tertiaryColor: c.background,
});

// Renders a mermaid diagram on the client, in the design system's neutrals.
export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [svg, setSvg] = useState("");
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    let cancelled = false;
    import("mermaid").then(async ({ default: mermaid }) => {
      await document.fonts.ready; // measure labels in the real font
      const dark = resolvedTheme === "dark";
      mermaid.initialize({
        startOnLoad: false,
        theme: "base",
        fontFamily: getComputedStyle(document.body).fontFamily,
        flowchart: { wrappingWidth: 240, padding: 12 },
        themeVariables: diagramTheme(dark ? color.dark : color.light),
      });
      const { svg } = await mermaid.render(`m${id}${dark ? "d" : "l"}`, chart);
      if (!cancelled) setSvg(svg);
    });
    return () => { cancelled = true; };
  }, [chart, id, resolvedTheme]);

  return svg ? (
    <div className="ms-diagram" role="img" aria-label="Diagram" dangerouslySetInnerHTML={{ __html: svg }} />
  ) : (
    <div className="ms-diagram ms-diagram--loading" role="img" aria-label="Loading diagram">loading diagram</div>
  );
}
