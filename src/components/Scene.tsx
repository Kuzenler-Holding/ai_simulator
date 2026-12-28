import { memo, useMemo } from 'react';
import type { CastId } from '../data/cast';
import type { GameState } from '../types/game';
import { Portrait } from './Cast';

/**
 * Your camp on a roof, and the city it looks out on. Everything in it is game state: the fire is your
 * sanity, crates are cash, the bulbs on the line are hype, the photos on it are what you did, the
 * people on the bench are the ones who trust you, and the eye on the horizon is the Model.
 */
export interface View {
  qi: number; classId: GameState['classId']; gpus: number; sanity: number; cash: number; hype: number; authenticity: number; aiSkill: number;
  cat: boolean; guests: CastId[]; photos: Photo[]; look?: number; phoneOut?: boolean;
}
/** One per quarter: whoever was there for the decision that weighed most. */
export interface Photo { qi: number; who: CastId; tone: 'good' | 'bad'; label: string }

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
const FAR = skyline(4, 24, 70, 270, 5), NEAR = skyline(21, 18, 40, 190, 7);

function City({ list, base, fill, pane, dim, t }: { list: Tower[]; base: number; fill: string; pane: number; dim: number; t: number }) {
  return (
    <g>
      <path fill={fill} d={list.map((b, i) => `M${b.x} ${base}V${base - b.h}${i % 5 === 2 ? `h${b.w * 0.3}v-26h${b.w * 0.24}v26` : ''}H${b.x + b.w}V${base}Z`).join('')} />
      {([true, false] as const).map((taken) => (
        <path key={String(taken)} fill={taken ? 'var(--signal)' : 'var(--ember)'} opacity={taken ? dim : dim * 0.9}
          d={list.flatMap((b) => b.lamps.filter((l) => l[2] < t === taken).map((l) => `M${l[0]} ${base - b.h + l[1]}h${pane}v${pane * 1.3}h${-pane}Z`)).join('')} />
      ))}
    </g>
  );
}

/** The view for one screen shape. On a phone the Model stands right behind your fire. */
const Picture = memo(function Picture({ v, phone }: { v: View; phone: boolean }) {
  const { qi, classId, gpus, sanity, cash, hype, authenticity, aiSkill, cat, guests, photos, look = 0, phoneOut } = v;
  const t = qi / 17, ex = phone ? 574 : 640, r = (118 + t * 150) * (phone ? 0.72 : 1), ey = phone ? 470 - t * 20 : 470 - t * 150, dawn = qi >= 17;
  const heat = 0.32 + (Math.max(0, Math.min(100, sanity)) / 100) * 0.92;
  const crates = Math.max(0, Math.min(5, Math.ceil(cash / 1600)));
  const id = phone ? 'p' : 'd', url = (n: string) => `url(#${id}-${n})`;
  return (
    <svg viewBox={phone ? '120 316 690 500' : '0 0 1600 900'} preserveAspectRatio={phone ? 'xMidYMax slice' : 'xMinYMax slice'} className={`absolute inset-0 h-full w-full ${phone ? 'md:hidden' : 'hidden md:block'}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset=".05" style={{ stopColor: 'var(--sky1)' }} /><stop offset=".55" style={{ stopColor: 'var(--sky2)' }} /><stop offset=".84" style={{ stopColor: 'var(--sky3)' }} /></linearGradient>
        <linearGradient id={`${id}-fog`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--sky3)' }} stopOpacity="0" /><stop offset="1" style={{ stopColor: 'var(--sky3)' }} stopOpacity=".6" /></linearGradient>
        <radialGradient id={`${id}-warm`}><stop offset="0" stopColor="#f2a04a" stopOpacity=".68" /><stop offset=".4" stopColor="#d9762e" stopOpacity=".22" /><stop offset="1" stopColor="#d9762e" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-halo`}><stop offset=".58" stopColor="#8fdcea" stopOpacity=".26" /><stop offset="1" stopColor="#8fdcea" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}-beam`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfeef5" stopOpacity=".26" /><stop offset="1" stopColor="#bfeef5" stopOpacity="0" /></linearGradient>
      </defs>
      <rect x="-200" width="2100" height="900" fill={url('sky')} />
      {dawn && <circle cx={ex + 300} cy="668" r="74" fill="#fff0d2" />}
      {/* the Model */}
      <g>
        <circle cx={ex} cy={ey} r={r * 1.7} fill={url('halo')} />
        <circle cx={ex} cy={ey} r={r} fill="#0b1115" />
        <circle cx={ex} cy={ey} r={r - 9} fill="none" stroke="var(--signal)" strokeOpacity=".8" strokeWidth="3" />
        <circle cx={ex} cy={ey} r={r * 0.66} fill="none" stroke="#1d2a31" strokeWidth={r * 0.16} strokeDasharray={`${r * 0.62} ${r * 0.074}`} />
        <g style={{ transform: `translate(${look * r * 0.16 - r * 0.14}px, ${r * 0.12}px)`, transition: 'transform .5s' }}>
          <circle cx={ex} cy={ey} r={r * 0.3} fill="none" stroke="var(--signal)" strokeWidth={3 + t * 4} />
          <circle cx={ex} cy={ey} r={r * 0.11 * (phoneOut ? 1.5 : 1)} fill="var(--signal)" style={{ transition: 'r .4s' }} />
        </g>
      </g>
      {qi >= 8 && !dawn && <path className="sweep" d={`M${ex - 8} ${ey + r * 0.1}L${ex - 460} 800H${ex - 200}Z`} fill={url('beam')} style={{ transformOrigin: `${ex}px ${ey}px` }} />}
      <City list={FAR} base={700} fill="var(--far)" pane={3.5} dim={0.55} t={t} />
      <rect x="-200" y="480" width="2100" height="230" fill={url('fog')} />
      {qi >= 13 && !dawn && <Billboards />}
      <City list={NEAR} base={770} fill="var(--near)" pane={5} dim={0.9} t={t} />
      {qi >= 9 && !dawn && <Drones n={qi >= 13 ? 4 : 2} />}
      {/* the roof */}
      <path fill="var(--roof)" d={`M-200 900V${GROUND}H60v-20h84v20H742l8-34h22l6 34h140v-46h64v46H1800V900Z`} />
      <path fill="none" stroke="var(--roof)" strokeWidth="5" d="M842 772V436M842 590h-44M842 590h46M842 624h-30M842 624h32M842 566 930 772M150 772V428" />
      <g className="embers"><ellipse cx="452" cy={GROUND + 4} rx={350 * heat} ry={68 * heat} fill={url('warm')} /><circle cx="452" cy={GROUND - 86} r={260 * heat} fill={url('warm')} opacity=".85" /></g>
      {/* shelter */}
      <path fill="#121b21" d={`M96 ${GROUND}L132 ${GROUND - 214}L306 ${GROUND - 168}L330 ${GROUND}Z`} />
      <path fill="#1c2830" d={`M132 ${GROUND - 214}L306 ${GROUND - 168}L296 ${GROUND - 146}L128 ${GROUND - 190}Z`} />
      <path fill="#5a3f2a" d={`M306 ${GROUND - 168}L330 ${GROUND}H320L298 ${GROUND - 160}Z`} />
      <Goods n={crates} gpus={gpus} />
      <Line photos={photos} hype={hype} />
      <Company who={guests} />
      <Prop who={classId} />
      {classId && <Survivor who={classId} glitch={authenticity < 25} phone={!!phoneOut} />}
      {cat && <path fill="#05080a" stroke="#b86a30" strokeWidth="1.500" d={`M516 ${GROUND}c-8-26 2-40 12-44l-2-14 8 8h8l8-8-1 16c8 10 10 28 8 42z`} />}
      <Fire heat={heat} />
      {aiSkill >= 45 && <Helper x={250} y={600} />}
      {aiSkill >= 70 && <Helper x={402} y={508} late />}
      <rect y={GROUND + 6} x="-200" width="2100" height="130" fill="var(--roof)" />
    </svg>
  );
}, (a, b) => a.phone === b.phone && (Object.keys(b.v) as (keyof View)[]).every((k) => (k === 'guests' || k === 'photos' ? JSON.stringify(a.v[k]) === JSON.stringify(b.v[k]) : a.v[k] === b.v[k])));

export function Scene(v: View) {
  return <><Picture v={v} phone={false} /><Picture v={v} phone /><div className="weather" aria-hidden="true" /></>;
}

/** A washing line between two poles: bulbs that light up with your hype, and a photo for every quarter you lived. */
function Line({ photos, hype }: { photos: Photo[]; hype: number }) {
  const at = (i: number) => { const u = (i + 0.5) / 18; return [150 + u * 692, 432 + u * 6 + 38 * 4 * u * (1 - u)] as const; };
  const lit = Math.round((hype / 100) * 19);
  return (
    <g>
      <path d="M150 432Q496 516 842 438" fill="none" stroke="#0b1013" strokeWidth="2.500" />
      {Array.from({ length: 19 }, (_, i) => { const u = i / 18, x = 150 + u * 692, y = 434 + u * 6 + 38 * 4 * u * (1 - u); return <circle key={i} cx={x} cy={y} r={i < lit ? 4.6 : 3} fill={i < lit ? '#ffd98a' : '#29343a'} />; })}
      {photos.map((p) => {
        const [x, y] = at(p.qi);
        return (
          <g key={p.qi} transform={`translate(${x - 16} ${y + 2}) rotate(${(noise(p.qi + 3) - 0.5) * 13} 16 0)`}>
            <path fill="#e9e4d8" d="M0 0H32V40H0Z" />
            <svg x="3" y="3" width="26" height="27" viewBox="0 0 320 340" style={{ filter: p.tone === 'bad' ? 'grayscale(1) brightness(.6)' : undefined }}><Portrait id={p.who} /></svg>
            <path fill={p.tone === 'bad' ? '#c43d2b' : '#5c6b63'} d="M7 34H25V36.500H7Z" />
            <path fill="#c98d4c" d="M13-5H19V5H13Z" />
          </g>
        );
      })}
    </g>
  );
}

/** The bench by the fire. Whoever trusts you comes up and stays. */
function Company({ who }: { who: CastId[] }) {
  const seats = [[540, 0], [614, 8], [690, -2], [760, 6]];
  return (
    <g>
      <g style={{ filter: 'brightness(.74) saturate(.85)' }}>
        {who.filter((w) => w !== 'cat').slice(0, 4).map((w, i) => (
          <svg key={w} x={seats[i][0]} y={GROUND - 128 + seats[i][1]} width="92" height="98" viewBox="0 0 320 340"><Portrait id={w} bust /></svg>
        ))}
      </g>
      {who.length > 0 && <><path fill="#3a2a1e" d={`M534 ${GROUND - 34}H${560 + Math.min(4, who.length) * 74}v13H534Z`} /><path fill="#241a13" d={`M534 ${GROUND - 21}H${560 + Math.min(4, who.length) * 74}V${GROUND}H534Z`} /></>}
    </g>
  );
}

const Billboards = () => (
  <g fontFamily="Saira, Archivo, sans-serif" fontWeight="800">
    {([[236, 392, 170, 86, '#ff3d6e', 'UPGRADE', 34], [716, 330, 150, 98, '#ffe14d', 'SLEEP PRO', 26], [1010, 372, 200, 110, '#3ad1ff', 'AD FREE*', 40], [1320, 300, 170, 120, '#9dff5c', 'FEEL SEEN', 30]] as const).map(([x, y, w, h, c, word, size]) => (
      <g key={word}><path fill="#0c0504" d={`M${x + 20} ${y + h}h10v300h-10ZM${x + w - 30} ${y + h}h10v300h-10Z`} /><rect x={x} y={y} width={w} height={h} fill={c} /><text x={x + w / 2} y={y + h / 2 + 2} fontSize={size} fill="#170806" textAnchor="middle" dominantBaseline="central">{word}</text></g>
    ))}
  </g>
);
const Drones = ({ n }: { n: number }) => (
  <g>{[[300, 300], [820, 250], [1180, 330], [520, 210]].slice(0, n).map(([x, y], i) => (
    <g key={x} className="hover" style={{ animationDuration: `${3 + i}s`, animationDelay: `${-i}s` }}><path fill="#0b1318" d={`M${x} ${y}h30l6 8h-42ZM${x - 12} ${y - 5}h20v2h-20ZM${x + 22} ${y - 5}h20v2h-20Z`} /><circle cx={x + 15} cy={y + 11} r="2.500" fill="var(--spot)" /></g>
  ))}</g>
);
/** AI skill keeps a small machine around that thinks it is yours. */
const Helper = ({ x, y, late }: { x: number; y: number; late?: boolean }) => (
  <g className="hover" style={{ animationDelay: late ? '-2s' : undefined }}><path fill="#24343d" d={`M${x} ${y}h26v18h-26Z`} /><path fill="#34474f" d={`M${x} ${y}h26v5h-26Z`} /><path fill="var(--signal)" d={`M${x + 6} ${y + 9}h5v4h-5ZM${x + 15} ${y + 9}h5v4h-5Z`} /><path fill="#24343d" d={`M${x - 8} ${y - 6}h16v2h-16ZM${x + 18} ${y - 6}h16v2h-16Z`} /></g>
);

/** Seated by the fire, facing it. Dark planes, with the light only on the side that faces the flames. What is on the head says who you were. */
function Survivor({ who, glitch, phone }: { who: View['classId']; glitch: boolean; phone: boolean }) {
  const jacket = who === 'white_collar' ? ['#1b2c3a', '#25405a', '#1f3447'] : who === 'student' ? ['#3a2d1c', '#5a4527', '#48371f'] : ['#182229', '#223039', '#1d2931'];
  const body = (
    <>
      <path fill="#0c1216" d="M-14-58 34-62 38-46 48-6 34-6 24-42-12-40Z" />
      <path fill={jacket[0]} d="M-44-46-50-88-40-128-16-150 8-148 24-120 28-88 20-46Z" />
      <path fill={jacket[1]} d="M-40-128-16-150 8-148-6-112-18-46H-44L-50-88Z" />
      <path fill={jacket[2]} d="M-10-62 42-68 52-52 58-8 42-8 36-46-8-40Z" />
      <path fill="#c97a38" d="M42-68 52-52 58-8H55.500L49-51 40-65 4-61 4-64Z" />
      <path fill="#0a0f12" d="M40-10H60L74-3V0H40Z" />
      {who === 'neet' || !who ? <><path fill="#2a3942" d="M-24-146-28-172-14-194 10-198 26-184 30-164 18-146Z" /><path fill="#182229" d="M-24-146-28-172-14-194-2-196-8-170-4-146Z" /></>
        : <><path fill={who === 'student' ? '#2b2019' : '#15110f'} d="M-18-148-22-170-10-190 10-194 24-184 22-172 4-168 2-146Z" /><path fill="#8d5836" d="M-6-160 6-172 10-146-6-144Z" /></>}
      <path fill="#d99a63" d="M14-184 26-180 31-166 27-162 27-152 16-148 8-156 8-174Z" />
      <path fill="#8d5836" d="M8-174 14-184 16-170 14-150 8-156Z" />
      <path fill="#0a0f12" d="M20-172h6l1 4h-7Z" />
      {who === 'student' && <><path fill="#b98a34" d="M-24-170-20-194-2-208 18-202 29-184 26-178-22-168Z" /><path fill="#8d6722" d="M-24-170-22-180 28-190 29-180-22-164Z" /></>}
      {who === 'white_collar' && <><path fill="none" stroke="#cfd6d3" strokeWidth="5" d="M-4-166C-10-206 14-212 18-190" /><path fill="#cfd6d3" d="M-12-176H4V-156H-12Z" /><path fill="none" stroke="#c43d2b" strokeWidth="3" d="M-6-146 8-104M14-146 8-104" /><path fill="#e9ebe7" d="M1-106H15V-88H1Z" /></>}
      <path fill={jacket[1]} d="M-4-136 12-138 50-104 60-96 54-86 40-90 0-112Z" />
      <path fill="#d08140" d="M12-138 50-104 60-96 59-94 48-101 10-135Z" />
      <path fill="#e0a26c" d="M56-98 68-96 72-88 60-85 54-88Z" />
      <path fill="#c97a38" d="M24-120 28-88 22-60H20.500L25-89 21.500-119Z" />
      {phone && <><path fill="var(--signal)" opacity=".2" d="M62-108 20-196 40-150Z" /><path fill="#0a0f12" d="M58-118 74-122 80-94 64-90Z" /><path fill="var(--signal)" d="M58-118 61-119 67-91 64-90Z" /></>}
    </>
  );
  return (
    <g transform={`translate(348 ${GROUND}) scale(1.12)`}>
      {glitch && <g className="glitch"><g style={{ filter: 'brightness(0) saturate(100%)' }} opacity=".01">{body}</g><path fill="var(--signal)" d="M-50-88-40-128-24-146-28-172-14-194 10-198 26-184 30-164 18-146 50-104 72-90 54-86 28-88 52-52 58-8H34L20-46H-44Z" /></g>}
      {body}
    </g>
  );
}

const Fire = ({ heat }: { heat: number }) => (
  <g transform={`translate(462 ${GROUND})`}>
    <g className="flame" style={{ transformOrigin: '0 -56px' }}>
      <g style={{ transform: `translate(0, -56px) scale(${heat * 1.12})`, transition: 'transform .7s cubic-bezier(.2,1.6,.4,1)' }}>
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
      <g key={i} transform={`translate(${x} ${GROUND - y})`}><path fill="#33434c" d="M0 0V-38H48V0Z" /><path fill="#475a65" d="M0-38H48V-31H0ZM21-31h6V0h-6Z" /><path fill="#a56c3c" d="M45-38h3V0h-3Z" /></g>
    ))}
    {Array.from({ length: Math.min(6, gpus) }, (_, i) => (
      <g key={i} transform={`translate(62 ${GROUND - 20 - i * 17})`}><path fill="#1b262d" d="M0 0V-14H78V0Z" /><circle cx="22" cy="-7" r="5" fill="#0a0f12" /><circle cx="52" cy="-7" r="5" fill="#0a0f12" /><path fill="var(--signal)" d="M70-9h4v3h-4Z" /></g>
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
export const photosOf = (s: GameState): Photo[] => {
  const best = new Map<number, GameState['decisions'][number]>();
  for (const d of s.decisions) if (d.who && (d.weight ?? 0) > (best.get(d.qi)?.weight ?? -1)) best.set(d.qi, d);
  return [...best.values()].map((d) => ({ qi: d.qi, who: d.who!, tone: d.tone ?? 'good', label: d.label }));
};
export const useView = (s: GameState, guests: CastId[], look: number, phoneOut: boolean): View => useMemo(() => ({
  qi: s.qi, classId: s.classId, gpus: s.gpus, sanity: s.stats.sanity, cash: s.stats.cash, hype: s.stats.hype, authenticity: s.stats.authenticity, aiSkill: s.stats.aiSkill,
  cat: s.flags.includes('real_cat'), guests, photos: photosOf(s), look, phoneOut,
}), [s, guests, look, phoneOut]);
