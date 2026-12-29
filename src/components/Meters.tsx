import { useEffect, useRef, useState, type ReactNode } from 'react';
import { quarterLabel } from '../data/market';
import type { StatKey } from '../types/game';
import { money, Roll, signed, STATS, statColor, StatIcon } from './ui';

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

/** One line each. What a bar is, never what moves it. */
export const HELP: Record<StatKey, string> = {
  cash: 'Pays the rent every quarter.', sanity: 'How well you are holding up.', authenticity: 'Whether people believe it\'s really you. Without it, side jobs pay less.',
  aiSkill: 'Opens better side jobs and pays more for them. It fades every January.', hype: 'How many people are watching. Side jobs pay more, but strangers wear you out.',
};

interface Props {
  qi: number; /** Your job, and what your answers call you */ life: string; stats: Record<StatKey, number>; muted: boolean;
  onToggleSound(): void; onFeed(): void; onMenu(): void; onBars(): void;
}

/** What keeps you going: one counter, one number, four bars. */
export function Meters({ qi, life, stats, muted, onToggleSound, onFeed, onMenu, onBars }: Props) {
  return (
    <header className="max-md:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--sky1)_88%,transparent)_55%,transparent)] max-md:pb-5 md:pointer-events-auto md:p-8 short:md:p-5">
      <div className="flex items-start justify-between p-3 md:p-0">
        <div className="[text-shadow:0_1px_10px_var(--sky1)]">
          <h2 className="num whitespace-nowrap text-[30px] md:text-[54px] short:md:text-[44px]">Day {dayOf(qi)}</h2>
          <p className="num relative mt-1 flex w-max items-center gap-1.5 text-[16px] font-semibold md:text-[20px]"><StatIcon k="cash" /><Roll to={stats.cash} format={money} /><Pop k="cash" v={stats.cash} /><span className="font-medium text-(--soft)">{quarterLabel(qi)}</span></p>
          <p key={life} className="max-md:[@media(max-height:600px)]:hidden mt-0.5 text-[15px] font-semibold leading-tight text-(--glow) md:mt-1 md:text-[18px]" style={{ animation: 'rise .5s backwards' }}>{life}</p>
        </div>
        <div className="flex max-md:-mr-1">
          <Icon label="Open the feed" onClick={onFeed}><path fillRule="evenodd" d="M6 1h12v22H6zM8 4v14h8V4zM10.500 19.500v1.500h3v-1.500z" /></Icon>
          <Knobs {...{ muted, onToggleSound, onMenu }} />
        </div>
      </div>
      <ul className="max-md:fixed max-md:inset-x-0 max-md:top-[calc(var(--edge,36dvh)-51px)] max-md:grid max-md:h-[52px] max-md:grid-cols-4 max-md:items-center max-md:gap-2 max-md:bg-(--panel) max-md:px-3 md:relative md:mt-6 md:grid md:w-[270px] md:gap-3 short:md:mt-3 short:md:gap-1.5">
        {STATS.filter(({ key }) => key !== 'cash').map(({ key, label }) => {
          const v = stats[key], low = v <= 15 && (qi > 0 || key === 'sanity'), end = qi === 0 && key !== 'sanity' ? '' : v <= 3 ? 'bar-low bar-empty' : low ? 'bar-low' : v >= 88 ? 'bar-high' : '';
          return (
            <li key={key} title={HELP[key]} aria-label={`${label}: ${Math.round(v)} of 100${v <= 3 ? ', empty' : low ? ', very low' : v >= 88 ? ', nearly full' : ''}`} className={`relative grid grid-cols-[auto_1fr] items-center gap-x-1 md:flex md:gap-2.5 ${end}`}>
              <span className="col-span-2 text-[12px] font-semibold leading-tight max-[359px]:text-[11px] md:hidden" aria-hidden="true">{label}</span>
              <span className="icon grid place-items-center"><StatIcon k={key} /></span>
              <div className="flex-1" aria-hidden="true">
                <p className="hidden justify-between text-[15px] font-semibold leading-tight [text-shadow:0_1px_3px_#000,0_0_10px_#000c] md:flex"><span>{label}</span><span className="num" style={low ? { color: 'var(--spot)' } : undefined}><Roll to={v} format={(n) => `${Math.round(n)}`} /></span></p>
                <div className="gauge h-2.5 overflow-hidden rounded-[2px] bg-[#0007] md:mt-1 md:h-3"><div className="fill h-full origin-left transition-transform duration-700" style={{ transform: `scaleX(${v / 100})`, backgroundColor: low ? 'var(--spot)' : statColor(key) }} /></div>
              </div>
              <Pop k={key} v={v} />
            </li>
          );
        })}
        <li className="absolute inset-0"><button className="pointer-events-auto h-full w-full" aria-label="What the bars mean" onClick={onBars} /></li>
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
export const Corner = ({ bare, ...p }: KnobProps & { /** No plate behind them, on the first screen */ bare?: boolean }) => <div className={`corner fixed right-2 top-3 z-20 flex rounded-(--corner) md:right-7 md:top-6 ${bare ? 'text-[#e4e5dc] [--field-2:#0003]' : 'bg-[color-mix(in_srgb,var(--sky1)_60%,transparent)]'}`}><Knobs {...p} /></div>;

function Icon({ label, onClick, children }: { label: string; onClick(): void; children: ReactNode }) {
  return <button aria-label={label} title={label} onClick={onClick} className="grid size-11 place-items-center rounded-(--corner) hover:bg-(--field-2)"><svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">{children}</svg></button>;
}
