'use client';

import { useEffect, useRef } from 'react';

/**
 * Dark hero background, told with text in 3D:
 *   1. scattered — raw data values drift loosely through space
 *   2. gathered  — they pull in around three cores: AI · AX · DX
 *   3. structured — they snap into tables (header row + records) receding in depth
 * then loosen again and repeat (~17 s per cycle).
 * Canvas 2D with a perspective projection and a scrolling grid floor; slight
 * pointer parallax. Paused off-screen and in background tabs;
 * prefers-reduced-motion shows the structured state as a still frame.
 */

const HEADERS = ['id', 'source', 'amount', 'date', 'status', 'score'];
const VALUES: (() => string)[] = [
  () => `#${1000 + Math.floor(Math.random() * 9000)}`,
  () => ['ERP', 'CRM', 'DOCS', 'API', 'LOG', 'S3', 'MES'][Math.floor(Math.random() * 7)],
  () => (Math.floor(Math.random() * 90) * 1000 + 1200).toLocaleString('en-US'),
  () => `2025-${String(1 + Math.floor(Math.random() * 12)).padStart(2, '0')}-${String(1 + Math.floor(Math.random() * 28)).padStart(2, '0')}`,
  () => ['OK', 'SYNC', 'NEW', 'DONE', 'WAIT'][Math.floor(Math.random() * 5)],
  () => (0.5 + Math.random() * 0.49).toFixed(2),
];
// Cores sit in the open band above the heading and the diagram, so all three stay visible.
const CORES = [
  { label: 'AI', x: -0.15, y: -0.68, z: 1.2 },
  { label: 'AX', x: 0.29, y: -0.7, z: 1.25 },
  { label: 'DX', x: 0.73, y: -0.68, z: 1.2 },
];

type V3 = { x: number; y: number; z: number };
type Cell = {
  text: string;
  header: boolean;
  scatter: V3;
  phase: number;
  core: number;
  orbitR: number;
  orbitA: number;
  orbitY: number;
  struct: V3;
  delay: number;
};

const NEAR = 0.2;
const FLOOR_Y = 0.36;
const FLOOR_FAR = 4.2;
const FLOOR_SPEED = 0.04;

// Timeline (seconds): hold scatter, → gather, hold, → structure, hold, → scatter
const SEG = [3, 2.6, 2.4, 2.6, 3.6, 2.6];
const CYCLE = SEG.reduce((a, b) => a + b, 0);
type State = 0 | 1 | 2; // scatter, gathered, structured
const FROM: State[] = [0, 0, 1, 1, 2, 2];
const TO: State[] = [0, 1, 1, 2, 2, 0];

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Where in the cycle we are: from-state, to-state and eased progress. */
function phaseAt(t: number) {
  let local = ((t % CYCLE) + CYCLE) % CYCLE;
  for (let i = 0; i < SEG.length; i++) {
    if (local < SEG[i]) return { from: FROM[i], to: TO[i], p: ease(local / SEG[i]) };
    local -= SEG[i];
  }
  return { from: 0 as State, to: 0 as State, p: 0 };
}

/** 0..1 weight of one state at time t (no per-cell stagger). */
function weightOf(state: State, t: number) {
  const { from, to, p } = phaseAt(t);
  return (from === state ? 1 - p : 0) + (to === state ? p : 0);
}

function buildCells(compact: boolean): Cell[] {
  const cols = compact ? 4 : 6;
  const layers = compact ? 2 : 3;
  const rows = 5; // 1 header + 4 records
  const DX = compact ? 0.34 : 0.3;
  const DY = 0.085;
  const X0 = -0.25 - ((cols - 1) * DX) / 2;
  const cells: Cell[] = [];
  let n = 0;
  for (let L = 0; L < layers; L++) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const header = r === 0;
        cells.push({
          text: header ? HEADERS[c] : VALUES[c](),
          header,
          scatter: { x: -1.6 + Math.random() * 2.7, y: -0.62 + Math.random() * 0.9, z: 0.45 + Math.random() * 1.5 },
          phase: Math.random() * Math.PI * 2,
          core: n % 3,
          orbitR: 0.05 + Math.random() * 0.17,
          orbitA: Math.random() * Math.PI * 2,
          orbitY: (Math.random() - 0.5) * 0.14,
          struct: { x: X0 + c * DX, y: -0.5 + r * DY, z: 0.85 + L * 0.4 },
          delay: Math.random() * 0.55,
        });
        n++;
      }
    }
  }
  return cells;
}

function posOf(cell: Cell, state: State, t: number): V3 {
  if (state === 0) {
    return {
      x: cell.scatter.x + Math.sin(t * 0.25 + cell.phase) * 0.05,
      y: cell.scatter.y + Math.cos(t * 0.2 + cell.phase) * 0.03,
      z: cell.scatter.z + Math.sin(t * 0.15 + cell.phase) * 0.06,
    };
  }
  if (state === 1) {
    const core = CORES[cell.core];
    const a = cell.orbitA + t * 0.45;
    return { x: core.x + Math.cos(a) * cell.orbitR, y: core.y + cell.orbitY, z: core.z + Math.sin(a) * cell.orbitR };
  }
  return cell.struct;
}

export default function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const monoFamily = getComputedStyle(document.body).getPropertyValue('--font-mono').trim() || 'ui-monospace, monospace';

    let w = 0;
    let h = 0;
    let cells: Cell[] = [];
    let compact = false;
    let raf = 0;
    let running = false;
    let visible = true;
    let clock = 0; // seconds of animation time
    let last = 0;
    const cam = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const nextCompact = w < 760;
      if (!cells.length || nextCompact !== compact) {
        compact = nextCompact;
        cells = buildCells(compact);
      }
    };

    const project = (v: V3) => {
      const f = Math.max(w, h * 1.4) * 0.42;
      const z = Math.max(v.z, 0.05);
      // Vanishing point right of centre (compact: centred).
      const vx = compact ? w * 0.5 : w * 0.62;
      return { sx: vx + ((v.x - cam.x) * f) / z, sy: h * 0.46 + ((v.y - cam.y) * f) / z, s: f / z };
    };

    const depthAlpha = (z: number) => Math.max(0, Math.min(1, 1.25 - z / 2.2)) * Math.min(1, (z - NEAR) / 0.2);

    const drawFloor = (t: number) => {
      ctx.lineWidth = 1;
      const fa = (z: number) => 0.28 * Math.pow(Math.max(0, 1 - z / FLOOR_FAR), 1.5);
      const zs = [NEAR, 0.3, 0.45, 0.65, 0.9, 1.2, 1.6, 2.1, 2.7, 3.4, FLOOR_FAR];
      for (let i = -24; i <= 24; i++) {
        for (let k = 0; k < zs.length - 1; k++) {
          const a = project({ x: i * 0.2, y: FLOOR_Y, z: zs[k] });
          const b = project({ x: i * 0.2, y: FLOOR_Y, z: zs[k + 1] });
          ctx.strokeStyle = `rgba(120,170,230,${fa((zs[k] + zs[k + 1]) / 2).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }
      const step = 0.15;
      const off = (t * FLOOR_SPEED) % step;
      for (let z = NEAR + (step - off); z < FLOOR_FAR; z += step) {
        const a = project({ x: -5, y: FLOOR_Y, z });
        const b = project({ x: 5, y: FLOOR_Y, z });
        ctx.strokeStyle = `rgba(120,170,230,${fa(z).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      drawFloor(t);

      const wGather = weightOf(1, t);
      const wStruct = weightOf(2, t);

      // Current position of every cell (each with its own small delay)
      const placed = cells.map((cell) => {
        const { from, to, p } = phaseAt(t - cell.delay);
        const a = posOf(cell, from, t);
        const b = posOf(cell, to, t);
        const v = { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, z: a.z + (b.z - a.z) * p };
        return { cell, v, pr: project(v) };
      });

      // Gathered: faint threads from each value to its core
      if (wGather > 0.02) {
        ctx.lineWidth = 1;
        for (const { cell, v, pr } of placed) {
          const core = project(CORES[cell.core]);
          ctx.strokeStyle = `rgba(255,138,102,${(0.1 * wGather * depthAlpha(v.z)).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(pr.sx, pr.sy);
          ctx.lineTo(core.sx, core.sy);
          ctx.stroke();
        }
      }

      // Structured: row rules under each record
      if (wStruct > 0.02) {
        const rows = new Map<string, { x0: number; x1: number; y: number; z: number }>();
        for (const { cell, pr } of placed) {
          const key = `${cell.struct.y}|${cell.struct.z}`;
          const r = rows.get(key);
          if (!r) rows.set(key, { x0: pr.sx, x1: pr.sx, y: pr.sy, z: cell.struct.z });
          else {
            r.x0 = Math.min(r.x0, pr.sx);
            r.x1 = Math.max(r.x1, pr.sx);
          }
        }
        ctx.lineWidth = 1;
        for (const r of rows.values()) {
          const pad = 0.12 * (Math.max(w, h * 1.4) * 0.42) / r.z;
          const lineY = r.y + (0.035 * (Math.max(w, h * 1.4) * 0.42)) / r.z;
          ctx.strokeStyle = `rgba(160,190,230,${(0.22 * wStruct * depthAlpha(r.z)).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(r.x0 - pad, lineY);
          ctx.lineTo(r.x1 + pad, lineY);
          ctx.stroke();
        }
      }

      // Text, far to near
      placed.sort((a, b) => b.v.z - a.v.z);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const { cell, v, pr } of placed) {
        if (pr.sx < -150 || pr.sx > w + 150 || pr.sy < -60 || pr.sy > h + 60) continue;
        const size = Math.max(0, Math.min(30, 0.024 * pr.s));
        if (size < 6) continue;
        const a = depthAlpha(v.z);
        // Header cells turn vermilion as the table forms
        const hw = cell.header ? wStruct : 0;
        const r = Math.round(205 + (255 - 205) * hw);
        const g = Math.round(215 + (138 - 215) * hw);
        const b = Math.round(232 + (102 - 232) * hw);
        ctx.font = `${cell.header ? 600 : 500} ${size.toFixed(1)}px ${monoFamily}`;
        ctx.fillStyle = `rgba(${r},${g},${b},${(a * (0.5 + 0.35 * hw)).toFixed(3)})`;
        ctx.fillText(cell.text, pr.sx, pr.sy);
      }

      // Cores: AI · AX · DX, strongest while gathered
      const coreAlpha = 0.12 + 0.78 * wGather;
      for (const core of CORES) {
        const pr = project(core);
        const size = Math.min(110, 0.075 * pr.s);
        ctx.font = `700 ${size.toFixed(1)}px ${monoFamily}`;
        ctx.fillStyle = `rgba(255,138,102,${(coreAlpha * depthAlpha(core.z)).toFixed(3)})`;
        ctx.fillText(core.label, pr.sx, pr.sy);
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      clock += dt;
      cam.x += (cam.tx - cam.x) * 0.04;
      cam.y += (cam.ty - cam.y) * 0.04;
      draw(clock);
      if (running) raf = requestAnimationFrame(frame);
    };

    // Reduced motion: show the structured table as a still frame.
    const STILL_T = SEG[0] + SEG[1] + SEG[2] + SEG[3] + 1;
    const drawStill = () => draw(reduce ? STILL_T : clock);

    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    drawStill();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      if (!running) drawStill();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      cam.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 0.18;
      cam.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 0.1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    document.fonts?.ready.then(() => {
      if (!running) drawStill();
    });

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
