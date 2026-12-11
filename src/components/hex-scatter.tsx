// Hexágonos soltos, como os da colmeia do Buzz Simulator: pequenos grupos de
// células espalhados pela página, em vez de uma malha cobrindo o fundo.
type Cell = { q: number; r: number; lit?: boolean };

type Cluster = {
  top: string;
  side: "left" | "right";
  offset: number;
  radius: number;
  delay: number;
  cells: Cell[];
};

const clusters: Cluster[] = [
  { top: "1%", side: "right", offset: -70, radius: 64, delay: 0, cells: [{ q: 0, r: 0 }, { q: 1, r: 0, lit: true }, { q: 0, r: 1 }] },
  { top: "12%", side: "left", offset: -90, radius: 84, delay: 3, cells: [{ q: 0, r: 0 }] },
  { top: "24%", side: "right", offset: -40, radius: 38, delay: 6, cells: [{ q: 0, r: 0, lit: true }, { q: 1, r: 0 }] },
  { top: "37%", side: "left", offset: -60, radius: 56, delay: 2, cells: [{ q: 0, r: 0 }, { q: 1, r: 0 }, { q: 1, r: 1, lit: true }, { q: 0, r: 2 }] },
  { top: "51%", side: "right", offset: -110, radius: 92, delay: 5, cells: [{ q: 0, r: 0 }] },
  { top: "63%", side: "left", offset: -30, radius: 34, delay: 1, cells: [{ q: 0, r: 0 }, { q: 0, r: 1, lit: true }] },
  { top: "76%", side: "right", offset: -50, radius: 60, delay: 4, cells: [{ q: 0, r: 0 }, { q: 1, r: 0 }, { q: -1, r: 1, lit: true }] },
  { top: "89%", side: "left", offset: -80, radius: 74, delay: 7, cells: [{ q: 0, r: 0, lit: true }, { q: 1, r: 0 }] },
];

// Hexágono "pointy-top" de raio R centrado em (cx, cy).
function points(cx: number, cy: number, radius: number) {
  return Array.from({ length: 6 }, (_, k) => {
    const angle = (Math.PI / 180) * (60 * k - 30);
    return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");
}

function ClusterSvg({ cluster }: { cluster: Cluster }) {
  const { radius, cells } = cluster;
  const centers = cells.map((cell) => ({
    ...cell,
    x: radius * Math.sqrt(3) * (cell.q + cell.r / 2),
    y: radius * 1.5 * cell.r,
  }));
  const pad = 4;
  const minX = Math.min(...centers.map((c) => c.x)) - radius * 0.87 - pad;
  const maxX = Math.max(...centers.map((c) => c.x)) + radius * 0.87 + pad;
  const minY = Math.min(...centers.map((c) => c.y)) - radius - pad;
  const maxY = Math.max(...centers.map((c) => c.y)) + radius + pad;

  return (
    <svg
      width={maxX - minX}
      height={maxY - minY}
      viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`}
      fill="none"
      className="overflow-visible"
    >
      {centers.map((cell, index) => (
        <polygon
          key={index}
          points={points(cell.x, cell.y, radius - 1)}
          stroke="var(--accent)"
          strokeWidth={1.5}
          strokeLinejoin="round"
          strokeOpacity={0.4}
          fill={cell.lit ? "var(--accent)" : "none"}
          fillOpacity={cell.lit ? 0.12 : 0}
          className={cell.lit ? "hex-pulse" : undefined}
        />
      ))}
    </svg>
  );
}

export function HexScatter() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {clusters.map((cluster, index) => (
        <div
          key={index}
          className="hex-float absolute"
          style={{
            top: cluster.top,
            [cluster.side]: cluster.offset,
            animationDelay: `-${cluster.delay}s`,
            animationDuration: `${14 + cluster.delay}s`,
          }}
        >
          <ClusterSvg cluster={cluster} />
        </div>
      ))}
    </div>
  );
}
