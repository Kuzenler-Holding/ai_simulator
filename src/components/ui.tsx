import { LAST_QI, MARKET } from '../data/market';
import type { StatKey } from '../types/game';

export const STATS: { key: StatKey; label: string }[] = [
  { key: 'cash', label: 'Cash' },
  { key: 'sanity', label: 'Sanity' },
  { key: 'authenticity', label: 'Authenticity' },
  { key: 'aiSkill', label: 'AI skill' },
  { key: 'hype', label: 'Hype' },
];

export const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;

/** Value of html[data-era]; the finale has its own colour but no EraTheme of its own. */
export const eraOf = (qi: number) => (qi >= LAST_QI ? 'final_2027' : MARKET[qi].eraTheme);
