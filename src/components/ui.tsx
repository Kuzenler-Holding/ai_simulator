import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { CastId } from '../data/cast';
import { LAST_QI, MARKET } from '../data/market';
import { sfx } from '../lib/audio';
import type { CharacterClassId, StatKey } from '../types/game';
import { Portrait, type Mood } from './Cast';

export const STATS: { key: StatKey; label: string }[] = [
  { key: 'cash', label: 'Cash' },
  { key: 'sanity', label: 'Sanity' },
  { key: 'authenticity', label: 'Authenticity' },
  { key: 'aiSkill', label: 'AI skill' },
  { key: 'hype', label: 'Hype' },
];
export const statColor = (k: StatKey) => `var(--s-${k})`;

export const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;
export const signed = (k: StatKey, v: number) => (k === 'cash' ? (v > 0 ? '+' : '') + money(v) : `${v > 0 ? '+' : '\u2212'}${Math.abs(Math.round(v))}`);

/** Value of html[data-era]; the finale has its own colour but no EraTheme of its own. */
export const eraOf = (qi: number) => (qi >= LAST_QI ? 'final_2027' : MARKET[qi].eraTheme);
export const eraIndex = (qi: number) => MARKET[qi].year - 2022;

export const calm = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const PATHS: Record<StatKey, string> = {
  cash: 'M2 7h20v12H2zM12 9.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM4 9v2h2V9zM18 15v2h2v-2z',
  sanity: 'M11 1C5.500 1 2 5 2 9.800c0 3 1.300 5.200 3 6.900V23h9v-3h3.200c1.300 0 2-.8 2-2v-3H22l-2.600-5.200C19.200 4.500 16 1 11 1zM10.800 4.600a4.900 4.900 0 0 1 4.900 4.900c0 2.600-1.900 4.500-4.400 4.500-2.200 0-3.800-1.600-3.800-3.600 0-1.800 1.300-3 2.900-3 1.400 0 2.400 1 2.400 2.300h-2c0-.3-.2-.5-.5-.5-.5 0-.8.5-.8 1.100 0 1 .8 1.700 1.800 1.700 1.400 0 2.400-1.100 2.400-2.500 0-1.700-1.300-2.900-2.900-2.900-1 0-1.900.4-2.600 1.100L6.800 6.200c1.100-1 2.500-1.600 4-1.600z',
  authenticity: 'M7 11V4.500a1.500 1.500 0 0 1 3 0V10V2.500a1.500 1.500 0 0 1 3 0V10V3.500a1.500 1.500 0 0 1 3 0V11V6.500a1.500 1.500 0 0 1 3 0V15c0 4-2.500 8-7 8-3.500 0-5-2-7-5.500L2.700 13.500c-.8-1.600 1.200-2.800 2.300-1.500z',
  aiSkill: 'M8 1h2.500v4H8zM13.500 1H16v4h-2.500zM8 19h2.500v4H8zM13.500 19H16v4h-2.500zM1 8h4v2.500H1zM1 13.500h4V16H1zM19 8h4v2.500h-4zM19 13.500h4V16h-4zM5 5h14v14H5zM9 9v6h6V9z',
  hype: 'M3 9v6h4l9 6V3L7 9zM18.500 8v8a4.500 4.500 0 0 0 0-8z',
};
export const StatIcon = ({ k, size = 18, style }: { k: StatKey; size?: number; style?: CSSProperties }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill={statColor(k)} fillRule="evenodd" aria-hidden="true" className="shrink-0" style={style}><path d={PATHS[k]} /></svg>
);

/** Text that arrives at the speed somebody says it. All of it is in the page from the start. */
export function Say({ text, who, pace = 30, delay = 0, wait = 0, phone, short }: { text: string; who?: CastId | CharacterClassId; pace?: number; delay?: number; /** Until they open their mouth */ wait?: number; phone?: boolean; /** Written, not said: you only hear them clear their throat */ short?: boolean }) {
  const words = text.split(' ');
  useEffect(() => {
    if (!who) return;
    const t = setTimeout(() => sfx.voice(who, short ? 4 : words.length * 0.5, { phone, asks: /\?["\u201d]?\s*$/.test(text), feeling: !short && words.length % 3 === 0 ? 'huh' : undefined }), delay + wait);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);
  return <span className="say">{words.map((w, i) => <span key={i} style={{ animationDelay: `${delay + i * pace}ms` }}>{w}{i < words.length - 1 ? ' ' : ''}</span>)}</span>;
}

/** Somebody standing in your room, cut out against the city. */
export function Actor({ who, mood = 'neutral', lean, className = '', style }: { who: CastId | CharacterClassId; mood?: Mood; lean?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style} aria-hidden="true">
      <div className="breathe h-full"><div className="face rim" data-mood={mood} data-lean={lean || undefined}><Portrait id={who} mood={mood} bust /></div></div>
    </div>
  );
}

/** A number that rolls to its new value. */
export function Roll({ to, format }: { to: number; format(n: number): string }) {
  const [v, setV] = useState(to), from = useRef(to);
  useEffect(() => {
    const a = from.current;
    if (a === to) return;
    if (calm()) { from.current = to; setV(to); return; }
    const t0 = performance.now();
    let id = 0;
    const step = (t: number) => { const u = Math.min(1, (t - t0) / 600), x = a + (to - a) * (1 - (1 - u) ** 3); from.current = x; setV(x); if (u < 1) id = requestAnimationFrame(step); else from.current = to; };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [to]);
  return <>{format(v)}</>;
}

/** Goes on with Enter, Space or a click, but not in the first moment. */
export function useOnward(go: () => void, on = true) {
  const fn = useRef(go);
  fn.current = go;
  useEffect(() => {
    if (!on) return;
    const born = performance.now();
    const key = (e: KeyboardEvent) => {
      if (e.repeat || !(e.key === 'Enter' || e.key === ' ') || document.querySelector('[aria-modal="true"], main[data-fresh]') || performance.now() - born < 250) return;
      if (document.activeElement instanceof HTMLButtonElement) return;
      e.preventDefault(); fn.current();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [on]);
}

export const Tile = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`sheet ${className}`}>{children}</div>;

/** The title bar of a program on your computer. The buttons are only for show. */
export const WindowBar = ({ title, icon }: { title: string; icon: string }) => (
  <p className="bar"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg><b>{title}</b>
    {['M5 18h9', 'M5 5h14v14H5zM5 8h14', 'M6 6l12 12M18 6L6 18'].map((d) => <i key={d} aria-hidden="true"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3"><path d={d} /></svg></i>)}</p>
);
