import type { ReactNode } from 'react';
import type { CharacterClassId } from '../types/game';
import type { Mood } from './Cast';

/**
 * The three player characters. Drawn with the same knife as Cast.tsx (helpers copied from there):
 * light from the left, head turned slightly left, no backdrop. Wrap in `.rim` for the warm and cool edges.
 */

/* ---------- palette ---------- */
type Tones = readonly [light: string, mid: string, dark: string];
type Skin = readonly [light: string, mid: string, dark: string, deep: string];
const SPOT = '#c43d2b';
const INK: Tones = ['#363c42', '#25292d', '#17191c'];
const PAPER: Tones = ['#e9ebe7', '#c8cdc8', '#9ea6a2'];
const TEAL: Tones = ['#4d7780', '#385c65', '#28444c'];
const OCHRE: Tones = ['#c39a52', '#a07a39', '#775927'];
const GREY: Tones = ['#b9bebb', '#8f9694', '#686f6f'];
const BROWN: Tones = ['#6e4f3c', '#50382b', '#37261e'];
const OLIVE: Skin = ['#d0a37d', '#af805d', '#855a41', '#5b392a'];
const UMBER: Skin = ['#a9754f', '#875739', '#633d29', '#41271b'];
/** Indoors since spring. */
const INDOOR: Skin = ['#ecd2b4', '#cfa987', '#a17a5d', '#6d4b39'];
const SHIRT: Tones = ['#c6d5dc', '#9db2bd', '#70858f'];
const DENIM: Tones = ['#5583a6', '#3c6485', '#294861'];
const RUST: Tones = ['#c06a3c', '#944826', '#672e19'];
const STRAW: Tones = ['#ead08a', '#c6a354', '#927236'];
const WINE: Tones = ['#8f4450', '#6d303c', '#4b202a'];

/* ---------- helpers ---------- */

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

/* ---------- the players ---------- */
const HEROES: Record<CharacterClassId, (mood: Mood) => ReactNode> = {
  white_collar: (mood) => {
    const h = head(OLIVE, { w: 54, jaw: 42, chin: 19, bot: 220, neck: 25 });
    return <>
      {/* twisted up at 8 a.m., escaping since lunch */}
      {poly('178,56 192,14 208,36 230,2 234,34 268,20 250,52 280,66 242,84 212,92', INK[1])}{poly('178,56 192,14 208,36 206,70', INK[0])}{poly('234,34 268,20 250,52 280,66 242,84 226,70', INK[2])}
      <Neck h={h} />
      <Torso h={h} t={SHIRT} l={40} r={284} />
      {poly('118,252 148,312 194,250', OLIVE[1])}{poly('148,312 194,250 170,260 146,290', OLIVE[2])}
      {/* lanyard */}
      {poly('86,260 96,256 116,314 106,316', TEAL[1])}{poly('208,252 218,257 116,320 108,312', TEAL[2])}
      {poly('88,312 132,310 134,340 88,340', PAPER[0])}{poly('88,312 132,310 132,318 88,320', SPOT)}{poly('95,325 110,325 110,340 95,340', OLIVE[1])}
      {/* tie at half mast, collar open */}
      {poly('110,246 122,248 154,280 144,290', WINE[0])}{poly('198,244 208,248 170,290 158,280', WINE[2])}
      {poly('138,276 174,274 167,298 146,299', WINE[0])}{poly('158,275 174,274 167,298 158,298', WINE[1])}{poly('146,299 167,298 184,340 138,340', WINE[0])}{poly('158,298 167,298 184,340 166,340', WINE[2])}
      {poly('112,240 90,258 112,294 132,272 118,250', PAPER[0])}{poly('202,238 222,256 196,294 178,270 194,248', PAPER[2])}
      <Face h={h} />
      {/* hair, one grey streak */}
      {poly('150,34 112,46 90,82 93,130 104,120 114,94 150,78 192,92 207,122 214,136 222,102 210,60 184,40', INK[1])}{poly('150,34 112,46 90,82 93,130 104,120 114,94 134,82', INK[0])}{poly('184,40 210,60 222,102 214,136 207,122 192,92 176,64', INK[2])}
      {poly('150,34 168,37 154,56 138,82 114,94 124,66', PAPER[0])}{poly('168,37 154,56 138,82 146,56', GREY[0])}
      {poly('93,118 104,114 100,150 104,186 94,160', INK[0])}{poly('214,126 222,120 226,164 218,196 218,160', INK[2])}
      {poly('194,40 212,34 240,68 232,86 214,80', OCHRE[0])}{poly('212,34 240,68 232,86 222,64', OCHRE[2])}
      {folds(h)}
      <Eyes h={h} look={-0.2} lid={0.4} bags lash />
      <Brows h={h} mood={mood} tone={INK[2]} thick={6} tilt={-1} cocked />
      <Mouth h={h} mood={mood} width={18} curve={2} lip="#8f4a40" full={5} />
    </>;
  },

  student: (mood) => {
    const h = head(UMBER, { w: 54, jaw: 41, chin: 18, bot: 218, neck: 24, top: 70 });
    return <>
      {/* no brush was involved */}
      {poly('150,6 116,20 88,6 78,38 40,36 54,70 20,88 48,112 30,144 64,154 78,184 108,176 206,176 232,186 242,158 276,150 258,120 294,98 262,78 276,44 236,44 226,12 190,24', RUST[1])}
      {poly('88,6 78,38 40,36 54,70 20,88 48,112 30,144 64,154 78,184 96,150 86,100 116,60 116,20', RUST[0])}{poly('226,12 236,44 276,44 262,78 294,98 258,120 276,150 242,158 232,186 216,150 226,100 204,52', RUST[2])}
      {/* hood */}
      {poly('92,214 54,250 74,290 224,290 270,248 222,210', DENIM[2])}
      <Neck h={h} />
      <Torso h={h} t={DENIM} l={42} r={282} y={262} />
      {poly('92,226 56,256 112,306 148,300 112,262', DENIM[0])}{poly('220,222 268,254 194,308 148,300 196,258', DENIM[2])}
      {poly('124,302 131,302 134,340 126,340', PAPER[0])}{poly('172,302 179,301 178,332 171,332', PAPER[1])}
      <Face h={h} />
      {/* fringe */}
      {poly('150,44 104,56 88,98 94,140 104,110 116,114 124,92 140,103 152,84 170,101 182,86 199,110 208,128 220,132 224,92 200,56', RUST[1])}{poly('150,44 104,56 88,98 94,140 104,110 116,114 124,92 136,72', RUST[0])}{poly('200,56 224,92 220,132 208,128 199,110 190,84', RUST[2])}
      <Eyes h={h} look={-0.5} lid={0} size={1.14} />
      <Brows h={h} mood={mood} tone={RUST[2]} thick={7} tilt={-4} lift={5} />
      <Mouth h={h} mood={mood} width={15} curve={-1} full={5} />
      {/* pen behind the ear */}
      <g transform="translate(26 -6)">{poly('182,150 184,141 262,108 266,118', PAPER[0])}{poly('182,150 266,118 264,113 183,146', PAPER[2])}{poly('240,117 262,108 274,106 276,114 266,118 244,127', SPOT)}{poly('182,150 184,141 172,150', INK[2])}</g>
      {/* headphones, off duty */}
      {poly('92,238 104,232 122,272 154,288 190,270 210,228 222,234 200,282 154,304 112,284', PAPER[1])}{poly('154,288 190,270 210,228 222,234 200,282 154,304', PAPER[2])}
      {poly('70,212 92,204 112,222 116,262 98,278 74,266', PAPER[0])}{poly('92,204 112,222 116,262 98,278 102,238', INK[1])}{poly('78,224 92,220 96,256 82,258', SPOT)}
      {poly('200,222 220,202 244,208 250,260 228,276 204,262', INK[1])}{poly('220,202 244,208 250,260 228,276 216,240', PAPER[2])}{poly('226,220 239,222 242,254 230,258', SPOT)}
    </>;
  },

  neet: (mood) => {
    const h = head(INDOOR, { w: 51, jaw: 38, chin: 17, bot: 224, neck: 21, noseW: 15 });
    return <>
      {/* the blanket, fully in office */}
      {poly('-14,340 4,268 44,216 88,184 216,180 268,212 308,266 332,340', WINE[1])}{poly('-14,340 4,268 44,216 88,184 72,260 60,340', WINE[0])}{poly('216,180 268,212 308,266 332,340 246,340 238,256', WINE[2])}
      <Neck h={h} />
      {poly('104,262 206,258 216,340 92,340', INK[1])}{poly('160,260 206,258 216,340 172,340', INK[2])}{poly('124,258 150,280 180,256', INDOOR[1])}
      <Face h={h} />
      {/* fleece lining as a royal collar */}
      {poly('88,184 58,212 56,264 88,322 146,312 154,292 116,254 102,214', PAPER[0])}{poly('88,184 102,214 116,254 154,292 146,312 104,262', PAPER[1])}
      {poly('216,180 250,208 254,262 218,322 156,312 150,292 190,252 204,212', PAPER[1])}{poly('216,180 250,208 254,262 218,322 214,256', PAPER[2])}
      {['72,220 80,214 78,232', '74,256 84,250 82,270', '96,288 106,282 106,302', '94,234 100,230 101,246', '226,212 234,216 226,230', '232,252 241,256 232,270', '204,286 212,282 206,302'].map((d) => <g key={d}>{poly(d, INK[1])}</g>)}
      {/* chip clip, worn as a brooch */}
      {poly('128,290 174,286 178,302 132,307', SPOT)}{poly('132,300 177,296 178,302 132,307', '#8d2a1f')}{poly('144,289 158,287 156,276 147,277', '#e0705d')}
      {/* bed hair, a crown of sorts */}
      {poly('94,132 84,92 50,62 88,58 80,14 120,40 146,4 166,38 206,8 206,48 256,36 226,82 222,136 210,122 202,94 180,108 162,84 142,106 126,86 106,110', STRAW[1])}
      {poly('94,132 84,92 50,62 88,58 80,14 120,40 146,4 142,60 126,86 106,110', STRAW[0])}{poly('206,8 206,48 256,36 226,82 222,136 210,122 202,94 188,60', STRAW[2])}
      <Eyes h={h} look={-0.2} lid={0.35} size={0.95} bags />
      <Brows h={h} mood={mood} tone={BROWN[1]} thick={6} tilt={1} lift={7} cocked />
      <Mouth h={h} mood={mood} width={15} curve={1} />
      {/* round glasses, one screen in each */}
      {[[124, 0.92], [179, 1]].map(([x, k]) => <g key={x} transform={`translate(${x} 139) scale(${k} 1)`}>
        <polygon points="-19,-14 -8,-21 8,-21 -14,14 -21,6 -22,-6" fill="#a9e3ea" opacity=".9" />
        <polygon points="14,-17 18,-13 -5,21 -10,20" fill="#a9e3ea" opacity=".7" />
        <polygon points="-9,-21 9,-21 20,-11 22,4 15,17 2,22 -13,18 -22,5 -20,-11" fill="none" stroke={INK[2]} strokeWidth="5" />
      </g>)}
      {poly('143,133 158,133 158,138 143,138', INK[2])}{poly('200,132 214,128 214,133 200,138', INK[2])}
    </>;
  },
};

const BLINK = `
.cast-blink{transform-box:fill-box;transform-origin:50% 60%;animation:cast-blink 5.2s linear infinite}
@keyframes cast-blink{0%,95%,100%{transform:scaleY(1)}97%,98%{transform:scaleY(.08)}}
@media (prefers-reduced-motion:reduce){.cast-blink{animation:none}}`;

export function Hero({ id, mood = 'neutral' }: { id: CharacterClassId; mood?: Mood }) {
  return (
    <svg viewBox="0 0 320 340" preserveAspectRatio="xMidYMax meet" width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: 'visible' }}>
      <style>{BLINK}</style>
      {HEROES[id](mood)}
    </svg>
  );
}
