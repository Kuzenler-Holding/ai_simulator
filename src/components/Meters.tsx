import type { ReactNode } from 'react';
import { quarterLabel } from '../data/market';
import type { EventChoice, StatKey } from '../types/game';
import { money, STATS } from './ui';

/** 1 = a little, 2 = a lot. Never which way. */
export type Hints = Partial<Record<StatKey, 1 | 2>>;
export const hintsFor = (choice?: EventChoice | null): Hints => {
  const out: Hints = {};
  if (!choice) return out;
  for (const { key } of STATS) {
    const v = Math.abs(choice.effects[key] ?? 0);
    if (v) out[key] = v >= (key === 'cash' ? 400 : 10) ? 2 : 1;
  }
  if (choice.special) out.cash ??= 1;
  return out;
};

/** Days since 30 November 2022, at the middle of the quarter. */
const dayOf = (qi: number) => Math.round(qi * 91.31) + 1;

interface Props {
  qi: number; stats: Record<StatKey, number>; hints?: Hints; muted: boolean;
  onToggleSound(): void; onFeed(): void; onMenu(): void;
}

/** What keeps you going: one counter, one number, four bars of ten. */
export function Meters({ qi, stats, hints = {}, muted, onToggleSound, onFeed, onMenu }: Props) {
  return (
    <header className="max-md:absolute max-md:inset-x-0 max-md:top-0 max-md:h-[27dvh] max-md:min-h-[190px] md:pointer-events-auto md:p-8">
      <div className="flex items-start justify-between p-4 md:p-0">
        <div>
          <h2 className="num text-[34px] md:text-[64px]">Day {dayOf(qi)}</h2>
          <p className="num mt-1 text-[16px] font-semibold md:text-[19px]">{quarterLabel(qi)}, {money(stats.cash)} left{hints.cash ? <Mark size={hints.cash} /> : null}</p>
        </div>
        <div className="flex max-md:-mr-2">
          <Icon label="Open the feed" onClick={onFeed}><path fillRule="evenodd" d="M6 1h12v22H6zM8 4v14h8V4zM10.500 19.500v1.500h3v-1.500z" /></Icon>
          <Icon label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={onToggleSound}><path d="M2 8h5l7-6v20l-7-6H2z" />{muted ? <path d="M17 9l5 6m0-6l-5 6" stroke="currentColor" strokeWidth="2" /> : <path d="M17 8q3 4 0 8M20 5q5 7 0 14" fill="none" stroke="currentColor" strokeWidth="2" />}</Icon>
          <Icon label="Menu" onClick={onMenu}><path d="M2 4h20v3H2zM2 10.500h20v3H2zM2 17h20v3H2z" /></Icon>
        </div>
      </div>
      <ul className="grid gap-x-5 gap-y-1.5 max-md:absolute max-md:inset-x-0 max-md:bottom-0 max-md:grid-cols-2 max-md:bg-(--panel) max-md:px-4 max-md:pb-1 max-md:pt-3 md:mt-7 md:w-[250px] md:gap-y-3.5">
        {STATS.filter(({ key }) => key !== 'cash').map(({ key, label }) => {
          const v = stats[key], low = v < 25;
          return (
            <li key={key} aria-label={`${label}: ${Math.round(v)} of 100${low ? ', low' : ''}`}>
              <p className="flex justify-between text-[14px] font-semibold leading-tight md:text-[16px]" aria-hidden="true"><span>{label}{hints[key] ? <Mark size={hints[key]!} /> : null}</span><span className="num" style={low ? { color: 'var(--spot)' } : undefined}>{Math.round(v)}</span></p>
              <div className="mt-1 grid grid-cols-10 gap-[2px]" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => (
                  <span key={i} className="h-[7px] bg-[#34434b] md:h-2.5"><span className="block h-full transition-[width] duration-[400ms]" style={{ width: `${Math.max(0, Math.min(1, v / 10 - i)) * 100}%`, background: low ? 'var(--spot)' : 'var(--ink)' }} /></span>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </header>
  );
}

const Mark = ({ size }: { size: 1 | 2 }) => <span className="ml-1.5 inline-block rounded-full bg-(--ember) align-middle" style={{ width: size * 4 + 3, height: size * 4 + 3 }} />;
function Icon({ label, onClick, children }: { label: string; onClick(): void; children: ReactNode }) {
  return <button aria-label={label} title={label} onClick={onClick} className="grid size-11 place-items-center rounded-(--corner) hover:bg-(--field-2)"><svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">{children}</svg></button>;
}
