import { useLayoutEffect, useRef, useState } from 'react';
import { LAST_QI, MARKET, quarterLabel } from '../data/market';
import { ROUTE_IDS, ROUTES } from '../data/routes';
import type { ThingId } from '../data/path';
import type { RouteId } from '../types/game';
import { ThingIcon } from './Things';

const SIGN: Record<RouteId, ThingId> = { builder: 'arm', hustler: 'mic', trader: 'chart', human: 'mug', offline: 'radio' };

interface Props {
  qi: number;
  /** One entry per finished quarter; null rides the shared trunk */
  trail: (RouteId | null)[];
  /** Lane of the current quarter. Falls back to trail[qi]. */
  route?: RouteId | null;
  variant?: 'slim' | 'full';
  className?: string;
}

/** The run as a transit line: one stop per quarter, bending into the lane your decisions pulled it to. */
export function Timeline({ qi, trail, route, variant = 'slim', className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = box.current!;
    const read = () => setW(el.clientWidth);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const full = variant === 'full', phone = w < 640;
  const gap = full ? (phone ? 24 : 32) : phone ? 7 : 13;
  const top = full ? 20 : phone ? 12 : 14;
  const names = full || !phone;
  const left = 10, right = names ? (full && !phone ? 192 : full ? 138 : 118) : 10;
  const base = top + gap * 4;
  const h = base + (full ? 42 : phone ? 24 : 27);
  const X = (i: number) => left + (i * (w - left - right)) / LAST_QI;
  const Y = (r: RouteId | null | undefined) => (r ? top + ROUTE_IDS.indexOf(r) * gap : top + gap * 2.5); // undecided: between the lanes, on nobody's line
  const now = trail[qi] ?? route ?? null;
  const stops = MARKET.slice(0, qi + 1).map((_, i) => (i === qi ? now : trail[i] ?? null));
  const ink = 'var(--ink)';
  const size = full ? (phone ? 15 : 18) : 13;
  const thick = full ? 7 : phone ? 4 : 5;

  /** Leave the stop level, cross at a steep angle, arrive level: how a printed line map bends. */
  const bend = (i: number) => {
    const x0 = X(i - 1), x1 = X(i), y0 = Y(stops[i - 1]), y1 = Y(stops[i]);
    if (y0 === y1) return `M${x0} ${y0}H${x1}`;
    const run = Math.min((x1 - x0) * 0.6, Math.abs(y1 - y0)), a = (x0 + x1 - run) / 2, b = a + run;
    return `M${x0} ${y0}H${a}L${b} ${y1}H${x1}`;
  };
  const spoken = `Your timeline, ${quarterLabel(qi)}. ${now ? `You are the one who ${ROUTES[now].name.toLowerCase()}.` : 'It could still go anywhere.'}`;

  return (
    <div ref={box} className={`w-full ${className}`}>
      {w > 0 && (
        <svg width={w} height={h} role="img" aria-label={spoken} className="block" fontSize={size} fill={ink}>
          {ROUTE_IDS.map((r) => (
            <g key={r}>
              <path d={`M${X(0)} ${Y(r)}H${X(LAST_QI)}`} stroke={ink} strokeOpacity=".22" strokeWidth="1.5" />
              {full && !phone && <g transform={`translate(${X(LAST_QI) + 16} ${Y(r) - 13})`} opacity={r === now ? 1 : 0.6}><ThingIcon id={SIGN[r]} size={26} /></g>}
              {names && <text x={X(LAST_QI) + (full && !phone ? 50 : full ? 14 : 16)} y={Y(r)} dominantBaseline="central" fontWeight={r === now ? 800 : 500}>{ROUTES[r].name}</text>}
            </g>
          ))}
          {/* paper casing keeps every lane colour legible on every year's ground */}
          <path d={stops.map((_, i) => (i ? bend(i) : '')).join('')} fill="none" stroke="var(--paper)" strokeWidth={thick + 3} strokeLinejoin="round" strokeLinecap="round" />
          {stops.map((r, i) => i > 0 && (
            <path key={i} d={bend(i)} fill="none" stroke={r ? `var(--route-${r})` : ink} strokeWidth={thick} strokeLinejoin="round" strokeLinecap="round" />
          ))}
          {MARKET.map((m, i) => {
            const past = i <= qi, y = past ? Y(stops[i]) : Y(null);
            return (
              <g key={i}>
                {i === qi ? <circle cx={X(i)} cy={y} r={thick * 1.55} fill="var(--paper)" stroke={ink} strokeWidth={thick * 0.8} />
                  : past ? <circle cx={X(i)} cy={y} r={thick * 0.72} fill="var(--paper)" stroke={ink} strokeWidth="1.5" /> : null}
                {m.quarter === 1 && (
                  <text className="num" x={X(i)} y={h - (full ? 8 : 5)} textAnchor={i === 0 ? 'start' : i === LAST_QI && !names ? 'end' : 'middle'} dx={i === 0 ? -6 : 0} fontWeight={m.year === MARKET[qi].year ? 800 : 500}>{i === 0 && w < 900 ? '' : m.year}</text>
                )}
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
