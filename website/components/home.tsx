import type { ReactNode } from "react";
import { Label } from "./brand";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (src: string) => (/^(https?:)?\//.test(src) ? src : `${base}/${src.replace(/^\.?\//, "")}`);

// Home hero on the φ grid: headline and actions left (1.618), visual right (1).
export function Hero({
  label, title, lead, image, imageAlt, demo, github, children,
}: {
  label: string; title: ReactNode; lead: ReactNode; image?: string; imageAlt?: string;
  demo?: string; github?: string; children?: ReactNode;
}) {
  return (
    <section className="ms-hero not-prose">
      <div className="ms-hero__text">
        <Label path={label} />
        <h1 className="ms-display">{title}</h1>
        <p className="ms-lead">{lead}</p>
        <div className="ms-hero__actions">
          {demo ? <a className="ms-btn ms-btn--primary" href={asset(demo)}>Play in the browser</a> : null}
          {github ? <a className="ms-btn ms-btn--secondary" href={github}>github</a> : null}
        </div>
        {children}
      </div>
      {image ? (
        <figure className="ms-hero__visual">
          <img src={asset(image)} alt={imageAlt ?? ""} />
        </figure>
      ) : null}
    </section>
  );
}

// A row of facts in mono, like the spec sheet on project pages.
export function Spec({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="ms-spec not-prose">
      {items.map(([k, v]) => (
        <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}
