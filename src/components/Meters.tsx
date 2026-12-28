import { useEffect, useRef, useState, type ReactNode } from 'react';
import { quarterLabel } from '../data/market';
import type { EventChoice, StatKey } from '../types/game';
import { money, Roll, signed, STATS, statColor, StatIcon } from './ui';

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
export const dayOf = (qi: number) => Math.round(qi * 91.31) + 1;

/** The change floats off the bar it happened to. */
function Pop({ k, v }: { k: StatKey; v: number }) {
  const last = useRef(v), [pop, setPop] = useState<{ d: number; n: number } | null>(null);
  useEffect(() => {
    const d = Math.round(v) - Math.round(last.current);
    last.current = v;
    if (d) setPop((p) => ({ d, n: (p?.n ?? 0) + 1 }));
  }, [v]);
  return pop && <b key={pop.n} className="num pointer-events-none absolute -top-1 left-full ml-2 whitespace-nowrap text-[19px] font-extrabold" style={{ color: pop.d > 0 ? statColor(k) : 'var(--spot)', animation: 'floatup 1.5s ease-out forwards' }}>{signed(k, pop.d)}</b>;
}

interface Props {
  qi: number; stats: Record<StatKey, number>; hints?: Hints; muted: boolean;
  onToggleSound(): void; onFeed(): void; onMenu(): void;
}

/** What keeps you going: one counter, one number, four bars. */
export function Meters({ qi, stats, hints = {}, muted, onToggleSound, onFeed, onMenu }: Props) {
  return (
    <header className="max-md:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--sky1)_88%,transparent)_55%,transparent)] max-md:pb-5 md:pointer-events-auto md:p-8">
      <div className="flex items-start justify-between p-3 md:p-0">
        <div className="[text-shadow:0_1px_10px_var(--sky1)]">
          <h2 className="num text-[30px] md:text-[64px]">Day {dayOf(qi)}</h2>
          <p className="num relative mt-1 flex w-max items-center gap-1.5 text-[16px] font-semibold md:text-[20px]"><StatIcon k="cash" /><Roll to={stats.cash} format={money} />{hints.cash ? <Mark k="cash" size={hints.cash} /> : null}<Pop k="cash" v={stats.cash} /><span className="font-medium text-(--soft)">{quarterLabel(qi)}</span></p>
        </div>
        <div className="flex max-md:-mr-1">
          <Icon label="Open the feed" onClick={onFeed}><path fillRule="evenodd" d="M6 1h12v22H6zM8 4v14h8V4zM10.500 19.500v1.500h3v-1.500z" /></Icon>
          <Knobs {...{ muted, onToggleSound, onMenu }} />
        </div>
      </div>
      <ul className="max-md:fixed max-md:inset-x-0 max-md:top-[calc(var(--edge,36dvh)-38px)] max-md:grid max-md:grid-cols-4 max-md:gap-2.5 max-md:bg-(--panel) max-md:px-4 max-md:pb-1 max-md:pt-2.5 md:mt-6 md:grid md:w-[270px] md:gap-3">
        {STATS.filter(({ key }) => key !== 'cash').map(({ key, label }) => {
          const v = stats[key], low = v < 25;
          return (
            <li key={key} aria-label={`${label}: ${Math.round(v)} of 100${low ? ', low' : ''}`} className="relative flex items-center gap-1.5 md:gap-2.5">
              <span className="grid place-items-center" style={hints[key] ? { animation: 'bump .5s ease-in-out infinite' } : undefined}><StatIcon k={key} /></span>
              <div className="flex-1" aria-hidden="true">
                <p className="hidden justify-between text-[15px] font-semibold leading-tight [text-shadow:0_1px_8px_var(--sky1)] md:flex"><span>{label}{hints[key] ? <Mark k={key} size={hints[key]!} /> : null}</span><span className="num" style={low ? { color: 'var(--spot)' } : undefined}><Roll to={v} format={(n) => `${Math.round(n)}`} /></span></p>
                <div className="h-2.5 overflow-hidden rounded-[2px] bg-[#0007] md:mt-1 md:h-3"><div className="h-full origin-left transition-transform duration-700" style={{ transform: `scaleX(${v / 100})`, background: low ? 'var(--spot)' : statColor(key) }} /></div>
              </div>
              <Pop k={key} v={v} />
            </li>
          );
        })}
      </ul>
    </header>
  );
}

interface KnobProps { muted: boolean; onToggleSound(): void; onMenu(): void }
const Knobs = ({ muted, onToggleSound, onMenu }: KnobProps) => (
  <>
    <Icon label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={onToggleSound}><path d="M2 8h5l7-6v20l-7-6H2z" />{muted ? <path d="M17 9l5 6m0-6l-5 6" stroke="currentColor" strokeWidth="2" /> : <path d="M17 8q3 4 0 8M20 5q5 7 0 14" fill="none" stroke="currentColor" strokeWidth="2" />}</Icon>
    <Icon label="Menu" onClick={onMenu}><path d="M2 4h20v3H2zM2 10.500h20v3H2zM2 17h20v3H2z" /></Icon>
  </>
);
/** Sound and menu, for the screens without meters. Title cards lie on top of it. */
export const Corner = (p: KnobProps) => <div className="fixed right-2 top-3 z-20 flex rounded-(--corner) bg-[color-mix(in_srgb,var(--sky1)_60%,transparent)] md:right-7 md:top-6"><Knobs {...p} /></div>;

const Mark = ({ k, size }: { k: StatKey; size: 1 | 2 }) => <span className="ml-1.5 inline-block rounded-full align-middle" style={{ width: size * 4 + 3, height: size * 4 + 3, background: statColor(k) }} />;
function Icon({ label, onClick, children }: { label: string; onClick(): void; children: ReactNode }) {
  return <button aria-label={label} title={label} onClick={onClick} className="grid size-11 place-items-center rounded-(--corner) hover:bg-(--field-2)"><svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">{children}</svg></button>;
}
