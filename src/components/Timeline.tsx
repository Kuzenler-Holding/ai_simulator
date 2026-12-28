import { MARKET } from '../data/market';
import { ROUTE_IDS, ROUTES } from '../data/routes';
import type { RouteId } from '../types/game';

interface Props { qi: number; trail: (RouteId | null)[]; route: RouteId | null; points: Record<RouteId, number>; className?: string }

/** The run drawn as a line: every finished quarter sits in the lane your decisions pulled it to. */
export function Timeline({ qi, trail, route, points, className = '' }: Props) {
  const X = (i: number) => 14 + i * (772 / (MARKET.length - 1));
  const lane = (r: RouteId | null) => (r ? 14 + ROUTE_IDS.indexOf(r) * 17 : 40);
  const nodes = [...trail.slice(0, qi), route];
  const path = nodes.map((r, i) => {
    if (!i) return `M${X(0)} ${lane(r)}`;
    const mid = (X(i - 1) + X(i)) / 2;
    return `C${mid} ${lane(nodes[i - 1])} ${mid} ${lane(r)} ${X(i)} ${lane(r)}`;
  }).join('');
  const total = Math.max(1, ROUTE_IDS.reduce((a, r) => a + points[r], 0));
  return (
    <section className={`plate !px-4 !py-2.5 sm:!px-6 ${className}`} aria-label="Your timeline">
      <div className="flex items-center gap-5">
        <div className="w-[150px] shrink-0">
          <div className="dim text-[14px]">Your timeline</div>
          <div className="display text-[19px]" style={{ color: route ? ROUTES[route].color : undefined }}>{route ? ROUTES[route].name : 'Undecided'}</div>
        </div>
        <svg viewBox="0 0 800 88" className="hidden h-[88px] flex-1 sm:block" preserveAspectRatio="none" aria-hidden="true">
          {ROUTE_IDS.map((r) => <path key={r} d={`M14 ${lane(r)}H786`} stroke={ROUTES[r].color} opacity=".2" strokeWidth="1.5" />)}
          <path d={path} fill="none" stroke="var(--ink)" strokeWidth="3" />
          {MARKET.map((m, i) => m.quarter === 1 && <text key={i} x={X(i)} y="86" textAnchor={i === 17 ? 'end' : 'middle'} fontSize="13" fill="var(--dim)">{m.year}</text>)}
          {nodes.map((r, i) => <circle key={i} cx={X(i)} cy={lane(r)} r={i === qi ? 7 : 4.5} fill={r ? ROUTES[r].color : 'var(--ink)'} stroke="var(--panel)" strokeWidth="2" />)}
        </svg>
        <ul className="m-0 grid flex-1 list-none grid-cols-2 gap-x-4 p-0 text-[14px] sm:w-[190px] sm:flex-none sm:grid-cols-1">
          {ROUTE_IDS.map((r) => <li key={r} className="flex items-center gap-2 leading-[1.35]"><i className="h-2 w-2 shrink-0 rotate-45" style={{ background: ROUTES[r].color }} />{ROUTES[r].name}<b className="num ml-auto">{Math.round((points[r] / total) * 100)}%</b></li>)}
        </ul>
      </div>
    </section>
  );
}
