import { memo, useMemo } from 'react';
import type { CastId } from '../data/cast';
import { CLASSES } from '../data/classes';
import { roomOf } from '../data/things';
import type { CharacterClassId, GameState } from '../types/game';
import { deskUrl, roomUrl } from '../lib/art';
import { thingsOf, type ThingId } from '../data/path';
import { sceneOf, type Hour, type MomentId, type PlaceId } from '../data/places';
import { Portrait } from './Cast';
import { MOMENTS } from './Moments';
import { Mess, Sky } from './Places';
import { kindOf, sizeOf, Thing, type Kind } from './Things';

/**
 * Your room, and the city outside its window. Everything in it is game state: the lamp is your sanity,
 * the banknotes are cash, the bulbs on the string are hype, the photos on it are what you did, the
 * people on the sofa are the ones who trust you, the things are what your answers made of you, and the
 * eye outside is the Model. The first and the last night happen one floor up, around the neighbors' fire.
 */
export interface View {
  qi: number; classId: GameState['classId']; sanity: number; cash: number; hype: number; authenticity: number; aiSkill: number;
  roof: boolean; /** Seen through your own eyes: you and your desk are not in the picture */ pov?: boolean; things: ThingId[]; cat: boolean; guests: CastId[]; photos: Photo[]; look?: number; phoneOut?: boolean;
  place: PlaceId; hour: Hour; wet: boolean; moment: MomentId | null;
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
  const { qi, classId, sanity, cash, hype, authenticity, aiSkill, roof, things, cat, guests, photos, look = 0, phoneOut, pov, place, hour, wet, moment } = v, mirage = authenticity < 25, standing = things.flatMap((x) => { const p = ROOM[classId ?? 'white_collar'][x]; return p ? [[x, p] as const] : []; });
  const day = moment && !roof ? MOMENTS[moment] : null, Behind = day?.sky, Whole = day?.room, Front = day?.front;
  const t = qi / 17, ex = phone ? 574 : 640, r = (118 + t * 150) * (phone ? 0.72 : 1), ey = phone ? 470 - t * 20 : 470 - t * 150, dawn = qi >= 17;
  const heat = 0.32 + (Math.max(0, Math.min(100, sanity)) / 100) * 0.92;
  const notes = Math.max(0, Math.min(6, Math.ceil(cash / 1400)));
  const id = phone ? 'p' : 'd', url = (n: string) => `url(#${id}-${n})`;
  // Away from the computer you see yourself over your own shoulder
  const back = classId && !pov ? deskUrl(classId, 'back') : undefined, you = back && <image className={mirage ? 'glitch' : undefined} href={back} {...(phone ? { x: 90, y: 540, width: 300, height: 300 } : { x: -110, y: 330, width: 620, height: 620 })} />;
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
      {moment === 'asleep' && !roof && <g><circle cx={ex} cy={ey} r={r - 11} fill="#0b1115" /><path fill="none" stroke="#4d666c" strokeWidth="7" strokeLinecap="round" d={`M${ex - r * 0.6} ${ey}Q${ex} ${ey + r * 0.42} ${ex + r * 0.6} ${ey}M${ex - r * 0.3} ${ey + r * 0.2}l-9 18M${ex} ${ey + r * 0.24}v20M${ex + r * 0.3} ${ey + r * 0.2}l9 18`} /></g>}
      {!roof && <Sky hour={hour} wet={wet} qi={qi} storm={sanity < 25} />}
      {Behind && <g key={moment} className="cut" transform={phone ? undefined : 'translate(-30 -190) scale(1.3)'}><Behind /></g>}
      {roof ? (
        <>
          <path fill="var(--roof)" d={`M-200 900V${GROUND}H60v-20h84v20H742l8-34h22l6 34h140v-46h64v46H1800V900Z`} />
          <path fill="none" stroke="var(--roof)" strokeWidth="5" d="M842 772V436M842 590h-44M842 590h46M842 624h-30M842 624h32M842 566 930 772M150 772V428" />
          <g className="embers"><ellipse cx="452" cy={GROUND + 4} rx={350 * heat} ry={68 * heat} fill={url('warm')} /><circle cx="452" cy={GROUND - 86} r={260 * heat} fill={url('warm')} opacity=".85" /></g>
          <Line photos={photos} hype={hype} />
          <Company who={guests} />
          <Fire heat={heat} />
          {you}
        </>
      ) : Whole ? (
        <g key={moment} className="cut">
          <g className="far-off"><Whole /></g>
          {Front && <Front />}
          {you}
        </g>
      ) : place !== 'home' ? (
        <g key={place} className="cut">
          <Backdrop id={place} hour={hour} />
          {you}
        </g>
      ) : (
        <>
          <Backdrop id={classId ?? 'white_collar'} hour={hour} />
          <g className={sanity < 30 ? 'lamp-bad' : 'embers'}><circle cx="552" cy="640" r={330 * heat} fill={url('warm')} opacity={0.1 + heat * 0.22} /></g>
          {/* What your answers brought into the room, out of the light */}
          <g className="mine-things">
            {!phone && (classId !== 'retiree' || notes > 0) && <g opacity={0.35}><Shelves notes={notes} /></g>}
            {standing.filter(([, p]) => p.kind !== 'floor' && p.kind !== 'desk' && !(day && p.at[0] > 400)).map(([x, p]) => <Placed key={x} id={x} at={p.at} />)}
            <Line photos={photos} hype={hype} />
            {standing.filter(([, p]) => p.kind === 'floor').map(([x, p]) => <Placed key={x} id={x} at={p.at} size={sizeOf(x)} />)}
            <Mess sanity={sanity} cash={cash} />
            {!day && aiSkill >= 45 && <Helper x={456} y={516} />}
            {!day && aiSkill >= 70 && <Helper x={262} y={500} late />}
          </g>
          {cat && <path transform="translate(212 -146)" fill="#05080a" stroke="#b86a30" strokeWidth="1.500" d={`M516 ${GROUND}c-8-26 2-40 12-44l-2-14 8 8h8l8-8-1 16c8 10 10 28 8 42z`} />}
          {Front && <g key={moment} className="cut"><Front /></g>}
          {you}
        </>
      )}
    </svg>
  );
}, (a, b) => a.phone === b.phone && (Object.keys(b.v) as (keyof View)[]).every((k) => (k === 'guests' || k === 'photos' || k === 'things' ? JSON.stringify(a.v[k]) === JSON.stringify(b.v[k]) : a.v[k] === b.v[k])));

export function Scene(v: View) {
  return <><Picture v={v} phone={false} /><Picture v={v} phone />{v.roof && <div className="weather" aria-hidden="true" />}</>;
}

/** Where things can stand: x, y of the foot. Everybody owns things that fit, so each one has its own spot. */
const SPOTS: Record<Kind, [number, number][]> = {
  shelf: [[232, 552], [222, 620], [290, 552], [176, 620], [180, 552], [668, 626]], sill: [[668, 626]],
  wall: [[446, 600], [346, 606], [268, 504]], over: [[604, 388]],
  floor: [[1010, GROUND + 62], [690, GROUND + 58], [330, GROUND + 62], [842, GROUND + 66], [1165, GROUND + 70], [500, GROUND + 70]],
  desk: [[606, 680], [648, 680], [540, 680], [518, 680]],
};
type Spot = { at: [number, number]; kind: Kind };
const ROOM = Object.fromEntries(CLASSES.map(({ id }) => {
  const used: Partial<Record<Kind, number>> = {};
  return [id, Object.fromEntries(roomOf(id).map(({ id: x }) => { const kind = kindOf(x), n = used[kind] ?? 0; used[kind] = n + 1; return [x, { kind, at: SPOTS[kind][n] }]; }))];
})) as Record<CharacterClassId, Partial<Record<ThingId, Spot>>>;
/** Things on the floor stand closer to you than things on the wall */
const Placed = ({ id, at, size = 1 }: { id: ThingId; at: [number, number]; size?: number }) => <g transform={`translate(${at[0]} ${at[1]}) scale(${size})`}><g className="arrive"><Thing id={id} /></g></g>;

/** The room, rendered with a hole where the window is, so the city keeps moving behind it. */
const Backdrop = ({ id, hour }: { id: Parameters<typeof roomUrl>[0]; hour: Hour }) => <image className="backdrop" data-hour={hour} href={roomUrl(id)} width="1600" height="900" />;
/** Two boards, with your cash on the lower one where you can see it. */
const Shelves = ({ notes }: { notes: number }) => (
  <g>
    <path fill="var(--frame)" d="M140 552H330v7H140ZM140 620H330v7H140ZM156 559h5v14h-5ZM308 559h5v14h-5ZM156 627h5v14h-5ZM308 627h5v14h-5Z" />
    {Array.from({ length: notes }, (_, i) => <g key={i} transform={`translate(${i < 3 ? 256 : 292} ${620 - (i % 3) * 11})`}><path fill="#6d9a62" d="M0 0V-9H32V0Z" /><path fill="#8dbb7c" d="M0-9H32v3H0Z" /><path fill="#e9e4d8" d="M12-10h8V0h-8Z" /></g>)}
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

export const photosOf = (s: GameState): Photo[] => {
  const best = new Map<number, GameState['decisions'][number]>();
  for (const d of s.decisions) if (d.who && (d.weight ?? 0) > (best.get(d.qi)?.weight ?? -1)) best.set(d.qi, d);
  return [...best.values()].map((d) => ({ qi: d.qi, who: d.who!, tone: d.tone ?? 'good', label: d.label }));
};
export const useView = (s: GameState, guests: CastId[], look: number, phoneOut: boolean): View => useMemo(() => {
  const scene = sceneOf(s);
  return {
  qi: s.qi, classId: s.classId, sanity: s.stats.sanity, cash: s.stats.cash, hype: s.stats.hype, authenticity: s.stats.authenticity, aiSkill: s.stats.aiSkill,
  roof: s.phase === 'ENDING', place: scene.place, hour: scene.hour, wet: scene.wet, moment: scene.moment, things: thingsOf(s), cat: s.flags.includes('real_cat'), guests, photos: photosOf(s), look, phoneOut,
  };
}, [s, guests, look, phoneOut]);
