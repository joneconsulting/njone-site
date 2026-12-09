import type { ProductKey } from '../lib/site';

const V = '#635bff';
const V2 = '#c4c1ff';
const LINE = '#d5dbe3';

/** Small decorative diagram per product card (aria-hidden; the card text carries the meaning). */
export default function ProductGlyph({ product }: { product: ProductKey }) {
  return (
    <svg viewBox="0 0 220 72" className="h-[72px] w-full" aria-hidden="true">
      {product === 'patch' && <Patch />}
      {product === 'delivery' && <Delivery />}
      {product === 'dag' && <Dag />}
      {product === 'dataspider' && <DataSpider />}
      {product === 'autograph' && <AutoGraph />}
    </svg>
  );
}

// Versions climbing: v1 → v5, latest highlighted.
function Patch() {
  const hs = [18, 28, 38, 48, 60];
  return (
    <g>
      <line x1="4" x2="216" y1="68" y2="68" stroke={LINE} />
      {hs.map((h, i) => (
        <g key={i}>
          <rect x={14 + i * 42} y={68 - h} width="26" height={h} rx="4" fill={i === hs.length - 1 ? V : V2} />
          <text x={27 + i * 42} y={64 - h} textAnchor="middle" className="fill-[#8898aa] text-[9px] font-mono">v{i + 1}</text>
        </g>
      ))}
    </g>
  );
}

// Build → Test → Release → Observe pipeline with a moving packet.
function Delivery() {
  const xs = [20, 80, 140, 200];
  return (
    <g>
      <line x1="20" x2="200" y1="36" y2="36" stroke={LINE} strokeWidth="2" />
      {xs.map((x, i) => (
        <circle key={x} cx={x} cy="36" r="10" fill={i === xs.length - 1 ? V : '#fff'} stroke={V} strokeWidth="2" />
      ))}
      <circle cy="36" r="4" fill={V}>
        <animate attributeName="cx" values="20;200" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <path d="M195,36 l3.5,3.5 l6.5,-7" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

// Directed acyclic graph.
function Dag() {
  const n = { a: [20, 36], b: [80, 14], c: [80, 58], d: [140, 36], e: [200, 36] } as const;
  const edges: [keyof typeof n, keyof typeof n][] = [['a', 'b'], ['a', 'c'], ['b', 'd'], ['c', 'd'], ['d', 'e']];
  return (
    <g>
      <defs>
        <marker id="dag-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={V2} />
        </marker>
      </defs>
      {edges.map(([f, t]) => (
        <line key={f + t} x1={n[f][0] + 9} y1={n[f][1]} x2={n[t][0] - 11} y2={n[t][1]} stroke={V2} strokeWidth="2" markerEnd="url(#dag-arrow)" />
      ))}
      {Object.entries(n).map(([k, [x, y]], i) => (
        <rect key={k} x={x - 9} y={y - 9} width="18" height="18" rx="5" fill={i === 4 ? V : '#fff'} stroke={V} strokeWidth="2" />
      ))}
    </g>
  );
}

// Many sources → one hub → many targets.
function DataSpider() {
  const ys = [12, 36, 60];
  return (
    <g>
      {ys.map((y) => (
        <g key={y}>
          <path d={`M30,${y} C70,${y} 70,36 98,36`} stroke={V2} strokeWidth="2" fill="none" />
          <path d={`M122,36 C150,36 150,${y} 190,${y}`} stroke={V2} strokeWidth="2" fill="none" />
          <rect x="10" y={y - 8} width="20" height="16" rx="4" fill="#fff" stroke={LINE} strokeWidth="2" />
          <rect x="190" y={y - 8} width="20" height="16" rx="4" fill="#fff" stroke={LINE} strokeWidth="2" />
        </g>
      ))}
      <rect x="98" y="22" width="24" height="28" rx="6" fill={V} />
    </g>
  );
}

// Knowledge graph.
function AutoGraph() {
  const nodes = [[30, 20], [70, 50], [110, 16], [150, 46], [190, 22], [110, 60], [60, 10]];
  const edges = [[0, 1], [0, 6], [1, 2], [1, 5], [2, 3], [3, 4], [3, 5], [2, 6]];
  return (
    <g>
      {edges.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={V2} strokeWidth="1.5" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 2 ? 8 : 5} fill={i === 2 ? V : '#fff'} stroke={V} strokeWidth="2" />
      ))}
    </g>
  );
}
