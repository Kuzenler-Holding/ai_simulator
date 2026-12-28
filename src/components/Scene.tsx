import { useMemo } from 'react';
import type { GameState } from '../types/game';

/**
 * Your camp on a roof, and the city it looks out on. Everything in it is game state: the fire is your
 * sanity, the windows going from warm to cold are the years, the eye on the horizon is the Model.
 */
type View = Pick<GameState, 'qi' | 'classId' | 'gpus'> & { sanity: number; cash: number; cat: boolean; look?: number };

const GROUND = 772;
const noise = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

interface Tower { x: number; w: number; h: number; lamps: [number, number, number][] }
function skyline(seed: number, count: number, lo: number, hi: number, pane: number): Tower[] {
  let x = -60;
  return Array.from({ length: count }, (_, i) => {
    const w = 46 + noise(seed + i) * 74, h = lo + noise(seed * 3 + i * 7) ** 1.6 * (hi - lo);
    const lamps: Tower['lamps'] = [];
    for (let c = 1; c * pane * 2.4 < w - 6; c++) for (let r = 1; r * pane * 3 < h; r++) {
      const n = noise(seed + i * 53 + c * 17 + r * 5);
      if (n > 0.7) lamps.push([x + c * pane * 2.4, r * pane * 3, noise(n * 999)]);
    }
    const t = { x, w, h, lamps };
    x += w + noise(seed + i * 11) * 16;
    return t;
  });
}

export function Scene({ qi, classId, gpus, sanity, cash, cat, look = 0 }: View) {
  const far = useMemo(() => skyline(4, 24, 70, 270, 5), []);
  const near = useMemo(() => skyline(21, 18, 40, 190, 7), []);
  const t = qi / 17, r = 118 + t * 150, ex = 640, ey = 470 - t * 150;
  const heat = 0.45 + (Math.max(0, Math.min(100, sanity)) / 100) * 0.75;
  const crates = Math.max(0, Math.min(5, Math.ceil(cash / 1600)));
  const city = (list: Tower[], base: number, fill: string, pane: number, dim: number) => (
    <g>
      <path fill={fill} d={list.map((b, i) => `M${b.x} ${base}V${base - b.h}${i % 5 === 2 ? `h${b.w * 0.3}v-26h${b.w * 0.24}v26` : ''}H${b.x + b.w}V${base}Z`).join('')} />
      {([true, false] as const).map((taken) => (
        <path key={String(taken)} fill={taken ? 'var(--signal)' : 'var(--ember)'} opacity={taken ? dim : dim * 0.9}
          d={list.flatMap((b) => b.lamps.filter((l) => l[2] < t === taken).map((l) => `M${l[0]} ${base - b.h + l[1]}h${pane}v${pane * 1.3}h${-pane}Z`)).join('')} />
      ))}
    </g>
  );
  const svg = (viewBox: string, cls: string) => (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMax slice" className={`absolute inset-0 h-full w-full ${cls}`} aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a0f13" /><stop offset=".62" stopColor="#1c2a32" /><stop offset=".8" stopColor="#31424a" /></linearGradient>
        <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#31424a" stopOpacity="0" /><stop offset="1" stopColor="#31424a" stopOpacity=".75" /></linearGradient>
        <radialGradient id="warm"><stop offset="0" stopColor="#f2a04a" stopOpacity=".62" /><stop offset=".4" stopColor="#d9762e" stopOpacity=".2" /><stop offset="1" stopColor="#d9762e" stopOpacity="0" /></radialGradient>
        <radialGradient id="halo"><stop offset=".6" stopColor="#8fdcea" stopOpacity=".16" /><stop offset="1" stopColor="#8fdcea" stopOpacity="0" /></radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfeef5" stopOpacity=".2" /><stop offset="1" stopColor="#bfeef5" stopOpacity="0" /></linearGradient>
      </defs>
      <rect x="-200" width="2100" height="900" fill="url(#sky)" />
      {/* the Model */}
      <g className="slow">
        <circle cx={ex} cy={ey} r={r * 1.7} fill="url(#halo)" />
        <circle cx={ex} cy={ey} r={r} fill="#0b1115" />
        <circle cx={ex} cy={ey} r={r - 9} fill="none" stroke="var(--signal)" strokeOpacity=".75" strokeWidth="2.500" />
        <circle cx={ex} cy={ey} r={r * 0.66} fill="none" stroke="#1d2a31" strokeWidth={r * 0.16} strokeDasharray={`${r * 0.62} ${r * 0.074}`} />
        <g style={{ transform: `translate(${look * r * 0.12 - r * 0.14}px, ${r * 0.12}px)`, transition: 'transform .5s' }}>
          <circle cx={ex} cy={ey} r={r * 0.3} fill="none" stroke="var(--signal)" strokeWidth={3 + t * 3} />
          <circle cx={ex} cy={ey} r={r * 0.11} fill="var(--signal)" />
        </g>
      </g>
      {qi >= 8 && <path className="sweep" d={`M${ex - 8} ${ey + r * 0.1}L${ex - 460} 800H${ex - 200}Z`} fill="url(#beam)" style={{ transformOrigin: `${ex}px ${ey}px` }} />}
      {city(far, 700, '#1b2830', 3.5, 0.5)}
      <rect x="-200" y="480" width="2100" height="230" fill="url(#fog)" />
      {city(near, 770, '#10191f', 5, 0.85)}
      {/* the roof */}
      <path fill="#070b0e" d={`M-200 900V${GROUND}H60v-20h84v20H742l8-34h22l6 34h140v-46h64v46H1800V900Z`} />
      <path fill="none" stroke="#070b0e" strokeWidth="5" d="M842 772V560M842 590h-44M842 590h46M842 624h-30M842 624h32M842 566 930 772" />
      <g className="embers"><ellipse cx="452" cy={GROUND + 4} rx={330 * heat} ry={64 * heat} fill="url(#warm)" /><circle cx="452" cy={GROUND - 86} r={230 * heat} fill="url(#warm)" opacity=".8" /></g>
      {/* shelter */}
      <path fill="#121b21" d={`M96 ${GROUND}L132 ${GROUND - 214}L306 ${GROUND - 168}L330 ${GROUND}Z`} />
      <path fill="#1c2830" d={`M132 ${GROUND - 214}L306 ${GROUND - 168}L296 ${GROUND - 146}L128 ${GROUND - 190}Z`} />
      <path fill="#4a3524" d={`M306 ${GROUND - 168}L330 ${GROUND}H320L298 ${GROUND - 160}Z`} />
      <Goods n={crates} gpus={gpus} />
      <Prop who={classId} />
      <Survivor />
      {cat && <path fill="#05080a" stroke="#b86a30" strokeWidth="1.500" d={`M516 ${GROUND}c-8-26 2-40 12-44l-2-14 8 8h8l8-8-1 16c8 10 10 28 8 42z`} />}
      <Fire heat={heat} />
      <rect y={GROUND + 6} x="-200" width="2100" height="130" fill="#070b0e" />
    </svg>
  );
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0a0f13]">
      {svg('0 0 1600 900', 'hidden md:block')}
      <div className="absolute inset-x-0 bottom-[70px] top-0 md:hidden">{svg('-200 490 940 292', '')}</div>
      <div className="snow" aria-hidden="true" />
    </div>
  );
}

/** Seated by the fire, facing it. Dark planes, with the light only on the side that faces the flames. */
const Survivor = () => (
  <g transform={`translate(348 ${GROUND}) scale(1.12)`}>
    <path fill="#0c1216" d="M-14-58 34-62 38-46 48-6 34-6 24-42-12-40Z" />
    <path fill="#182229" d="M-44-46-50-88-40-128-16-150 8-148 24-120 28-88 20-46Z" />
    <path fill="#223039" d="M-40-128-16-150 8-148-6-112-18-46H-44L-50-88Z" />
    <path fill="#1d2931" d="M-10-62 42-68 52-52 58-8 42-8 36-46-8-40Z" />
    <path fill="#c97a38" d="M42-68 52-52 58-8H55.500L49-51 40-65 4-61 4-64Z" />
    <path fill="#0a0f12" d="M40-10H60L74-3V0H40Z" />
    <path fill="#2a3942" d="M-24-146-28-172-14-194 10-198 26-184 30-164 18-146Z" />
    <path fill="#182229" d="M-24-146-28-172-14-194-2-196-8-170-4-146Z" />
    <path fill="#d99a63" d="M14-184 26-180 31-166 27-162 27-152 16-148 8-156 8-174Z" />
    <path fill="#8d5836" d="M8-174 14-184 16-170 14-150 8-156Z" />
    <path fill="#0a0f12" d="M20-172h6l1 4h-7Z" />
    <path fill="#223039" d="M-4-136 12-138 50-104 60-96 54-86 40-90 0-112Z" />
    <path fill="#d08140" d="M12-138 50-104 60-96 59-94 48-101 10-135Z" />
    <path fill="#e0a26c" d="M56-98 68-96 72-88 60-85 54-88Z" />
    <path fill="#c97a38" d="M24-120 28-88 22-60H20.500L25-89 21.500-119Z" />
  </g>
);

const Fire = ({ heat }: { heat: number }) => (
  <g transform={`translate(462 ${GROUND})`}>
    <g className="flame" style={{ transformOrigin: '0 -56px' }}>
      <g transform={`translate(0 -56) scale(${heat})`}>
        <path fill="#d2602a" d="M-30 6-38-26-22-52-20-30-4-88 8-50 18-68 34-30 28 6Z" />
        <path fill="#f0963c" d="M-20 6-24-18-12-36-8-20 2-60 12-24 20-34 22 6Z" />
        <path fill="#ffdd9a" d="M-10 6-12-10-2-30 6-12 12 6Z" />
      </g>
    </g>
    <path fill="#0d1418" d="M-36-58H36L31 0H-31Z" />
    <path fill="#a8592a" d="M-26-44h8l1 9h-8ZM-8-44H0v9h-7ZM10-44h8l-1 9h-7ZM-22-24h7v8h-6ZM-6-24H1v8h-6ZM9-24h8l-1 8H9Z" />
    <path fill="#1c272e" d="M-40-62H40v7H-40Z" />
  </g>
);

/** Savings are crates, graphics cards are a stack that keeps itself warm. */
const Goods = ({ n, gpus }: { n: number; gpus: number }) => (
  <g>
    {[[232, 0], [180, 0], [206, 40], [128, 0], [154, 40]].slice(0, n).map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${GROUND - y})`}><path fill="#26333b" d="M0 0V-38H48V0Z" /><path fill="#33424b" d="M0-38H48V-31H0ZM21-31h6V0h-6Z" /><path fill="#8a5a33" d="M45-38h3V0h-3Z" /></g>
    ))}
    {Array.from({ length: Math.min(6, gpus) }, (_, i) => (
      <g key={i} transform={`translate(560 ${GROUND - i * 17})`}><path fill="#1b262d" d="M0 0V-14H78V0Z" /><circle cx="22" cy="-7" r="5" fill="#0a0f12" /><circle cx="52" cy="-7" r="5" fill="#0a0f12" /><path fill="var(--signal)" d="M70-9h4v3h-4Z" /></g>
    ))}
  </g>
);

const Prop = ({ who }: { who: View['classId'] }) =>
  who === 'white_collar' ? (
    <g transform={`translate(330 ${GROUND})`}><path fill="#0d1418" d="M-34-48H34v-8H-34ZM-4-48H4v28H-4ZM-28-6-4-22H4L28-6v6H20L4-12H-4L-20 0h-8ZM-40-112h10l6 60h-10Z" /></g>
  ) : who === 'student' ? (
    <g transform={`translate(330 ${GROUND})`}><path fill="#2b3841" d="M-40 0v-13H34V0Z" /><path fill="#1c272e" d="M-34-13v-13H38v13Z" /><path fill="#33424b" d="M-42-26v-13H30v13Z" /><path fill="#1c272e" d="M-34-39v-13H34v13Z" /></g>
  ) : (
    <g transform={`translate(330 ${GROUND})`}><path fill="#1a242b" d="M-46 0v-34q2-18 20-18H22q16 2 16 18V0Z" /></g>
  );
