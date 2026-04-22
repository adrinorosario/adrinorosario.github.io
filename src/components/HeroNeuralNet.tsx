const layers = [
  { x: 140, count: 5, label: "input" },
  { x: 440, count: 9, label: "h1" },
  { x: 760, count: 9, label: "h2" },
  { x: 1060, count: 4, label: "output" },
];

const VB_W = 1200;
const VB_H = 700;

const nodeY = (count: number, i: number, height = VB_H) => {
  const pad = 80;
  const usable = height - pad * 2;
  if (count === 1) return height / 2;
  return pad + (usable / (count - 1)) * i;
};

export const HeroNeuralNet = () => {
  const edges: { x1: number; y1: number; x2: number; y2: number; key: string }[] = [];
  for (let l = 0; l < layers.length - 1; l++) {
    const from = layers[l];
    const to = layers[l + 1];
    for (let i = 0; i < from.count; i++) {
      for (let j = 0; j < to.count; j++) {
        edges.push({
          x1: from.x,
          y1: nodeY(from.count, i),
          x2: to.x,
          y2: nodeY(to.count, j),
          key: `${l}-${i}-${j}`,
        });
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="grain"
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r="0.5" fill="hsl(var(--accent-ai))" opacity="0.08" />
        </pattern>
      </defs>
      <rect width={VB_W} height={VB_H} fill="url(#grain)" />

      {/* edges */}
      <g stroke="hsl(var(--accent-ai))" strokeOpacity="0.05" strokeWidth="0.75">
        {edges.map((e) => (
          <line key={e.key} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} />
        ))}
      </g>

      {/* pulsing data path */}
      <g
        stroke="hsl(var(--accent-ai))"
        strokeOpacity="0.18"
        strokeWidth="1"
        fill="none"
        strokeDasharray="6 8"
        className="animate-ink-pulse"
      >
        {edges
          .filter((_, i) => i % 13 === 0)
          .map((e) => (
            <line key={"p" + e.key} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} />
          ))}
      </g>

      {/* optimization gradient sweep */}
      <g
        stroke="hsl(var(--accent-systems))"
        strokeOpacity="0.12"
        strokeWidth="0.6"
        strokeDasharray="2 6"
        fill="none"
        className="animate-ink-pulse"
        style={{ animationDuration: "6s", animationDirection: "reverse" }}
      >
        {edges
          .filter((_, i) => i % 19 === 0)
          .map((e) => (
            <line key={"o" + e.key} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} />
          ))}
      </g>

      {/* nodes */}
      {layers.map((layer) =>
        Array.from({ length: layer.count }).map((_, i) => (
          <g key={`${layer.label}-${i}`}>
            <circle
              cx={layer.x}
              cy={nodeY(layer.count, i)}
              r="5"
              fill="hsl(var(--bg-primary))"
              stroke="hsl(var(--accent-ai))"
              strokeOpacity="0.35"
              strokeWidth="0.85"
            />
            <circle
              cx={layer.x}
              cy={nodeY(layer.count, i)}
              r="1.6"
              fill="hsl(var(--accent-ai))"
              opacity="0.45"
              className="animate-node-glow"
              style={{ animationDelay: `${(i * 0.2).toFixed(2)}s` }}
            />
          </g>
        )),
      )}

      {/* labels */}
      {layers.map((layer) => (
        <text
          key={layer.label}
          x={layer.x}
          y={VB_H - 30}
          textAnchor="middle"
          fontFamily="Courier New, monospace"
          fontSize="11"
          fill="hsl(var(--accent-ai))"
          opacity="0.35"
          letterSpacing="2"
        >
          {layer.label.toUpperCase()}
        </text>
      ))}

      {/* loss / optimizer floating annotations */}
      <g
        fontFamily="Courier New, monospace"
        fontSize="11"
        fill="hsl(var(--accent-ai))"
        opacity="0.3"
      >
        <text x="50" y="55">L = -Σ y·log(ŷ)</text>
        <text x="50" y="78" opacity="0.7">∂L/∂w  ↓</text>
        <text x="VB_W" dx="-220" y="55">η = 3e-4</text>
        <text x={VB_W - 220} y="55">η = 3e-4</text>
        <text x={VB_W - 220} y="78" opacity="0.7">opt: AdamW</text>
        <text x={VB_W / 2} y="40" textAnchor="middle" opacity="0.6">forward →</text>
        <text x={VB_W / 2} y={VB_H - 8} textAnchor="middle" opacity="0.6">← backward</text>
      </g>
    </svg>
  );
};