'use client';

import { useEffect, useRef } from 'react';

// Hero keywords and the English line that decodes under each one.
const KEYWORDS = [
  { word: 'DX', sub: 'DIGITAL TRANSFORMATION' },
  { word: 'AX', sub: 'AI TRANSFORMATION' },
  { word: 'AGENT', sub: 'AI AGENTS THAT ACT' },
  { word: 'ETL', sub: 'EXTRACT · TRANSFORM · LOAD' },
];
// English terms that fall as vertical streams.
const STREAM_WORDS = [
  'DX', 'AX', 'AGENT', 'ETL', 'DATA', 'PIPELINE', 'LLM', 'RAG', 'API', 'CLOUD', 'MSA',
  'GRAPH', 'DEPLOY', 'PATCH', 'SCHEMA', 'QUERY', 'VECTOR', 'DEVOPS', 'WORKFLOW', 'INSIGHT',
];
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}[]<>=+*/;:#$%&';
const FONT = 15;
const COL_W = 18;
const FPS = 24;

type Drop = { y: number; speed: number; len: number; chars: string[]; word: string | null };
type Decode = { word: string; sub: string; x: number; y: number; t0: number };

const rand = (n: number) => Math.floor(Math.random() * n);
const glyph = () => GLYPHS[rand(GLYPHS.length)];

/**
 * Matrix-style text rain for the hero. Glyphs are white, so they read on the
 * gradient band and vanish on the light surface; keywords (DX · AX · AGENT · ETL)
 * periodically "decode" out of random glyphs. Decorative only (aria-hidden).
 */
export default function MatrixRain({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Canvas `font` cannot read CSS variables: resolve the next/font family name once.
    const mono = `${getComputedStyle(document.documentElement).getPropertyValue('--font-jetbrains-mono').trim() || 'ui-monospace'}, ui-monospace, monospace`;
    let w = 0;
    let h = 0;
    let drops: Drop[] = [];
    let decodes: Decode[] = [];
    let raf = 0;
    let last = 0;
    let lastSpawn = 0;
    let visible = true;

    const newDrop = (startTop: boolean): Drop => {
      const word = Math.random() < 0.35 ? STREAM_WORDS[rand(STREAM_WORDS.length)] : null;
      const len = word ? word.length + 6 : 8 + rand(18);
      return {
        // y is in rows (× FONT px): start inside the canvas, or a little above it on respawn.
        y: startTop ? -rand(Math.ceil(h / FONT / 2)) : rand(Math.ceil(h / FONT) + len),
        speed: 0.35 + Math.random() * 0.75,
        len,
        chars: Array.from({ length: len }, glyph),
        word,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(w / COL_W);
      drops = Array.from({ length: cols }, () => newDrop(false));
    };

    let nextKeyword = 0;
    // Keep decoded words in the band region (upper right), aligned to the column grid and inside the canvas.
    const placeDecode = (k: (typeof KEYWORDS)[number], fx: number, fy: number, t0: number): Decode => {
      ctx.font = `600 12px ${mono}`;
      const subW = ctx.measureText(k.sub).width;
      const maxX = Math.max(0, w - subW - 24);
      const col = Math.floor(Math.min(w * fx, maxX) / COL_W);
      return { ...k, x: col * COL_W, y: h * fy, t0 };
    };

    const spawnDecode = (now: number) => {
      // Cycle DX → AX → AGENT → ETL so every keyword shows up in turn.
      const k = KEYWORDS[nextKeyword++ % KEYWORDS.length];
      decodes.push(placeDecode(k, 0.62 + Math.random() * 0.22, 0.08 + Math.random() * 0.3, now));
      if (decodes.length > 3) decodes.shift();
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.textBaseline = 'top';

      // Rain
      ctx.font = `500 ${FONT}px ${mono}`;
      drops.forEach((d, i) => {
        const x = i * COL_W;
        for (let k = 0; k < d.len; k++) {
          const y = (d.y - k) * FONT;
          if (y < -FONT || y > h) continue;
          // Vertical keyword streams spell the word head-first.
          const ch = d.word && k < d.word.length ? d.word[d.word.length - 1 - k] : d.chars[k];
          const alpha = k === 0 ? 0.95 : Math.max(0, 0.6 * (1 - k / d.len));
          ctx.fillStyle = `rgba(255,255,255,${d.word && k < d.word.length ? Math.min(1, alpha + 0.3) : alpha})`;
          ctx.fillText(ch, x, y);
        }
      });

      // Decoding keywords
      decodes = decodes.filter((dc) => now - dc.t0 < 3200);
      decodes.forEach((dc) => {
        const age = now - dc.t0;
        const fade = Math.max(0, age > 2600 ? 1 - (age - 2600) / 600 : Math.min(1, age / 200));
        const decodeText = (s: string, resolved: number) =>
          s
            .split('')
            .map((c, i) => (i < resolved || c === ' ' || c === '·' ? c : glyph()))
            .join('');
        ctx.save();
        ctx.shadowColor = 'rgba(255,255,255,0.9)';
        ctx.shadowBlur = 16;
        ctx.fillStyle = `rgba(255,255,255,${fade})`;
        ctx.font = `700 30px ${mono}`;
        ctx.fillText(decodeText(dc.word, Math.floor(age / 140)), dc.x, dc.y);
        // English expansion decodes right after the keyword.
        ctx.shadowBlur = 8;
        ctx.font = `600 12px ${mono}`;
        ctx.fillText(decodeText(dc.sub, Math.floor(Math.max(0, age - 300) / 40)), dc.x, dc.y + 36);
        ctx.restore();
      });
    };

    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      if (!visible || now - last < 1000 / FPS) return;
      last = now;
      drops.forEach((d, i) => {
        d.y += d.speed;
        if (Math.random() < 0.05) d.chars[rand(d.len)] = glyph();
        if ((d.y - d.len) * FONT > h) drops[i] = newDrop(true);
      });
      if (now - lastSpawn > 1500) {
        spawnDecode(now);
        lastSpawn = now;
      }
      draw(now);
    };

    resize();
    window.addEventListener('resize', resize);

    if (reduced) {
      // Static frame: rain snapshot plus all keywords already decoded.
      KEYWORDS.forEach((k, i) => decodes.push(placeDecode(k, 0.56 + (i % 2) * 0.2, 0.08 + Math.floor(i / 2) * 0.2, -2000)));
      draw(0);
      return () => window.removeEventListener('resize', resize);
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
    });
    io.observe(canvas);
    const onVis = () => {
      visible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
