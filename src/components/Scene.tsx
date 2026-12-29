import { memo, useMemo } from 'react';
import type { CastId } from '../data/cast';
import type { GameState } from '../types/game';
import { thingsOf, type ThingId } from '../data/path';
import { sceneOf, type Hour, type MomentId, type PlaceId, type Pose } from '../data/places';
import { Portrait } from './Cast';
import { Home } from './Homes';
import { MOMENTS } from './Moments';
import { Mess, Room, Sky, Table } from './Places';
import { Thing } from './Things';

/**
 * Your room, and the city outside its window. Everything in it is game state: the lamp is your sanity,
 * the banknotes are cash, the bulbs on the string are hype, the photos on it are what you did, the
 * people on the sofa are the ones who trust you, the things are what your answers made of you, and the
 * eye outside is the Model. The first and the last night happen one floor up, around the neighbors' fire.
 */
export interface View {
  qi: number; classId: GameState['classId']; gpus: number; sanity: number; cash: number; hype: number; authenticity: number; aiSkill: number;
  roof: boolean; /** Seen through your own eyes: you and your desk are not in the picture */ pov?: boolean; things: ThingId[]; cat: boolean; guests: CastId[]; photos: Photo[]; look?: number; phoneOut?: boolean;
  place: PlaceId; hour: Hour; pose: Pose; wet: boolean; moment: MomentId | null;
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
  const { qi, classId, gpus, sanity, cash, hype, authenticity, aiSkill, roof, things, cat, guests, photos, look = 0, phoneOut, pov, place, hour, pose, wet, moment } = v;
  const day = moment && !roof ? MOMENTS[moment] : null, Behind = day?.sky, Whole = day?.room, Front = day?.front;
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
          <Prop who={classId} />
          {classId && <Survivor who={classId} glitch={authenticity < 25} phone={!!phoneOut} />}
          <Fire heat={heat} />
        </>
      ) : Whole ? (
        <g key={moment} className="cut">
          <Whole />
          {pov ? null : day!.desk !== false ? <Table place="office" /> : <path fill="#1a2226" d={`M296 ${GROUND - 54}H364v54h-68Z`} />}
          {classId && !pov && <Survivor who={classId} glitch={authenticity < 25} phone={!!phoneOut} pose={pose} rest={day!.desk === false} />}
          {Front && <Front />}
        </g>
      ) : place !== 'home' ? (
        <g key={place} className="cut">
          <Room place={place} hour={hour} />
          {!pov && <Table place={place} />}
          {classId && !pov && <Survivor who={classId} glitch={authenticity < 25} phone={!!phoneOut} pose={pose} />}
        </g>
      ) : (
        <>
          <Walls top={phone ? 344 : 118} right={phone ? 796 : 1540} />
          <g className={sanity < 30 ? 'lamp-bad' : 'embers'}><circle cx="552" cy="610" r={330 * heat} fill={url('warm')} opacity={0.35 + heat * 0.4} /><ellipse cx="500" cy={GROUND + 4} rx={300 * heat} ry={40 * heat} fill={url('warm')} opacity=".7" /></g>
          {/* the side wall and the floor going away from you */}
          {pov && !phone && <g><path fill="#000" opacity=".26" d={`M-200-20H34V${GROUND - 60}L-200 ${GROUND + 80}Z`} /><path fill="#000" opacity=".2" d="M34-20h5V712h-5Z" /><path fill="var(--sofa)" opacity=".5" d={`M34 ${GROUND - 60}H1900V900H-200V${GROUND + 80}Z`} /><path stroke="#000" strokeOpacity=".22" strokeWidth="2" d={[-500, -250, 0, 250, 500, 750, 1000].map((x) => `M${700 + x * 0.55} ${GROUND - 60}L${700 + x * 1.5} 900`).join('')} /></g>}
          {pov && classId && <Home who={classId} top={phone ? 344 : 118} right={phone ? 796 : 1540} open={!!Behind} />}
          <Shelves notes={notes} />
          {things.filter((x) => WHERE[x][2] === 0 && !(day && WHERE[x][0] > 400)).map((x) => <Placed key={x} id={x} />)}
          <Line photos={photos} hype={hype} />
          <Sofa />
          {things.filter((x) => WHERE[x][2] === 1).map((x) => <Placed key={x} id={x} />)}
          {cat && <path transform="translate(212 -146)" fill="#05080a" stroke="#b86a30" strokeWidth="1.500" d={`M516 ${GROUND}c-8-26 2-40 12-44l-2-14 8 8h8l8-8-1 16c8 10 10 28 8 42z`} />}
          {!pov && <Prop who={classId} />}
          {classId && !pov && <Survivor who={classId} glitch={authenticity < 25} phone={!!phoneOut} pose={pose} />}
          {!pov && <Desk gpus={gpus} heat={heat} />}
          <Mess sanity={sanity} cash={cash} />
          {!pov && things.filter((x) => WHERE[x][2] === 2).map((x) => <Placed key={x} id={x} />)}
          {!day && aiSkill >= 45 && <Helper x={456} y={516} />}
          {!day && aiSkill >= 70 && <Helper x={262} y={500} late />}
          {Front && <g key={moment} className="cut"><Front /></g>}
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
function Survivor({ who, glitch, phone, pose = 'type', rest }: { who: View['classId']; glitch: boolean; phone: boolean; pose?: Pose; /** Nothing to type on */ rest?: boolean }) {
  const at = phone ? 'type' : rest && pose === 'type' ? 'think' : pose;
  const jacket = { white_collar: ['#7f909c', '#b9c4ca', '#404753'], student: ['#435a74', '#5f7c9b', '#364451'], neet: ['#343831', '#4c5148', '#33363a'], bro: ['#2a3138', '#4a5661', '#3b4048'], artist: ['#8d918c', '#cdcfc6', '#4a4a50'], retiree: ['#5c4435', '#7d5f4a', '#454a4c'] }[who ?? 'neet'];
  const skin = { white_collar: ['#d3ab8b', '#8f6a55'], student: ['#8f6b55', '#624d41'], neet: ['#d6c1ae', '#998174'], bro: ['#c4906a', '#7c5139'], artist: ['#d8b594', '#8f6a52'], retiree: ['#dcbfa8', '#a07a66'] }[who ?? 'neet'];
  const body = (
    <>
      <path fill="#181c1e" d="M-14-58 34-62 38-46 48-6 34-6 24-42-12-40Z" />
      <path fill={jacket[0]} d="M-44-46-50-88-40-128-16-150 8-148 24-120 28-88 20-46Z" />
      <path fill={jacket[1]} d="M-40-128-16-150 8-148-6-112-18-46H-44L-50-88Z" />
      <path fill={jacket[2]} d="M-10-62 42-68 52-52 58-8 42-8 36-46-8-40Z" />
      <path fill="#96765a" d="M42-68 52-52 58-8H55.500L49-51 40-65 4-61 4-64Z" />
      <path fill="#161a1b" d="M40-10H60L74-3V0H40Z" />
      {/* the same people as on the first screen, from the side */}
      {who === 'neet' && <path fill="#343831" d="M-14-140Q-40-160-32-190-20-214 4-212 22-208 28-196L10-186 0-150 4-142Z" />}
      {who === 'student' && <><path fill="#74683b" d="M-58-132q-2-10 10-11l22 1 4 78h-34Z" /><path fill="#9a8a4e" d="M-58-132q-2-10 10-11l4 0-6 79h-6Z" /><path fill="none" stroke="#9a8a4e" strokeWidth="8" d="M-16-146Q8-128-2-88" /></>}
      <g className="nod" style={{ transform: `rotate(${{ type: 0, think: -7, low: 24, proud: -12 }[at]}deg)`, transformOrigin: '0px -150px' }}>
      <path fill={skin[1]} d="M-6-160 6-172 12-146-8-142Z" />
      {who === 'student' && <g fill="#824c35"><circle cx="-18" cy="-184" r="15" /><circle cx="-17" cy="-166" r="10" /></g>}
      {who === 'artist' && <path fill="#1c1d22" d="M8-196Q-26-200-26-172L-24-148Q-14-140 0-150V-176Z" />}
      <path fill={skin[0]} d="M12-190Q28-188 28-176L33-165 28-162Q29-150 20-148L8-152-2-162V-180Z" />
      <path fill={skin[1]} d="M-2-180 8-184 12-170 10-152 8-152-2-162Z" />
      <path fill="#2a2d37" d="M20-173h5l1 6h-5Z" />
      {who === 'white_collar' && <><path fill="#4d4038" d="M29-182Q24-200 4-199-20-198-20-176L-16-158-4-152 0-168 8-180Q18-180 29-182Z" /><path fill="#a3a19a" d="M-8-172 2-174 0-160-6-154Z" /><path fill="#a34a50" d="M14-146 22-144 26-112 18-108Z" /></>}
      {who === 'student' && <><g fill="#b06f4a"><circle cx="-4" cy="-196" r="15" /><circle cx="12" cy="-196" r="12" /><circle cx="-12" cy="-176" r="14" /><circle cx="23" cy="-189" r="8" /></g><path fill="none" stroke="#34383f" strokeWidth="6" d="M-14-146Q0-134 18-142" /></>}
      {(who === 'neet' || !who) && <><path fill="#6b5a45" d="M29-180Q22-196 4-194L-6-180-4-150 6-146 4-166 12-182Z" /><path fill="#6b5a45" d="M28-160 26-148 16-144 6-150 14-156Z" opacity=".7" /><path fill="none" stroke="#2a2d2f" strokeWidth="6" d="M0-168Q-6-214 16-208" /><rect x="-8" y="-182" width="14" height="22" rx="6" fill="#5f8f86" /><path fill="none" stroke="#2a2d2f" strokeWidth="2.500" d="M0-162Q8-146 26-150" /><path fill="none" stroke="#2a2d2f" strokeWidth="3" d="M30-176H17V-165H29M17-172H4" /></>}
      {who === 'bro' && <><path fill="#3a302a" d="M30-183Q24-199 4-198-20-196-19-172L-10-156-2-160 0-176Q14-186 30-183Z" /><path fill="#1f2326" d="M31-177 14-176 15-167Q22-162 29-168Z" /><path stroke="#c2a45c" strokeWidth="3" d="M31-177 0-174" /><path fill="none" stroke="#c2a45c" strokeWidth="4" d="M-2-146Q12-128 20-142" /><path fill="#dfe2dd" d="M0-170h5l1 14h-4Z" /></>}
      {who === 'retiree' && <><path fill="#c9cac4" d="M-20-182Q-24-160-14-150L-6-156 0-172Z" /><path fill="#c9cac4" d="M12-157q10-6 20 1l-3 6q-9-3-17 0Z" /><path fill="#2f4459" d="M-22-182Q-20-206 6-206 28-204 31-184Z" /><path fill="#1d2c3b" d="M6-186 40-182 38-177 8-178Z" /><path fill="#c2a45c" d="M14-200h9v8h-9Z" /><path fill="none" stroke="#4a4238" strokeWidth="2" d="M18-174h11v8H18Z" /></>}
      {who === 'artist' && <><path fill="#2b2c33" d="M28-180Q18-198-4-194L-14-176-12-148Q0-142 4-154L2-174Q14-184 28-180Z" /><path fill="#8f4247" d="M32-186Q28-206 2-208-30-210-34-190-32-182-18-184 8-196 32-186Z" /><path fill="#ab5d5e" d="M-34-190Q-30-210 2-208-14-202-18-184-32-182-34-190Z" /><path fill="#8f4247" d="M-14-148Q4-134 22-146L22-138Q4-124-16-138Z" /></>}
      </g>
      {at === 'type' ? <>
      <path fill={jacket[1]} d="M-4-136 12-138 50-104 60-96 54-86 40-90 0-112Z" />
      <path fill="#d08140" d="M12-138 50-104 60-96 59-94 48-101 10-135Z" />
      <path fill={skin[0]} d="M56-98 68-96 72-88 60-85 54-88Z" />
      </> : at === 'think' ? <>
        <path fill={jacket[1]} d="M-6-134 12-138 54-92 42-80 30-84 0-110Z" /><path fill={jacket[0]} d="M54-92 44-80 30-88 20-134 32-138Z" /><path fill="#d08140" d="M12-138 54-92 32-138 30-138 48-100 14-136Z" />
        <path fill={skin[0]} d="M18-148 30-150 36-140 32-132 20-134Z" />
      </> : at === 'low' ? <>
        <path fill={jacket[0]} d="M4-132 20-134 60-90 50-80 34-86Z" /><path fill={jacket[1]} d="M60-90 48-80 36-92 34-146 46-150Z" /><path fill="#d08140" d="M46-150 60-90 57-88 42-148Z" />
        <path fill={skin[0]} d="M32-148 46-152 48-168 38-176 28-166Z" />
      </> : <>
        <path fill={jacket[1]} d="M-4-124 10-142 44-156 52-142 18-116Z" /><path fill={jacket[1]} d="M38-146 40-196 54-198 54-146Z" /><path fill="#d08140" d="M54-198 54-144 50-142 51-198Z" />
        <path fill={skin[0]} d="M36-198 38-216 52-220 60-210 56-196Z" />
      </>}
      <path fill="#c97a38" d="M24-120 28-88 22-60H20.500L25-89 21.500-119Z" />
      {phone && <><path fill="var(--signal)" opacity=".2" d="M62-108 20-196 40-150Z" /><path fill="#0a0f12" d="M58-118 74-122 80-94 64-90Z" /><path fill="var(--signal)" d="M58-118 61-119 67-91 64-90Z" /></>}
    </>
  );
  return (
    <g transform={`translate(348 ${GROUND}) scale(1.12)`}>
      {glitch && <g className="glitch"><g style={{ filter: 'brightness(0) saturate(100%)' }} opacity=".01">{body}</g><path fill="var(--signal)" d="M-50-88-40-128-24-146-28-172-14-194 10-198 26-184 30-164 18-146 50-104 72-90 54-86 28-88 52-52 58-8H34L20-46H-44Z" /></g>}
      {body}
      {/* what is over your head, so that the mood reads from across the room */}
      {at === 'low' && <g className="arrive"><path className="hover" fill="none" stroke="#a7b1b1" strokeWidth="4" strokeLinecap="round" d="M-24-228q-16-14 4-22 4-20 24-10 20-12 26 6 20 4 8 20-10 12-24 2-16 12-26 0-20 6-14-10 10-14 26-4" /></g>}
      {at === 'proud' && <path className="arrive" fill="none" stroke="var(--glow)" strokeWidth="5" strokeLinecap="round" d="M26-226 18-242M48-234V-252M70-224 80-238" />}
      {at === 'think' && !rest && <g className="arrive" fill="#c5cdca"><circle cx="34" cy="-222" r="4" /><circle cx="50" cy="-238" r="6" /><circle cx="72" cy="-256" r="9" /></g>}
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
  ) : who === 'artist' ? (
    <g transform={`translate(330 ${GROUND})`}><path fill="#5a4634" d="M-36-50H36v-8H-36ZM-28-50h7L-30 0h-7ZM21-50h7L37 0h-7ZM-28-24H28v5H-28Z" /></g>
  ) : (
    <g transform={`translate(330 ${GROUND})`}><path fill="#1a242b" d="M-46 0v-34q2-18 20-18H22q16 2 16 18V0Z" /></g>
  );
export const photosOf = (s: GameState): Photo[] => {
  const best = new Map<number, GameState['decisions'][number]>();
  for (const d of s.decisions) if (d.who && (d.weight ?? 0) > (best.get(d.qi)?.weight ?? -1)) best.set(d.qi, d);
  return [...best.values()].map((d) => ({ qi: d.qi, who: d.who!, tone: d.tone ?? 'good', label: d.label }));
};
export const useView = (s: GameState, guests: CastId[], look: number, phoneOut: boolean, leaning: boolean): View => useMemo(() => {
  const scene = sceneOf(s);
  return {
  qi: s.qi, classId: s.classId, gpus: s.gpus, sanity: s.stats.sanity, cash: s.stats.cash, hype: s.stats.hype, authenticity: s.stats.authenticity, aiSkill: s.stats.aiSkill,
  roof: s.phase === 'ENDING', ...scene, pose: leaning ? 'type' : scene.pose, things: thingsOf(s), cat: s.flags.includes('real_cat'), guests, photos: photosOf(s), look, phoneOut,
  };
}, [s, guests, look, phoneOut, leaning]);
