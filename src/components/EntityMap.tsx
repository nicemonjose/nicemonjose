/** An SVG map of the entities a case study connected: the visual is the strategy itself. */
export function EntityMap({ center, entities, tone }: { center: string; entities: string[]; tone: string }) {
  const size = 440, c = size / 2, r = 160;
  const pts = entities.map((label, i) => {
    const a = (i / entities.length) * Math.PI * 2 - Math.PI / 2;
    const rr = r + (i % 2 ? -26 : 14);
    return { label, x: c + Math.cos(a) * rr, y: c + Math.sin(a) * rr, a };
  });
  return (
    <svg className={`entity-map tone-${tone}`} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Entity map: ${center} connected to ${entities.join(", ")}`}>
      <circle cx={c} cy={c} r={r + 40} className="em-orbit" />
      <circle cx={c} cy={c} r={r - 70} className="em-orbit" />
      {pts.map((p, i) => {
        const n = pts[(i + 1) % pts.length];
        return <line key={`x${i}`} x1={p.x} y1={p.y} x2={n.x} y2={n.y} className="em-mesh" />;
      })}
      {pts.map((p, i) => (
        <g key={p.label} className="em-node" style={{ "--i": i } as React.CSSProperties}>
          <line x1={c} y1={c} x2={p.x} y2={p.y} className="em-spoke" pathLength={1} />
          <line x1={c} y1={c} x2={p.x} y2={p.y} className="em-pulse" pathLength={1} />
          <circle cx={p.x} cy={p.y} r={5} className="em-dot" />
          <text
            x={p.x + (Math.cos(p.a) >= 0 ? 10 : -10)}
            y={p.y + (Math.sin(p.a) > 0.6 ? 16 : Math.sin(p.a) < -0.6 ? -10 : 4)}
            textAnchor={Math.abs(Math.cos(p.a)) < 0.3 ? "middle" : Math.cos(p.a) > 0 ? "start" : "end"}
            className="em-label"
          >
            {p.label}
          </text>
        </g>
      ))}
      <circle cx={c} cy={c} r={46} className="em-core" />
      <circle cx={c} cy={c} r={46} className="em-core-ring" />
      <text x={c} y={c + 4} textAnchor="middle" className="em-core-label">{center}</text>
    </svg>
  );
}
