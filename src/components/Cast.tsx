import type { ReactNode } from 'react';
import type { CastId } from '../data/cast';

/**
 * Faceted portraits. Light falls from the left; every head is turned slightly to
 * the left (flip a character to turn it right). Only straight-edged planes, flat tones.
 */

/* ---------- palette ---------- */
type Tones = readonly [light: string, mid: string, dark: string];
type Skin = readonly [light: string, mid: string, dark: string, deep: string];

const SPOT = '#c43d2b';
const INK: Tones = ['#363c42', '#25292d', '#17191c'];
const PAPER: Tones = ['#e9ebe7', '#c8cdc8', '#9ea6a2'];
const TEAL: Tones = ['#4d7780', '#385c65', '#28444c'];
const OCHRE: Tones = ['#c39a52', '#a07a39', '#775927'];
const PLUM: Tones = ['#8a6474', '#6b4a59', '#4d3340'];
const MOSS: Tones = ['#7f8a66', '#626c4d', '#474f38'];
const GREY: Tones = ['#b9bebb', '#8f9694', '#686f6f'];
const BROWN: Tones = ['#6e4f3c', '#50382b', '#37261e'];

const PALE: Skin = ['#e4cab5', '#cba78d', '#a47a64', '#744f41'];
const GOLD: Skin = ['#dfbd96', '#c2996f', '#966d4c', '#684733'];
const OLIVE: Skin = ['#d0a37d', '#af805d', '#855a41', '#5b392a'];
const UMBER: Skin = ['#a9754f', '#875739', '#633d29', '#41271b'];
const DEEP: Skin = ['#80533f', '#623d2f', '#452a21', '#2b1914'];

const BG = {
  stone: '#aeb3aa', fog: '#c6cac3', slate: '#64747a', clay: '#a88672', sage: '#87957f',
  dusk: '#7a7285', sand: '#c0b18b', night: '#30383d', sea: '#6f8f94', deep: '#53646a',
};

/* ---------- helpers ---------- */
export type Mood = 'neutral' | 'worried' | 'pleased';
type Pose = { look: number; mood: Mood };

const poly = (points: string, fill: string) => <polygon points={points} fill={fill} />;

/** Flat tone between two hex colours. */
const mix = (a: string, b: string, t: number) =>
  '#' + [1, 3, 5].map((i) => {
    const [x, y] = [a, b].map((c) => parseInt(c.slice(i, i + 2), 16));
    return Math.round(x + (y - x) * t).toString(16).padStart(2, '0');
  }).join('');

type Head = {
  skin: Skin;
  cx: number; w: number; jaw: number; chin: number;
  top: number; brow: number; eye: number; nose: number; mouth: number; bot: number;
  noseW: number; neck: number;
};
const head = (skin: Skin, h: Partial<Head> = {}): Head => ({
  skin, cx: 150, w: 58, jaw: 48, chin: 22, top: 64, brow: 121, eye: 137, nose: 171, mouth: 190, bot: 222, noseW: 14, neck: 30, ...h,
});

function Neck({ h, y = 262 }: { h: Head; y?: number }) {
  const { cx, neck: n, mouth, bot, skin } = h;
  return <>
    {poly(`${cx - n},${mouth} ${cx + n + 16},${mouth - 10} ${cx + n + 22},${y + 12} ${cx - n - 6},${y + 12}`, skin[1])}
    {poly(`${cx - h.chin + 2},${bot - 6} ${cx + n + 16},${mouth - 10} ${cx + n + 22},${y + 12} ${cx + 18},${bot + 22}`, skin[2])}
  </>;
}

/** Shoulders: light plane, chest, shadow plane. */
function Torso({ h, t, y = 256, l = 34, r = 292, drop = 24 }: { h: Head; t: Tones; y?: number; l?: number; r?: number; drop?: number }) {
  const { cx, neck: n } = h;
  return <>
    {poly(`${l - 18},340 ${l},${y + drop} ${cx - n - 8},${y} ${cx + n + 22},${y} ${r},${y + drop} ${r + 18},340`, t[1])}
    {poly(`${l - 18},340 ${l},${y + drop} ${cx - n - 8},${y} ${l + 44},340`, t[0])}
    {poly(`${cx + n + 22},${y} ${r},${y + drop} ${r + 18},340 ${r - 58},340`, t[2])}
  </>;
}

/** The planes of the face, without eyes, brows and mouth. */
function Face({ h, ear = true }: { h: Head; ear?: boolean }) {
  const { cx, w, jaw, chin, top, brow, eye, nose, mouth, bot, noseW: n, skin: s } = h;
  const far = w * 0.86, near = w * 1.14;
  const soft = mix(s[0], s[1], 0.38);
  const R = (k: number) => cx + near * k;
  return <>
    {ear && poly(`${R(0.9)},${eye - 6} ${R(1.12)},${eye - 14} ${R(1.24)},${eye - 4} ${R(1.16)},${nose - 4} ${R(1)},${nose + 6}`, s[1])}
    {ear && poly(`${R(1.02)},${eye - 2} ${R(1.14)},${eye - 6} ${R(1.08)},${nose - 10} ${R(0.98)},${nose - 6}`, s[2])}
    {poly(`${cx - far * 0.7},${top} ${R(0.62)},${top} ${R(0.97)},${brow - 16} ${R(1)},${eye + 14} ${cx + jaw * 1.1},${mouth + 4} ${cx + chin},${bot} ${cx - chin},${bot} ${cx - jaw * 0.84},${mouth + 6} ${cx - far},${eye + 16} ${cx - far * 0.96},${brow - 12}`, s[0])}
    {/* side of the head, then the jaw turning under */}
    {poly(`${R(0.62)},${top} ${R(0.97)},${brow - 16} ${R(1)},${eye + 14} ${cx + jaw * 1.1},${mouth + 4} ${cx + chin},${bot} ${cx + jaw * 0.6},${mouth + 2} ${R(0.58)},${eye + 22} ${R(0.78)},${eye} ${R(0.66)},${brow - 14}`, s[1])}
    {poly(`${R(1)},${eye + 14} ${cx + jaw * 1.1},${mouth + 4} ${cx + chin},${bot} ${cx + jaw * 0.6},${mouth + 2}`, mix(s[1], s[2], 0.5))}
    {/* far cheek and chin */}
    {poly(`${cx - far},${eye + 16} ${cx - 26},${nose} ${cx - 24},${mouth + 8} ${cx - jaw * 0.84},${mouth + 6}`, soft)}
    {poly(`${cx - chin},${bot} ${cx - 12},${mouth + 14} ${cx + 12},${mouth + 14} ${cx + chin},${bot}`, soft)}
    {/* eye sockets */}
    {poly(`${cx - far * 0.88},${brow + 2} ${cx - 8},${brow + 2} ${cx - 11},${eye + 6} ${cx - 26},${eye + 11} ${cx - far * 0.86},${eye + 4}`, mix(s[0], s[1], 0.65))}
    {poly(`${cx + 6},${brow + 2} ${R(0.74)},${brow} ${R(0.76)},${eye + 3} ${cx + 30},${eye + 11} ${cx + 10},${eye + 6}`, mix(s[0], s[1], 0.85))}
    {/* nose: lit bridge, shadow side, underside */}
    {poly(`${cx - 7},${brow + 4} ${cx + 3},${brow + 4} ${cx},${nose - 4} ${cx - 8 - n * 0.5},${nose}`, mix(s[0], '#ffffff', 0.14))}
    {poly(`${cx + 3},${brow + 4} ${cx + 9},${eye + 8} ${cx + n},${nose - 1} ${cx - 2},${nose - 3}`, s[1])}
    {poly(`${cx - 8 - n * 0.5},${nose} ${cx - 2},${nose - 4} ${cx + n},${nose - 1} ${cx + 2},${nose + 6}`, s[2])}
  </>;
}

type EyeOpts = { lid?: number; size?: number; gap?: number; bags?: boolean; lash?: boolean };
/** Straight-edged eyes. `lid` 0..1 closes them, pupils follow `look`. */
function Eyes({ h, look, lid = 0.2, size = 1, gap = 25, bags = false, lash = false }: { h: Head; look: number } & EyeOpts) {
  const { skin: s, cx, eye } = h;
  const px = look * 5 - 1;
  const cover = -7 + lid * 11;
  const one = (x: number, sx: number, shade: number) => (
    <g transform={`translate(${x} ${eye}) scale(${sx * size * 1.1} ${size * 1.1})`}>
      {bags && poly('-12,7 0,10 12,6 4,15 -6,15', mix(s[1], s[2], 0.35))}
      <g className="cast-blink">
        {poly('-13,1 -6,-7 6,-7 13,0 6,6 -6,6', mix(PAPER[0], s[1], shade))}
        {poly(`${px - 5},-6 ${px + 5},-6 ${px + 6},0 ${px + 3},6 ${px - 3},6 ${px - 6},0`, INK[2])}
        {poly(`-14,1 -7,-9 7,-9 14,0 7,${cover} -7,${cover}`, s[1])}
        {poly(`-15,2 -7,${cover - 1} 7,${cover - 1} ${lash ? '19,-6' : '15,1'} 7,${cover + 2.5} -7,${cover + 2.5}`, s[3])}
      </g>
    </g>
  );
  return <>{one(cx - gap, 0.9, 0.12)}{one(cx + gap + 3, 1, 0.24)}</>;
}

type BrowOpts = { tone: string; thick?: number; tilt?: number; lift?: number; gap?: number; cocked?: boolean };
/** Brows. Positive tilt lowers the inner ends (stern), worry raises them. */
function Brows({ h, mood, tone, thick = 7, tilt = 0, lift = 0, gap = 25, cocked = false }: { h: Head; mood: Mood } & BrowOpts) {
  const a = mood === 'worried' ? -6 : mood === 'pleased' ? Math.min(tilt, 0) : tilt;
  const y = h.brow - lift - (mood === 'pleased' ? 4 : mood === 'worried' ? 1 : 0);
  const { cx } = h;
  const r = cocked && mood !== 'worried' ? 7 : 0;
  const L = cx - gap, Rr = cx + gap + 3;
  return <>
    {poly(`${L - 17},${y + 5 - a} ${L - 6},${y - 3 - a / 3} ${L + 14},${y + a} ${L + 13},${y + thick + a} ${L - 5},${y + thick - 3 - a / 3}`, tone)}
    {poly(`${Rr - 15},${y + a} ${Rr + 6},${y - 3 - a / 3 - r} ${Rr + 19},${y + 5 - a - r / 2} ${Rr + 6},${y + thick - 3 - a / 3 - r} ${Rr - 14},${y + thick + a}`, tone)}
  </>;
}

type MouthOpts = { width?: number; curve?: number; kind?: 'closed' | 'teeth' | 'gap'; lip?: string; full?: number };
/** Mouth planes. `curve` lifts the corners. */
function Mouth({ h, mood, width = 19, curve = 0, kind = 'closed', lip, full = 4 }: { h: Head; mood: Mood } & MouthOpts) {
  const { cx, mouth: y, skin: s } = h;
  const c = curve + (mood === 'pleased' ? 5 : mood === 'worried' ? -5 : 0);
  const x = cx - 3, l = x - width * 0.9, r = x + width * 1.05;
  const upper = lip ?? mix(s[1], s[2], 0.7);
  if (kind !== 'closed' && mood !== 'worried') {
    const d = 9 + full + (mood === 'pleased' ? 3 : 0);
    return <>
      {poly(`${l},${y - 4 - c / 2} ${x},${y - 3} ${r},${y - 5 - c / 2} ${x + width * 0.55},${y + d} ${x - width * 0.5},${y + d}`, s[3])}
      {poly(`${l + 3},${y - 3 - c / 2} ${x},${y - 2} ${r - 3},${y - 4 - c / 2} ${x + width * 0.62},${y + d * 0.6} ${x - width * 0.56},${y + d * 0.6}`, '#f3f4f0')}
      {kind === 'gap' && poly(`${x - 1},${y - 3} ${x + 8},${y - 3} ${x + 7},${y + d * 0.62} ${x},${y + d * 0.62}`, s[3])}
      {poly(`${x - width * 0.45},${y + d + 2} ${x + width * 0.5},${y + d + 2} ${x + 2},${y + d + 7}`, s[1])}
    </>;
  }
  return <>
    {poly(`${l},${y - c} ${x - 5},${y - 3} ${x},${y - 1.5} ${x + 5},${y - 3} ${r},${y - c} ${x},${y + 3}`, upper)}
    {poly(`${l + 5},${y + 1 - c * 0.6} ${x},${y + 2} ${r - 5},${y + 1 - c * 0.6} ${x + 7},${y + 3 + full} ${x - 7},${y + 3 + full}`, lip ? mix(lip, s[0], 0.3) : mix(s[1], s[2], 0.15))}
    {poly(`${l},${y - 0.5 - c} ${x},${y + 0.5} ${r},${y - 0.5 - c} ${x},${y + 2.5}`, s[3])}
  </>;
}

/** Lines from nose to mouth: age. */
const folds = (h: Head) => <>
  {poly(`${h.cx - 17},${h.nose - 2} ${h.cx - 29},${h.mouth + 3} ${h.cx - 23},${h.mouth - 6}`, h.skin[1])}
  {poly(`${h.cx + 17},${h.nose - 3} ${h.cx + 29},${h.mouth + 2} ${h.cx + 21},${h.mouth - 6}`, h.skin[2])}
</>;

/** Four fingers closing over an edge, stacked downwards from x,y. */
const fingers = (x: number, y: number, s: Skin, len = 30, rot = 0) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {[0, 1, 2, 3].map((i) => {
      const e = len - Math.abs(i - 1) * 4;
      return <g key={i}>
        {poly(`0,${i * 12} ${e - 5},${i * 12} ${e},${i * 12 + 5} ${e - 4},${i * 12 + 12} 0,${i * 12 + 12}`, i % 2 ? mix(s[0], s[1], 0.45) : s[0])}
        {poly(`0,${i * 12 + 9} ${e - 3},${i * 12 + 9} ${e - 4},${i * 12 + 12} 0,${i * 12 + 12}`, s[1])}
      </g>;
    })}
  </g>
);

/* ---------- the cast ---------- */
type Character = { bg: string; flip?: boolean; draw: (p: Pose) => ReactNode };

const CHARACTERS: Record<CastId, Character> = {
  boss: { bg: BG.slate, draw: (p) => {
    const h = head(PALE, { w: 55, jaw: 42, chin: 20, top: 66, bot: 226 });
    return <>
      <Neck h={h} />
      <Torso h={h} t={INK} />
      {poly('104,262 146,340 180,340 208,254 182,276 150,286', PAPER[0])}
      {poly('150,286 182,276 208,254 180,340 164,340', PAPER[1])}
      {poly('112,254 100,258 82,290 104,296 98,310 146,340 128,290', INK[1])}
      {poly('198,246 216,262 232,294 212,298 216,312 180,340 190,296', INK[1])}
      <Face h={h} />
      {/* cropped grey sides */}
      {poly('198,72 212,104 216,142 206,140 200,112 190,84', GREY[2])}
      {poly('110,76 101,106 102,130 108,112 116,88', GREY[1])}
      {poly('106,90 113,54 136,36 172,34 194,50 200,84', PALE[0])}{poly('172,34 194,50 201,88 188,84 180,56', PALE[1])}
      {folds(h)}
      <Eyes h={h} look={p.look} lid={0.35} size={0.92} />
      <Brows h={h} mood={p.mood} tone={GREY[2]} thick={6} tilt={2} />
      <Mouth h={h} mood={p.mood} width={18} curve={1} />
      {/* rimless glasses */}
      {[[125, 0.9], [179, 1]].map(([x, k]) => <g key={x} transform={`translate(${x} 141) scale(${k} 1)`}>
        <polygon points="-15,-7 15,-7 13,8 -12,8" fill="none" stroke={PAPER[0]} strokeWidth="2.5" />
      </g>)}
      {poly('138,136 165,136 165,139 138,139', PAPER[0])}{poly('194,134 214,130 214,133 194,138', PAPER[0])}
      {/* headset */}
      {poly('132,38 172,26 204,46 222,92 224,126 214,126 212,96 196,56 170,38 136,48', INK[2])}
      {poly('206,118 226,114 236,128 234,160 220,170 206,162', INK[1])}{poly('226,114 236,128 234,160 226,164', INK[2])}
      {poly('214,164 222,166 196,208 160,212 160,206 192,202', INK[2])}{poly('148,203 164,202 166,214 150,215', INK[2])}
    </>;
  } },

  trent: { bg: BG.sage, flip: true, draw: (p) => {
    const h = head(PALE, { w: 60, jaw: 58, chin: 30, bot: 226, neck: 38 });
    return <>
      <Neck h={h} />
      <Torso h={h} t={PAPER} l={18} r={306} y={252} />
      {/* fleece vest */}
      {poly('92,246 48,268 58,340 146,340 126,292', TEAL[0])}{poly('92,246 48,268 58,340 96,340 84,290', mix(TEAL[0], PAPER[1], 0.18))}
      {poly('212,244 262,266 262,340 158,340 176,296', TEAL[1])}{poly('262,266 262,340 214,340 226,290', TEAL[2])}
      {poly('146,340 126,292 150,300 176,296 158,340', PAPER[1])}
      {poly('146,298 156,298 156,340 146,340', PAPER[2])}
      {poly('96,232 88,250 122,300 132,278 108,246', TEAL[1])}{poly('206,230 222,248 180,304 168,280 198,244', TEAL[2])}
      {poly('190,302 226,298 226,304 190,308', INK[2])}
      <Face h={h} />
      {/* quiff */}
      {poly('96,122 90,72 100,34 150,10 212,24 224,72 218,126 208,118 202,86 150,74 114,82 104,100', BROWN[1])}
      {poly('90,72 100,34 150,10 186,38 130,62', BROWN[0])}{poly('150,10 212,24 224,72 218,126 208,118 202,86 186,38', BROWN[2])}
      {poly('130,62 186,38 202,86 150,74', mix(BROWN[0], BROWN[1], 0.5))}
      <Eyes h={h} look={p.look} lid={0.3} />
      <Brows h={h} mood={p.mood} tone={BROWN[2]} thick={8} tilt={2} cocked />
      <Mouth h={h} mood={p.mood} kind="teeth" width={30} curve={6} full={6} />
      {poly('140,224 148,214 156,224', PALE[1])}
    </>;
  } },

  director: { bg: BG.clay, draw: (p) => {
    const h = head(GOLD, { w: 53, jaw: 42, chin: 18, bot: 218, neck: 24 });
    return <>
      {poly('106,50 70,112 60,196 94,208 212,208 252,194 240,104 206,48', GREY[2])}
      <Neck h={h} />
      <Torso h={h} t={PLUM} l={44} r={280} />
      {poly('118,254 150,316 192,254', PAPER[1])}{poly('118,254 150,316 148,268 128,250', PAPER[0])}
      {poly('112,250 84,274 106,288 98,302 146,340 150,316', PLUM[1])}{poly('198,250 228,274 206,290 214,304 156,340 150,316', PLUM[2])}
      <Face h={h} ear={false} />
      {/* blunt bob */}
      {poly('150,38 104,48 70,112 60,196 100,208 104,132 114,106 156,102', GREY[0])}{poly('70,112 60,196 78,202 88,122', PAPER[0])}
      {poly('150,38 156,102 198,104 206,132 206,208 252,194 240,104 206,48', GREY[1])}{poly('206,48 240,104 252,194 230,201 222,116', GREY[2])}{poly('150,38 156,102 128,104 130,62', mix(GREY[0], GREY[1], 0.4))}
      {folds(h)}
      <Eyes h={h} look={p.look} lid={0.45} size={0.95} />
      <Brows h={h} mood={p.mood} tone={GREY[2]} thick={5} tilt={3} lift={2} />
      <Mouth h={h} mood={p.mood} width={15} curve={-1} lip="#8d4a45" />
      {/* reading glasses, low, on a chain */}
      <g fill="none" stroke={INK[2]} strokeWidth="4">
        <polygon points="104,151 136,151 132,167 110,167" /><polygon points="152,151 192,151 186,168 157,168" />
        <polyline points="136,154 152,154" /><polyline points="192,153 206,148" />
      </g>
      <g fill="none" stroke={OCHRE[0]} strokeWidth="3"><polyline points="206,150 216,196 212,244 186,288 152,306 118,284 98,240 100,206" /></g>
    </>;
  } },

  raj: { bg: BG.sand, flip: true, draw: (p) => {
    const h = head(UMBER, { w: 56, jaw: 46, chin: 22, bot: 224 });
    return <>
      <Neck h={h} />
      <Torso h={h} t={MOSS} />
      {poly('110,252 150,290 204,252 190,246 150,272 122,246', MOSS[2])}
      <Face h={h} ear={false} />
      {/* short beard */}
      {poly('100,154 108,196 128,226 172,228 206,196 216,150 204,172 188,186 172,180 146,178 124,182 112,180', INK[1])}
      {poly('216,150 206,196 172,228 176,200 188,186 204,172', INK[2])}{poly('126,186 146,182 170,184 164,204 134,204', UMBER[1])}
      {/* hair */}
      {poly('98,118 94,78 116,44 164,34 206,50 220,92 214,126 200,96 176,82 150,92 122,84 108,100', INK[1])}
      {poly('94,78 116,44 164,34 146,64 122,84 108,100 98,118', INK[0])}{poly('206,50 220,92 214,126 200,96 176,82 184,52', INK[2])}
      <Eyes h={h} look={p.look} lid={0.5} bags />
      <Brows h={h} mood={p.mood} tone={INK[2]} thick={9} tilt={0} />
      <Mouth h={h} mood={p.mood} width={17} curve={-1} />
      {/* headphones */}
      {poly('84,122 88,66 116,24 164,12 212,26 238,74 238,122 224,122 220,80 200,42 162,30 122,40 102,76 98,122', PAPER[1])}
      {poly('84,122 88,66 116,24 164,12 162,30 122,40 102,76 98,122', PAPER[0])}
      {poly('80,116 100,112 104,176 86,178 74,160 72,130', INK[1])}
      {poly('206,112 232,104 252,122 254,164 236,186 208,182', INK[0])}{poly('232,104 252,122 254,164 236,186 230,146', INK[2])}
      {/* lanyard */}
      {poly('100,256 110,252 154,322 150,332', SPOT)}{poly('214,254 204,250 154,322 160,332', mix(SPOT, INK[2], 0.3))}
      {poly('128,318 182,318 182,340 128,340', PAPER[0])}{poly('134,325 152,325 152,340 134,340', UMBER[1])}
    </>;
  } },

  dad: { bg: BG.sea, draw: (p) => {
    const h = head(OLIVE, { w: 60, jaw: 54, chin: 27, bot: 224, noseW: 18, neck: 35, top: 66 });
    return <>
      <Neck h={h} />
      <Torso h={h} t={OCHRE} l={24} r={302} />
      {poly('100,252 150,340 158,340 212,252', PAPER[0])}{poly('158,340 212,252 190,262 152,300', PAPER[1])}
      {poly('100,246 90,262 122,298 150,276 114,250', PAPER[0])}{poly('208,244 224,262 184,300 150,276 196,250', PAPER[2])}
      {poly('94,254 74,264 128,340 144,340', OCHRE[2])}{poly('218,254 236,264 176,340 160,340', OCHRE[2])}
      <Face h={h} />
      {poly('106,84 112,52 134,36 172,36 196,52 204,88', OLIVE[0])}{poly('172,36 196,52 204,88 190,84 184,58', OLIVE[1])}
      {/* side hair, a last strand on top */}
      {poly('108,64 92,92 92,132 101,136 106,108 114,88', INK[1])}{poly('198,58 220,82 226,134 214,138 208,112 194,88', INK[2])}
      {poly('106,66 128,38 176,30 202,56 160,46 128,52', INK[1])}
      {folds(h)}
      <Eyes h={h} look={p.look} lid={0.35} bags />
      <Brows h={h} mood={p.mood} tone={INK[2]} thick={11} tilt={1} />
      <Mouth h={h} mood={p.mood} width={16} />
      {/* moustache */}
      {poly('146,172 112,184 104,200 126,196 146,190 172,195 194,198 184,182', INK[1])}{poly('146,172 146,190 172,195 194,198 184,182', INK[2])}
      {/* the envelope */}
      <g transform="translate(4 -44)">
      {poly('196,270 300,250 312,318 208,338', PAPER[0])}{poly('196,270 300,250 260,302', PAPER[1])}{poly('208,338 246,294 260,302 312,318', PAPER[2])}
      {poly('278,260 294,257 297,273 281,276', SPOT)}
      {poly('168,390 184,304 206,290 226,336 226,390', OLIVE[1])}{fingers(196, 292, OLIVE, 34, -10)}
      {poly('160,390 170,352 230,346 240,390', OCHRE[0])}
      </g>
    </>;
  } },

  mom: { bg: BG.dusk, flip: true, draw: (p) => {
    const h = head(OLIVE, { w: 55, jaw: 42, chin: 19, bot: 216, neck: 25 });
    return <>
      {poly('150,30 112,38 88,52 84,72 64,84 70,108 50,126 62,148 48,172 66,190 62,214 90,224 204,224 222,224 240,208 236,190 256,172 244,148 258,126 240,106 244,84 222,72 214,50 190,38', BROWN[2])}
      <Neck h={h} />
      <Torso h={h} t={TEAL} l={46} r={282} />
      {poly('112,252 150,322 200,252', PAPER[0])}{poly('150,322 200,252 172,262 146,300', PAPER[1])}
      {poly('114,250 150,288 198,250', OLIVE[1])}{poly('150,288 198,250 168,254', OLIVE[2])}
      <Face h={h} ear={false} />
      {/* thick curls */}
      {poly('150,30 112,38 88,52 84,72 64,84 70,108 50,126 62,148 48,172 66,190 62,214 90,224 104,198 94,170 104,148 98,126 114,108 120,84 156,72', BROWN[2])}
      {poly('112,38 88,52 84,72 104,88 156,72 150,30', BROWN[1])}{poly('64,84 70,108 50,126 82,132 98,108 84,88', BROWN[1])}{poly('62,148 48,172 66,190 90,176 90,152', BROWN[1])}
      {poly('150,30 190,38 214,50 222,72 244,84 240,106 258,126 244,148 256,172 236,190 240,208 222,224 206,200 216,176 206,152 214,128 200,108 194,86 156,72', BROWN[1])}
      {poly('190,38 214,50 222,72 200,84 156,72', BROWN[0])}{poly('244,84 240,106 258,126 230,132 212,108 224,86', BROWN[0])}{poly('244,148 256,172 236,190 218,176 218,154', BROWN[0])}{poly('240,208 222,224 210,202 226,194', BROWN[0])}
      <Eyes h={h} look={p.look} lid={0.25} lash />
      <Brows h={h} mood={p.mood} tone={BROWN[2]} thick={6} tilt={-3} lift={1} />
      <Mouth h={h} mood={p.mood} width={18} curve={3} lip="#98524a" full={5} />
      {/* bowl of cut fruit */}
      {poly('86,292 100,270 122,282 112,300', '#d9b45c')}{poly('112,296 126,262 150,286 142,302', SPOT)}{poly('126,262 150,286 138,284', '#e2cdb4')}
      {poly('140,298 158,268 184,276 180,300', '#d9b45c')}{poly('158,268 184,276 168,284', '#e8d090')}{poly('176,300 194,266 218,288 212,302', MOSS[0])}{poly('194,266 218,288 202,288', '#d3d8b4')}
      {poly('74,294 232,294 214,340 94,340', PAPER[0])}{poly('190,294 232,294 214,340 176,340', PAPER[2])}{poly('74,294 232,294 229,302 77,302', PAPER[1])}
      {poly('68,294 52,306 46,340 74,340', OLIVE[1])}{poly('240,298 256,308 262,340 236,340', OLIVE[2])}
      {fingers(66, 296, OLIVE, 32, 8)}<g transform="translate(242 300) scale(-1 1)">{fingers(0, 0, [OLIVE[1], OLIVE[1], OLIVE[2], OLIVE[3]], 32, 8)}</g>
    </>;
  } },

  granny: { bg: BG.sage, draw: (p) => {
    const h = head(PALE, { w: 53, jaw: 45, chin: 20, top: 72, brow: 131, eye: 146, nose: 178, mouth: 197, bot: 224, noseW: 15, neck: 22 });
    return <>
      <Neck h={h} />
      <Torso h={h} t={PLUM} l={56} r={272} y={258} drop={32} />
      {poly('106,250 92,268 150,318 218,266 200,248 152,284', PAPER[1])}{poly('106,250 92,268 150,318 152,284', PAPER[0])}
      <Face h={h} />
      {/* bun and swept hair */}
      {poly('122,38 134,12 166,4 192,18 196,44 172,60 140,58', PAPER[1])}{poly('122,38 134,12 166,4 158,32 140,58', PAPER[0])}{poly('192,18 196,44 172,60 176,34', PAPER[2])}
      {poly('150,50 112,60 94,96 96,140 106,124 120,100 154,84', PAPER[0])}{poly('150,50 154,84 192,100 208,132 218,138 220,98 198,62', PAPER[1])}{poly('198,62 220,98 218,138 208,132 200,100', PAPER[2])}
      {folds(h)}
      {poly('134,112 166,111 166,113 134,115', PALE[1])}
      <Eyes h={h} look={p.look} lid={0.4} size={0.9} bags />
      <Brows h={h} mood={p.mood} tone={GREY[1]} thick={5} tilt={-1} cocked />
      <Mouth h={h} mood={p.mood} width={16} curve={3} />
      {/* pen, mid crossword */}
      {poly('224,206 234,202 262,286 252,290', INK[1])}{poly('234,202 262,286 257,288 230,204', INK[2])}{poly('222,206 226,190 236,202', SPOT)}
      {poly('228,340 232,298 262,280 282,300 284,340', PALE[1])}{fingers(230, 266, PALE, 36, 12)}
    </>;
  } },

  uncle: { bg: BG.stone, draw: (p) => {
    const h = head(OLIVE, { w: 66, jaw: 66, chin: 36, bot: 230, noseW: 20, neck: 50, cx: 150 });
    return <>
      <Neck h={h} y={256} />
      <Torso h={h} t={TEAL} l={-4} r={326} y={248} drop={18} />
      {poly('94,240 150,296 218,240 206,262 150,318 104,262', OLIVE[2])}
      {poly('86,232 52,262 116,318 150,292 100,250', PAPER[0])}{poly('226,230 262,262 190,320 150,292 212,248', PAPER[1])}
      {poly('150,292 116,318 126,340 176,340 190,320', TEAL[2])}{poly('226,230 262,262 190,320 200,290', PAPER[2])}
      <Face h={h} />
      {/* stubble, double chin */}
      {poly('112,224 190,224 188,244 162,252 122,244', OLIVE[2])}
      {poly('94,160 95,196 114,230 186,230 222,194 225,156 200,186 172,180 128,180 106,184', mix(OLIVE[1], INK[1], 0.35))}{poly('225,156 222,194 186,230 182,204 200,186', mix(OLIVE[2], INK[1], 0.4))}
      {/* thin slick hair */}
      {poly('96,112 100,72 128,50 178,46 214,66 226,116 212,104 198,76 146,70 112,84', INK[1])}{poly('100,72 128,50 178,46 146,70 112,84', INK[0])}{poly('214,66 226,116 212,104 198,76', INK[2])}
      <Eyes h={h} look={p.look} lid={0.4} bags />
      <Brows h={h} mood={p.mood} tone={INK[2]} thick={10} tilt={-1} />
      <Mouth h={h} mood={p.mood} width={24} curve={4} />
      {/* sunglasses pushed up */}
      {poly('100,66 144,60 142,82 112,88', INK[2])}{poly('154,59 214,64 206,88 164,84', INK[2])}{poly('144,62 154,61 154,68 144,69', INK[2])}{poly('106,69 126,66 114,84', GREY[2])}{poly('164,65 188,66 170,80', GREY[2])}
    </>;
  } },

  kid: { bg: BG.sand, flip: true, draw: (p) => {
    const h = head(DEEP, { w: 58, jaw: 46, chin: 18, top: 96, brow: 154, eye: 172, nose: 198, mouth: 214, bot: 242, noseW: 13, neck: 17 });
    return <>
      {/* two puffs */}
      {poly('30,92 40,56 74,40 108,54 116,90 98,120 58,126', INK[1])}{poly('30,92 40,56 74,40 76,80 58,126', INK[0])}
      {poly('200,56 232,38 270,52 284,90 262,126 220,122 200,94', INK[1])}{poly('270,52 284,90 262,126 220,122 246,92', INK[2])}
      <Neck h={h} y={266} />
      <Torso h={h} t={OCHRE} l={66} r={254} y={266} />
      {poly('60,304 262,304 266,318 56,318', PAPER[0])}{poly('214,304 262,304 266,318 210,318', PAPER[2])}
      {poly('128,264 150,284 186,264', DEEP[1])}
      <Face h={h} />
      {poly('150,72 110,78 94,112 98,158 108,130 150,106', INK[0])}{poly('150,72 150,106 196,130 212,160 218,112 196,78', INK[1])}{poly('196,78 218,112 212,160 196,130', INK[2])}
      {poly('92,96 104,86 112,102 100,112', SPOT)}{poly('200,84 214,92 214,110 202,102', SPOT)}
      <Eyes h={h} look={p.look} lid={0.05} size={1.18} gap={25} />
      <Brows h={h} mood={p.mood} tone={INK[2]} thick={6} tilt={-2} lift={3} />
      <Mouth h={h} mood={p.mood} kind="gap" width={20} curve={5} />
      {/* pencil behind the ear */}
      {poly('190,146 194,136 252,160 248,170', OCHRE[0])}{poly('190,146 248,170 250,165 192,141', OCHRE[1])}{poly('190,146 194,136 178,136', '#e2cdb4')}{poly('184,137 178,136 182,140', INK[2])}{poly('252,160 260,164 256,174 248,170', PAPER[1])}
    </>;
  } },

  professor: { bg: BG.fog, draw: (p) => {
    const h = head(DEEP, { w: 54, jaw: 43, chin: 20, bot: 220, top: 70, neck: 25 });
    return <>
      <Neck h={h} />
      <Torso h={h} t={MOSS} l={42} r={284} />
      {poly('112,252 120,226 186,222 204,252 188,280 126,282', INK[1])}{poly('186,222 204,252 188,280 160,276', INK[2])}
      {poly('112,252 88,276 104,290 98,304 140,340 130,284', MOSS[1])}{poly('204,252 230,276 212,292 218,306 172,340 184,282', MOSS[2])}
      <Face h={h} />
      {/* tall wrapped hair, grey streak */}
      {poly('98,126 90,84 100,30 150,2 210,14 236,58 222,132 208,112 192,86 150,80 116,90', INK[1])}
      {poly('90,84 100,30 150,2 138,44 116,90 98,126', INK[0])}{poly('210,14 236,58 222,132 208,112 200,60', INK[2])}{poly('150,2 172,6 164,82 150,80 138,44', GREY[1])}
      {folds(h)}
      <Eyes h={h} look={p.look} lid={0.4} lash />
      <Brows h={h} mood={p.mood} tone={INK[2]} thick={6} tilt={2} cocked />
      <Mouth h={h} mood={p.mood} width={18} curve={-1} lip="#70352f" full={6} />
      {/* red pen in the hair */}
      {poly('182,62 188,52 262,20 266,30', SPOT)}{poly('182,62 266,30 264,25 185,57', mix(SPOT, INK[2], 0.3))}{poly('262,20 274,16 278,26 266,30', PAPER[0])}
      {poly('212,164 220,164 224,188 210,188', OCHRE[0])}
    </>;
  } },

  friend: { bg: BG.clay, draw: (p) => {
    const h = head(GOLD, { w: 56, jaw: 45, chin: 20, bot: 220 });
    return <>
      {poly('84,226 60,258 120,290 210,290 258,254 232,222', INK[2])}
      <Neck h={h} />
      <Torso h={h} t={GREY} l={28} r={296} y={262} />
      {poly('86,224 56,262 118,312 150,296 104,256', GREY[0])}{poly('228,220 262,260 188,314 150,296 206,252', GREY[2])}{poly('228,220 262,260 230,284 212,250', mix(GREY[2], INK[0], 0.4))}
      {poly('122,308 128,306 130,340 124,340', PAPER[0])}
      <Face h={h} />
      {/* hair under a beanie */}
      {poly('96,104 90,148 104,166 108,122 128,112 146,122 158,108 176,120 196,106 206,140 220,148 218,96', INK[2])}
      {poly('90,108 92,60 122,26 168,18 210,38 226,76 226,108', OCHRE[1])}{poly('90,108 92,60 122,26 168,18 136,60 128,108', OCHRE[0])}{poly('210,38 226,76 226,108 192,108 186,56', OCHRE[2])}
      {poly('84,86 230,82 232,110 86,114', OCHRE[1])}{poly('84,86 130,85 130,113 86,114', OCHRE[0])}{poly('190,83 230,82 232,110 192,111', OCHRE[2])}
      <Eyes h={h} look={p.look} lid={0.45} bags />
      <Brows h={h} mood={p.mood} tone={INK[2]} thick={6} tilt={-2} />
      <Mouth h={h} mood={p.mood} width={18} curve={2} />
      {/* ramen, steam as planes */}
      {poly('236,262 222,226 240,196 228,160 246,196 236,228 252,262', PAPER[0])}{poly('272,262 262,232 280,204 270,176 290,206 276,234 286,262', PAPER[1])}
      {poly('292,190 298,192 270,276 262,276', BROWN[0])}{poly('306,196 312,199 282,276 274,276', BROWN[1])}
      {poly('204,268 306,268 292,340 218,340', PAPER[0])}{poly('268,268 306,268 292,340 260,340', PAPER[2])}{poly('200,262 310,262 308,274 202,274', PAPER[1])}{poly('207,288 302,288 298,306 211,306', SPOT)}
      {poly('198,288 184,300 178,340 202,340', GOLD[1])}{fingers(196, 290, GOLD, 34, 0)}
    </>;
  } },

  rosa: { bg: BG.sea, draw: (p) => {
    const h = head(UMBER, { w: 60, jaw: 54, chin: 25, bot: 222, neck: 32, noseW: 17 });
    return <>
      {poly('96,108 91,148 104,182 214,182 227,146 224,108', INK[2])}
      {poly('206,176 226,164 250,174 254,200 236,216 212,208', INK[1])}{poly('250,174 254,200 236,216 232,192', INK[2])}
      <Neck h={h} />
      <Torso h={h} t={PAPER} l={24} r={300} />
      {poly('108,252 150,286 206,252 196,246 116,248', UMBER[1])}
      {/* apron */}
      {poly('92,252 106,250 118,296 188,296 206,250 220,252 210,296 226,340 84,340 98,296', TEAL[1])}{poly('92,252 106,250 118,296 112,340 84,340 98,296', TEAL[0])}{poly('188,296 206,250 220,252 210,296 226,340 184,340', TEAL[2])}
      {poly('168,310 204,310 204,322 168,322', PAPER[0])}
      <Face h={h} />
      {poly('102,100 94,140 104,146 112,112 160,98 204,112 214,142 224,136 218,98 160,82', INK[1])}
      {/* cafeteria cap */}
      {poly('88,104 84,58 118,30 200,28 234,56 230,104 160,92', PAPER[0])}{poly('200,28 234,56 230,104 190,97 184,52', PAPER[2])}{poly('84,58 118,30 200,28 184,52 116,60', PAPER[1])}
      {poly('88,104 86,86 160,74 232,86 230,104 160,92', TEAL[1])}{poly('190,79 232,86 230,104 190,97', TEAL[2])}
      {folds(h)}
      <Eyes h={h} look={p.look} lid={0.3} lash />
      <Brows h={h} mood={p.mood} tone={INK[2]} thick={7} tilt={-1} />
      <Mouth h={h} mood={p.mood} width={21} curve={4} lip="#7d3a33" full={6} />
      {poly('217,166 225,166 225,176 217,176', OCHRE[0])}
    </>;
  } },

  barber: { bg: BG.stone, flip: true, draw: (p) => {
    const h = head(DEEP, { w: 57, jaw: 51, chin: 27, bot: 226, neck: 38, noseW: 18 });
    return <>
      <Neck h={h} />
      <Torso h={h} t={PAPER} l={18} r={304} y={252} />
      {poly('102,246 128,240 152,286 196,238 218,244 196,284 152,304 116,284', PAPER[1])}{poly('102,246 128,240 152,286 152,304 116,284', PAPER[0])}
      {poly('148,302 158,302 162,340 150,340', PAPER[2])}
      <Face h={h} />
      {/* beard */}
      {poly('99,150 104,196 124,234 178,236 210,196 217,148 204,176 188,184 168,178 128,178 112,182', INK[1])}{poly('217,148 210,196 178,236 176,204 188,184 204,176', INK[2])}{poly('126,184 146,180 170,183 164,202 132,202', DEEP[1])}
      {/* flat top */}
      {poly('100,116 84,26 226,14 218,120 208,96 194,84 114,88', INK[1])}{poly('100,116 84,26 122,23 114,88', INK[0])}{poly('186,17 226,14 218,120 208,96 194,84', INK[2])}
      <Eyes h={h} look={p.look} lid={0.35} />
      <Brows h={h} mood={p.mood} tone={INK[2]} thick={8} tilt={0} />
      <Mouth h={h} mood={p.mood} width={19} curve={3} />
      {/* scissors */}
      <g transform="translate(8 -24)">
      {poly('246,262 252,150 262,176 256,264', PAPER[0])}{poly('256,264 288,158 290,186 266,268', PAPER[2])}{poly('250,250 262,248 264,260 252,262', INK[2])}
      <g fill="none" stroke={INK[2]} strokeWidth="7"><polygon points="246,264 256,284 244,304 228,298 228,276" /><polygon points="262,264 282,274 284,298 266,304 256,286" /></g>
      </g>
      {poly('224,340 232,274 262,264 292,276 300,340', DEEP[1])}{poly('262,264 292,276 300,340 270,340', DEEP[2])}{fingers(230, 270, DEEP, 36, 0)}
    </>;
  } },

  suit: { bg: BG.night, draw: (p) => {
    const h = head(PALE, { w: 49, jaw: 36, chin: 17, top: 80, brow: 128, eye: 143, nose: 180, mouth: 200, bot: 234, neck: 22, noseW: 15 });
    return <>
      <Neck h={h} y={268} />
      <Torso h={h} t={GREY} l={56} r={272} y={262} />
      {poly('116,258 150,340 196,258', PAPER[0])}{poly('150,340 196,258 172,268 154,300', PAPER[1])}
      {poly('144,276 162,276 160,290 168,340 140,340 148,290', INK[2])}
      {poly('112,254 88,282 108,294 102,306 142,340', GREY[1])}{poly('200,254 226,282 206,296 212,308 164,340', GREY[2])}
      <Face h={h} />
      {poly('115,168 126,182 124,206 118,194', PALE[1])}{folds(h)}
      {/* hat */}
      {poly('106,92 100,132 110,122 114,96', GREY[2])}{poly('192,92 206,136 212,130 208,92', GREY[2])}
      {poly('100,90 112,36 140,26 158,34 182,24 206,38 216,88', INK[0])}{poly('182,24 206,38 216,88 178,88 172,40', INK[2])}{poly('140,26 158,34 182,24 172,40 178,88 134,89', INK[1])}
      {poly('99,76 217,74 219,90 97,92', GREY[2])}{poly('62,98 100,86 218,84 262,98 220,112 160,106 102,112', INK[1])}{poly('178,85 218,84 262,98 220,112 172,107', INK[2])}
      {poly('104,111 160,106 206,111 205,122 160,116 106,122', PALE[2])}
      <Eyes h={h} look={p.look} lid={0.5} size={0.9} gap={22} bags />
      <Brows h={h} mood={p.mood} tone={GREY[2]} thick={5} tilt={1} gap={22} />
      <Mouth h={h} mood={p.mood} width={15} curve={-2} full={2} />
      {/* papers */}
      {poly('22,278 118,262 132,340 32,340', PAPER[2])}{poly('14,268 112,258 122,340 22,340', PAPER[0])}
      {[282, 294, 306].map((y) => <g key={y}>{poly(`28,${y} 100,${y - 7} 100,${y - 3} 28,${y + 4}`, PAPER[2])}</g>)}{poly('78,322 106,319 108,331 80,334', SPOT)}
      {poly('126,284 148,292 162,340 126,340', PALE[1])}
      <g transform="translate(134 288) scale(-1 1)">{fingers(0, 0, PALE, 32, -4)}</g>
    </>;
  } },

  stranger: { bg: BG.deep, flip: true, draw: (p) => {
    // lit from below by the phone: cold paper light, everything else falls to ink
    const lit: Skin = ['#a9c0c1', '#5f787c', '#33464b', '#17191c'];
    const h = head(lit, { w: 52, jaw: 42, chin: 19, bot: 220, top: 70 });
    return <>
      {poly('160,8 104,24 70,76 62,160 82,232 40,262 16,340 306,340 288,262 244,232 256,150 240,70 212,24', INK[1])}
      {poly('160,8 104,24 70,76 62,160 82,232 40,262 16,340 70,340 96,250 90,150 108,76', INK[0])}{poly('212,24 240,70 256,150 244,232 288,262 306,340 240,340 226,244 226,140 206,64', INK[2])}
      {poly('156,42 108,72 90,150 100,240 158,268 222,242 228,140 206,66', '#0f1113')}
      <Neck h={h} />
      {poly('90,244 150,276 226,240 236,274 150,304 82,276', INK[2])}
      <Face h={h} ear={false} />
      {/* upper face in the hood's shadow */}
      {poly('102,108 116,66 188,66 213,108 213,124 156,115 98,130', '#0f1113')}
      <Eyes h={h} look={p.look} lid={0.35} />
      <Brows h={h} mood={p.mood} tone={INK[2]} thick={6} tilt={3} />
      <Mouth h={h} mood={p.mood} width={17} curve={1} />
      {poly('120,290 128,340 136,340 128,288', PAPER[2])}{poly('184,290 178,340 186,340 192,288', PAPER[2])}
      {/* phone */}
      {poly('112,256 184,250 194,340 120,340', GREY[2])}{poly('168,252 184,250 194,340 178,340', mix(GREY[2], INK[0], 0.5))}{poly('112,256 184,250 183,244 111,250', '#f3f4f0')}{poly('120,264 142,262 144,282 122,284', INK[2])}
      {poly('106,276 90,290 86,340 122,340', lit[2])}{fingers(104, 280, [lit[1], lit[2], INK[1], INK[2]], 32, -4)}
    </>;
  } },

  guru: { bg: BG.dusk, draw: (p) => {
    const h = head(PALE, { w: 53, jaw: 42, chin: 18, bot: 226, top: 58 });
    return <>
      {poly('186,46 192,18 218,10 238,28 228,54 204,62', BROWN[1])}{poly('218,10 238,28 228,54 214,36', BROWN[2])}{poly('186,46 192,18 218,10 210,34', BROWN[0])}
      <Neck h={h} />
      <Torso h={h} t={INK} l={42} r={284} />
      {poly('110,222 194,216 206,262 150,276 104,264', INK[0])}{poly('194,216 206,262 150,276 164,234', INK[2])}{poly('110,236 196,230 198,236 110,243', INK[1])}
      <Face h={h} />
      {/* beard to a point */}
      {poly('104,158 108,200 132,238 150,254 172,238 200,200 211,154 196,178 172,180 146,178 122,182', BROWN[0])}{poly('211,154 200,200 172,238 150,254 154,206 172,196 196,178', BROWN[1])}{poly('128,186 146,182 166,185 160,200 134,200', PALE[1])}
      {/* slicked back into a knot */}
      {poly('99,124 95,84 112,50 150,36 196,44 218,84 219,126 209,112 198,82 150,66 116,82 106,102', BROWN[1])}
      {poly('99,124 95,84 112,50 150,36 134,58 116,82 106,102', BROWN[0])}{poly('150,36 196,44 172,70 150,66', mix(BROWN[0], BROWN[1], 0.5))}{poly('196,44 218,84 219,126 209,112 198,82', BROWN[2])}
      <Eyes h={h} look={p.look} lid={0.5} />
      <Brows h={h} mood={p.mood} tone={BROWN[2]} thick={6} tilt={-4} lift={2} />
      <Mouth h={h} mood={p.mood} width={17} curve={4} />
      {/* headset mic */}
      {poly('206,142 212,142 210,176 170,204 166,200 204,172', INK[2])}{poly('154,196 170,194 173,205 157,208', INK[2])}
      {/* the gesture */}
      {poly('40,284 76,280 96,340 26,340', INK[0])}{poly('62,281 76,280 96,340 74,340', INK[2])}{poly('38,280 77,276 80,290 38,294', INK[1])}
      {poly('30,228 22,186 32,182 41,226', PALE[1])}{poly('40,226 37,172 48,170 51,226', PALE[0])}{poly('51,226 54,174 65,175 62,226', PALE[1])}{poly('62,226 71,188 81,190 73,228', PALE[0])}
      {poly('30,226 73,224 80,258 74,280 42,283 32,258', PALE[0])}{poly('74,244 94,220 102,228 82,264 74,272', PALE[1])}{poly('32,258 58,248 74,280 42,283', PALE[1])}
    </>;
  } },

  client: { bg: BG.sage, flip: true, draw: (p) => {
    const h = head(GOLD, { w: 52, jaw: 39, chin: 15, bot: 222, neck: 21 });
    return <>
      {/* high ponytail */}
      {poly('176,40 196,10 240,8 274,44 282,120 262,206 248,150 236,86 204,56', INK[1])}{poly('240,8 274,44 282,120 262,206 260,110 236,50', INK[2])}
      <Neck h={h} />
      <Torso h={h} t={PAPER} l={50} r={276} />
      {poly('118,254 150,330 190,254', GOLD[1])}{poly('150,330 190,254 168,262 146,290', GOLD[2])}
      {poly('114,248 86,262 74,290 104,296 150,340 150,326', PAPER[0])}{poly('194,248 224,262 238,290 206,296 150,340 150,326', PAPER[2])}
      <Face h={h} />
      {poly('150,40 112,50 94,92 98,134 108,104 150,76 194,98 208,134 218,130 218,86 196,46', INK[1])}{poly('150,40 112,50 94,92 98,134 108,104 150,76', INK[0])}{poly('196,46 218,86 218,130 208,134 194,98 180,60', INK[2])}{poly('180,36 200,46 194,62 176,48', OCHRE[0])}
      <Eyes h={h} look={p.look} lid={0.55} lash />
      <Brows h={h} mood={p.mood} tone={INK[2]} thick={5} tilt={5} cocked />
      <Mouth h={h} mood={p.mood} width={12} curve={-4} lip="#8f3f3a" full={5} />
      {poly('214,170 226,196 214,222 204,196', OCHRE[0])}{poly('214,170 226,196 214,222', OCHRE[2])}
    </>;
  } },

  cat: { bg: BG.sand, draw: (p) => {
    const px = p.look * 7;
    const c = p.mood === 'pleased' ? 4 : p.mood === 'worried' ? -4 : -2;
    const lid = p.mood === 'worried' ? -9 : p.mood === 'pleased' ? 3 : 0;
    const eye = (x: number, k: number) => <g transform={`translate(${x} 158) scale(${k} 1)`}>
      <g className="cast-blink">
        {poly('-24,-6 0,-14 24,-2 16,14 -12,16', '#cbb45e')}
        {poly(`${px - 5},-13 ${px + 5},-12 ${px + 6},2 ${px},15 ${px - 6},2`, INK[2])}
        {poly(`-28,-8 0,-20 28,-6 26,${lid} -26,${lid - 2}`, INK[1])}
      </g>
    </g>;
    return <>
      {poly('78,240 40,300 30,340 292,340 276,290 238,232', INK[1])}{poly('78,240 40,300 30,340 104,340 112,262', INK[0])}{poly('238,232 276,290 292,340 224,340 206,262', INK[2])}
      {poly('126,250 194,248 206,340 122,340', PAPER[1])}{poly('126,250 160,250 150,340 122,340', PAPER[0])}
      {/* ears */}
      {poly('72,128 60,30 128,84', INK[0])}{poly('80,104 72,52 112,84', PLUM[0])}{poly('186,82 252,24 248,130', INK[1])}{poly('202,84 240,48 236,104', PLUM[1])}{poly('252,24 248,130 238,96', INK[2])}
      {/* head */}
      {poly('72,122 104,80 158,70 214,78 250,120 258,176 226,232 160,252 96,234 60,180', INK[1])}{poly('72,122 104,80 158,70 140,140 84,182 60,180', INK[0])}{poly('250,120 258,176 226,232 160,252 196,206 226,172', INK[2])}
      {poly('104,80 126,76 130,110', INK[2])}{poly('142,72 166,70 154,116', INK[2])}{poly('186,74 208,78 180,112', INK[2])}
      {poly('154,128 140,186 110,204 118,232 160,244 200,230 206,202 176,186 166,128', PAPER[0])}{poly('166,128 176,186 206,202 200,230 160,244 158,190', PAPER[1])}
      {eye(106, 0.95)}{eye(206, 1)}
      {poly('144,184 172,184 158,198', PLUM[0])}{poly('172,184 158,198 158,184', PLUM[1])}
      {poly(`156,198 160,198 160,210 184,${214 - c} 184,${218 - c} 158,216 132,${219 - c} 132,${215 - c} 156,210`, INK[2])}
      {[196, 208].map((y, i) => <g key={y}>{poly(`108,${y} 34,${y - 10 + i * 16} 108,${y + 2.5}`, PAPER[0])}{poly(`210,${y} 288,${y - 12 + i * 16} 210,${y + 2.5}`, PAPER[0])}</g>)}
      {/* collar */}
      {poly('100,238 160,256 222,234 226,248 160,272 98,250', TEAL[1])}{poly('150,264 172,264 174,284 161,292 148,284', SPOT)}
    </>;
  } },

  model: { bg: BG.fog, draw: (p) => {
    const open = p.mood === 'worried' ? 34 : p.mood === 'pleased' ? 20 : 28;
    const x = 160 + p.look * 34;
    const k = Math.min(17, open - 5);
    return <>
      <circle cx="160" cy="212" r="152" fill={INK[2]} />
      <g className="cast-blink">
        {poly(`72,196 120,${196 - open} 200,${196 - open} 248,196 200,${196 + open} 120,${196 + open}`, PAPER[0])}
        {poly(`${x - k * 0.5},${196 - k} ${x + k * 0.5},${196 - k} ${x + k},196 ${x + k * 0.5},${196 + k} ${x - k * 0.5},${196 + k} ${x - k},196`, INK[2])}
      </g>
    </>;
  } },

  agent: { bg: BG.slate, draw: (p) => {
    const c = p.mood === 'pleased' ? 6 : p.mood === 'worried' ? -6 : 1;
    const b = p.mood === 'worried' ? 5 : 0;
    const up = p.mood === 'pleased' ? 6 : 0;
    const x = p.look * 6;
    return <>
      {poly('128,210 196,204 196,268 128,268', GREY[2])}{poly('128,210 162,208 162,268 128,268', GREY[1])}
      {/* boxy suit */}
      {poly('36,262 226,256 226,340 36,340', INK[0])}{poly('226,256 286,268 286,340 226,340', INK[2])}{poly('36,262 226,256 286,268 100,276', INK[1])}
      {poly('102,264 170,262 136,326', PAPER[0])}{poly('128,266 146,266 144,280 152,318 138,336 124,318 132,280', TEAL[1])}
      {/* head: a folded box */}
      {poly('72,74 206,62 206,214 72,220', PAPER[0])}{poly('206,62 256,82 256,204 206,214', PAPER[2])}{poly('72,74 206,62 256,82 118,92', PAPER[1])}
      {poly('72,220 72,190 206,184 206,214', PAPER[1])}{poly('256,124 272,120 272,164 256,166', INK[1])}
      <g className="cast-blink">{poly(`${100 + x},134 ${118 + x},133 ${118 + x},157 ${100 + x},158`, INK[2])}{poly(`${160 + x},131 ${178 + x},130 ${178 + x},154 ${160 + x},155`, INK[2])}</g>
      <g transform={`translate(0 ${-up})`}>{poly(`94,${118 + b} 122,${117 - b} 122,${122 - b} 94,${123 + b}`, INK[0])}{poly(`156,${115 - b} 184,${114 + b} 184,${119 + b} 156,${120 - b}`, INK[0])}</g>
      {poly(`110,${186 - c} 140,188 168,${184 - c} 168,${189 - c} 140,194 110,${191 - c}`, INK[2])}
      {/* badge */}
      {poly('176,284 218,283 218,316 176,317', PAPER[0])}{poly('176,284 218,283 218,291 176,292', SPOT)}{poly('182,298 194,298 194,311 182,311', INK[1])}{poly('199,300 213,300 213,303 199,303', GREY[1])}{poly('199,307 210,307 210,310 199,310', GREY[1])}
    </>;
  } },
};

const BLINK = `
.cast-blink{transform-box:fill-box;transform-origin:50% 60%;animation:cast-blink 5.2s linear infinite}
@keyframes cast-blink{0%,95%,100%{transform:scaleY(1)}97%,98%{transform:scaleY(.08)}}
@media (prefers-reduced-motion:reduce){.cast-blink{animation:none}}`;

/** bust: no backdrop and always facing left, for people who stand in the scene. */
export function Portrait({ id, look = 0, mood = 'neutral', bust = false }: { id: CastId; look?: number; mood?: Mood; bust?: boolean }) {
  const { bg, flip, draw } = CHARACTERS[id];
  const l = Math.max(-1, Math.min(1, look)), turned = flip && !bust;
  return (
    <svg viewBox="0 0 320 340" preserveAspectRatio={bust ? 'xMidYMax meet' : 'xMidYMid slice'} width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: bust ? 'visible' : undefined }}>
      <style>{BLINK}</style>
      {!bust && <rect width="320" height="340" fill={bg} />}
      <g transform={turned ? 'translate(320 0) scale(-1 1)' : undefined}>{draw({ look: turned ? -l : l, mood })}</g>
    </svg>
  );
}
