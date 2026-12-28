import type { CharacterClassId, EraTheme } from '../types/game';

interface Props {
  classId: CharacterClassId;
  era: EraTheme;
  sanity: number;
  gpus?: number;
  className?: string;
  /** Geniş ve alçak şerit: yüz ve ekran kadrajda kalır */
  strip?: boolean;
}

const LOOK = {
  white_collar: { top: '#e9eef5', topShade: '#c3cfdf', hair: '#2b211d', skin: '#e8b48c', skinShade: '#cf9470' },
  student: { top: '#d8503f', topShade: '#ad3a2d', hair: '#5a3420', skin: '#f0c09a', skinShade: '#d69c74' },
  neet: { top: '#5b6b8f', topShade: '#43506f', hair: '#1f1b2b', skin: '#f3cdb0', skinShade: '#d9a886' },
} as const;

/** Oyuncunun odası. Dönemle, sınıfla, akıl sağlığıyla ve biriken ekran kartlarıyla değişir. */
export function Scene({ classId, era, sanity, gpus = 0, className = '', strip }: Props) {
  const c = LOOK[classId];
  const mood = sanity > 60 ? 'ok' : sanity > 30 ? 'tired' : 'broken';
  const cans = classId === 'neet' ? 4 : mood === 'ok' ? 1 : mood === 'tired' ? 3 : 5;
  return (
    <svg viewBox={strip ? '0 70 640 250' : '0 0 640 360'} className={className} role="img" preserveAspectRatio="xMidYMid slice"
      aria-label={`${mood === 'ok' ? 'Dinç' : mood === 'tired' ? 'Yorgun' : 'Tükenmiş'} karakterin masasının başında`}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--sky)" /><stop offset="1" stopColor="var(--sky2)" /></linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--wall)" /><stop offset="1" stopColor="var(--wall2)" /></linearGradient>
        <clipPath id="win"><rect x="36" y="34" width="176" height="150" rx="4" /></clipPath>
      </defs>
      <rect width="640" height="360" fill="url(#wall)" />
      <Window classId={classId} />
      <Shelf classId={classId} />
      {/* ekranın duvara vuran ışığı */}
      <ellipse cx="452" cy="196" rx="190" ry="120" fill="var(--accent)" opacity=".1" />
      {/* sandalye ve karakter */}
      <g>
        <path d="M226 214q0-38 40-38h52q40 0 40 38v92H226z" fill={classId === 'neet' ? '#c5283d' : '#262b33'} />
        <path d="M240 214q0-26 28-26h12v118h-40z" fill="#fff" opacity=".08" />
      </g>
      <g style={{ animation: 'float 5s ease-in-out infinite' }}>
        <path d="M222 306q0-78 52-84h40q52 6 52 84z" fill={c.top} />
        <path d="M222 306q0-78 52-84h8q-32 18-32 84z" fill={c.topShade} />
        <rect x="280" y="196" width="28" height="34" rx="10" fill={c.skinShade} />
        {classId === 'white_collar' && <g><path d="M276 224l18 18 18-18 6 8-24 22-24-22z" fill="#fff" /><path d="M288 238h12l5 42-11 14-11-14z" fill="var(--accent)" /><rect x="326" y="262" width="20" height="26" rx="2" fill="#fff" /><rect x="330" y="267" width="12" height="9" fill="#8aa0b8" /></g>}
        {classId === 'neet' && <g><path d="M264 230q30 30 60 0l8 12q-38 32-76 0z" fill={c.topShade} /><path d="M282 246v26M306 246v26" stroke="#dfe6f5" strokeWidth="3" strokeLinecap="round" /></g>}
        {classId === 'student' && <g><path d="M250 236q-8 40-6 70M338 236q8 40 6 70" stroke="#2c5f73" strokeWidth="13" fill="none" /><text x="294" y="278" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff">404</text></g>}
        <Head {...c} classId={classId} mood={mood} />
      </g>
      {/* masa */}
      <rect x="0" y="300" width="640" height="60" fill="#8b5a36" />
      <rect x="0" y="300" width="640" height="7" fill="#b87a4c" />
      <rect x="0" y="346" width="640" height="14" fill="#5f3b22" />
      <Monitor era={era} mood={mood} />
      <rect x="262" y="307" width="112" height="16" rx="4" fill="#20242b" /><path d="M268 312h100M268 317h100" stroke="#59616e" strokeWidth="2" strokeDasharray="6 3" />
      <path d="M250 300q10-22 40-10l8 20q-28 10-48-10zM384 300q-16-22-44-10l-4 20q30 10 48-10z" fill={c.skin} />
      {Array.from({ length: cans }, (_, i) => (
        <g key={i} transform={`translate(${26 + i * 27} ${i % 2 ? 270 : 276})`}>
          <rect width="18" height="34" rx="4" fill={i % 2 ? '#1c9c5f' : '#d8dee6'} /><rect width="5" height="34" rx="2" fill="#fff" opacity=".35" /><path d="M10 8l-5 10h5l-3 9 8-12h-5l3-7z" fill={i % 2 ? '#d9ff4a' : '#e0372c'} />
        </g>
      ))}
      <g transform="translate(180 268)"><path d="M0 6h30v22q0 8-8 8H8q-8 0-8-8z" fill="#fff" /><path d="M30 12q12 0 12 9t-12 9" fill="none" stroke="#fff" strokeWidth="4" /><path d="M0 6h10v30H8q-8 0-8-8z" fill="#000" opacity=".12" /><path d="M9 0q-4-7 1-12M20 0q-4-7 1-12" stroke="#fff" opacity=".5" strokeWidth="3" fill="none" /></g>
      <Gpus count={gpus} />
    </svg>
  );
}

function Head({ skin, skinShade, hair, classId, mood }: { skin: string; skinShade: string; hair: string; classId: CharacterClassId; mood: string }) {
  return (
    <g>
      <ellipse cx="294" cy="166" rx="39" ry="44" fill={skin} />
      <path d="M255 166a39 44 0 0 0 39 44q-22-14-24-44t10-40q-25 8-25 40z" fill={skinShade} />
      <circle cx="334" cy="170" r="8" fill={skin} />
      {classId === 'white_collar' && <path d="M254 158q-4-46 42-46 40 0 38 44-10-22-34-24-26 0-46 26z" fill={hair} />}
      {classId === 'student' && <g><path d="M252 150q2-44 44-44 40 0 41 44z" fill="#2c5f73" /><rect x="250" y="143" width="89" height="13" rx="6" fill="#3d8199" /><circle cx="295" cy="103" r="8" fill="#e8c15a" /></g>}
      {classId === 'neet' && <g><path d="M250 172q-12-64 46-64 52 0 42 60l-10-22-12 10-14-16-18 16-14-12-8 28z" fill={hair} /><path d="M252 166q0-60 44-60t42 60" fill="none" stroke="var(--accent)" strokeWidth="8" /><rect x="244" y="156" width="16" height="30" rx="7" fill="#20242b" /><rect x="330" y="156" width="16" height="30" rx="7" fill="#20242b" /></g>}
      {mood === 'broken' ? (
        <g fill="none" stroke="#20160f" strokeWidth="3.5" strokeLinecap="round">
          <circle cx="288" cy="170" r="7" fill="#fff" /><circle cx="314" cy="170" r="9" fill="#fff" /><circle cx="289" cy="170" r="1" /><circle cx="315" cy="171" r="1" />
          <path d="M288 196l6-5 6 5 6-5 6 5" />
        </g>
      ) : (
        <g>
          <ellipse cx="289" cy="170" rx="4.5" ry={mood === 'ok' ? 6 : 3} fill="#20160f" /><ellipse cx="315" cy="170" rx="4.5" ry={mood === 'ok' ? 6 : 3} fill="#20160f" />
          <path d={mood === 'ok' ? 'M292 189q10 9 20 0' : 'M294 193h16'} fill="none" stroke="#20160f" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
      {mood !== 'ok' && <path d="M282 180q7 5 14 0M308 180q7 5 14 0" fill="none" stroke="#7d5168" strokeWidth="3" opacity=".7" />}
      {classId === 'white_collar' && <g fill="none" stroke="#20242b" strokeWidth="3"><rect x="279" y="161" width="20" height="17" rx="5" /><rect x="305" y="161" width="20" height="17" rx="5" /><path d="M299 168h6" /></g>}
    </g>
  );
}

function Window({ classId }: { classId: CharacterClassId }) {
  const towers = classId === 'white_collar';
  return (
    <g>
      <rect x="28" y="26" width="192" height="166" rx="7" fill="#f4efe6" />
      <g clipPath="url(#win)">
        <rect x="36" y="34" width="176" height="150" fill="url(#sky)" />
        <circle cx="172" cy="68" r="16" fill="#fff3cf" />
        {towers ? (
          <g><path d="M36 184V104h26v-22h22v36h18V60h30v62h20V92h28v40h36v52z" fill="#28405a" opacity=".55" /><path d="M50 184v-54h34v-18h30v72zM126 184V108h36v76zM172 184v-44h40v44z" fill="#14283d" /></g>
        ) : (
          <g><path d="M36 184v-44l24-16 24 16v-12l26-18 26 18v18l22-14 24 14v38z" fill="#5a3a5e" opacity=".5" /><path d="M36 184v-24h38v-14h40v20h30v-26h34v22h34v22z" fill="#352844" /><path d="M150 140v-26h5v26M164 146v-34q0-8 4-12 4 4 4 12v34z" fill="#352844" /></g>
        )}
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={44 + (i * 37) % 162} y={150 + (i % 4) * 9} width="5" height="4" fill="#ffdf7e" opacity={i % 3 ? 0.9 : 0.35} />)}
      </g>
      <path d="M124 34v150M36 108h176" stroke="#f4efe6" strokeWidth="6" /><rect x="20" y="188" width="208" height="10" rx="3" fill="#dcd3c3" />
      <path d="M212 26h22v176q-20-60-22-176z" fill="var(--accent)" opacity=".55" />
    </g>
  );
}

function Shelf({ classId }: { classId: CharacterClassId }) {
  return (
    <g>
      <rect x="436" y="78" width="176" height="8" fill="#8b5a36" /><rect x="436" y="86" width="176" height="4" fill="#5f3b22" />
      {['#d8503f', '#2c8c99', '#e8b93c', '#5b6b8f', '#f4efe6'].map((f, i) => <rect key={f} x={448 + i * 14} y={36 + (i % 3) * 5} width="12" height={42 - (i % 3) * 5} fill={f} />)}
      {classId === 'white_collar' && <g transform="translate(552 34)"><path d="M6 0h28v14q0 14-14 14T6 14z" fill="#f2c144" /><path d="M16 28h8v8h-8zM10 36h20v8H10z" fill="#c9952a" /></g>}
      {classId === 'student' && <g transform="translate(544 48)"><path d="M0 10L26 0l26 10-26 10z" fill="#20242b" /><path d="M12 16v12q14 8 28 0V16" fill="#363d48" /><path d="M46 12v18" stroke="#e8c15a" strokeWidth="3" /></g>}
      {classId === 'neet' && <g transform="translate(550 38)"><path d="M10 40q-10-34 12-34t14 34z" fill="#f3a6c8" /><circle cx="22" cy="10" r="10" fill="#f3cdb0" /><path d="M11 10q0-14 11-14t11 14l-6-5h-10z" fill="#6b4cc4" /><rect x="6" y="36" width="34" height="4" fill="#20242b" /></g>}
    </g>
  );
}

function Monitor({ era, mood }: { era: EraTheme; mood: string }) {
  return (
    <g>
      <rect x="484" y="276" width="26" height="22" fill="#20242b" /><rect x="456" y="294" width="82" height="8" rx="3" fill="#2d333c" />
      <rect x="398" y="138" width="198" height="142" rx="9" fill="#20242b" /><rect x="406" y="146" width="182" height="126" rx="4" fill="var(--screen)" />
      <g transform="translate(406 146)" fontFamily="var(--font)" fontWeight="700">
        {era === 'classic_2022' && <g fill="var(--accent)" fontSize="11"><text x="12" y="24">&gt; ödevimi yaz</text><text x="12" y="44">Elbette! İşte</text><text x="12" y="60">kapsamlı bir...</text><rect x="12" y="70" width="8" height="12" className="blink" /></g>}
        {era === 'hype_2023' && <g><rect width="182" height="24" fill="var(--accent)" /><text x="91" y="17" textAnchor="middle" fontSize="12" fill="#fff">50 GİZLİ PROMPT</text><path d="M14 108l34-20 30 8 32-34 28 6 32-46" fill="none" stroke="var(--hot)" strokeWidth="5" strokeLinejoin="round" /><path d="M156 16h16v16" fill="none" stroke="var(--hot)" strokeWidth="5" transform="translate(0 6)" /></g>}
        {era === 'purple_2024' && <g fill="var(--accent)">{[[46, 60, 1.7], [110, 44, 1.1], [138, 88, 1.4], [86, 98, .8]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0-18Q3-3 18 0 3 3 0 18-3 3-18 0-3-3 0-18z" />)}</g>}
        {era === 'agent_2025' && <g>{[[8, 10], [58, 34], [30, 66]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><rect width="104" height="50" rx="3" fill="var(--panel)" stroke="var(--line)" /><rect width="104" height="10" fill={['#ff7b72', '#ffa657', '#58c4ff'][i]} /><path d="M7 20h60M7 29h78M7 38h44" stroke="var(--dim)" strokeWidth="4" /></g>)}</g>}
        {era === 'slop_ad_2026' && <g textAnchor="middle"><rect x="8" y="8" width="166" height="72" fill="var(--hot)" /><text x="91" y="38" fontSize="17" fill="#fff">BÖBREK PLANI</text><text x="91" y="60" fontSize="12" fill="#ffe08a">1 böbreğe 2 ay!</text><rect x="8" y="88" width="80" height="30" fill="var(--accent)" /><rect x="94" y="88" width="80" height="30" fill="#127a3c" /><text x="48" y="108" fontSize="11" fill="#fff">KAPAT (15)</text><text x="134" y="108" fontSize="11" fill="#fff">HEMEN AL</text></g>}
      </g>
      {mood === 'broken' && <path d="M560 146l-22 36 14 12-30 34M538 182l-28-10M552 194l26 14" fill="none" stroke="#fff" strokeWidth="2.5" />}
    </g>
  );
}

function Gpus({ count }: { count: number }) {
  const shown = Math.min(count, 5);
  return (
    <g>
      {Array.from({ length: shown }, (_, i) => (
        <g key={i} transform={`translate(${552 - (i % 2) * 5} ${330 - i * 25})`}>
          <rect width="82" height="23" rx="3" fill="#2a3038" /><rect width="82" height="5" fill="#76b900" />
          <circle cx="21" cy="14" r="7" fill="#11151a" stroke="#76808c" strokeWidth="2" /><circle cx="59" cy="14" r="7" fill="#11151a" stroke="#76808c" strokeWidth="2" />
        </g>
      ))}
    </g>
  );
}
