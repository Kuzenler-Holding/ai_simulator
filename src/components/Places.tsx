import type { ReactNode } from 'react';
import type { Hour, PlaceId } from '../data/places';

/** The rooms that are not yours. You keep your chair and your place in the picture; everything around you changes. */
const F = 772;
/** A wall with one window cut out of it: x, y, right, bottom */
const Wall = ({ fill, hole: [x, y, r, b], frame = '#0c1114', children }: { fill: string; hole: number[]; frame?: string; children?: ReactNode }) => (
  <g>
    <path fill={fill} fillRule="evenodd" d={`M-200-20H1900V${F + 8}H-200ZM${x} ${y}H${r}V${b}H${x}Z`} />
    <path fill="none" stroke={frame} strokeWidth="8" d={`M${x} ${y}H${r}V${b}H${x}Z`} />
    {children}
    <path fill={frame} d={`M-200 ${F - 12}H1900v14H-200Z`} />
  </g>
);
const Lamp = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g><path stroke="#0c1114" strokeWidth="3" d={`M${x} 0V${y}`} /><path fill="#ffdd9a" opacity=".1" d={`M${x - 20} ${y + 24}H${x + 20}L${x + 130} ${F}H${x - 130}Z`} /><path fill={c} d={`M${x - 8} ${y}h16l22 24h-60Z`} /><path fill="#ffe3a8" d={`M${x - 24} ${y + 24}h48l-8 6h-32Z`} /></g>
);

const Office = () => (
  <Wall fill="#38454b" hole={[-60, 410, 1700, 540]} frame="#20292e">
    <path stroke="#20292e" strokeWidth="6" d="M210 410V540M480 410V540M750 410V540M1020 410V540M1290 410V540" />
    {[190, 520, 850, 1180].map((x) => <g key={x}><path fill="#d9ece9" opacity=".08" d={`M${x} 372H${x + 170}L${x + 250} ${F}H${x - 80}Z`} /><path fill="#d3e4df" d={`M${x} 360H${x + 170}v10H${x}Z`} /></g>)}
    {/* the others, behind their partitions */}
    {[[196, '#5d6c74', '#a98567'], [560, '#77635a', '#7a573f'], [980, '#53695f', '#c8a386'], [1160, '#5b5c74', '#8c674d']].map(([x, c, k]) => (
      <g key={x as number} transform={`translate(${x} 0)`}><path fill={c as string} d="M-26 640V600L-12 586H14L28 600V640Z" /><path fill={k as string} d="M-10 588V560L0 552 14 558V586Z" /><path fill="#1f2427" d="M-13 564 0 546 17 556 14 562 0 560-8 572Z" /></g>
    ))}
    <path fill="#4e5d63" d="M-200 612H1900V772H-200Z" /><path fill="#64757b" d="M-200 612H1900v7H-200Z" />
    <path stroke="#38454b" strokeWidth="6" d="M100 619V772M700 619V772M900 619V772M1100 619V772" />
    <g fill="#cfc7a8"><path d="M130 640h26v26h-26Z" /><path fill="#c98d6a" d="M166 652h26v26h-26Z" /><path fill="#9fb6b2" d="M728 644h26v26h-26Z" /></g>
  </Wall>
);
const School = () => (
  <Wall fill="#3d443c" hole={[-180, 380, -60, 560]} frame="#1f251f">
    <path fill="#5c4a35" d="M196 396H852V622H196Z" /><path fill="#22362f" d="M208 408H840V606H208Z" />
    <g fill="none" stroke="#c7d2c5" strokeWidth="3" opacity=".75"><path d="M236 446h112M236 470h76M236 494h130M430 446h60M430 470h134M596 440l54 60h-108ZM690 446h86M690 470h122M690 494h64M690 518h100" /><path strokeWidth="5" d="M404 446l-14 14 14 14M236 540q40-18 80 0t80 0" /></g>
    <path fill="#d9d8c8" d="M240 606h24v6h-24ZM300 606h14v6h-14Z" />
    {[[118, 0], [900, 1]].map(([x, k]) => <g key={k} transform={`translate(${x} 0)`}><path fill="#2a241c" d="M-60 420H50V772H-60Z" />{[0, 1, 2, 3].map((r) => <g key={r} transform={`translate(-52 ${444 + r * 82})`}><path fill="#7d4a3e" d="M0 0h12v52H0Z" /><path fill="#a08d5f" d="M14 8h10v44H14Z" /><path fill="#4e6b72" d="M26 0h15v52H26Z" /><path fill="#8a8474" d="M44 12h9v40h-9Z" /><path fill="#5c6b4c" d="M56 4h14v48H56Z" /><path fill="#151210" d="M-4 52H98v7H-4Z" /></g>)}</g>)}
    {/* the front row */}
    <g fill="#171d1a">{[210, 590, 700, 1010].map((x) => <path key={x} d={`M${x - 34} 772V728q4-18 20-20V690q0-18 16-18t16 18v18q18 2 20 20v44Z`} />)}</g>
  </Wall>
);
const Cafe = ({ late }: { late: boolean }) => (
  <Wall fill="#4a392f" hole={[372, 376, 1500, 632]} frame="#241a15">
    <path stroke="#241a15" strokeWidth="6" d="M640 376V632M930 376V632M1220 376V632" />
    <text x="506" y="446" fontFamily="Saira, Archivo, sans-serif" fontWeight="800" fontSize="44" fill={late ? '#f0b45e' : '#d8c8a8'} textAnchor="middle" transform="translate(1012 0) scale(-1 1)">CAFÉ</text>
    <path fill="#2c211b" d="M-200 640H340V772H-200Z" /><path fill="#7a5a41" d="M-200 632H348v11H-200Z" />
    <path fill="#241a15" d="M100 452H344v8H100ZM100 528H344v8H100Z" />
    <g fill="#c9bda3">{[124, 152, 180, 270, 298].map((x) => <path key={x} d={`M${x} 434h20l-3 18h-14Z`} />)}<path fill="#8b9a86" d="M126 498h12v30h-12ZM146 490h14v38h-14ZM300 494h14v34h-14Z" /></g>
    <path fill="#8d9698" d="M206 576H290V632H206Z" /><path fill="#5d676a" d="M200 566H296v12H200ZM214 600h22v8h-22ZM258 600h22v8h-22Z" /><path className="steam" fill="none" stroke="#dcd9cf" strokeWidth="3" opacity=".5" d="M226 560q-8-14 0-26t0-26" />
    <Lamp x={250} y={372} c="#8c4b35" /><Lamp x={560} y={350} c="#8c4b35" /><Lamp x={880} y={372} c="#8c4b35" />
  </Wall>
);
const Kitchen = () => (
  <Wall fill="#55513d" hole={[600, 396, 760, 566]} frame="#2b281d">
    <path fill="none" stroke="#625d47" strokeWidth="5" strokeDasharray="4 34" d="M-200 400H1900M-183 440H1900M-200 480H1900M-183 520H1900M-200 560H1900M-183 600H1900" />
    <path fill="#8f5c4a" d="M592 388H680Q664 470 604 520L592 566ZM768 388H680Q696 470 756 520L768 566Z" opacity=".9" />
    <path fill="#6f6148" d="M120 388H520V486H120Z" /><path fill="none" stroke="#443b2b" strokeWidth="5" d="M253 388V486M387 388V486M120 486H520" /><path fill="#d5c69a" d="M236 440h6v16h-6ZM264 440h6v16h-6ZM398 440h6v16h-6Z" />
    <path fill="#80705a" d="M-200 634H300V772H-200Z" /><path fill="#b7a988" d="M-200 624H306v11H-200Z" />
    <path fill="#8a9390" d="M180 590h66v34h-66Z" /><path fill="#5d6664" d="M170 598h86v6h-86ZM206 582h14v8h-14Z" /><path className="steam" fill="none" stroke="#e5e0d2" strokeWidth="4" opacity=".5" d="M204 572q-10-16 0-30t0-30M224 572q-10-16 0-30t0-30" />
    <path fill="#c3c4b6" d="M850 440H980V772H850Z" /><path fill="#8d8f84" d="M850 556H980v5H850ZM862 520h6v24h-6ZM862 576h6v40h-6Z" /><path fill="#b3563f" d="M900 470h26v30h-26Z" /><path fill="#6b8f8a" d="M936 482h22v28h-22Z" />
    <Lamp x={530} y={440} c="#a8623a" />
  </Wall>
);
const Barber = () => (
  <Wall fill="#30474a" hole={[-180, 380, 60, 620]} frame="#182427">
    <path fill="#25383b" d="M-200 640H1900V772H-200Z" />
    <path fill="#182427" d="M404 388H700V630H404Z" /><path fill="#7f9da0" d="M416 400H688V618H416Z" /><path fill="#9cb7b7" d="M416 560 576 400H640L416 618Z" opacity=".55" />
    <g fill="#ffe3a8">{[430, 480, 530, 580, 630, 676].map((x) => <circle key={x} cx={x} cy="390" r="6" />)}</g>
    <path fill="#151b1d" d="M160 400h40v170h-40Z" /><path fill="#ddd8cb" d="M164 412h32v146h-32Z" /><path fill="#a34a42" d="M164 430l32-18v18l-32 18ZM164 502l32-18v18l-32 18ZM164 558v-20l32-18v18Z" /><path fill="#4c7288" d="M164 466l32-18v18l-32 18ZM164 538l32-18v18l-32 18Z" />
    <path fill="#182427" d="M240 552H372v8H240Z" /><path fill="#a37b4c" d="M250 520h14v32h-14Z" /><path fill="#8aa197" d="M272 508h16v44h-16Z" /><path fill="#b56a55" d="M298 524h14v28h-14Z" /><path fill="#d8d3c2" d="M326 530h34v22h-34Z" />
  </Wall>
);
export const Room = ({ place, hour }: { place: PlaceId; hour: Hour }) =>
  place === 'office' ? <Office /> : place === 'school' ? <School /> : place === 'cafe' ? <Cafe late={hour === 'evening' || hour === 'night'} /> : place === 'kitchen' ? <Kitchen /> : <Barber />;

/** What you are sitting at, out there */
export const Table = ({ place }: { place: PlaceId }) => {
  const [top, side] = { office: ['#7b878a', '#4b575b'], school: ['#8a7048', '#54442c'], cafe: ['#7d5a3b', '#33241a'], kitchen: ['#a58a5c', '#5a4a30'], barber: ['#b9b4a4', '#4a5557'], home: ['', ''] }[place];
  return (
    <g>
      <path fill="#1a2226" d={`M292 ${F - 54}H372v8H292ZM300 ${F - 46}h8V${F}h-8ZM356 ${F - 46}h8V${F}h-8ZM288 ${F - 132}h9v80h-9Z`} />
      <path fill={side} d={place === 'cafe' ? `M404 680H640v11H404ZM514 691h14V762h-14ZM476 762h90v10h-90Z` : `M404 680H684v11H404ZM424 691h9V${F}h-9ZM658 691h9V${F}h-9Z`} /><path fill={top} d={place === 'cafe' ? 'M404 680H640v4H404Z' : 'M404 680H684v4H404Z'} />
      {(place === 'office' || place === 'school') && <><path fill="#0d1418" d="M430 680v-5h66l3 5Z" /><path fill="#1c272e" d="M494 675 514 622l5 2-20 54Z" /><path fill="var(--signal)" d="M492 674 511.500 623l2 .6-19 51.500Z" /></>}
      {place === 'office' && <><path fill="#d8d3c2" d="M560 654h20v26h-20Z" /><path fill="none" stroke="#d8d3c2" strokeWidth="4" d="M580 660h8v12h-8" /><path fill="#c9c4b2" d="M606 672h52v8h-52ZM610 664h46v8h-46Z" /></>}
      {place === 'school' && <><path fill="#7d4a3e" d="M560 668h60v12h-60Z" /><path fill="#4e6b72" d="M566 656h56v12h-56Z" /><path fill="#d8d3c2" d="M560 645h50v11h-50Z" /></>}
      {place === 'cafe' && <><path fill="#dcd6c6" d="M470 662h30l-4 18h-22ZM462 678h46v4h-46Z" /><path className="steam" fill="none" stroke="#dcd9cf" strokeWidth="3" opacity=".6" d="M485 654q-7-10 0-20t0-18" /><path fill="#c08d4c" d="M560 670q16-16 34 0l4 10h-42Z" /></>}
      {place === 'kitchen' && <><path fill="#dcd6c6" d="M452 674h70l-8 6h-54Z" /><path fill="#b97a3f" d="M466 674q22-24 42 0Z" /><path fill="#8a4a3a" d="M560 640h12v40h-12ZM580 640h12v40h-12Z" opacity=".9" /><path fill="#6d8a5c" d="M612 664h50l-8 16h-34Z" /></>}
      {place === 'barber' && <><path fill="#8aa197" d="M470 644h14v36h-14Z" /><path fill="#b56a55" d="M494 652h12v28h-12Z" /><path fill="#1b2326" d="M540 672h70v8h-70Z" /><path stroke="#c9d2cf" strokeWidth="4" d="M626 676l34-12M626 664l34 12" /></>}
    </g>
  );
};

/** Daylight on the city, and what falls from the sky. Drawn behind the wall, so it only shows through the glass. */
const LIGHT: Record<Hour, [string, number]> = { morning: ['#d9a07c', 0.4], day: ['#a9bdbb', 0.52], evening: ['#a3472a', 0.24], night: ['#02070b', 0.42] };
const DROPS = Array.from({ length: 90 }, (_, i) => [((i * 197) % 1720) - 80, (i * 83) % 400] as const);
export function Sky({ hour, wet, qi, storm }: { hour: Hour; wet: boolean; qi: number; storm: boolean }) {
  const [c, o] = LIGHT[hour], snow = qi % 4 === 1, rain = (n: number) => DROPS.map(([x, y]) => (snow ? `M${x} ${y + n}h5v5h-5Z` : `M${x} ${y + n}l3 0-7 26h-3Z`)).join('');
  return (
    <g>
      <rect x="-200" width="2100" height="780" fill={c} opacity={o} style={{ transition: 'opacity 1s' }} />
      {(wet || storm) && <path className={snow ? 'snowing' : 'raining'} fill={snow ? '#e6ebea' : '#b9d3d8'} opacity={snow ? 0.75 : 0.5} d={rain(-100) + rain(300)} />}
      {storm && <rect className="bolt" x="-200" width="2100" height="780" fill="#e8f4f6" opacity="0" />}
    </g>
  );
}

/** What piles up when you stop taking care of it */
export const Mess = ({ sanity, cash }: { sanity: number; cash: number }) => (
  <g>
    {sanity < 45 && <g transform={`translate(478 ${F})`}><path fill="#8d7450" d="M0-9H62V0H0Z" /><path fill="#a88c62" d="M4-18H66v9H4Z" /><path fill="#8d3f33" d="M22-16h24v5H22Z" /><path fill="#c9c4b2" d="M-34-20h14l-3 20h-8Z" /></g>}
    {sanity < 25 && <g transform={`translate(560 ${F})`}><path fill="#8d7450" d="M-78-27h60v9h-60Z" /><path fill="#c9c4b2" d="M10-14 20-20 30-13 27 0H13ZM44-10 54-16 62-8 58 0H46ZM-120-12-110-17-103-9-107 0H-117Z" /><path fill="#5b6a70" d="M68 0q-2-22 16-22t24 10 14 12Z" /></g>}
    {cash < 400 && <g><path fill="#dcd6c6" d="M590 670h50v10h-50ZM594 661h48v9h-48Z" /><path fill="#b3392c" d="M598 664h16v4h-16ZM594 673h20v4h-20Z" /><path fill="#dcd6c6" transform="rotate(-8 610 654)" d="M590 650h46v9h-46Z" /></g>}
  </g>
);
