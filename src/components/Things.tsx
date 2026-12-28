import type { ReactNode } from 'react';
import type { ThingId } from '../data/path';

/** Everything your answers can put in your room. Drawn standing on 0,0; `box` frames it when it is shown on its own. */
const D = '#1c272e', M = '#33434c', L = '#5f727c', WOOD = '#8a6040', GOLD = '#e2b04a', PAPER = '#e9e4d8', SIG = 'var(--signal)';
const p = (fill: string, d: string) => <path fill={fill} d={d} />;
const s = (stroke: string, w: number, d: string) => <path fill="none" stroke={stroke} strokeWidth={w} d={d} />;
const THINGS: Record<ThingId, { box: string; art: ReactNode }> = {
  screen: { box: '-34 -66 68 68', art: <>{p(M, 'M-5-14H5V-3H16V0H-16V-3H-5Z')}{p(D, 'M-32-60H32V-14H-32Z')}{p('#0b1318', 'M-28-56H28V-18H-28Z')}{p(SIG, 'M-23-51H-4v3H-23ZM-18-44H10v3H-18ZM-18-37H2v3H-18ZM-23-30H16v3H-23Z')}</> },
  server: { box: '-40 -92 80 94', art: <>{p(D, 'M-22 0V-88H22V0Z')}{[-80, -60, -40, -20].map((y) => <g key={y}>{p(M, `M-17 ${y}H17v13H-17Z`)}{p(SIG, `M8 ${y + 5}h6v3H8Z`)}{p('#8fd46a', `M1 ${y + 5}h4v3H1Z`)}</g>)}</> },
  arm: { box: '-30 -62 60 64', art: <>{p(M, 'M-14 0V-9H14V0Z')}{s('#e8703a', 8, 'M0-8-10-32 12-48')}{p(L, 'M-15-37h10v10h-10ZM7-53h10v10H7Z')}{s(L, 4, 'M14-50 24-56M14-46 26-44')}</> },
  printer: { box: '-26 -52 52 54', art: <>{p(M, 'M-22 0V-48H22V0H16V-42H-16V0Z')}{p(D, 'M-22-5H22V0H-22ZM-16-34H16v3H-16ZM-3-31H5l-3 6H0Z')}{p('#8fd46a', 'M-9-5-7-15-1-18 1-23 5-18 9-13 8-5Z')}</> },
  ringlight: { box: '-56 -152 112 154', art: <><circle cy="-122" r="25" fill="none" stroke="#fff3da" strokeWidth="8" /><circle cy="-122" r="36" fill="#fff3da" opacity=".14" />{s(D, 4, 'M0-94V-18M0-22-15 0M0-22 15 0')}</> },
  mic: { box: '-30 -70 60 72', art: <>{s(L, 4, 'M18 0 22-38-8-56')}{p(D, 'M10 0V-5H28V0Z')}{p(M, 'M-22-60-10-66 0-46-12-40Z')}{p('#ff6a4d', 'M-9-48-3-51-1-47-7-44Z')}</> },
  neon: { box: '-46 -40 92 44', art: <><rect x="-42" y="-32" width="84" height="30" rx="5" fill="none" stroke="#ff5f8f" strokeWidth="3.500" /><text y="-16" textAnchor="middle" dominantBaseline="central" fontFamily="Saira, Archivo, sans-serif" fontWeight="800" fontSize="24" fill="#ffb3cb">LIVE</text><rect x="-46" y="-38" width="92" height="42" rx="9" fill="#ff5f8f" opacity=".16" /></> },
  plaque: { box: '-22 -44 44 46', art: <>{p(WOOD, 'M-18 0V-40H18V0Z')}{p(GOLD, 'M-13-5V-35H13V-5Z')}{p('#7a5716', 'M-5-28 8-20-5-12Z')}</> },
  plant: { box: '-28 -66 56 68', art: <>{p('#4e8a55', 'M-2-22C-30-28-26-52-20-58-8-50 0-40 0-24 0-46 8-60 20-64 28-46 16-28 3-22Z')}{p('#6fb074', 'M0-24C-6-48-2-56 2-62 10-52 8-36 3-24Z')}{p('#b5643c', 'M-14-24H14L10 0H-10Z')}{p('#c97a4e', 'M-16-26H16v6H-16Z')}</> },
  mug: { box: '-18 -30 40 32', art: <g transform="rotate(-9)">{p('#d9a066', 'M-11 0-13-23H11L10 0Z')}{p('#5d8b8f', 'M-12.500-16H11V-9H-12Z')}{s('#d9a066', 4, 'M10-19q11-1 9 8-2 6-10 5')}</g> },
  letters: { box: '-28 -108 56 110', art: <>{([[-20, -104, -6], [-6, -80, 5], [-22, -54, 3], [-4, -30, -5]] as const).map(([x, y, a]) => <g key={y} transform={`translate(${x} ${y}) rotate(${a})`}>{p(PAPER, 'M0 0H24V19H0Z')}{s('#7b8a90', 1.6, 'M4 7H20M4 11H18M4 15H12')}{p('#c43d2b', 'M10-2h4v4h-4Z')}</g>)}</> },
  guitar: { box: '-36 -120 72 122', art: <g transform="rotate(9)">{p('#3a281c', 'M-4-112H4V-46H-4ZM-7-120H7l-2 12H-5Z')}{p('#b9743a', 'M-13-62C-4-66 4-66 13-62 20-54 13-44 13-38 24-30 24-4 0 0-24-4-24-30-13-38-13-44-20-54-13-62Z')}<circle cy="-34" r="6.500" fill="#2a1a10" />{s(PAPER, 1.2, 'M-1.500-110V-16M1.500-110V-16')}</g> },
  chart: { box: '-26 -42 52 44', art: <>{p(D, 'M-24 0V-38H24V0Z')}{s('#93cc6c', 3, 'M-19-8-10-15-3-11 6-25 11-21 19-32')}</> },
  dollar: { box: '-26 -34 52 36', art: <>{p(GOLD, 'M-24 0V-32H24V0Z')}{p('#101a14', 'M-20-4V-28H20V-4Z')}{p('#8dbb7c', 'M-16-8V-24H16V-8Z')}<circle cy="-16" r="5" fill="#44693f" /></> },
  wall: { box: '-60 -26 120 28', art: <>{p('#0b1318', 'M-130 0V-24H130V0Z')}<text x="0" y="-11.500" textAnchor="middle" dominantBaseline="central" fontFamily="Saira, Archivo, sans-serif" fontWeight="700" fontSize="16" fill="#93cc6c">NVDA ▲  RAM ▲  <tspan fill="#ff6a4d">SLEEP ▼</tspan></text></> },
  safe: { box: '-36 -68 72 70', art: <>{p(M, 'M-32 0V-64H32V0Z')}{p(D, 'M-26-6V-58H26V-6Z')}<circle cx="-2" cy="-32" r="12" fill={L} />{s(GOLD, 3, 'M-2-42V-22M-12-32H8')}{p(L, 'M18-40h4v16h-4Z')}</> },
  books: { box: '-26 -46 52 48', art: <>{p('#b5533c', 'M-22 0V-10H18V0Z')}{p('#d9b35c', 'M-18-10V-19H22V-10Z')}{p('#4d7780', 'M-20-19V-30H16V-19Z')}{p(PAPER, 'M-12-30V-37H14V-30Z')}{p('#6d303c', 'M-14-37V-42H16V-37Z')}</> },
  radio: { box: '-26 -48 52 50', art: <>{s(L, 2, 'M12-30 22-46')}{p(WOOD, 'M-23 0V-30H23V0Z')}<circle cx="-10" cy="-15" r="9.500" fill="#2a1a10" />{p(PAPER, 'M4-24H18V-15H4Z')}{s('#c43d2b', 1.6, 'M12-24V-15')}<circle cx="11" cy="-7" r="3.500" fill={GOLD} /></> },
  bike: { box: '-62 -86 124 88', art: <><circle cx="-35" cy="-25" r="23" fill="none" stroke={L} strokeWidth="4" /><circle cx="35" cy="-25" r="23" fill="none" stroke={L} strokeWidth="4" />{s('#c43d2b', 5, 'M-35-25-14-62H22L-2-25H-35M-2-25-18-70M35-25 18-74')}{p(D, 'M-29-74H-8v6H-29Z')}{s(D, 5, 'M18-74 30-80')}</> },
  telescope: { box: '-44 -112 88 114', art: <>{s(WOOD, 5, 'M0-66-20 0M0-66 20 0M0-66V-4')}{p(GOLD, 'M-34-60-38-70 26-108 34-94Z')}{p(D, 'M22-106 30-110 40-94 32-90Z')}</> },
};
export const Thing = ({ id }: { id: ThingId }) => <>{THINGS[id].art}</>;
export const ThingIcon = ({ id, size = 56 }: { id: ThingId; size?: number }) => <svg viewBox={THINGS[id].box} width={size} height={size} aria-hidden="true" className="shrink-0">{THINGS[id].art}</svg>;
