import type { ReactNode } from 'react';
import type { CharacterClassId } from '../types/game';
import type { Mood } from './Cast';

/**
 * The player characters, for the first screen. Same light as Cast.tsx (from the left, flat tones),
 * but drawn with curves and bigger eyes, because this is where somebody decides to like them.
 * No backdrop. The face is one builder; hair, clothes and small disasters are what tells them apart.
 */

const X = 156; // middle of every face
const f = (fill: string, d: string, o?: number) => <path fill={fill} d={d} opacity={o} />;
const l = (stroke: string, w: number, d: string, o?: number) => <path fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" d={d} opacity={o} />;

interface Skin { base: string; lit: string; shade: string; deep: string; line: string; blush: string; lip: string }
const WARM: Skin = { base: '#ccab90', lit: '#dabea3', shade: '#b18c74', deep: '#8e6c5b', line: '#4f3933', blush: '#c38b78', lip: '#a0655f' };
const BROWN: Skin = { base: '#8b6a53', lit: '#a47d5f', shade: '#715342', deep: '#573f32', line: '#30221d', blush: '#9e6957', lip: '#6a4740' };
const PALE: Skin = { base: '#ddc9b6', lit: '#ead7c8', shade: '#c4a594', deep: '#a18071', line: '#52403c', blush: '#d09d90', lip: '#ad7d75' };
const TAN: Skin = { base: '#c4906a', lit: '#d9a981', shade: '#a06f50', deep: '#7c5139', line: '#3d261d', blush: '#bb7458', lip: '#96584a' };
const OLIVE: Skin = { base: '#d8b594', lit: '#e8ccb0', shade: '#b68e70', deep: '#8f6a52', line: '#443029', blush: '#c98a73', lip: '#a35f56' };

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
        {f('#dfddd4', shape)}
        <g clipPath={`url(#${clip})`}>
          <g transform={flip ? undefined : 'scale(-1 1)'}>
            <circle cx={flip ? -2 : 1} cy="-1" r="9.500" fill={p.iris} />
            <circle cx={flip ? -2 : 1} cy="-1" r="5" fill="#1f1f1f" />
            <circle cx={flip ? -5 : -2} cy="-4.500" r="2.800" fill="#d3d7d2" />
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
    return <>{f(s.line, d)}{f('#dfddd4', `M${x - 14} ${y - 2.5}Q${x} ${y + 3} ${x + 15} ${y - 4}Q${x + 13} ${y + 4} ${x} ${y + 5}T${x - 14} ${y - 2.5}Z`)}{f(s.lip, `M${x - 8} ${y + 11}Q${x} ${y + 6} ${x + 9} ${y + 10}Q${x + 4} ${y + 14} ${x} ${y + 14}T${x - 8} ${y + 11}Z`)}{l(s.shade, 2.6, `M${x - 6} ${y + 20}Q${x} ${y + 22} ${x + 7} ${y + 20}`)}</>;
  }
  const c = mood === 'worried' ? -6 : mood === 'pleased' ? 8 : 2; // how far the corners are up
  return <>
    {f(s.lip, `M${x - 13} ${y}Q${x - 5} ${y - 6} ${x} ${y - 3}Q${x + 6} ${y - 6} ${x + 14} ${y}Q${x + 6} ${y + 10} ${x} ${y + 10}T${x - 13} ${y}Z`, id === 'wc' ? 1 : 0.55)}
    {l(s.line, 3.2, `M${x - 17} ${y - c}Q${x} ${y + c * 0.7 + 1} ${x + 19} ${y - c - (mood === 'worried' ? 0 : 3)}`)}
  </>;
}

/* ---------- the players: six people you have already met ---------- */
const HEROES: Record<CharacterClassId, (mood: Mood) => ReactNode> = {
  /** Tie, lanyard, coffee. Slept in March. */
  white_collar: (mood) => {
    const H = '#4d4038', HL = '#6a5a4e', HD = '#352c27', G = '#a3a19a', SH = '#d3dade', SM = '#b3bec4', SD = '#8a979f';
    return <>
      {f(HD, 'M94 134C86 74 116 44 160 44C206 44 230 76 220 136L212 168H102Z')}
      <Neck s={WARM} />
      {f(SM, 'M8 340C12 292 40 272 84 262L128 250Q156 286 190 250L236 262C282 272 308 294 312 340Z')}{f(SH, 'M8 340C12 292 40 272 84 262L112 254Q92 296 92 340Z')}{f(SD, 'M312 340C308 294 282 272 236 262L214 256Q242 296 242 340Z')}
      {f(WARM.shade, 'M132 250Q156 262 184 250L158 290Z')}
      {/* tie, given up at lunch */}
      <g transform="rotate(5 158 290)">{f('#a34a50', 'M143 282H173L168 301H148Z')}{f('#8a3c44', 'M148 301H168L180 344H138Z')}{f('#6c2d36', 'M161 301H168L180 344H166Z')}{l('#c07a78', 4, 'M147 322L168 308M150 338L174 322')}</g>
      {f('#e2e5e3', 'M126 244L104 260Q110 288 130 302L152 280Q134 268 126 244Z')}{f('#bcc6ca', 'M190 244L212 260Q206 288 186 302L162 280Q182 268 190 244Z')}
      {/* lanyard */}
      {l('#4d7d7a', 7, 'M102 260Q94 288 80 310')}{l('#3b6361', 7, 'M118 292Q104 304 84 312')}{f('#dcdfda', 'M52 306h50q4 0 4 4v30H48v-30q0-4 4-4Z')}{f('#a8604c', 'M52 306h50q4 0 4 4v7H48v-7q0-4 4-4Z')}<circle cx="65" cy="330" r="6.500" fill={WARM.base} />{l('#8e9a9e', 3, 'M78 327H96M78 334H91')}
      <Face id="wc" s={WARM} mood={mood} iris="#5d6f63" brow={HD} browW={8} open={0.62} bags age>
        {f('#6d6058', 'M100 172Q108 208 130 226Q156 242 184 226Q206 208 215 172Q222 214 188 236Q156 254 124 236Q92 214 100 172Z', 0.2)}{f('#6d6058', 'M134 192Q156 180 180 191L176 197Q156 188 138 198Z', 0.22)}
      </Face>
      {/* a sensible side parting, one strand has resigned */}
      {f(H, 'M97 138C84 78 116 42 162 42C208 42 232 80 217 138L210 116Q206 98 192 92C164 98 138 92 122 78Q104 98 102 118Z')}
      {f(HL, 'M122 78C124 60 146 48 176 46C206 50 220 68 222 88C200 60 160 58 122 78Z')}{f(G, 'M97 138Q93 118 98 104L104 110 102 122ZM217 138Q221 118 217 104L211 110 210 122Z')}
      {l(HD, 3, 'M122 78Q146 92 184 90')}{l(H, 5, 'M150 46Q148 26 162 20')}{l(H, 4, 'M160 46Q166 32 176 32')}
      {/* the coffee holds him up, not the other way round */}
      <g>{l('#d3d7d2', 4, 'M250 246Q242 236 250 226T250 206', 0.5)}{l('#d3d7d2', 4, 'M270 248Q262 238 270 228T270 212', 0.35)}
        {f('#d9d6c9', 'M230 268H292L284 340H238Z')}{f('#b5b2a6', 'M268 268H292L284 340H264Z')}{f('#75594a', 'M232 286H290L287 316H235Z')}{f('#5d463b', 'M267 286H290L287 316H265Z')}{f('#3c4144', 'M226 256H296Q299 256 299 260V270H223V260Q223 256 226 256Z')}
        {f(WARM.base, 'M218 298Q214 286 226 286H256Q264 288 262 296L260 334Q258 340 250 340H224Z')}{l(WARM.shade, 2.6, 'M224 300H260M224 313H260M225 326H258')}</g>
    </>;
  },

  /** Backpack, headphones, three essays due and none of them started. */
  student: (mood) => {
    const C = '#b06f4a', CL = '#cb8e66', CD = '#824c35', HO = '#5f7c9b', HL = '#7f9ab4', HD = '#435a74', B = '#9a8a4e', BD = '#74683b';
    const curl = (c: string, list: number[][]) => list.map(([x, y, r]) => <circle key={`${x}.${y}`} cx={x} cy={y} r={r} fill={c} />);
    return <>
      {/* the backpack, heavier than the degree */}
      {f(BD, 'M50 236Q44 214 70 212H250Q276 214 270 236L282 340H38Z')}{f(B, 'M50 236Q44 214 70 212H104Q90 270 92 340H38Z')}
      {curl(CD, [[232, 74, 32], [250, 114, 30], [240, 150, 24], [204, 46, 30]])}
      {curl(C, [[80, 76, 32], [62, 116, 30], [72, 152, 24], [116, 44, 32], [160, 32, 32], [200, 48, 28], [228, 82, 26], [234, 122, 24]])}
      {f(C, 'M84 70H214V150H84Z')}
      {l(CL, 7, 'M44 128Q32 112 46 98')}{l(CL, 7, 'M58 88Q50 66 68 54')}{l(CL, 7, 'M96 34Q106 18 124 20')}{l(CL, 7, 'M144 12Q156 5 168 8')}
      {f(HD, 'M92 224Q54 240 52 278Q156 312 264 276Q258 238 220 222Z')}
      <Neck s={BROWN} />
      {f(HO, 'M16 340C20 296 48 278 90 266Q156 318 226 266C268 278 298 298 302 340Z')}{f(HL, 'M16 340C20 296 48 278 90 266Q98 274 108 280Q86 304 86 340Z')}{f(HD, 'M302 340C298 298 268 278 226 266Q218 274 208 280Q236 306 236 340Z')}
      {l('#d3d7d2', 6, 'M136 300Q132 318 136 336')}{l('#d3d7d2', 6, 'M178 300Q184 314 180 328')}
      {/* straps */}
      {f(B, 'M76 262L104 262Q92 300 96 340H62Q60 300 76 262Z')}{f(BD, 'M210 262L240 262Q256 300 254 340H220Q222 300 210 262Z')}{f('#d3d7d2', 'M66 308h30v9H66ZM222 308h32v9h-32Z', 0.75)}
      <circle cx="80" cy="288" r="9" fill="#a8604c" />{l('#d3d7d2', 2.5, 'M76 290Q80 294 84 290M77 285v1M83 285v1')}
      <Face id="st" s={BROWN} mood={mood} iris="#5b3a26" brow={CD} browW={8} open={1} size={1.1}>
        {[[-42, 168], [-34, 172], [-39, 176], [36, 168], [43, 173], [34, 176]].map(([x, y]) => <circle key={`${x}.${y}`} cx={X + x} cy={y} r="1.800" fill={BROWN.deep} />)}
      </Face>
      {curl(C, [[106, 88, 20], [132, 78, 21], [162, 74, 22], [192, 80, 21], [213, 98, 17]])}{l(CL, 6, 'M92 86Q92 74 104 72')}{l(CL, 6, 'M118 70Q124 60 136 62')}{l(CL, 6, 'M150 62Q158 54 170 58')}
      {l(CD, 3, 'M118 100Q130 104 136 94')}{l(CD, 3, 'M150 96Q164 100 170 88')}{l(CD, 3, 'M186 100Q198 102 202 92')}{l(CD, 3, 'M96 50Q106 40 118 46')}{l(CD, 3, 'M152 28Q164 20 176 30')}
      <g transform="translate(212 134) rotate(-24)">{f('#c4a358', 'M0-5H54V5H0Z')}{f('#9c7f42', 'M0 1H54V5H0Z')}{f('#c08584', 'M54-5H64Q67 0 64 5H54Z')}{f('#2f3336', 'M0-5-12 0 0 5Z')}</g>
      {l('#34383f', 13, 'M92 254Q156 310 222 254')}{l('#5a616b', 4, 'M100 256Q156 302 212 256')}
      <g transform="rotate(12 86 242)"><rect x="66" y="212" width="40" height="58" rx="17" fill="#34383f" /><rect x="60" y="217" width="26" height="48" rx="12" fill="#a8604c" /></g>
      <g transform="rotate(-12 228 242)"><rect x="208" y="212" width="40" height="58" rx="17" fill="#34383f" /><rect x="228" y="217" width="26" height="48" rx="12" fill="#85483a" /></g>
    </>;
  },

  /** Hood up, headset on, blinds down. */
  neet: (mood) => {
    const H = '#6b5a45', HL = '#8a765b', HD = '#483b2d', K = '#4c5148', KL = '#666c60', KD = '#343831';
    return <>
      {/* hood */}
      {f(KD, 'M60 262C34 160 52 34 156 30C264 34 282 160 256 262Z')}{f(K, 'M60 262C34 160 52 34 156 30Q100 60 84 130Q76 200 92 262Z')}{f(KL, 'M58 190C46 110 74 44 140 32Q90 66 72 126Q64 160 64 196Z')}
      {f('#23261f', 'M84 250C70 170 76 62 158 58C240 62 244 170 230 250Z')}
      <Neck s={PALE} />
      {f(K, 'M-4 340C0 284 36 262 84 246Q156 312 232 246C284 262 316 286 320 340Z')}{f(KL, 'M-4 340C0 284 36 262 84 246Q90 254 98 262Q68 296 70 340Z')}{f(KD, 'M320 340C316 286 284 262 232 246Q226 254 218 262Q250 296 250 340Z')}
      {/* the stain has a name by now */}
      {f('#a8743a', 'M206 300q14-6 20 6t-4 16q-6 8-14 1t-10-10 8-13Z', 0.75)}<circle cx="232" cy="330" r="4" fill="#a8743a" opacity=".7" />
      {l('#c3c6bb', 5, 'M134 296Q130 316 134 336')}{l('#c3c6bb', 5, 'M182 296Q188 310 184 324')}
      {/* long hair that has seen no shower */}
      {f(HD, 'M98 100Q84 160 92 214L112 204 106 130ZM216 100Q232 160 222 216L204 204 210 130Z')}
      <Face id="ne" s={PALE} mood={mood} iris="#5d6b86" brow={HD} browW={8} open={0.7} bags size={1.04}>
        {/* a beard, in places */}
        {f(H, 'M102 176Q108 206 128 222Q156 244 186 222Q206 206 213 176Q214 214 186 234Q156 250 126 234Q98 214 102 176Z', 0.62)}{f(H, 'M136 194Q146 186 155 190Q166 186 178 194Q166 192 156 194Q146 192 136 194Z', 0.55)}{l(HD, 2, 'M142 222v8M152 226v9M162 226v9M172 222v8', 0.55)}
      </Face>
      {f(H, 'M94 150C82 96 108 66 156 64C206 66 230 96 219 150Q214 122 200 104Q196 118 186 126Q184 110 176 100Q166 118 146 124Q148 110 144 100Q128 124 108 124Q98 134 94 150Z')}{f(HL, 'M100 116Q104 78 146 68Q122 84 118 116Q108 120 100 116Z')}{l(HD, 3, 'M144 100Q148 86 158 78')}{l(HD, 3, 'M176 100Q180 88 190 84')}
      {/* glasses with the screen in them */}
      {[X - 29, X + 29].map((x) => <g key={x}><rect x={x - 25} y="130" width="50" height="38" rx="9" fill="#93c7d3" opacity=".2" />{f('#cfe6e6', `M${x - 19} 136h20l-11 26h-9Z`, 0.42)}<rect x={x - 25} y="130" width="50" height="38" rx="9" fill="none" stroke="#2a2d2f" strokeWidth="6" /></g>)}
      {l('#2a2d2f', 6, `M${X - 5} 144Q${X} 140 ${X + 5} 144`)}{f('#d9d6c9', `M${X - 7} 137h14v11h-14Z`)}
      {/* headset over the hood */}
      {l('#2a2d2f', 13, 'M66 150C62 20 252 20 248 150')}{l('#5a616b', 4, 'M78 96C96 38 170 28 206 52')}
      <rect x="48" y="126" width="34" height="62" rx="15" fill="#2a2d2f" /><rect x="44" y="136" width="20" height="42" rx="9" fill="#5f8f86" /><rect x="232" y="126" width="34" height="62" rx="15" fill="#2a2d2f" /><rect x="250" y="136" width="20" height="42" rx="9" fill="#456a64" />
      {l('#2a2d2f', 5, 'M64 184Q70 226 112 216')}<rect x="106" y="208" width="24" height="13" rx="6.500" fill="#2a2d2f" />
      {/* dinner */}
      <g transform="rotate(-9 60 300)">{f('#a8604c', 'M24 268H104L100 344H28Z')}{f('#85483a', 'M78 268H104L100 344H80Z')}{f('#d9d6c9', 'M24 262l8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6 8 6 8-6v12H24Z')}<circle cx="62" cy="306" r="17" fill="#c4a358" />{l('#8a6c30', 3, 'M52 304q10-9 20 0M54 313q8 5 16 0')}</g>
    </>;
  },

  /** Three weeks ago he was a genius. He still talks like one. */
  bro: (mood) => {
    const H = '#3a302a', HL = '#5d4d42', V = '#3d4750', VL = '#566370', VD = '#2a3138', SH = '#a9bccb', SD = '#7b91a3', GO = '#c2a45c', GD = '#8f7638', T = TAN;
    return <>
      {f('#241e1a', 'M96 138C88 82 114 50 158 48C204 50 226 82 218 138L210 160H104Z')}
      <Neck s={T} />
      {f(SH, 'M6 340C10 290 40 270 86 260L126 250Q156 330 192 250L234 260C282 270 310 292 314 340Z')}{f(SD, 'M314 340C310 292 282 270 234 260L212 254Q252 296 252 340Z')}
      {f(T.base, 'M130 250Q156 266 188 250L160 326Z')}{f(T.shade, 'M160 258Q176 256 188 250L160 326Z')}
      {/* the vest. Of course there is a vest */}
      {f(V, 'M62 268L100 254Q106 304 148 340H54Q50 300 62 268Z')}{f(VL, 'M62 268L82 260Q76 300 84 340H54Q50 300 62 268Z')}{f(VD, 'M256 266L216 254Q212 304 172 340H266Q268 300 256 266Z')}
      {l(VL, 2.5, 'M60 292H116M56 314H128')}{l('#1e2429', 2.5, 'M204 292H260M190 314H264')}
      {f('#cddae2', 'M124 242L100 254Q106 292 134 312L152 292Q130 268 124 242Z')}{f('#93a7b6', 'M192 242L216 254Q210 292 184 312L168 292Q188 268 192 242Z')}
      {l(GD, 7, 'M124 264Q158 322 192 264')}{l(GO, 5, 'M124 262Q158 318 192 262')}<circle cx="158" cy="298" r="14" fill={GO} /><circle cx="158" cy="298" r="14" fill="none" stroke={GD} strokeWidth="3" />{l(GD, 3.5, 'M153 290V306M153 291H160Q165 294 160 298H153M160 298Q166 302 160 306H153')}
      <Face id="br" s={T} mood={mood === 'neutral' ? 'pleased' : mood} iris="#54422f" brow="#2b2420" browW={9} open={0.85} cocked>
        {/* jaw, sharpened */}
        {f(T.shade, 'M100 178Q106 206 126 222L118 200ZM214 178Q208 206 188 222L196 200Z', 0.6)}
      </Face>
      {/* hair by the liter of gel */}
      {f(H, 'M95 134C84 74 114 34 166 34C214 38 232 80 218 134Q216 108 204 96C172 84 134 84 108 98Q98 110 95 134Z')}{f(HL, 'M106 92C112 60 138 44 170 42C142 54 126 70 122 88ZM136 84C140 64 158 50 186 48C168 58 156 70 154 83ZM168 84C172 70 184 60 202 58C192 66 186 76 186 88Z')}
      {/* sunglasses, indoors */}
      {f('#1f2326', 'M98 134H214V146Q212 172 186 172Q164 172 160 148H152Q148 172 126 172Q100 172 98 146Z')}{f('#6f8b98', 'M104 140H146Q144 166 126 166Q106 166 104 146Z')}{f('#556d7a', 'M166 140H208V146Q206 166 186 166Q168 166 166 140Z')}{f('#c3d5da', 'M108 142H124L112 160Q105 154 108 142ZM172 142H186L175 160Q168 152 172 142Z', 0.6)}{f('#c2a45c', 'M98 132H214V138H98Z')}
      {/* never off the phone */}
      {f('#dfe2dd', 'M216 158q9-3 10 6t-5 11l3 18q-3 5-7 1l-3-22q-4-8 2-14Z')}
      {/* he is live */}
      <g>{l('#2a2d2f', 9, 'M300 344V292L270 270')}<g transform="rotate(-34 252 254)"><rect x="232" y="228" width="38" height="58" rx="18" fill="#2f3438" /><rect x="237" y="233" width="12" height="46" rx="6" fill="#5a646b" /><rect x="230" y="258" width="42" height="7" rx="3" fill={GO} /></g></g>
    </>;
  },

  /** Paid in exposure since 2014. Something has now been trained on it. */
  artist: (mood) => {
    const H = '#2b2c33', HL = '#4a4d59', HD = '#1c1d22', R = '#8f4247', RL = '#ab5d5e', RD = '#672d34', A = '#7c7059', AD = '#5b5242', ST = '#d8d9d0', SB = '#3e4a5a', M = OLIVE;
    return <>
      {/* bob */}
      {f(HD, 'M88 112Q70 176 84 220Q104 230 116 214V120H204V214Q216 230 234 218Q246 176 226 110Z')}{f(H, 'M88 112Q70 176 84 220Q100 228 110 218Q98 170 108 116Z')}
      <Neck s={M} />
      {/* stripes, because naturally */}
      {f(ST, 'M20 340C24 294 50 276 92 264Q156 302 224 264C268 276 294 298 298 340Z')}{f('#adb0aa', 'M298 340C294 298 268 276 224 264L206 270Q236 300 236 340Z')}
      {l(SB, 9, 'M50 288Q156 334 268 288')}{l(SB, 9, 'M32 310Q156 356 286 310')}{l(SB, 9, 'M24 332Q60 344 90 348M230 348Q266 342 296 332')}
      {/* apron with the last ten years on it */}
      {f(A, 'M104 302Q156 318 212 302L220 344H96Z')}{f(AD, 'M178 311Q198 308 212 302L220 344H182Z')}{l(A, 9, 'M108 304Q98 284 100 266')}{l(AD, 9, 'M208 304Q220 284 214 266')}
      <circle cx="126" cy="326" r="6" fill="#6f9298" /><circle cx="138" cy="334" r="3.500" fill="#c2a45c" /><circle cx="190" cy="324" r="5" fill="#a8604c" />
      {/* scarf */}
      {f(R, 'M106 246Q156 282 206 244L214 262Q158 304 98 266Z')}{f(RD, 'M172 268Q194 262 206 244L214 262Q196 278 176 284Z')}{f(RD, 'M118 272L142 280L134 320L112 312Z')}{f(R, 'M112 270L130 276L120 314L102 306Z')}
      <Face id="ar" s={M} mood={mood} iris="#4a3a2c" brow={HD} browW={6} open={0.95} lash size={1.08}>
        {f('#6f9298', 'M194 178q12-6 16 2t-8 11-14-4 6-9Z', 0.9)}{l('#6f9298', 4, 'M206 192q2 7 0 10', 0.8)}<circle cx="176" cy="184" r="2" fill={M.deep} />
      </Face>
      {/* fringe, cut at home */}
      {f(H, 'M94 150C84 96 112 70 158 70C206 70 230 98 220 150Q218 134 212 122L198 126 196 118 178 124 176 116 156 123 153 116 134 124 131 117 112 125Q100 132 94 150Z')}{f(HL, 'M104 112Q112 86 146 80Q124 92 120 114Z')}{l(HD, 2.5, 'M134 122V104M156 121V100M178 122V104')}
      {/* the beret */}
      {f(R, 'M78 92C60 58 104 18 172 22C240 24 266 62 244 88C232 100 218 92 206 92Q152 78 102 98Q86 104 78 92Z')}{f(RL, 'M78 92C60 58 104 18 172 22C122 32 96 58 98 98Q84 102 78 92Z')}{f(RD, 'M102 98Q152 78 206 92Q218 92 230 94L222 104Q156 88 98 110Z')}{l(RD, 7, 'M172 24Q170 12 178 6')}
      <circle cx="93" cy="196" r="7" fill="#c2a45c" /><circle cx="220" cy="196" r="7" fill="#8f7638" />
      {/* brushes, armed */}
      <g transform="rotate(14 262 290)">{f('#a58a5c', 'M256 262H265V350H255Z')}{f('#aab2b4', 'M254 240H267V264H254Z')}{f('#6f9298', 'M253 242Q250 222 261 206Q271 222 268 242Z')}</g><g transform="rotate(-6 236 300)">{f('#7f6a48', 'M246 276H253V350H245Z')}{f('#8e9699', 'M244 258H255V278H244Z')}{f('#c2a45c', 'M243 260Q242 244 249 234Q257 244 256 260Z')}</g>
    </>;
  },
  /** The cap was never returned. The computer was never understood. */
  retiree: (mood) => {
    const G = '#c9cac4', GD = '#9fa29d', C = '#7d5f4a', CL = '#94755b', CD = '#5c4435', N = '#33485d', NL = '#466079', ND = '#202f3e';
    return <>
      {f(GD, 'M92 128Q84 176 100 196L112 190 110 128ZM222 128Q230 176 214 196L204 190 204 128Z')}
      <Neck s={PALE} />
      {/* a cardigan, one button out */}
      {f(C, 'M10 340C12 292 44 274 92 262Q156 300 224 262C272 274 306 294 308 340Z')}{f(CL, 'M10 340C12 292 44 274 92 262L112 272Q82 300 82 340Z')}{f(CD, 'M308 340C306 294 272 274 224 262L206 272Q236 300 238 340Z')}
      {f('#d3dade', 'M120 250L156 300 194 250 206 262 158 340 108 262Z')}{f('#a8604c', 'M147 292H168L176 340H138Z')}{l('#c9b05c', 4, 'M142 316L172 304M139 334L175 320')}
      {l(CD, 5, 'M108 262L150 340M206 262L164 340')}<circle cx="128" cy="318" r="5" fill="#c9b05c" /><circle cx="184" cy="326" r="5" fill="#c9b05c" />
      {f('#d8d1bb', 'M226 296H270V330H226Z')}{f('#b9b29b', 'M226 296 248 314 270 296Z')}{f('#a8604c', 'M259 300h7v8h-7Z')}
      <Face id="rt" s={PALE} mood={mood} iris="#6f8f9e" brow={G} browW={12} open={0.72} bags age>
        {l(PALE.shade, 2.4, `M${X - 26} 104Q${X} 98 ${X + 28} 104M${X - 20} 94Q${X} 89 ${X + 22} 94`)}
        {/* reading glasses, down where they work */}
        <g fill="none" stroke="#5a4a38" strokeWidth="4"><rect x="108" y="147" width="40" height="25" rx="10" /><rect x="164" y="147" width="40" height="25" rx="10" /><path d="M148 157Q156 151 164 157M204 156L216 148" /></g>
        {f(G, `M${X - 32} 200Q${X - 22} 180 ${X} 184 ${X + 22} 180 ${X + 34} 200 ${X + 18} 199 ${X} 193 ${X - 17} 199 ${X - 32} 200Z`)}{f(GD, `M${X} 186Q${X + 22} 181 ${X + 34} 200 ${X + 18} 199 ${X} 193Z`)}
      </Face>
      {/* the cap */}
      {f(N, 'M90 112C80 58 112 34 158 34C206 34 236 60 226 112Q158 88 90 112Z')}{f(NL, 'M90 112C80 58 112 34 150 34C120 50 110 74 112 104Z')}{f(ND, 'M88 114Q158 84 228 114L230 126Q158 98 86 126Z')}{f(ND, 'M96 122Q158 96 220 122Q206 140 158 137T96 122Z')}{l(NL, 3, 'M106 124Q158 106 200 120')}
      {f('#c2a45c', 'M144 60H172V76Q172 86 158 90 144 86 144 76Z')}{l('#8a6d30', 2.6, 'M149 67L158 75 167 67')}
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
