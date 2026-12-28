import type { ReactNode } from 'react';
import type { CharacterClassId } from '../types/game';
import type { Mood } from './Cast';

/**
 * The three player characters, for the first screen. Same light as Cast.tsx (from the left, flat tones),
 * but drawn with curves and bigger eyes, because this is where somebody decides to like them.
 * No backdrop. The face is one builder; hair, clothes and small disasters are what tells them apart.
 */

const X = 156; // middle of every face
const f = (fill: string, d: string, o?: number) => <path fill={fill} d={d} opacity={o} />;
const l = (stroke: string, w: number, d: string, o?: number) => <path fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" d={d} opacity={o} />;

interface Skin { base: string; lit: string; shade: string; deep: string; line: string; blush: string; lip: string }
const WARM: Skin = { base: '#eab68c', lit: '#f7cda6', shade: '#cf9069', deep: '#a9694a', line: '#5a2f24', blush: '#e58a6c', lip: '#bd5a50' };
const BROWN: Skin = { base: '#a8693f', lit: '#c2814f', shade: '#874e2e', deep: '#66371f', line: '#33170e', blush: '#c2603f', lip: '#7d3b2e' };
const PALE: Skin = { base: '#f6d9c0', lit: '#ffeada', shade: '#dfae93', deep: '#b98169', line: '#5b3830', blush: '#f0a08c', lip: '#c9786c' };

/* ---------- the face ---------- */
interface Look { id: string; s: Skin; mood: Mood; iris: string; brow: string; browW?: number; /** 0 shut .. 1 wide */ open: number; lash?: boolean; bags?: boolean; size?: number; cocked?: boolean; age?: boolean }

const Neck = ({ s }: { s: Skin }) => <>
  {f(s.base, `M${X - 25} 196V262Q${X} 288 ${X + 30} 262V196Z`)}
  {f(s.deep, `M${X - 25} 212Q${X + 4} 246 ${X + 30} 214V262Q${X + 16} 276 ${X + 6} 277Q${X - 8} 248 ${X - 25} 232Z`, 0.75)}
</>;

const Ear = ({ s }: { s: Skin }) => <>
  {f(s.shade, `M${X + 55} 138q14-10 18 3t-7 27q-7 9-14 2Z`)}
  {l(s.deep, 2.5, `M${X + 61} 146q6-3 6 3t-6 12`)}
</>;

function Eye({ x, flip, p }: { x: number; flip?: boolean; p: Look }) {
  const { s, mood, size = 1 } = p;
  const o = Math.max(0.3, p.open + (mood === 'pleased' ? 0.06 : mood === 'worried' ? 0.1 : 0)), top = -13 * o, low = mood === 'pleased' ? 6 : 9;
  const shape = `M-17 2Q-11 ${top} 2 ${top - 1}Q13 ${top} 17 0Q9 ${low} -2 ${low}Q-12 ${low - 1} -17 2Z`, clip = `${p.id}-${flip ? 'r' : 'l'}`;
  return (
    <g transform={`translate(${x} 150) scale(${(flip ? 1 : -1) * size} ${size})`}>
      {p.bags && l(s.shade, 2.6, `M-13 ${low + 6}Q0 ${low + 12} 13 ${low + 4}`, 0.7)}
      <g className="cast-blink">
        <clipPath id={clip}><path d={shape} /></clipPath>
        {f('#fdfaf4', shape)}
        <g clipPath={`url(#${clip})`}>
          <g transform={flip ? undefined : 'scale(-1 1)'}>
            <circle cx={flip ? -2 : 1} cy="-1" r="9.500" fill={p.iris} />
            <circle cx={flip ? -2 : 1} cy="-1" r="5" fill="#15100f" />
            <circle cx={flip ? -5 : -2} cy="-4.500" r="2.800" fill="#fff" />
          </g>
          {f(s.line, `M-18 -16H18V${top + 1}Q0 ${top + 1.5} -18 ${top + 5}Z`, 0.22)}
        </g>
        {l(s.line, 4.2, `M-17 2Q-11 ${top} 2 ${top - 1}Q13 ${top} 17 0${p.lash ? 'l5-5' : ''}`)}
      </g>
      {o < 0.75 && l(s.deep, 2.2, `M-13 ${top - 6}Q1 ${top - 11} 14 ${top - 5}`, 0.7)}
    </g>
  );
}

function Brow({ x, flip, p }: { x: number; flip?: boolean; p: Look }) {
  const w = p.browW ?? 7, up = p.mood === 'pleased' ? 4 : p.mood === 'worried' ? 2 : 0, sad = p.mood === 'worried' ? 7 : 0, hop = p.cocked && flip && p.mood !== 'worried' ? 7 : 0;
  const y = 126 - up - hop;
  return <g transform={`translate(${x} ${y}) scale(${flip ? 1 : -1} 1)`}>{f(p.brow, `M-18 ${3 - sad}Q-3 ${-7 - hop / 2} 19 ${4 + sad / 2}Q2 ${w - 6} -17 ${3 + w - sad}Q-20 ${6 - sad} -18 ${3 - sad}Z`)}</g>;
}

function Face(p: Look & { children?: ReactNode }) {
  const { s, mood } = p;
  return <>
    <Ear s={s} />
    {f(s.base, `M${X - 59} 122C${X - 61} 168 ${X - 50} 196 ${X - 27} 217Q${X - 8} 233 ${X + 2} 233T${X + 32} 217C${X + 55} 195 ${X + 63} 168 ${X + 61} 122C${X + 58} 66 ${X - 56} 66 ${X - 59} 122Z`)}
    {f(s.lit, `M${X - 59} 122C${X - 60} 158 ${X - 53} 184 ${X - 38} 205Q${X - 47} 172 ${X - 40} 148Q${X - 44} 116 ${X - 30} 88Q${X - 58} 96 ${X - 59} 122Z`)}
    {f(s.shade, `M${X + 61} 122C${X + 63} 168 ${X + 55} 195 ${X + 32} 217Q${X + 14} 233 ${X + 2} 233Q${X + 34} 206 ${X + 42} 176Q${X + 53} 146 ${X + 44} 92Q${X + 60} 102 ${X + 61} 122Z`)}
    <ellipse cx={X - 37} cy="177" rx="12" ry="7.500" fill={s.blush} opacity=".42" /><ellipse cx={X + 35} cy="177" rx="12" ry="7.500" fill={s.blush} opacity=".42" />
    {p.age && <>{l(s.shade, 2.6, `M${X - 20} 180Q${X - 27} 189 ${X - 27} 197`)}{l(s.shade, 2.6, `M${X + 18} 180Q${X + 27} 189 ${X + 26} 197`)}</>}
    {/* nose: a lit bridge and one shadow */}
    {f(s.lit, `M${X - 5} 136Q${X - 9} 160 ${X - 12} 172Q${X - 6} 178 ${X - 1} 175Q${X + 2} 156 ${X + 1} 136Z`)}
    {f(s.shade, `M${X + 1} 146Q${X + 5} 164 ${X + 12} 172Q${X + 11} 180 ${X} 181Q${X - 10} 181 ${X - 12} 174Q${X - 4} 178 ${X} 172Z`)}
    {l(s.deep, 2.6, `M${X - 7} 179Q${X} 183 ${X + 8} 178.500`)}
    <Eye x={X - 28} p={p} /><Eye x={X + 28} flip p={p} />
    <Brow x={X - 28} p={p} /><Brow x={X + 28} flip p={p} />
    {p.children}
    <Mouth s={s} mood={mood} id={p.id} />
  </>;
}

function Mouth({ s, mood, id }: { s: Skin; mood: Mood; id: string }) {
  const x = X, y = 202;
  if (mood === 'pleased' && id !== 'wc') {
    const d = `M${x - 18} ${y - 4}Q${x} ${y + 3} ${x + 19} ${y - 6}Q${x + 14} ${y + 14} ${x} ${y + 14}T${x - 18} ${y - 4}Z`;
    return <>{f(s.line, d)}{f('#fdfaf4', `M${x - 14} ${y - 2.5}Q${x} ${y + 3} ${x + 15} ${y - 4}Q${x + 13} ${y + 4} ${x} ${y + 5}T${x - 14} ${y - 2.5}Z`)}{f(s.lip, `M${x - 8} ${y + 11}Q${x} ${y + 6} ${x + 9} ${y + 10}Q${x + 4} ${y + 14} ${x} ${y + 14}T${x - 8} ${y + 11}Z`)}{l(s.shade, 2.6, `M${x - 6} ${y + 20}Q${x} ${y + 22} ${x + 7} ${y + 20}`)}</>;
  }
  const c = mood === 'worried' ? -6 : mood === 'pleased' ? 8 : 2; // how far the corners are up
  return <>
    {f(s.lip, `M${x - 13} ${y}Q${x - 5} ${y - 6} ${x} ${y - 3}Q${x + 6} ${y - 6} ${x + 14} ${y}Q${x + 6} ${y + 10} ${x} ${y + 10}T${x - 13} ${y}Z`, id === 'wc' ? 1 : 0.55)}
    {l(s.line, 3.2, `M${x - 17} ${y - c}Q${x} ${y + c * 0.7 + 1} ${x + 19} ${y - c - (mood === 'worried' ? 0 : 3)}`)}
  </>;
}

/* ---------- the players ---------- */
const HEROES: Record<CharacterClassId, (mood: Mood) => ReactNode> = {
  /** Forty tabs, one bun, held up by a pencil since 8 a.m. */
  white_collar: (mood) => {
    const H = '#2d3350', HL = '#46507a', HD = '#1d2138', SH = '#dcebf5', SM = '#b4cfe2', SD = '#86a8c4';
    return <>
      {/* bun and pencil */}
      {f(H, 'M176 62C160 30 184 2 214 6C246 2 264 30 252 54C250 80 214 92 192 80Z')}{f(HL, 'M184 50C178 26 196 12 214 14C200 22 194 36 198 52Z')}{f(HD, 'M252 54C250 80 214 92 192 80C222 78 238 58 238 30C250 34 256 44 252 54Z')}
      {l(H, 5, 'M246 22Q262 14 268 18')}{l(H, 5, 'M250 68Q266 74 270 88')}
      {/* the pencil goes in one side and out the other */}
      <g transform="translate(8 4) rotate(-24 214 44)">{f('#ffc53d', 'M160 40H262V50H160Z')}{f('#e09a1c', 'M160 46H262V50H160Z')}{f('#ff8c9b', 'M262 39h11q3 0 3 3v6q0 3-3 3h-11Z')}{f('#c9d0dd', 'M255 39h8v12h-8Z')}{f('#f7d9b0', 'M160 40L144 45 160 50Z')}{f(HD, 'M150 43 144 45 150 47Z')}</g>
      {f(H, 'M196 26Q222 20 236 44Q232 66 206 68Q190 48 196 26Z')}{l(HL, 3, 'M202 60Q222 52 224 30')}
      {/* hair behind */}
      {f(HD, 'M92 128C82 60 122 40 160 42C206 40 230 70 224 132C226 168 222 190 214 206L200 150H106L98 196C90 176 92 150 92 128Z')}
      <Neck s={WARM} />
      {/* shirt */}
      {f(SM, 'M18 340C22 296 44 276 84 266L128 252Q156 286 190 252L236 266C276 276 298 298 302 340Z')}{f(SH, 'M18 340C22 296 44 276 84 266L112 256Q96 296 98 340Z')}{f(SD, 'M302 340C298 298 276 276 236 266L214 259Q238 296 236 340Z')}
      {f(WARM.shade, 'M130 250Q156 262 184 250L158 292Z')}
      {/* tie at half mast */}
      {f('#e0475b', 'M142 284H172L167 302H148Z')}{f('#c73549', 'M148 302H167L182 340H136Z')}{f('#a3263b', 'M160 302H167L182 340H165Z')}{l('#f07a88', 4, 'M147 326L166 312')}
      {/* collar, open */}
      {f('#fff', 'M126 246L104 262Q110 288 128 300L152 280Q134 268 126 246Z')}{f('#cfe0ec', 'M190 246L212 262Q206 288 188 300L162 280Q182 268 190 246Z')}
      {/* lanyard */}
      {l('#0f8f83', 7, 'M124 296Q112 306 96 312')}{l('#19b5a5', 7, 'M100 262Q96 290 90 312')}{f('#fff', 'M68 306h46q4 0 4 4v30H64v-30q0-4 4-4Z')}{f('#ff6b4a', 'M68 306h46q4 0 4 4v7H64v-7q0-4 4-4Z')}<circle cx="80" cy="330" r="6.500" fill={WARM.base} />{l('#9fb4c2', 3, 'M93 327H110M93 334H106')}
      <Face id="wc" s={WARM} mood={mood} iris="#3f8f84" brow={HD} browW={7} open={0.72} lash bags cocked age>
        {f('#ffcf4a', `M${X + 62} 172a5 5 0 1 0 .1 0Z`)}
      </Face>
      {/* hair in front: swept to one side, with the streak she earned */}
      {f(H, 'M96 132C84 70 122 38 160 40C208 38 232 76 220 130C216 108 204 92 184 84C160 106 118 98 104 110C98 116 96 124 96 132Z')}
      {f(HL, 'M100 104C102 68 128 48 156 46C134 58 120 78 116 100Q106 104 100 112Z')}{f(HD, 'M184 84C204 92 216 108 220 130C228 90 212 56 184 46C200 60 200 74 184 84Z')}
      {f('#f3f5f8', 'M150 41C128 50 114 72 112 102Q128 98 142 97C138 74 150 54 172 42Q160 39 150 41Z')}{f('#c9d0dd', 'M172 42C150 54 138 74 142 97Q148 97 153 96C150 76 160 56 180 45Z')}
      {l(H, 5, 'M98 124Q88 156 96 186')}{l(H, 4, 'M219 126Q228 158 217 184')}
    </>;
  },

  /** Three essays due, none of them started. */
  student: (mood) => {
    const C = '#f2762e', CL = '#ffa04f', CD = '#c94f1c', HO = '#3b82e0', HL = '#64a6f5', HD = '#2560b3';
    const curl = (c: string, list: number[][]) => list.map(([x, y, r]) => <circle key={`${x}.${y}`} cx={x} cy={y} r={r} fill={c} />);
    return <>
      {/* hair behind */}
      {curl(CD, [[232, 74, 32], [250, 114, 30], [244, 154, 28], [222, 184, 22], [204, 46, 30]])}
      {curl(C, [[80, 76, 32], [62, 116, 30], [68, 156, 28], [90, 184, 22], [116, 44, 32], [160, 32, 32], [200, 48, 28], [228, 82, 26], [234, 124, 24]])}
      {f(C, 'M84 70H214V160H84Z')}
      {l(CL, 7, 'M44 128Q32 112 46 98')}{l(CL, 7, 'M58 88Q50 66 68 54')}{l(CL, 7, 'M96 34Q106 18 124 20')}{l(CL, 7, 'M50 170Q42 158 48 148')}{l(CL, 7, 'M144 12Q156 5 168 8')}
      {/* hood */}
      {f(HD, 'M92 224Q54 240 52 278Q156 312 264 276Q258 238 220 222Z')}
      <Neck s={BROWN} />
      {f(HO, 'M16 340C20 296 48 278 90 266Q156 318 226 266C268 278 298 298 302 340Z')}{f(HL, 'M16 340C20 296 48 278 90 266Q98 274 108 280Q86 304 86 340Z')}{f(HD, 'M302 340C298 298 268 278 226 266Q218 274 208 280Q236 306 236 340Z')}
      {l('#fff', 6, 'M130 300Q126 318 130 336')}{l('#fff', 6, 'M182 300Q188 314 184 328')}
      <Face id="st" s={BROWN} mood={mood} iris="#6b3a1c" brow={CD} browW={8} open={1} size={1.1}>
        {[[-42, 168], [-34, 172], [-39, 176], [36, 168], [43, 173], [34, 176]].map(([x, y]) => <circle key={`${x}.${y}`} cx={X + x} cy={y} r="1.800" fill={BROWN.deep} />)}
      </Face>
      {/* fringe */}
      {curl(C, [[106, 88, 20], [132, 78, 21], [162, 74, 22], [192, 80, 21], [213, 98, 17]])}{l(CL, 6, 'M92 86Q92 74 104 72')}{l(CL, 6, 'M118 70Q124 60 136 62')}{l(CL, 6, 'M150 62Q158 54 170 58')}
      {l(CD, 3, 'M118 100Q130 104 136 94')}{l(CD, 3, 'M150 96Q164 100 170 88')}{l(CD, 3, 'M186 100Q198 102 202 92')}{l(CD, 3, 'M96 50Q106 40 118 46')}{l(CD, 3, 'M152 28Q164 20 176 30')}{l(CD, 3, 'M56 124Q62 136 74 132')}
      {/* pen behind the ear */}
      <g transform="translate(212 134) rotate(-24)">{f('#fff', 'M0-5H52V5H0Z')}{f('#d5dde6', 'M0 1H52V5H0Z')}{f('#ff4f5e', 'M46-6H76Q80 0 76 6H46Z')}{f('#2b3040', 'M0-5-12 0 0 5Z')}</g>
      {/* headphones, off duty */}
      {l('#2b3040', 13, 'M92 254Q156 310 222 254')}{l('#525b75', 4, 'M100 256Q156 302 212 256')}
      <g transform="rotate(12 86 242)"><rect x="66" y="212" width="40" height="58" rx="17" fill="#2b3040" /><rect x="60" y="217" width="26" height="48" rx="12" fill="#ffd84d" /><rect x="65" y="224" width="9" height="30" rx="4.500" fill="#fff" opacity=".65" /></g>
      <g transform="rotate(-12 228 242)"><rect x="208" y="212" width="40" height="58" rx="17" fill="#2b3040" /><rect x="228" y="217" width="26" height="48" rx="12" fill="#e8b41f" /></g>
    </>;
  },

  /** His majesty of the ground floor and below. */
  neet: (mood) => {
    const B = '#f5cf5b', BL = '#ffe78f', BD = '#d09a2c', R = '#8d3bb5', RL = '#b05cd8', RD = '#642487', FUR = '#fffaf0', FD = '#d9d3e2';
    return <>
      {/* the blanket, worn as intended */}
      {f(R, 'M-8 340C-4 270 40 216 98 204H214C276 216 322 270 328 340Z')}{f(RL, 'M-8 340C-4 270 40 216 98 204Q58 262 56 340Z')}{f(RD, 'M328 340C322 270 276 216 214 204Q262 262 262 340Z')}
      {/* hair behind */}
      {f(BD, 'M92 136C78 96 96 60 156 58C216 58 238 96 222 140L210 178H104Z')}
      <Neck s={PALE} />
      {f('#2c2f45', 'M96 340 112 262Q156 296 202 262L222 340Z')}{f('#40445f', 'M96 340 112 262Q120 270 128 274L122 340Z')}{l('#5ce6ff', 5, 'M146 316h8v8h8v-8h8')}
      <Face id="ne" s={PALE} mood={mood} iris="#5876c9" brow={BD} browW={7} open={0.82} bags size={1.04}>
        {[[-22, 208], [-15, 216], [-6, 221], [5, 222], [15, 218], [23, 210], [-26, 200], [27, 201]].map(([x, y]) => <circle key={x} cx={X + x} cy={y} r="1.300" fill={PALE.deep} opacity=".45" />)}
      </Face>
      {/* a crown, if you squint: it slept badly */}
      {f(B, 'M92 142C82 122 78 108 84 92C70 90 60 80 54 66C68 72 78 70 84 66C80 48 84 32 74 16C96 22 110 34 118 46C124 28 138 14 158 6C154 22 160 34 168 42C180 26 198 18 220 20C208 32 208 44 212 54C228 50 242 54 256 66C240 68 232 76 230 88C236 108 230 126 222 142C222 122 214 108 200 98C190 108 176 112 164 110C168 102 168 96 166 90C152 108 128 112 108 108C98 116 94 128 92 142Z')}
      {f(BL, 'M84 66C80 48 84 32 74 16C96 22 110 34 118 46C102 56 94 72 96 92C88 84 84 76 84 66ZM118 46C124 28 138 14 158 6C154 22 160 34 168 42C146 44 132 58 126 78C118 68 116 56 118 46Z')}
      {f(BD, 'M212 54C228 50 242 54 256 66C240 68 232 76 230 88C236 108 230 126 222 142C222 122 214 108 200 98C212 86 216 70 212 54Z')}{l(BD, 3, 'M166 90Q172 74 190 62')}{l(BD, 3, 'M108 108Q122 98 130 84')}
      {/* round glasses, a screen in each */}
      {[X - 29, X + 29].map((x) => <g key={x}><circle cx={x} cy="150" r="25" fill="#8fe9ff" opacity=".12" />{f('#fff', `M${x - 15} 137L${x - 5} 131 ${x - 15} 153 ${x - 20} 150Z`, 0.6)}{f('#fff', `M${x} 130L${x + 5} 130 ${x - 11} 163 ${x - 14} 160Z`, 0.28)}<circle cx={x} cy="150" r="25" fill="none" stroke="#2c2f45" strokeWidth="6" /></g>)}
      {l('#2c2f45', 6, `M${X - 5} 147Q${X} 142 ${X + 5} 147`)}{l('#2c2f45', 6, `M${X + 54} 146L${X + 64} 142`)}
      {/* fleece as ermine */}
      {f(FUR, 'M100 200C70 206 52 226 56 250C48 268 60 290 78 298C88 316 112 318 126 306Q146 300 148 290C126 276 110 250 108 226Q108 210 100 200Z')}{f(FD, 'M214 200C246 206 264 226 260 250C268 268 256 290 238 298C228 316 204 318 188 306Q168 300 164 290C188 276 204 250 206 226Q206 210 214 200Z')}
      {['M76 226q8-2 6 14q-10-2-6-14Z', 'M70 260q9-1 6 15q-10-3-6-15Z', 'M94 252q8 0 7 15q-10-3-7-15Z', 'M98 288q9-1 6 14q-10-2-6-14Z', 'M236 226q8 2 3 14q-9-4-3-14Z', 'M246 262q8 2 2 15q-9-5-2-15Z', 'M218 254q8 1 4 15q-10-4-4-15Z', 'M214 288q9 1 3 14q-9-3-3-14Z'].map((d) => <g key={d}>{f('#2c2f45', d)}</g>)}
      {/* chip clip, worn as a brooch */}
      <rect x="126" y="284" width="60" height="17" rx="5" fill="#ff5a4a" /><rect x="126" y="294" width="60" height="7" rx="3.500" fill="#c93a2e" /><rect x="146" y="273" width="20" height="14" rx="4" fill="#ff8a72" />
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
