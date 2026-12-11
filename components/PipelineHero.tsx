/**
 * Hero visual: the company's work drawn as one DAG.
 * Sources → ETL → AX / AGENT → DX, with data packets travelling the edges.
 * Packets move with SVG <animateMotion> (works in Safari too, unlike CSS offset-path);
 * prefers-reduced-motion hides them via the .pipeline-packet class, no JavaScript.
 */

// Two tones: light (white page) and dark (the home hero on the ink background).
const TONES = {
  light: { box: '#fff', ink: '#121a26', muted: '#7a818c', edge: '#b9bec6', solid: '#121a26', solidSub: '#b9bec6', packet: '#c8391a' },
  dark: { box: '#13294a', ink: '#e8eaee', muted: '#9fb0c8', edge: '#4a6187', solid: '#c8391a', solidSub: '#fde0d6', packet: '#ff8a66' },
} as const;

type NodeSpec = { id: string; x: number; cy: number; w: number; h: number; label: string; sub?: string; solid?: boolean };

const nodes: NodeSpec[] = [
  { id: 'erp', x: 12, cy: 101, w: 68, h: 30, label: 'ERP' },
  { id: 'crm', x: 12, cy: 171, w: 68, h: 30, label: 'CRM' },
  { id: 'docs', x: 12, cy: 241, w: 68, h: 30, label: 'DOCS' },
  { id: 'etl', x: 112, cy: 171, w: 96, h: 56, label: 'ETL', sub: 'extract · load' },
  { id: 'ax', x: 250, cy: 105, w: 96, h: 56, label: 'AX', sub: 'LLM · RAG' },
  { id: 'agent', x: 250, cy: 237, w: 96, h: 56, label: 'AGENT', sub: 'decide · act' },
  { id: 'dx', x: 400, cy: 171, w: 108, h: 64, label: 'DX', sub: 'work & systems', solid: true },
];

const edges = [
  'M80,101 C96,101 96,171 112,171',
  'M80,171 L112,171',
  'M80,241 C96,241 96,171 112,171',
  'M208,171 C229,171 229,105 250,105',
  'M208,171 C229,171 229,237 250,237',
  'M298,133 L298,209',
  'M346,105 C373,105 373,171 400,171',
  'M346,237 C373,237 373,171 400,171',
];

// Which edges carry a packet, and its phase offset (s).
const packets: { edge: number; delay: number }[] = [
  { edge: 0, delay: 0 },
  { edge: 2, delay: 0.9 },
  { edge: 1, delay: 1.6 },
  { edge: 3, delay: 0.6 },
  { edge: 4, delay: 1.9 },
  { edge: 5, delay: 1.2 },
  { edge: 6, delay: 1.5 },
  { edge: 7, delay: 0.3 },
];

export default function PipelineHero({ title, caption, tone = 'light' }: { title: string; caption: string; tone?: 'light' | 'dark' }) {
  const c = TONES[tone];
  const dark = tone === 'dark';
  const { ink: INK, muted: MUTED, edge: EDGE } = c;
  return (
    <figure
      className={`overflow-hidden rounded-[6px] border ${dark ? 'border-white/15 bg-navy/70 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-sm' : 'border-border bg-background'}`}
    >
      <div
        className={`flex items-center justify-between border-b px-4 py-2.5 font-mono text-[12px] ${dark ? 'border-white/10 text-on-navy-muted' : 'border-border text-muted-foreground'}`}
      >
        <span>{title}</span>
        <span className="flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-accent-on-dark' : 'bg-accent-primary'}`} aria-hidden="true" />
          running
        </span>
      </div>
      <div className={`${dark ? 'grid-paper-dark' : 'grid-paper'} px-3 py-4 sm:px-5`}>
        <svg viewBox="0 0 520 330" className="w-full" role="img" aria-label={caption}>
          <defs>
            <marker id={`ph-arrow-${tone}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill={EDGE} />
            </marker>
          </defs>
          <g transform="translate(0,-6)">
            {edges.map((d) => (
              <path key={d} d={d} fill="none" stroke={EDGE} strokeWidth="1.5" markerEnd={`url(#ph-arrow-${tone})`} />
            ))}

            {nodes.map((n) => {
              const y = n.cy - n.h / 2;
              const small = !n.sub;
              return (
                <g key={n.id}>
                  <rect x={n.x} y={y} width={n.w} height={n.h} rx="3" fill={n.solid ? c.solid : c.box} stroke={n.solid ? c.solid : small ? EDGE : INK} strokeWidth="1.5" />
                  <text
                    x={n.x + n.w / 2}
                    y={small ? n.cy : n.cy - 5}
                    dy="0.35em"
                    textAnchor="middle"
                    fill={n.solid ? '#fff' : small ? MUTED : INK}
                    style={{ font: `${small ? 500 : 600} ${small ? 11 : n.solid ? 20 : 17}px var(--font-mono)` }}
                  >
                    {n.label}
                  </text>
                  {n.sub && (
                    <text
                      x={n.x + n.w / 2}
                      y={n.cy + (n.solid ? 17 : 14)}
                      dy="0.35em"
                      textAnchor="middle"
                      fill={n.solid ? c.solidSub : MUTED}
                      style={{ font: '400 10px var(--font-mono)' }}
                    >
                      {n.sub}
                    </text>
                  )}
                </g>
              );
            })}

            {packets.map((p) => (
              <g key={`${p.edge}-${p.delay}`} className="pipeline-packet" opacity="0">
                <circle r="7" fill={c.packet} opacity="0.22" />
                <circle r="3.5" fill={c.packet} />
                <animateMotion dur="2.4s" begin={`${p.delay}s`} repeatCount="indefinite" path={edges[p.edge]} />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.1;0.85;1"
                  dur="2.4s"
                  begin={`${p.delay}s`}
                  repeatCount="indefinite"
                />
              </g>
            ))}
          </g>
        </svg>
      </div>
      <figcaption className={`border-t px-4 py-2.5 font-mono text-[12px] ${dark ? 'border-white/10 text-on-navy-muted' : 'border-border text-muted-foreground'}`}>{caption}</figcaption>
    </figure>
  );
}
