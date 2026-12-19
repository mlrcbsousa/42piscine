"use client";
import { useEffect, useId, useState } from "react";
import { useTheme } from "next-themes";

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
        themeVariables: dark
          ? { background: "#0a0a0b", primaryColor: "#141417", primaryTextColor: "#f2f2f0", primaryBorderColor: "#62626a", lineColor: "#a1a1a8", secondaryColor: "#141417", tertiaryColor: "#0a0a0b" }
          : { background: "#f4f4f1", primaryColor: "#ffffff", primaryTextColor: "#0a0a0b", primaryBorderColor: "#8c8c93", lineColor: "#55555e", secondaryColor: "#ebebe6", tertiaryColor: "#f4f4f1" },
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
