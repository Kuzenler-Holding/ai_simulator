import type { CharacterClassId } from '../types/game';

interface Props { classId: CharacterClassId; sanity: number; gpus?: number; screen?: string[]; className?: string }

const LOOK = {
  white_collar: { top: '#26344a', shade: '#172132', hair: '#2b2130', skin: '#d99f7c', skinShade: '#8e5b57', seam: '#cfe2ff' },
  student: { top: '#a33c38', shade: '#64222c', hair: '#4b2c22', skin: '#e3ab86', skinShade: '#97635d', seam: '#ffd0a6' },
  neet: { top: '#3f3a63', shade: '#27233f', hair: '#17131f', skin: '#e2b59b', skinShade: '#94697a', seam: '#b9b0ff' },
} as const;

/** The player's pod: hover chair, floating screens and a face that keeps score of your sanity. */
export function Survivor({ classId, sanity, gpus = 0, screen, className = '' }: Props) {
  const c = LOOK[classId];
  const mood = sanity > 60 ? 'ok' : sanity > 30 ? 'tired' : 'broken';
  const cans = mood === 'ok' ? 1 : mood === 'tired' ? 3 : 5;
  const lines = screen ?? ['> hello', 'Certainly!'];
  return (
    <svg viewBox="0 0 520 480" className={className} role="img" aria-label={`Your character looks ${mood === 'ok' ? 'fine' : mood === 'tired' ? 'exhausted' : 'close to breaking'}`}>
      <defs>
        <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--accent)" stopOpacity=".5" /><stop offset="1" stopColor="var(--accent)" stopOpacity=".12" /></linearGradient>
        <linearGradient id="deck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b4659" /><stop offset="1" stopColor="#0c111b" /></linearGradient>
        <clipPath id="bust"><path d="M122 430q0-104 74-114h64q74 10 74 114z" /></clipPath>
      </defs>
      <ellipse cx="236" cy="452" rx="216" ry="22" fill="var(--accent)" opacity=".18" />
      {/* chair */}
      <path d="M120 440V262q0-74 70-74h76q70 0 70 74v178z" fill="#141b29" />
      <path d="M136 440V266q0-62 58-62h68q58 0 58 62v174" fill="none" stroke="var(--accent)" strokeWidth="3" opacity=".75" />
      <path d="M120 262q0-74 70-74h20q-62 8-62 84v168h-28z" fill="#2a3448" />
      <g style={{ animation: 'float 6s ease-in-out infinite' }}>
        <rect x="208" y="276" width="42" height="56" rx="14" fill={c.skinShade} />
        <g clipPath="url(#bust)">
          <rect x="110" y="300" width="240" height="140" fill={c.top} />
          <path d="M110 300h84q-34 46-32 140h-52z" fill={c.shade} />
          <path d="M322 330q14 40 14 110" stroke="var(--accent)" strokeWidth="7" fill="none" />
          {classId === 'white_collar' && <g><path d="M196 312l33 34 33-34 8 14-41 44-41-44z" fill="#eef4ff" /><path d="M219 348h20l9 82h-38z" fill="var(--accent)" /><path d="M272 380h40M272 390h26" stroke="var(--hot)" strokeWidth="4" /></g>}
          {classId === 'student' && <g><path d="M170 312q-14 60-10 128M288 312q14 60 10 128" stroke="#1f5668" strokeWidth="22" fill="none" /><text x="229" y="404" textAnchor="middle" fill={c.seam} style={{ font: '700 34px "Chakra Petch"' }}>404</text></g>}
          {classId === 'neet' && <g><path d="M178 318q51 56 102 0l16 22q-66 54-134 0z" fill={c.shade} /><path d="M208 350v44M250 350v44" stroke={c.seam} strokeWidth="5" strokeLinecap="round" /></g>}
        </g>
        <Head {...c} classId={classId} mood={mood} />
      </g>
      {/* console */}
      <path d="M22 436l40-32h372l46 32v44H22z" fill="url(#deck)" /><path d="M22 436l40-32h372l46 32" fill="none" stroke="var(--accent)" strokeWidth="3" />
      <path d="M150 424h166" stroke="var(--accent)" strokeWidth="9" strokeDasharray="11 5" opacity=".8" />
      <path d="M140 416q12-34 52-18l10 22q-32 12-62-4zM332 416q-12-34-52-18l-10 22q32 12 62-4z" fill={c.skin} />
      {/* main hologram */}
      <g style={{ animation: 'float 5s ease-in-out -2s infinite' }}>
        <path d="M322 214l168-26v136l-168 18z" fill="var(--panel)" opacity=".72" /><path d="M322 214l168-26v136l-168 18z" fill="url(#scr)" stroke="var(--accent)" strokeWidth="2.5" />
        <g transform="matrix(1 -.155 0 1 336 244)" fill="var(--ink)" style={{ font: '700 16px "Chakra Petch"' }}>{lines.slice(0, 4).map((l, i) => <text key={i} y={i * 25} fill={i % 2 ? 'var(--ink)' : 'var(--hot)'}>{l}</text>)}</g>
        {mood === 'broken' && <path d="M452 196l-28 52 20 16-38 56M424 248l-44-12M444 264l42 14" fill="none" stroke="#fff" strokeWidth="2.5" />}
      </g>
      {/* side hologram */}
      <g style={{ animation: 'float 7s ease-in-out -4s infinite' }}>
        <path d="M14 238l82 16v86l-82-10z" fill="var(--panel)" opacity=".6" /><path d="M14 238l82 16v86l-82-10z" fill="url(#scr)" stroke="var(--hot)" strokeWidth="2" />
        <path d={mood === 'ok' ? 'M22 318l18-20 14 10 18-26 16-6' : mood === 'tired' ? 'M22 290l18 8 14-12 18 24 16-2' : 'M22 272l18 14 14 2 18 30 16 12'} fill="none" stroke="var(--hot)" strokeWidth="4" />
      </g>
      {Array.from({ length: cans }, (_, i) => (
        <g key={i} transform={`translate(${44 + i * 21} ${394 + (i % 2) * 7})`}><rect width="15" height="34" rx="4" fill={i % 2 ? '#1d8f5c' : '#c7d2e4'} /><rect width="4" height="34" rx="2" fill="#fff" opacity=".5" /><path d="M9 8l-5 10h4l-2 9 7-12H9l2-7z" fill={i % 2 ? '#e6ff55' : '#e0372c'} /></g>
      ))}
      {Array.from({ length: Math.min(gpus, 6) }, (_, i) => (
        <g key={i} transform={`translate(${380 - (i % 2) * 6} ${410 - i * 27})`}>
          <rect width="96" height="25" rx="4" fill="#1a212e" stroke="#4a566b" /><rect width="96" height="5" rx="2" fill="#8dff3a" />
          {[24, 70].map((x) => <g key={x} transform={`translate(${x} 15)`}><circle r="8" fill="#0a0e16" stroke="#7f8ca3" strokeWidth="2" /><path d="M-6 0h12M0-6v12" stroke="#7f8ca3" strokeWidth="2" style={{ animation: 'sweep 1.2s linear infinite' }} /></g>)}
        </g>
      ))}
    </svg>
  );
}

function Head({ skin, skinShade, hair, classId, mood }: { skin: string; skinShade: string; hair: string; classId: CharacterClassId; mood: string }) {
  return (
    <g>
      <ellipse cx="229" cy="232" rx="56" ry="63" fill={skin} />
      <path d="M173 232a56 63 0 0 0 56 63q-32-18-34-62t12-58q-34 12-34 57z" fill={skinShade} />
      <path d="M268 188q20 20 17 52-4 36-30 50" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" opacity=".9" />
      {classId === 'white_collar' && <path d="M171 222q-6-68 60-68 58 0 54 66-14-34-50-38-36 0-64 40z" fill={hair} />}
      {classId === 'student' && <g><path d="M168 212q2-66 62-66 58 0 60 66z" fill="#1f5668" /><path d="M250 150q38 14 40 62h-16q0-40-24-62z" fill="#3f93ab" /><rect x="164" y="201" width="130" height="19" rx="9" fill="#2d7389" /><path d="M214 210h30" stroke="var(--hot)" strokeWidth="5" /></g>}
      {classId === 'neet' && <g><path d="M164 242q-16-94 66-94 76 0 60 88l-14-32-18 14-20-24-26 24-20-18-12 42z" fill={hair} /><path d="M168 232q0-88 62-88t60 88" fill="none" stroke="var(--accent)" strokeWidth="11" /><rect x="156" y="216" width="22" height="44" rx="10" fill="#0f1522" stroke="var(--accent)" strokeWidth="2.5" /><rect x="281" y="216" width="22" height="44" rx="10" fill="#0f1522" stroke="var(--accent)" strokeWidth="2.5" /></g>}
      {mood === 'broken' ? (
        <g fill="none" stroke="#1a0f16" strokeWidth="5" strokeLinecap="round"><circle cx="221" cy="238" r="10" fill="#fff" /><circle cx="258" cy="238" r="13" fill="#fff" /><circle cx="222" cy="239" r="1.5" /><circle cx="259" cy="239" r="1.5" /><path d="M220 274l9-7 9 7 9-7 9 7" /></g>
      ) : (
        <g><ellipse cx="222" cy="238" rx="6.5" ry={mood === 'ok' ? 9 : 4.5} fill="#1a0f16" /><ellipse cx="259" cy="238" rx="6.5" ry={mood === 'ok' ? 9 : 4.5} fill="#1a0f16" /><path d={mood === 'ok' ? 'M226 265q14 13 29 0' : 'M229 270h23'} fill="none" stroke="#1a0f16" strokeWidth="5" strokeLinecap="round" /></g>
      )}
      {mood !== 'ok' && <path d="M212 254q10 7 20 0M249 254q10 7 20 0" fill="none" stroke="#6d3f63" strokeWidth="4" opacity=".8" />}
      {classId === 'white_collar' && <g><rect x="205" y="226" width="75" height="22" rx="8" fill="var(--accent)" opacity=".28" stroke="var(--accent)" strokeWidth="3" /><path d="M205 236h-30" stroke="var(--accent)" strokeWidth="4" /></g>}
    </g>
  );
}
