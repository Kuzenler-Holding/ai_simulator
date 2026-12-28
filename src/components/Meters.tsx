import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { useEffect, useId, type ReactNode } from 'react';
import { quarterLabel } from '../data/market';
import type { EventChoice, StatKey } from '../types/game';
import { money, STATS } from './ui';

export type Hints = Partial<Record<StatKey, 1 | 2>>;

/** Which meters a choice touches, and roughly how much. Never says in which direction. */
export const hintsFor = (choice?: EventChoice | null): Hints => {
  const out: Hints = {};
  for (const { key } of STATS) {
    const v = Math.abs(choice?.effects[key] ?? 0);
    if (v) out[key] = v >= (key === 'cash' ? 300 : 10) ? 2 : 1;
  }
  return out;
};

/* Solid 32x32 shapes, drawn for this game. */
const SHAPE: Record<StatKey, ReactNode> = {
  // banknote, portrait cut out
  cash: <path fillRule="evenodd" d="M1 6h30v20H1zM16 10.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM4 9v4l4-4zM28 9v4l-4-4zM4 23v-4l4 4zM28 23v-4l-4 4z" />,
  // a head
  sanity: <path d="M15 1C7.5 1 3 6 3 12.500c0 4.500 2 7 4 9.500V31h13v-5h5.500V18.500L29.500 17 26 10.500C25.500 5 21.500 1 15 1z" />,
  // an open hand
  authenticity: <path d="M8.500 17V5.200a2.100 2.100 0 0 1 4.200 0V13h1V3a2.100 2.100 0 0 1 4.200 0v10h1V4.200a2.100 2.100 0 0 1 4.200 0V14h1V8a2 2 0 0 1 4 0v13c0 6-4 10-10 10-5 0-7.500-2-9.500-5.500L3 17.500c-1.300-2.300 1.700-4.300 3.400-2.500z" />,
  // a chip
  aiSkill: <path fillRule="evenodd" d="M9 1h3v4h2.500V1h3v4H20V1h3v4h4v4h4v3h-4v2.500h4v3h-4V20h4v3h-4v4h-4v4h-3v-4h-2.500v4h-3v-4H12v4H9v-4H5v-4H1v-3h4v-2.500H1v-3h4V12H1V9h4V5h4zM12 12v8h8v-8z" />,
  // a megaphone
  hype: <path d="M27 2v24L14 20.500V20h-1l2.500 10H9L6.500 20H5a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h9zM28.500 10.200c2 .8 3 2.200 3 3.800s-1 3-3 3.800z" />,
};

export function StatIcon({ stat, level = 100, low = false, className = '' }: { stat: StatKey; level?: number; low?: boolean; className?: string }) {
  const id = useId();
  const still = useReducedMotion();
  const v = useMotionValue(level);
  const y = useTransform(v, (n) => 32 - (Math.max(0, Math.min(100, n)) / 100) * 32);
  useEffect(() => {
    const c = animate(v, level, { duration: still ? 0 : 0.4, ease: 'easeOut' });
    return () => c.stop();
  }, [level, still, v]);
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="var(--ink)">
      <clipPath id={id}><motion.rect x="0" y={y} width="32" height="32" /></clipPath>
      <g opacity=".3">{SHAPE[stat]}</g>
      <g clipPath={`url(#${id})`} fill={low ? 'var(--spot)' : undefined}>{SHAPE[stat]}</g>
    </svg>
  );
}

interface Props {
  qi: number;
  stats: Record<StatKey, number>;
  hints?: Hints;
  /** Cash that fills the banknote completely */
  cashFull?: number;
  muted: boolean;
  onToggleSound(): void;
  onFeed(): void;
  onMenu(): void;
}

export function Meters({ qi, stats, hints = {}, cashFull = 5000, muted, onToggleSound, onFeed, onMenu }: Props) {
  return (
    <header className="mx-auto grid w-full max-w-[1500px] grid-cols-[1fr_auto] items-center px-4 pt-1 md:h-[84px] md:grid-cols-[1fr_auto_1fr] md:px-8 md:pt-0">
      <p className="num text-[22px] font-extrabold leading-none [font-stretch:75%] md:text-[28px]">{quarterLabel(qi)}</p>
      <ul className="col-span-2 row-start-2 flex items-end justify-between px-1 pt-3 md:col-span-1 md:col-start-2 md:row-start-1 md:justify-center md:gap-9 md:px-0 md:pt-2">
        {STATS.map(({ key, label }) => {
          const raw = stats[key];
          const level = key === 'cash' ? (raw / cashFull) * 100 : raw;
          const low = key === 'cash' ? raw < 250 : raw < 25;
          const text = key === 'cash' ? money(raw) : `${Math.round(raw)} of 100`;
          return (
            <li key={key} tabIndex={0} aria-label={`${label}: ${text}${low ? ', low' : ''}`} className="group relative flex items-center gap-2">
              {hints[key] && (
                <svg aria-hidden="true" viewBox="0 0 12 12" className="absolute -top-[15px] left-[15px] -translate-x-1/2 md:left-[18px]" width="12" height="12">
                  <circle cx="6" cy="6" r={hints[key] === 2 ? 5.500 : 2.700} fill="var(--ink)" />
                </svg>
              )}
              <StatIcon stat={key} level={level} low={low} className="size-[30px] md:size-9" />
              {key === 'cash' && <span className="num text-[18px] font-bold leading-none md:text-[21px]" style={low ? { color: 'color-mix(in srgb, var(--spot) 60%, var(--ink))' } : undefined}>{money(raw)}</span>}
              <span role="tooltip" className="sheet num pointer-events-none absolute left-1/2 top-full z-30 mt-2 hidden -translate-x-1/2 whitespace-nowrap px-3 py-1.5 text-[16px] font-semibold group-first:left-0 group-first:translate-x-0 group-last:left-auto group-last:right-0 group-last:translate-x-0 group-hover:block group-focus:block">
                {label} {key === 'cash' ? money(raw) : Math.round(raw)}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="-mr-2.5 flex justify-self-end">
        <IconButton label="Open the feed" onClick={onFeed}><path fillRule="evenodd" d="M6 1h12v22H6zM8 4v14h8V4zM10.500 19.500v1.500h3v-1.500z" /></IconButton>
        <IconButton label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={onToggleSound}>
          <path d="M2 8h5l7-6v20l-7-6H2z" />
          {muted ? <path d="M16.500 9.400 18 8l2 2.300L22 8l1.500 1.400L21.300 12l2.200 2.600L22 16l-2-2.300L18 16l-1.500-1.400 2.200-2.600z" /> : <path d="M16.500 7c2 1.200 3 2.900 3 5s-1 3.800-3 5zM18.500 3.300C21.700 5.100 23.500 8.200 23.500 12s-1.800 6.900-5 8.700v-2.400c1.900-1.500 3-3.700 3-6.300s-1.100-4.800-3-6.300z" />}
        </IconButton>
        <IconButton label="Menu" onClick={onMenu}><path d="M2 4h20v3.200H2zM2 10.400h20v3.200H2zM2 16.800h20V20H2z" /></IconButton>
      </div>
    </header>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick(): void; children: ReactNode }) {
  return (
    <button aria-label={label} title={label} onClick={onClick} className="grid size-11 place-items-center rounded-(--corner) hover:bg-(--field-2)">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">{children}</svg>
    </button>
  );
}
