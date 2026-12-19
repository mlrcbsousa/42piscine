// The manuel.software mark: a square box holding ~/> with a cobalt cursor.
// Same geometry as manuel.software's components/ms/logo.tsx.
const MARK_D =
  "M17.95 30.35V28.25Q17.95 26.48 19.03 25.415Q20.11 24.35 21.85 24.35Q22.96 24.35 23.740000000000002 24.740000000000002Q24.52 25.130000000000003 25.075 25.715000000000003Q25.63 26.3 26.08 26.884999999999998Q26.53 27.47 27.01 27.86Q27.490000000000002 28.25 28.09 28.25Q28.78 28.25 29.14 27.83Q29.5 27.41 29.5 26.6V24.5H32.05V26.6Q32.05 28.34 30.985 29.42Q29.92 30.5 28.15 30.5Q27.04 30.5 26.259999999999998 30.11Q25.48 29.72 24.924999999999997 29.134999999999998Q24.369999999999997 28.55 23.919999999999998 27.965000000000003Q23.47 27.380000000000003 22.99 26.990000000000002Q22.509999999999998 26.6 21.91 26.6Q21.25 26.6 20.875 27.020000000000003Q20.5 27.44 20.5 28.25V30.35ZM36.85 41.3 47.5 13.100000000000001H50.35L39.7 41.3ZM55.75 36.05V33.44L65.05 28.880000000000003Q65.62 28.61 66.11500000000001 28.415Q66.61 28.22 66.85000000000001 28.16Q66.58 28.1 66.07 27.905Q65.56 27.71 65.05 27.44L55.75 22.85V20.150000000000002L68.65 26.6V29.6Z";

export function Mark({ label = "manuel.software" }: { label?: string }) {
  return (
    <svg className="ms-logo__mark" viewBox="0 0 106 56" role="img" aria-label={label}>
      <rect className="ms-logo__box" x={1.5} y={1.5} width={103} height={53} strokeWidth={3} />
      <path className="ms-logo__ink" d={MARK_D} />
      <rect className="ms-logo__cursor" x={74.8} y={38} width={15} height={4} />
    </svg>
  );
}

export function Label({ path }: { path: string }) {
  return (
    <span className="ms-label">
      <span className="ms-label__root">~/</span>
      {path.replace(/^~?\/?/, "")}
    </span>
  );
}
