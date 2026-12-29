import type { Hour } from '../data/places';

const F = 772;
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
