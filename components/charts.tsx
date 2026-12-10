'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import {
  activities,
  countBy,
  domainColor,
  domains,
  eras,
  timeline,
  type Domain,
} from '../lib/company-data';
import CountUp from './CountUp';

type DomainLabels = Record<Domain, string>;

const nameOf = (locale: string, item: { ko: string; en: string }) => (locale === 'ko' ? item.ko : item.en);

function Tooltip({ x, y, children }: { x: number | string; y: number; children: React.ReactNode }) {
  return (
    <div
      role="tooltip"
      className="pointer-events-none absolute z-20 w-max max-w-[260px] -translate-x-1/2 -translate-y-full rounded-lg bg-navy px-3 py-2 text-xs leading-relaxed text-white shadow-elevated"
      style={{ left: x, top: y - 10 }}
    >
      {children}
    </div>
  );
}

/* ───────── 1. Activities per era (single-series bar chart) ───────── */

export function EraChart({ countLabel, companyEraNote }: { countLabel: string; companyEraNote: string }) {
  const locale = useLocale();
  const data = countBy(eras, (a) => a.era);
  const [hover, setHover] = useState<number | null>(null);

  const W = 600;
  const H = 260;
  const m = { l: 28, r: 8, t: 26, b: 30 };
  const max = 12;
  const band = (W - m.l - m.r) / data.length;
  const bw = 40;
  const y = (v: number) => m.t + (H - m.t - m.b) * (1 - v / max);
  const ticks = [0, 4, 8, 12];
  const peakBefore = Math.max(...data.slice(0, -1).map((d) => d.items.length));

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={countLabel} onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={m.l} x2={W - m.r} y1={y(t)} y2={y(t)} stroke="#e3e8ee" strokeWidth={1} />
            <text x={m.l - 8} y={y(t)} dy="0.32em" textAnchor="end" className="fill-[#8898aa] text-[11px]">{t}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const v = d.items.length;
          const cx = m.l + band * i + band / 2;
          const top = y(v);
          const base = y(0);
          const isCompany = i === data.length - 1;
          const r = 4;
          const path = `M${cx - bw / 2},${base} V${top + r} Q${cx - bw / 2},${top} ${cx - bw / 2 + r},${top} H${cx + bw / 2 - r} Q${cx + bw / 2},${top} ${cx + bw / 2},${top + r} V${base} Z`;
          const showLabel = isCompany || v === peakBefore || hover === i;
          return (
            <g key={d.key}>
              <path d={path} fill={isCompany ? '#635bff' : '#c4c1ff'} opacity={hover === null || hover === i ? 1 : 0.55} />
              {showLabel && (
                <text x={cx} y={top - 8} textAnchor="middle" className="fill-[#0a2540] text-[13px] font-bold">{v}</text>
              )}
              <text x={cx} y={H - 10} textAnchor="middle" className="fill-[#425466] text-[11px]">{d.key}</text>
              {/* hit target: the whole band */}
              <rect
                x={m.l + band * i}
                y={m.t}
                width={band}
                height={H - m.t - m.b}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                tabIndex={0}
                aria-label={`${d.key}: ${v}`}
              />
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <Tooltip x={`${((m.l + band * hover + band / 2) / W) * 100}%`} y={0}>
          <p className="font-semibold">{data[hover].key} · {data[hover].items.length}</p>
          <ul className="mt-1 list-disc pl-4 text-[#adbdcc]">
            {data[hover].items.map((a) => <li key={a.ko}>{nameOf(locale, a)}</li>)}
          </ul>
        </Tooltip>
      )}
      <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
        <span className="inline-block h-2.5 w-2.5 rounded-sm bg-accent-primary" aria-hidden="true" />
        {companyEraNote}
      </p>
      <table className="sr-only">
        <caption>{countLabel}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.key}><th scope="row">{d.key}</th><td>{d.items.length}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ───────── 2. Domain pictogram (one square = one project/activity) ───────── */

export function DomainPictogram({ labels, unitNote }: { labels: DomainLabels; unitNote: string }) {
  const locale = useLocale();
  const rows = countBy(domains, (a) => a.domain).sort((a, b) => b.items.length - a.items.length);
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null);

  return (
    <div className="relative" onMouseLeave={() => setTip(null)}>
      <ul className="space-y-4">
        {rows.map((row) => (
          <li key={row.key} className="grid grid-cols-[7.5rem_1fr] items-center gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-medium text-foreground">{labels[row.key]}</span>
              <span className="text-lg font-bold tabular-nums text-foreground">{row.items.length}</span>
            </div>
            <div className="flex flex-wrap gap-[3px]">
              {row.items.map((a) => (
                <span
                  key={a.ko}
                  tabIndex={0}
                  aria-label={`${nameOf(locale, a)} (${a.era})`}
                  className="h-4 w-4 rounded-[4px] outline-offset-2 transition-transform hover:scale-125 focus:scale-125"
                  style={{ background: domainColor[row.key] }}
                  onMouseEnter={(e) => {
                    const box = e.currentTarget.getBoundingClientRect();
                    const parent = e.currentTarget.closest('.relative')!.getBoundingClientRect();
                    setTip({ x: box.left - parent.left + box.width / 2, y: box.top - parent.top, text: `${nameOf(locale, a)} · ${a.era}` });
                  }}
                />
              ))}
            </div>
          </li>
        ))}
      </ul>
      {tip && <Tooltip x={tip.x} y={tip.y}>{tip.text}</Tooltip>}
      <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
        <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-[#8898aa]" aria-hidden="true" />
        {unitNote} · {activities.length}
      </p>
    </div>
  );
}

/* ───────── 3. Recent project timeline (Gantt) ───────── */

const T0 = Date.parse('2021-10-01');
const T1 = Date.parse('2026-07-31');
const pct = (d: string) => ((Date.parse(d) - T0) / (T1 - T0)) * 100;
const fmt = (d: string) => d.slice(0, 7).replace('-', '.');

export function ProjectTimeline({ labels }: { labels: DomainLabels }) {
  const locale = useLocale();
  const [hover, setHover] = useState<number | null>(null);
  const years = [2022, 2023, 2024, 2025, 2026];
  const used = domains.filter((d) => timeline.some((t) => t.domain === d));

  return (
    <div>
      <ul className="mb-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="legend">
        {used.map((d) => (
          <li key={d} className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: domainColor[d] }} aria-hidden="true" />
            {labels[d]}
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 gap-x-6 md:grid-cols-[15rem_1fr]">
        {/* axis row */}
        <div className="hidden md:block" />
        <div className="relative mb-2 h-5">
          {years.map((yr) => (
            <span key={yr} className="absolute -translate-x-1/2 text-[11px] text-[#8898aa]" style={{ left: `${pct(`${yr}-01-01`)}%` }}>
              {yr}
            </span>
          ))}
        </div>

        {timeline.map((p, i) => {
          const left = pct(p.start);
          const width = pct(p.end) - left;
          return (
            <div key={p.ko} className="contents">
              <p className="mt-3 truncate text-sm font-medium text-foreground md:mt-0 md:py-2.5">{nameOf(locale, p)}</p>
              <div className="relative h-9 md:h-10" onMouseLeave={() => setHover(null)}>
                {years.map((yr) => (
                  <span key={yr} className="absolute inset-y-0 w-px bg-border" style={{ left: `${pct(`${yr}-01-01`)}%` }} aria-hidden="true" />
                ))}
                <button
                  type="button"
                  className="absolute top-1/2 h-2.5 -translate-y-1/2 rounded-[4px] outline-offset-4 before:absolute before:-inset-y-3 before:inset-x-0 before:content-['']"
                  style={{ left: `${left}%`, width: `${width}%`, background: domainColor[p.domain] }}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  aria-label={`${nameOf(locale, p)}: ${fmt(p.start)} – ${fmt(p.end)}, ${locale === 'ko' ? p.roleKo : p.roleEn}`}
                />
                {hover === i && (
                  <Tooltip x={`${left + width / 2}%`} y={4}>
                    <span className="block font-semibold">{nameOf(locale, p)}</span>
                    <span className="block text-[#adbdcc]">{fmt(p.start)} – {fmt(p.end)} · {locale === 'ko' ? p.roleKo : p.roleEn}</span>
                  </Tooltip>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── 4. Factogram: 14,000 lines of code → 13 icons ───────── */

export function ReductionFact({ beforeLabel, afterLabel, note }: { beforeLabel: string; afterLabel: string; note: string }) {
  return (
    <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto_1fr]">
      <div>
        <p className="text-4xl font-bold tracking-tight text-foreground"><CountUp value={14000} /></p>
        <p className="mt-1 text-sm text-muted-foreground">{beforeLabel}</p>
        {/* 140 marks × 100 lines */}
        <div className="mt-4 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[2px]" aria-hidden="true">
          {Array.from({ length: 140 }, (_, i) => (
            <span key={i} className="h-1.5 rounded-[2px] bg-[#c9d3df]" />
          ))}
        </div>
      </div>
      <span className="text-2xl font-bold text-accent-primary sm:text-3xl" aria-hidden="true">→</span>
      <div>
        <p className="text-4xl font-bold tracking-tight text-accent-primary"><CountUp value={13} /></p>
        <p className="mt-1 text-sm text-muted-foreground">{afterLabel}</p>
        <div className="mt-4 flex flex-wrap gap-1.5" aria-hidden="true">
          {Array.from({ length: 13 }, (_, i) => (
            <span key={i} className="grid h-6 w-6 place-items-center rounded-md bg-accent-primary/10">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-accent-primary" />
            </span>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground sm:col-span-3">{note}</p>
    </div>
  );
}
