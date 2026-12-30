import type { ReactNode } from 'react';
import type { CastId } from '../data/cast';
import { CLASSES } from '../data/classes';
import { roomUrl } from '../lib/art';
import type { SurvivalScore } from '../lib/leaderboard';
import type { EndingDef, GameState, ScoreGrade } from '../types/game';
import { Portrait } from './Cast';
import { money } from './ui';

const GRADE_STYLE: Record<ScoreGrade, { bg: string; fg: string; ring: string }> = {
  'S+': { bg: '#ffd447', fg: '#17110a', ring: '#ffd447' },
  S: { bg: '#8fe3f0', fg: '#081519', ring: '#8fe3f0' },
  A: { bg: '#8fd46a', fg: '#12181b', ring: '#8fd46a' },
  B: { bg: '#e4e5dc', fg: '#14191a', ring: '#c7cec9' },
  C: { bg: '#f0a04b', fg: '#17110a', ring: '#f0a04b' },
  D: { bg: '#ff6a4d', fg: '#1a0c07', ring: '#ff6a4d' },
};

const MOOD_BG: Record<string, string> = {
  silicon_ghost: 'linear-gradient(160deg, #1b1708 0%, #2c2410 48%, #0a0c10 100%)',
  last_dinosaur: 'linear-gradient(165deg, #13212c 0%, #1d3544 45%, #091015 100%)',
  slop_emperor: 'linear-gradient(160deg, #2b0f2f 0%, #4b1542 46%, #110815 100%)',
  aegean_tomato: 'linear-gradient(175deg, #1f6f99 0%, #15829c 46%, #083344 100%)',
  gpu_smuggler: 'linear-gradient(160deg, #161c2c 0%, #13384a 45%, #2a1808 100%)',
  certified_human: 'linear-gradient(165deg, #3c2912 0%, #5a3c16 42%, #13100b 100%)',
  last_natural: 'linear-gradient(170deg, #2a3b34 0%, #3d5244 45%, #121814 100%)',
  agi_pet: 'linear-gradient(165deg, #0b2430 0%, #114357 45%, #071015 100%)',
  canceled_ai: 'linear-gradient(165deg, #3a0d12 0%, #56161c 45%, #11090b 100%)',
  family_eviction: 'linear-gradient(165deg, #281b16 0%, #40271b 45%, #100c0b 100%)',
};

function EndingSceneArt({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'silicon_ghost':
      return (
        <g opacity="0.92">
          <g fill="#f5c542" opacity="0.18">
            <rect x="28" y="250" width="44" height="190" rx="4" />
            <rect x="86" y="190" width="52" height="250" rx="4" />
            <rect x="350" y="170" width="54" height="270" rx="4" />
            <rect x="416" y="220" width="42" height="220" rx="4" />
          </g>
          <path d="M24 315 L122 282 L195 294 L298 188 L382 140 L450 86" fill="none" stroke="#ffd447" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M424 88 L452 84 L446 112" fill="none" stroke="#ffd447" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="382" cy="140" r="8" fill="#fff4bd" />
          <circle cx="110" cy="116" r="5" fill="#ffd447" opacity="0.7" />
          <circle cx="164" cy="92" r="3" fill="#fff4bd" opacity="0.8" />
          <circle cx="326" cy="98" r="4" fill="#ffd447" opacity="0.75" />
        </g>
      );
    case 'last_dinosaur':
      return (
        <g>
          <polygon points="240,18 65,430 415,430" fill="#ffe299" opacity="0.14" />
          <circle cx="240" cy="24" r="18" fill="#ffe299" opacity="0.45" />
          <g fill="#73dce8" opacity="0.42">
            {[74, 128, 352, 406].map((x) => (
              <g key={x}>
                <circle cx={x} cy="214" r="12" />
                <rect x={x - 10} y="232" width="20" height="22" rx="6" />
                <circle cx={x} cy="284" r="12" />
                <rect x={x - 10} y="302" width="20" height="22" rx="6" />
              </g>
            ))}
          </g>
          <path d="M240 62 L249 82 L271 84 L254 98 L259 119 L240 107 L221 119 L226 98 L209 84 L231 82 Z" fill="#ffd447" opacity="0.85" />
        </g>
      );
    case 'slop_emperor':
      return (
        <g>
          <path d="M168 128 L184 72 L240 106 L296 72 L312 128 Z" fill="#ff5db1" stroke="#ffd447" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="184" cy="68" r="6" fill="#ffd447" />
          <circle cx="240" cy="62" r="7" fill="#ffd447" />
          <circle cx="296" cy="68" r="6" fill="#ffd447" />
          <g opacity="0.72">
            <rect x="44" y="160" width="76" height="52" rx="12" fill="#ff4fa3" />
            <polygon points="74,174 74,198 95,186" fill="#fff" />
            <rect x="364" y="190" width="76" height="52" rx="12" fill="#8fe3f0" />
            <polygon points="394,204 394,228 415,216" fill="#0b1115" />
            <path d="M72 280 C72 268 54 268 54 282 C54 294 72 304 72 304 C72 304 90 294 90 282 C90 268 72 268 72 280 Z" fill="#ff6a8e" />
            <path d="M402 120 C402 110 388 110 388 121 C388 131 402 140 402 140 C402 140 416 131 416 121 C416 110 402 110 402 120 Z" fill="#ffd447" />
          </g>
        </g>
      );
    case 'aegean_tomato':
      return (
        <g>
          <circle cx="384" cy="98" r="56" fill="#ffd978" opacity="0.9" />
          <path d="M0 300 Q120 268 240 298 T480 288 V480 H0 Z" fill="#1fa1b8" opacity="0.7" />
          <path d="M0 338 Q120 310 240 336 T480 326 V480 H0 Z" fill="#116982" opacity="0.85" />
          <g transform="translate(362 214) rotate(18)">
            <rect x="0" y="0" width="44" height="74" rx="8" fill="#12181b" stroke="#8fe3f0" strokeWidth="3" />
            <circle cx="22" cy="64" r="3" fill="#8fe3f0" />
            <circle cx="36" cy="8" r="7" fill="#ff5d5d" />
          </g>
          <g fill="#dff8ff" opacity="0.75">
            <circle cx="358" cy="186" r="5" />
            <circle cx="348" cy="166" r="3.5" />
            <circle cx="366" cy="150" r="2.5" />
          </g>
          <g transform="translate(76 232)">
            <circle cx="0" cy="0" r="30" fill="#e64532" />
            <circle cx="-8" cy="-10" r="7" fill="#ff9685" opacity="0.55" />
            <path d="M0 -28 L-8 -40 L2 -33 L12 -42 L6 -28" fill="#4f9e46" stroke="#2c6327" strokeWidth="2" />
          </g>
        </g>
      );
    case 'gpu_smuggler':
      return (
        <g>
          <g transform="translate(38 148)">
            <rect x="0" y="0" width="120" height="196" rx="12" fill="#172026" stroke="#62d9f0" strokeWidth="3" />
            {[56, 140].map((cy) => (
              <g key={cy} transform={`translate(60 ${cy})`}>
                <circle r="30" fill="#0b1115" stroke="#62d9f0" strokeWidth="3" />
                <path d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill="#62d9f0" opacity="0.82" />
              </g>
            ))}
          </g>
          <g transform="translate(326 148)">
            <rect x="0" y="0" width="120" height="196" rx="12" fill="#172026" stroke="#ffb454" strokeWidth="3" />
            {[56, 140].map((cy) => (
              <g key={cy} transform={`translate(60 ${cy})`}>
                <circle r="30" fill="#0b1115" stroke="#ffb454" strokeWidth="3" />
                <path d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" fill="#ffb454" opacity="0.82" />
              </g>
            ))}
          </g>
          <path d="M120 116 Q132 98 120 80 M144 122 Q156 102 144 84 M350 116 Q362 98 350 80 M374 122 Q386 102 374 84" fill="none" stroke="#ff9d5c" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
          <g fill="#8fd46a" opacity="0.72">
            <rect x="202" y="76" width="44" height="24" rx="4" transform="rotate(-14 224 88)" />
            <rect x="242" y="92" width="44" height="24" rx="4" transform="rotate(12 264 104)" />
          </g>
        </g>
      );
    case 'certified_human':
      return (
        <g>
          <circle cx="240" cy="212" r="158" fill="none" stroke="#f0b84e" strokeWidth="2.5" strokeDasharray="8 10" opacity="0.45" />
          <circle cx="240" cy="212" r="128" fill="#f0b84e" opacity="0.1" />
          <g transform="translate(362 94) rotate(12)">
            <circle cx="0" cy="0" r="46" fill="#d48c28" stroke="#ffe19e" strokeWidth="4" />
            <circle cx="0" cy="0" r="36" fill="none" stroke="#ffe19e" strokeWidth="1.5" strokeDasharray="4 4" />
            <text x="0" y="-4" textAnchor="middle" fill="#1b1206" fontSize="22" fontWeight="800" fontFamily="Saira, sans-serif">100%</text>
            <text x="0" y="16" textAnchor="middle" fill="#1b1206" fontSize="11" fontWeight="800" fontFamily="Archivo, sans-serif">REAL</text>
          </g>
          <g fill="none" stroke="#ffd88a" strokeWidth="3" strokeLinecap="round" opacity="0.5">
            <path d="M88 180 C88 150 120 150 120 180 C120 206 94 214 94 236" />
            <path d="M76 184 C76 138 132 138 132 184 C132 216 108 224 108 246" />
            <path d="M100 186 C100 164 110 164 110 186" />
          </g>
        </g>
      );
    case 'last_natural':
      return (
        <g>
          <rect x="64" y="76" width="128" height="148" rx="10" fill="#d8e8c8" opacity="0.28" stroke="#d8e8c8" strokeWidth="4" />
          <line x1="128" y1="76" x2="128" y2="224" stroke="#d8e8c8" strokeWidth="3" opacity="0.55" />
          <line x1="64" y1="150" x2="192" y2="150" stroke="#d8e8c8" strokeWidth="3" opacity="0.55" />
          <g transform="translate(360 220)">
            <ellipse cx="0" cy="0" rx="46" ry="18" fill="#f0efe6" />
            <path d="M-46 0 Q-42 46 0 46 Q42 46 46 0 Z" fill="#c9854a" />
            <path d="M-16 -24 Q-10 -42 -16 -56 M0 -28 Q6 -46 0 -62 M16 -24 Q22 -42 16 -56" fill="none" stroke="#f0efe6" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          </g>
          <g transform="translate(70 300)" stroke="#c3d4c7" strokeWidth="4" fill="none" opacity="0.6">
            <rect x="0" y="0" width="26" height="22" rx="4" />
            <line x1="7" y1="-12" x2="7" y2="0" />
            <line x1="19" y1="-12" x2="19" y2="0" />
            <path d="M13 22 Q13 54 52 54" />
          </g>
        </g>
      );
    case 'agi_pet':
      return (
        <g>
          <circle cx="240" cy="186" r="144" fill="none" stroke="#62d9f0" strokeWidth="4" opacity="0.55" />
          <circle cx="240" cy="186" r="102" fill="none" stroke="#62d9f0" strokeWidth="10" strokeDasharray="48 18" opacity="0.35" />
          <circle cx="240" cy="186" r="52" fill="#0b1820" stroke="#8fe3f0" strokeWidth="5" />
          <circle cx="240" cy="186" r="18" fill="#8fe3f0" />
          <g transform="translate(324 88)">
            <rect x="0" y="0" width="114" height="50" rx="14" fill="#f0f6f8" />
            <path d="M18 50 L10 66 L32 50 Z" fill="#f0f6f8" />
            <path d="M36 22 C36 16 26 16 26 24 C26 30 36 36 36 36 C36 36 46 30 46 24 C46 16 36 16 36 22 Z" fill="#ff5d7a" />
            <rect x="54" y="20" width="44" height="10" rx="5" fill="#18313d" opacity="0.7" />
          </g>
        </g>
      );
    case 'canceled_ai':
      return (
        <g>
          <g transform="translate(46 108)" opacity="0.65">
            <rect x="0" y="0" width="118" height="118" rx="8" fill="#1b0d10" stroke="#ff6a4d" strokeWidth="3" />
            {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
              <rect key={`${r}-${c}`} x={10 + c * 34} y={10 + r * 34} width="28" height="28" rx="3" fill={(r + c) % 2 === 0 ? '#ff6a4d' : '#4a1b20'} opacity={(r + c) % 2 === 0 ? 0.55 : 0.9} />
            )))}
          </g>
          <g transform="translate(320 120) rotate(-14)">
            <rect x="0" y="0" width="136" height="48" rx="6" fill="none" stroke="#ff4d4d" strokeWidth="5" />
            <text x="68" y="32" textAnchor="middle" fill="#ff6a4d" fontSize="21" fontWeight="800" fontFamily="Saira, sans-serif">FAKE</text>
          </g>
          <g fill="#ff6a4d" opacity="0.28">
            <rect x="0" y="270" width="480" height="5" />
            <rect x="0" y="294" width="320" height="4" />
            <rect x="190" y="320" width="290" height="6" />
          </g>
        </g>
      );
    case 'bankrupt_bro':
      return (
        <g>
          <path d="M24 102 L120 140 L188 118 L272 232 L348 266 L448 340" fill="none" stroke="#ff5252" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M416 340 L452 342 L442 308" fill="none" stroke="#ff5252" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="96" cy="186" r="40" fill="none" stroke="#ffd447" strokeWidth="6" strokeDasharray="36 14 28 22" opacity="0.65" />
        </g>
      );
    case 'bankrupt_student':
      return (
        <g>
          <g transform="translate(324 102) rotate(10)">
            <rect x="0" y="0" width="116" height="78" rx="10" fill="#2a1115" stroke="#ff6a4d" strokeWidth="4" />
            <text x="58" y="36" textAnchor="middle" fill="#ff6a4d" fontSize="22" fontWeight="800" fontFamily="Saira, sans-serif">$0.00</text>
            <text x="58" y="58" textAnchor="middle" fill="#ffb8a6" fontSize="12" fontWeight="800" fontFamily="Archivo, sans-serif">DECLINED</text>
          </g>
          <rect x="46" y="136" width="118" height="74" rx="10" fill="#23303a" stroke="#ff6a4d" strokeWidth="3" opacity="0.7" transform="rotate(-12 105 173)" />
        </g>
      );
    case 'bankrupt_neet':
      return (
        <g>
          <polygon points="330,0 480,0 380,380 260,380" fill="#ffe7a6" opacity="0.16" />
          <g transform="translate(56 184)">
            <rect x="0" y="42" width="112" height="34" rx="6" fill="#181f24" stroke="#6d7a82" strokeWidth="3" />
            <line x1="22" y1="42" x2="12" y2="0" stroke="#6d7a82" strokeWidth="5" strokeLinecap="round" />
            <line x1="90" y1="42" x2="100" y2="0" stroke="#6d7a82" strokeWidth="5" strokeLinecap="round" />
            {[24, 48, 72, 92].map((lx) => (
              <circle key={lx} cx={lx} cy="59" r="4" fill={lx === 24 ? '#ff4d4d' : '#2f3a40'} />
            ))}
          </g>
        </g>
      );
    case 'family_eviction':
      return (
        <g>
          <g transform="translate(46 218)">
            <rect x="0" y="46" width="96" height="76" rx="4" fill="#c49460" stroke="#5b3d20" strokeWidth="3" />
            <rect x="18" y="0" width="84" height="54" rx="4" fill="#d4a772" stroke="#5b3d20" strokeWidth="3" />
            <text x="60" y="32" textAnchor="middle" fill="#3c2612" fontSize="11" fontWeight="800" fontFamily="Archivo, sans-serif">CABLES</text>
          </g>
          <g transform="translate(344 134)">
            <rect x="0" y="0" width="104" height="74" rx="8" fill="#11161a" stroke="#5e6b73" strokeWidth="4" />
            <rect x="34" y="74" width="36" height="10" fill="#5e6b73" />
          </g>
        </g>
      );
    case 'bankrupt_artist':
      return (
        <g>
          <rect x="44" y="106" width="108" height="136" rx="4" fill="#2c2420" stroke="#e0c392" strokeWidth="5" />
          {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => (
            <rect key={`${r}-${c}`} x={54 + c * 29} y={116 + r * 29} width="26" height="26" fill={(r + c) % 2 ? '#62d9f0' : '#ff5db1'} opacity="0.45" />
          )))}
          <path d="M350 110 C390 150 370 210 420 250" fill="none" stroke="#ffd447" strokeWidth="14" strokeLinecap="round" opacity="0.55" />
        </g>
      );
    case 'bankrupt_retiree':
      return (
        <g>
          <g transform="translate(316 116) rotate(8)">
            <rect x="0" y="0" width="124" height="82" rx="8" fill="#f3ebd6" stroke="#b59449" strokeWidth="3" />
            <path d="M0 0 L62 46 L124 0" fill="none" stroke="#b59449" strokeWidth="3" />
            <path d="M44 18 L50 2 L62 12 L74 2 L80 18 Z" fill="#ffd447" />
          </g>
          <path d="M52 150 Q80 120 74 166 Q68 206 108 186 Q138 172 120 220" fill="none" stroke="#ff6a4d" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
        </g>
      );
    default:
      return (
        <g>
          <g transform="translate(310 116) rotate(14)">
            <rect x="0" y="0" width="136" height="52" rx="6" fill="#d6301f" />
            <text x="68" y="34" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800" fontFamily="Saira, sans-serif">SEIZED</text>
          </g>
          <rect x="46" y="196" width="84" height="106" rx="10" fill="none" stroke="#ff8f75" strokeWidth="4" strokeDasharray="8 8" opacity="0.6" />
        </g>
      );
  }
}

export function EndingPoster({
  s,
  e,
  lifeName,
  lost,
  score,
  grade,
  worth,
  guests,
}: {
  s: GameState;
  e: EndingDef;
  lifeName: string;
  lost: boolean;
  score: number;
  grade: ScoreGrade;
  worth: number;
  guests: CastId[];
}) {
  const job = CLASSES.find((c) => c.id === s.classId)!.name;
  const reachedQ = Math.min(18, s.qi + 1);
  const bg = MOOD_BG[e.id] ?? (lost
    ? 'linear-gradient(165deg, #321210 0%, #4b1a16 46%, #0d090a 100%)'
    : 'linear-gradient(165deg, #16242c 0%, #203744 48%, #0a1014 100%)');
  const gs = GRADE_STYLE[grade];

  return (
    <article
      className="relative flex aspect-[4/5] w-full min-w-0 max-w-full flex-col justify-between overflow-hidden rounded-[18px] text-[#f4f5f0] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
      aria-label="AI Age Survival Ending Poster"
      style={{ background: bg, animation: 'said .55s backwards' }}
    >
      {/* Subtle room backdrop */}
      <img
        src={roomUrl(s.classId!)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-20 mix-blend-luminosity blur-[2px]"
      />

      {/* Bespoke illustrated ending scene */}
      <svg
        viewBox="0 0 480 600"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <EndingSceneArt id={e.id} />
      </svg>

      {/* Top stamp & grade medal */}
      <div className="relative z-[3] flex items-start justify-between gap-3 p-4 md:p-6">
        <span className="rounded-full border border-[#ffffff2e] bg-[#090e12cc] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#f4f5f0] backdrop-blur-sm">
          {e.stamp}
        </span>
        <div
          className="num flex items-center gap-1.5 rounded-full px-3 py-1 shadow-lg"
          style={{ background: gs.bg, color: gs.fg }}
        >
          <span className="text-[15px] font-extrabold leading-none">{grade}</span>
          <span className="text-[12px] font-bold leading-none opacity-80">{score}</span>
        </div>
      </div>

      {/* Character bust centered in scene */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[18%] top-[12%] z-[2] flex items-end justify-center">
        <div className="h-full w-[82%] max-w-[380px]">
          <Portrait id={s.classId!} mood={lost ? 'worried' : 'pleased'} bust />
        </div>
      </div>

      {/* Bottom cinematic scrim & minimal caption */}
      <div className="relative z-[3] bg-[linear-gradient(180deg,rgba(8,12,16,0)_0%,rgba(8,12,16,0.88)_38%,rgba(8,12,16,0.98)_100%)] px-5 pb-5 pt-20 md:px-7 md:pb-6">
        <h1 className={`${lifeName.length > 26 ? 'text-[clamp(28px,7vw,42px)]' : 'text-[clamp(34px,8.2vw,52px)]'} !leading-[.9] [font-stretch:66%] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]`}>
          {lifeName}
        </h1>
        <p className="mt-1.5 text-[16px] font-extrabold text-(--glow) md:text-[18px]">{e.title}</p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="num flex flex-wrap items-center gap-1.5 text-[12px] font-bold">
            <span className="rounded-full bg-[#ffffff1c] px-2.5 py-1">Q{reachedQ}/18</span>
            <span className="rounded-full px-2.5 py-1" style={{ background: worth < 0 ? '#b3291a' : '#1f6e35', color: '#f5f6f0' }}>
              {money(worth)}
            </span>
            <span className="rounded-full bg-[#ffffff1c] px-2.5 py-1">{job}</span>
          </div>
          {guests.length > 0 && (
            <div className="flex -space-x-2" aria-hidden="true">
              {guests.slice(0, 5).map((id) => (
                <span key={id} className="size-8 overflow-hidden rounded-full border-2 border-[#0b1115] md:size-9">
                  <Portrait id={id} mood="pleased" />
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

const BREAKDOWN_META: { key: keyof SurvivalScore['breakdown']; label: string; max: number; color: string }[] = [
  { key: 'survival', label: 'Survival', max: 500, color: '#62d9f0' },
  { key: 'mind', label: 'Mind', max: 150, color: '#f0a04b' },
  { key: 'humanity', label: 'Humanity', max: 150, color: '#8fd46a' },
  { key: 'wealth', label: 'Wealth', max: 120, color: '#ffd447' },
  { key: 'bonds', label: 'Bonds', max: 80, color: '#ec7fa1' },
];

export function ScoreRing({ scored }: { scored: SurvivalScore }) {
  const r = 46;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.max(0, Math.min(1, scored.total / 1000)));
  const gs = GRADE_STYLE[scored.grade];

  return (
    <div className="grid grid-cols-[118px_1fr] items-center gap-4 rounded-[14px] border border-[#ffffff18] bg-(--field) p-4 sm:gap-5">
      <div className="relative grid size-[118px] place-items-center">
        <svg viewBox="0 0 112 112" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="56" cy="56" r={r} fill="none" stroke="#ffffff1c" strokeWidth="10" />
          <circle
            cx="56"
            cy="56"
            r={r}
            fill="none"
            stroke={gs.ring}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="num text-[28px] font-extrabold leading-none text-(--ink)">{scored.total}</span>
          <span
            className="num mt-1 rounded px-1.5 py-0.5 text-[11px] font-extrabold leading-none"
            style={{ background: gs.bg, color: gs.fg }}
          >
            {scored.grade}
          </span>
        </div>
      </div>

      <ul className="grid gap-2">
        {BREAKDOWN_META.map((b) => {
          const val = scored.breakdown[b.key];
          const pct = Math.max(0, Math.min(100, (val / b.max) * 100));
          return (
            <li key={b.key} className="grid grid-cols-[68px_1fr_42px] items-center gap-2 text-[12px]">
              <span className="font-bold text-(--soft)">{b.label}</span>
              <span className="h-2 overflow-hidden rounded-full bg-[#0a0f13]">
                <span className="block h-full rounded-full" style={{ width: `${pct}%`, background: b.color }} />
              </span>
              <span className="num text-right font-extrabold text-(--ink)">{val}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function WealthChart({
  history,
  finalWorth,
  startCash,
}: {
  history: GameState['history'];
  finalWorth: number;
  startCash: number;
}) {
  const pts = history.length >= 2
    ? history.map((h) => ({ label: `Q${h.qi + 1}`, val: h.netWorth }))
    : [
        { label: 'Start', val: Math.round(startCash) },
        { label: 'Now', val: Math.round(finalWorth) },
      ];

  const vals = pts.map((p) => p.val);
  const rawMin = Math.min(0, ...vals);
  const rawMax = Math.max(1000, ...vals);
  const span = Math.max(1, rawMax - rawMin);
  const W = 440, H = 148, padX = 16, padTop = 20, padBot = 24;
  const plotW = W - padX * 2, plotH = H - padTop - padBot;

  const X = (i: number) => padX + (pts.length === 1 ? plotW / 2 : (i / (pts.length - 1)) * plotW);
  const Y = (v: number) => padTop + (1 - (v - rawMin) / span) * plotH;

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(p.val).toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${X(pts.length - 1).toFixed(1)},${(padTop + plotH).toFixed(1)} L${X(0).toFixed(1)},${(padTop + plotH).toFixed(1)} Z`;
  const zeroY = Y(0);

  let peakIdx = 0;
  for (let i = 1; i < pts.length; i++) if (pts[i].val > pts[peakIdx].val) peakIdx = i;
  const positive = pts[pts.length - 1].val >= 0;
  const stroke = positive ? '#8fd46a' : '#ff6a4d';
  const fillId = positive ? 'wealth-fill-ok' : 'wealth-fill-bad';

  return (
    <div className="w-full">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-[12px] font-bold">
        <span className="num rounded-full px-2.5 py-0.5" style={{ background: positive ? '#1f6e35' : '#b3291a', color: '#f5f6f0' }}>
          End {money(pts[pts.length - 1].val)}
        </span>
        <span className="num rounded-full bg-(--field-2) px-2.5 py-0.5 text-(--ink)">
          Peak {money(pts[peakIdx].val)} ({pts[peakIdx].label})
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={`Net worth chart ending at ${money(pts[pts.length - 1].val)}`}>
        <defs>
          <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity="0.38" />
            <stop offset="100%" stopColor={stroke} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {rawMin < 0 && (
          <line x1={padX} y1={zeroY} x2={W - padX} y2={zeroY} stroke="#ffffff40" strokeWidth="1.5" strokeDasharray="5 5" />
        )}
        <path d={areaPath} fill={`url(#${fillId})`} />
        <path d={linePath} fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={X(0)} cy={Y(pts[0].val)} r="4" fill="#f0f1ec" />
        <circle cx={X(peakIdx)} cy={Y(pts[peakIdx].val)} r="4.5" fill="#ffd447" />
        <circle cx={X(pts.length - 1)} cy={Y(pts[pts.length - 1].val)} r="5.5" fill={stroke} stroke="#0b1115" strokeWidth="2" />
        <text x={padX} y={H - 6} fontSize="11" fill="var(--soft)" fontWeight="700">{pts[0].label}</text>
        <text x={W - padX} y={H - 6} fontSize="11" fill="var(--soft)" fontWeight="700" textAnchor="end">{pts[pts.length - 1].label}</text>
      </svg>
    </div>
  );
}
