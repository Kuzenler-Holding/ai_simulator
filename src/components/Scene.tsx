import { memo, useMemo } from 'react';
import type { CastId } from '../data/cast';
import type { GameState } from '../types/game';
import { thingsOf, type ThingId } from '../data/path';
import { Portrait } from './Cast';
import { Thing } from './Things';

/**
 * Your room, and the city outside its window. Everything in it is game state: the lamp is your sanity,
 * the banknotes are cash, the bulbs on the string are hype, the photos on it are what you did, the
 * people on the sofa are the ones who trust you, the things are what your answers made of you, and the
 * eye outside is the Model. The first and the last night happen one floor up, around the neighbors' fire.
 */
export interface View {
  qi: number; classId: GameState['classId']; gpus: number; sanity: number; cash: number; hype: number; authenticity: number; aiSkill: number;
  roof: boolean; things: ThingId[]; cat: boolean; guests: CastId[]; photos: Photo[]; look?: number; phoneOut?: boolean;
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

/** The view for one screen shape. On a phone the Model stands right in your window. */
const Picture = memo(function Picture({ v, phone }: { v: View; phone: boolean }) {
  const { qi, classId, gpus, sanity, cash, hype, authenticity, aiSkill, roof, things, cat, guests, photos, look = 0, phoneOut } = v;
  const t = qi / 17, ex = phone ? 574 : 640, r = (118 + t * 150) * (phone ? 0.72 : 1), ey = phone ? 470 - t * 20 : 470 - t * 150, dawn = qi >= 17;
  const heat = 0.32 + (Math.max(0, Math.min(100, sanity)) / 100) * 0.92;
  const notes = Math.max(0, Math.min(6, Math.ceil(cash / 1400)));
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
      <g transform={roof ? undefined : 'translate(0 -84)'}>
        <City list={FAR} base={700} fill="var(--far)" pane={3.5} dim={0.55} t={t} />
        <rect x="-200" y="480" width="2100" height="230" fill={url('fog')} />
        {qi >= 13 && !dawn && <Billboards />}
        <City list={NEAR} base={770} fill="var(--near)" pane={5} dim={0.9} t={t} />
        {qi >= 9 && !dawn && <Drones n={qi >= 13 ? 4 : 2} />}
      </g>
      {roof ? (
        <>
          <path fill="var(--roof)" d={`M-200 900V${GROUND}H60v-20h84v20H742l8-34h22l6 34h140v-46h64v46H1800V900Z`} />
          <path fill="none" stroke="var(--roof)" strokeWidth="5" d="M842 772V436M842 590h-44M842 590h46M842 624h-30M842 624h32M842 566 930 772M150 772V428" />
          <g className="embers"><ellipse cx="452" cy={GROUND + 4} rx={350 * heat} ry={68 * heat} fill={url('warm')} /><circle cx="452" cy={GROUND - 86} r={260 * heat} fill={url('warm')} opacity=".85" /></g>
          <Line photos={photos} hype={hype} />
          <Company who={guests} />
          <Prop who={classId} />
          {classId && <Survivor who={classId} glitch={authenticity < 25} phone={!!phoneOut} />}
          <Fire heat={heat} />
        </>
      ) : (
        <>
          <Walls top={phone ? 344 : 118} right={phone ? 796 : 1540} />
          <g className={sanity < 30 ? 'lamp-bad' : 'embers'}><circle cx="552" cy="610" r={330 * heat} fill={url('warm')} opacity={0.35 + heat * 0.4} /><ellipse cx="500" cy={GROUND + 4} rx={300 * heat} ry={40 * heat} fill={url('warm')} opacity=".7" /></g>
          <Shelves notes={notes} />
          {things.filter((x) => WHERE[x][2] === 0).map((x) => <Placed key={x} id={x} />)}
          <Line photos={photos} hype={hype} />
          <Sofa />
          {things.filter((x) => WHERE[x][2] === 1).map((x) => <Placed key={x} id={x} />)}
          {cat && <path transform="translate(212 -146)" fill="#05080a" stroke="#b86a30" strokeWidth="1.500" d={`M516 ${GROUND}c-8-26 2-40 12-44l-2-14 8 8h8l8-8-1 16c8 10 10 28 8 42z`} />}
          <Prop who={classId} />
          {classId && <Survivor who={classId} glitch={authenticity < 25} phone={!!phoneOut} />}
          <Desk gpus={gpus} heat={heat} />
          {things.filter((x) => WHERE[x][2] === 2).map((x) => <Placed key={x} id={x} />)}
          {aiSkill >= 45 && <Helper x={366} y={560} />}
          {aiSkill >= 70 && <Helper x={452} y={520} late />}
        </>
      )}
      <rect y={GROUND + 6} x="-200" width="2100" height="130" fill="var(--roof)" />
    </svg>
  );
}, (a, b) => a.phone === b.phone && (Object.keys(b.v) as (keyof View)[]).every((k) => (k === 'guests' || k === 'photos' || k === 'things' ? JSON.stringify(a.v[k]) === JSON.stringify(b.v[k]) : a.v[k] === b.v[k])));

export function Scene(v: View) {
  return <><Picture v={v} phone={false} /><Picture v={v} phone />{v.roof && <div className="weather" aria-hidden="true" />}</>;
}

/** Where each thing stands: x, y of its foot, and whether it is on the wall (0), on the floor behind you (1) or on the desk (2). */
const WHERE: Record<ThingId, [number, number, 0 | 1 | 2]> = {
  books: [176, 620, 0], plaque: [222, 620, 0], radio: [180, 552, 0], printer: [232, 552, 0], chart: [290, 552, 0], neon: [446, 600, 0], dollar: [268, 504, 0], letters: [346, 606, 0], plant: [668, 626, 0], wall: [604, 388, 0],
  server: [716, GROUND, 1], ringlight: [682, GROUND, 1], safe: [776, GROUND, 1], bike: [860, GROUND, 1], telescope: [756, GROUND, 1], guitar: [318, GROUND, 1],
  screen: [606, 680, 2], arm: [648, 680, 2], mic: [540, 680, 2], mug: [518, 680, 2],
};
const Placed = ({ id }: { id: ThingId }) => <g transform={`translate(${WHERE[id][0]} ${WHERE[id][1]})`}><g className="arrive"><Thing id={id} /></g></g>;

/** The wall with a hole in it. Same color as the year, only darker, because it is your side of the glass. */
const Walls = ({ top, right }: { top: number; right: number }) => (
  <g>
    <path fill="var(--wall)" fillRule="evenodd" d={`M-200-20H1900V${GROUND + 8}H-200ZM376 ${top}H${right}V626H376Z`} />
    <path fill="none" stroke="var(--frame)" strokeWidth="11" d={`M376 ${top}H${right}V626H376Z`} />
    <path fill="none" stroke="var(--frame)" strokeWidth="6" d={`M${(376 + right) / 2 + (right > 900 ? -60 : 116)} ${top}V626M376 ${top + 74}H${right}`} />
    <path fill="var(--frame)" d={`M362 626H${right + 14}v12H362ZM-200 ${GROUND - 14}H1900v16H-200Z`} />
    <path fill="var(--signal)" opacity=".07" d={`M376 638H${right}L${right - 90} ${GROUND}H300Z`} />
  </g>
);
/** Two boards, with your cash on the lower one where you can see it. */
const Shelves = ({ notes }: { notes: number }) => (
  <g>
    <path fill="var(--frame)" d="M140 552H330v7H140ZM140 620H330v7H140ZM156 559h5v14h-5ZM308 559h5v14h-5ZM156 627h5v14h-5ZM308 627h5v14h-5Z" />
    {Array.from({ length: notes }, (_, i) => <g key={i} transform={`translate(${i < 3 ? 256 : 292} ${620 - (i % 3) * 11})`}><path fill="#6d9a62" d="M0 0V-9H32V0Z" /><path fill="#8dbb7c" d="M0-9H32v3H0Z" /><path fill="#e9e4d8" d="M12-10h8V0h-8Z" /></g>)}
  </g>
);
/** Just a sofa. People come to the door when they have something to say; the rest of the time they are in the photos. */
const Sofa = () => (
  <g>
    <path fill="var(--sofa)" d={`M84 ${GROUND - 78}q0-14 14-14H290q14 0 14 14V${GROUND - 20}H84Z`} />
    <path fill="var(--sofa-2)" d={`M70 ${GROUND - 56}q0-10 10-10h8q10 0 10 10v16H290v-16q0-10 10-10h8q10 0 10 10v48H70Z`} />
    <path fill="#8a7a5e" d={`M112 ${GROUND - 92}l40-8 8 44-42 6Z`} /><path fill="#6b5e48" d={`M152 ${GROUND - 100}l8 44-42 6-1-6 34-6Z`} />
    <path fill="#5d6f70" d={`M214 ${GROUND - 94}h52v82l-8 5-9-5-9 5-9-5-9 5-8-5Z`} /><path fill="#7f9191" d={`M214 ${GROUND - 74}h52v6H214ZM214 ${GROUND - 34}h52v6H214Z`} />
    <path fill="var(--roof)" d={`M80 ${GROUND - 8}h10v8H80ZM298 ${GROUND - 8}h10v8h-10Z`} />
  </g>
);
/** Where you spend the four years. The lamp is how you are doing. */
const Desk = ({ gpus, heat }: { gpus: number; heat: number }) => (
  <g>
    {Array.from({ length: Math.min(6, gpus) }, (_, i) => (
      <g key={i} transform={`translate(566 ${GROUND - i * 14})`}><path fill="#1b262d" d="M0 0V-12H70V0Z" /><circle cx="20" cy="-6" r="4" fill="#0a0f12" /><circle cx="46" cy="-6" r="4" fill="#0a0f12" /><path fill="var(--signal)" d="M62-8h4v3h-4Z" /></g>
    ))}
    <path fill="#5a3f2a" d="M404 680H684v11H404Z" /><path fill="#7d5a3b" d="M404 680H684v3H404Z" /><path fill="#33241a" d={`M424 691h9V${GROUND}h-9ZM658 691h9V${GROUND}h-9Z`} />
    <path fill="#0d1418" d="M430 680v-5h66l3 5Z" /><path fill="#1c272e" d="M494 675 514 622l5 2-20 54Z" /><path fill="var(--signal)" d="M492 674 511.500 623l2 .6-19 51.500Z" />
    <path fill="var(--signal)" opacity=".13" d="M510 624 494 674 404 676 392 588Z" />
    <path fill="none" stroke="#26343c" strokeWidth="4" d="M566 678 586 628 556 596" /><path fill="#26343c" d="M548 680h36v-5h-36ZM546 588l26 10-8 18-34-13Z" />
    <path fill="#ffdd9a" opacity={0.25 + heat * 0.6} d="M530 603l34 13-4 5q-20 2-30-18Z" />
    <path fill="#ffdd9a" opacity={heat * 0.16} d="M530 604 562 617 566 680H436Z" />
  </g>
);

/** A string between two poles: bulbs that light up with your hype, and a photo for every quarter you lived. */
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

/** The bench by the fire, on the last night. */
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

/** Seated, at the desk or by the fire. Dark planes, with the light only on the side that faces it. What is on the head says who you were. */
function Survivor({ who, glitch, phone }: { who: View['classId']; glitch: boolean; phone: boolean }) {
  const jacket = who === 'white_collar' ? ['#7f909c', '#aebdc7', '#404753'] : who === 'student' ? ['#3e536f', '#59789f', '#364451'] : ['#493657', '#705483', '#33313d'], skin = who === 'student' ? ['#836a58', '#624d41'] : who === 'neet' ? ['#cdbaa9', '#998174'] : ['#bca08a', '#866c5f'];
  const body = (
    <>
      <path fill="#181c1e" d="M-14-58 34-62 38-46 48-6 34-6 24-42-12-40Z" />
      <path fill={jacket[0]} d="M-44-46-50-88-40-128-16-150 8-148 24-120 28-88 20-46Z" />
      <path fill={jacket[1]} d="M-40-128-16-150 8-148-6-112-18-46H-44L-50-88Z" />
      <path fill={jacket[2]} d="M-10-62 42-68 52-52 58-8 42-8 36-46-8-40Z" />
      <path fill="#96765a" d="M42-68 52-52 58-8H55.500L49-51 40-65 4-61 4-64Z" />
      <path fill="#161a1b" d="M40-10H60L74-3V0H40Z" />
      {/* the same three people as on the first screen, from the side */}
      <path fill={skin[1]} d="M-6-160 6-172 12-146-8-142Z" />
      {who === 'white_collar' && <><circle cx="-22" cy="-196" r="13" fill="#393d49" /><path fill="#c1a561" d="M-46-196-4-208-3-204-45-192Z" /></>}
      {who === 'student' && <g fill="#905e49"><circle cx="-18" cy="-184" r="15" /><circle cx="-18" cy="-162" r="12" /></g>}
      <path fill={skin[0]} d="M12-190Q28-188 28-176L33-165 28-162Q29-150 20-148L8-152-2-162V-180Z" />
      <path fill={skin[1]} d="M-2-180 8-184 12-170 10-152 8-152-2-162Z" />
      <path fill="#2a2d37" d="M20-173h5l1 6h-5Z" />
      {who === 'white_collar' && <><path fill="#393d49" d="M28-182Q22-200 2-198-24-196-24-172-22-154-12-148L-2-160Q0-176 14-182Z" /><path fill="#d6dade" d="M26-184Q20-196 8-197L-2-190Q10-190 16-183Z" /></>}
      {who === 'student' && <><g fill="#b57956"><circle cx="-4" cy="-196" r="15" /><circle cx="12" cy="-196" r="12" /><circle cx="-12" cy="-176" r="14" /><circle cx="23" cy="-189" r="8" /><circle cx="-6" cy="-162" r="9" /></g><path fill="none" stroke="#34383f" strokeWidth="6" d="M-16-146Q0-134 18-142" /><rect x="-12" y="-154" width="13" height="19" rx="6" fill="#c4b26b" /></>}
      {(who === 'neet' || !who) && <><path fill="#c0ae73" d="M30-182 22-184 26-190 16-186 4-182 0-170-4-158-14-152Q-24-160-22-172L-34-176-22-184-28-198-12-194-6-210 4-198 18-208 18-196 34-198Z" /><path fill="#e6e0d1" d="M-30-146Q-14-156 6-146L20-142Q16-126 2-128L-26-132Q-36-138-30-146Z" /><circle cx="22" cy="-170" r="6.500" fill="#93c7d3" fillOpacity=".4" stroke="#363942" strokeWidth="3" /><path stroke="#363942" strokeWidth="3" d="M16-171H4" /></>}
      <path fill={jacket[1]} d="M-4-136 12-138 50-104 60-96 54-86 40-90 0-112Z" />
      <path fill="#d08140" d="M12-138 50-104 60-96 59-94 48-101 10-135Z" />
      <path fill={skin[0]} d="M56-98 68-96 72-88 60-85 54-88Z" />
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
  roof: s.phase === 'PROMISE' || s.phase === 'ENDING', things: thingsOf(s), cat: s.flags.includes('real_cat'), guests, photos: photosOf(s), look, phoneOut,
}), [s, guests, look, phoneOut]);
