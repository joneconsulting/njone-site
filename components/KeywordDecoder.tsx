'use client';

import { useEffect, useState } from 'react';

type Item = { k: string; d: string };

const SCRAMBLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}#';
const HOLD_MS = 2600;
const STEP_MS = 45;

function scramble(target: string, revealed: number) {
  return target
    .split('')
    .map((c, i) => (i < revealed || c === ' ' ? c : SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)]))
    .join('');
}

/** Terminal-style line that decodes DX → AX → Agent → ETL with a scramble effect. */
export default function KeywordDecoder({ items, prompt }: { items: Item[]; prompt: string }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(Number.MAX_SAFE_INTEGER);
  const [, setTick] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let reveal = 0;
    let timer: ReturnType<typeof setTimeout>;
    const target = () => `${items[index].k} — ${items[index].d}`;

    const run = () => {
      reveal += 1;
      setRevealed(reveal);
      setTick((t) => t + 1);
      if (reveal < target().length) timer = setTimeout(run, STEP_MS);
      else
        timer = setTimeout(() => {
          setRevealed(0);
          setIndex((i) => (i + 1) % items.length);
        }, HOLD_MS);
    };
    timer = setTimeout(run, STEP_MS);
    return () => clearTimeout(timer);
  }, [index, items]);

  const item = items[index];
  const text = scramble(`${item.k} — ${item.d}`, revealed);
  const keyLen = item.k.length;

  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 font-mono text-[13px] shadow-elevated backdrop-blur">
      <span className="shrink-0 whitespace-nowrap text-accent-primary" aria-hidden="true">{prompt}</span>
      <span aria-hidden="true" className="truncate">
        <span className="font-bold text-foreground">{text.slice(0, keyLen)}</span>
        <span className="text-muted-foreground">{text.slice(keyLen)}</span>
      </span>
      <span className="h-4 w-[7px] shrink-0 animate-pulse bg-accent-primary" aria-hidden="true" />
      <span className="sr-only">{items.map((i) => `${i.k}: ${i.d}`).join(', ')}</span>
    </div>
  );
}
