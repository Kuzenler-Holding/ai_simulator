import { useEffect, useRef, useState, type ReactNode } from 'react';
import { quarterLabel } from '../data/market';
import { ROUTES } from '../data/routes';
import { isThreatPassing } from '../data/threats';
import * as E from '../store/engine';
import type { CharacterClassId, GameState, StatKey } from '../types/game';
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
  s: GameState;
  qi: number; /** Your job, and what your answers call you */ life: string; stats: Record<StatKey, number>; muted: boolean;
  onToggleSound(): void; onFeed(): void; onMenu(): void; onBars(): void;
}

function classPressureCard(s: GameState): { label: string; value: string; pct?: number; warn?: boolean } {
  const exp = E.expensesNow(s), sal = E.salaryNow(s);
  if (s.classId === 'white_collar') {
    if (E.hasFlag(s, 'laid_off')) return { label: 'Status', value: 'Optimized (+2 time)' };
    return { label: 'Optimization radar', value: `${Math.round(s.radar)} / 100`, pct: s.radar, warn: s.radar >= 70 };
  }
  if (s.classId === 'neet') {
    const talks = Math.max(0, 2 - s.ultimatums);
    return { label: 'Family patience', value: `${3 - s.familyPressure}/3 qtrs · ${talks} talk${talks === 1 ? '' : 's'} left`, pct: Math.max(0, ((3 - s.familyPressure) / 3) * 100), warn: s.familyPressure >= 2 || s.ultimatums >= 1 };
  }
  if (s.classId === 'bro') return { label: 'Follower income', value: `${money(sal)} / qtr`, warn: s.stats.hype < 25 };
  if (s.classId === 'artist') return { label: 'Commissions', value: `${money(sal)} vs ${money(exp)} rent`, warn: sal < exp * 0.7 };
  if (s.classId === 'student') {
    const st = E.hasFlag(s, 'junior_job') ? 'Junior role' : E.hasFlag(s, 'graduated') ? 'Graduated' : 'Studying';
    return { label: 'Degree status', value: `${st} · ${money(sal)}/q` };
  }
  return { label: 'Pension vs rent', value: `${money(sal)} / ${money(exp)}`, warn: sal < exp };
}

/** What keeps you going: one counter, one number, four bars, and a crisp status dock on desktop. */
export function Meters({ s, qi, life, stats, muted, onToggleSound, onFeed, onMenu, onBars }: Props) {
  const worth = E.netWorth(s), assets = E.portfolioValue(s) + s.gpus * E.gpuSellPrice(s);
  const pressure = classPressureCard(s);
  const streak = s.botStreak ?? 0;
  const threat = s.threat;
  const threatPassing = threat ? isThreatPassing(s, threat, worth) : true;

  return (
    <header className="max-md:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--sky1)_88%,transparent)_55%,transparent)] max-md:pb-5 md:pointer-events-auto md:flex md:h-[calc(100dvh-13dvh)] md:flex-col md:overflow-y-auto md:p-6 md:scrollbar-none short:md:p-4">
      <div className="flex items-start justify-between p-3 md:p-0">
        <div className="[text-shadow:0_1px_10px_var(--sky1)]">
          <h2 className="num whitespace-nowrap text-[30px] md:text-[50px] short:md:text-[42px]">Day {dayOf(qi)}</h2>
          <p className="num relative mt-1 flex w-max items-center gap-1.5 text-[16px] font-semibold md:text-[19px]"><StatIcon k="cash" /><Roll to={stats.cash} format={money} /><Pop k="cash" v={stats.cash} /><span className="font-medium text-(--soft)">{quarterLabel(qi)}</span></p>
          <p key={life} className="max-md:[@media(max-height:600px)]:hidden mt-0.5 text-[15px] font-semibold leading-tight text-(--glow) md:mt-1 md:text-[17px]" style={{ animation: 'rise .5s backwards' }}>{life}</p>
        </div>
        <div className="flex max-md:-mr-1">
          <Icon label="Open the feed" onClick={onFeed}><path fillRule="evenodd" d="M6 1h12v22H6zM8 4v14h8V4zM10.500 19.500v1.500h3v-1.500z" /></Icon>
          <Knobs {...{ muted, onToggleSound, onMenu }} />
        </div>
      </div>

      <ul className="max-md:fixed max-md:inset-x-0 max-md:top-[calc(var(--edge,36dvh)-52px)] max-md:z-[6] max-md:grid max-md:h-[52px] max-md:grid-cols-4 max-md:items-center max-md:gap-2 max-md:border-b max-md:border-[#ffffff1a] max-md:bg-(--panel) max-md:px-3 md:relative md:mt-5 md:grid md:w-full md:max-w-[300px] md:gap-2.5 short:md:mt-3 short:md:gap-1.5">
        {STATS.filter(({ key }) => key !== 'cash').map(({ key, label }) => {
          const v = stats[key], low = v <= 15 && (qi > 0 || key === 'sanity'), end = qi === 0 && key !== 'sanity' ? '' : v <= 3 ? 'bar-low bar-empty' : low ? 'bar-low' : v >= 88 ? 'bar-high' : '';
          return (
            <li key={key} title={HELP[key]} aria-label={`${label}: ${Math.round(v)} of 100${v <= 3 ? ', empty' : low ? ', very low' : v >= 88 ? ', nearly full' : ''}`} className={`relative grid grid-cols-[auto_1fr] items-center gap-x-1 md:flex md:gap-2.5 ${end}`}>
              <span className="col-span-2 text-[12px] font-semibold leading-tight max-[359px]:text-[11px] md:hidden" aria-hidden="true">{label}</span>
              <span className="icon grid place-items-center"><StatIcon k={key} /></span>
              <div className="flex-1" aria-hidden="true">
                <p className="hidden justify-between text-[14px] font-semibold leading-tight [text-shadow:0_1px_3px_#000,0_0_10px_#000c] md:flex"><span>{label}</span><span className="num" style={low ? { color: 'var(--spot)' } : undefined}><Roll to={v} format={(n) => `${Math.round(n)}`} /></span></p>
                <div className="gauge h-2.5 overflow-hidden rounded-[2px] bg-[#0007] md:mt-1 md:h-2.5"><div className="fill h-full origin-left transition-transform duration-700" style={{ transform: `scaleX(${v / 100})`, backgroundColor: low ? 'var(--spot)' : statColor(key) }} /></div>
              </div>
              <Pop k={key} v={v} />
            </li>
          );
        })}
        <li className="absolute inset-0"><button className="pointer-events-auto h-full w-full" aria-label="What the bars mean" onClick={onBars} /></li>
      </ul>

      {/* Desktop Status Dock: fills the lower-left monitor space with live run telemetry */}
      <div className="hidden md:mt-5 md:grid md:w-full md:max-w-[300px] md:gap-2.5 short:md:mt-3 short:md:gap-2">
        <div className="rounded-[10px] border border-[#ffffff18] bg-[#0b1115b8] px-3 py-2.5 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2 text-[12px] font-bold uppercase tracking-wider text-(--soft)">
            <span className="num">Q{qi + 1} / 18</span>
            <span className="num text-[11px] font-semibold text-(--glow)">{Math.round(((qi + 1) / 18) * 100)}%</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#ffffff18]">
            <div className="h-full rounded-full bg-(--glow) transition-[width] duration-500" style={{ width: `${Math.min(100, ((qi + 1) / 18) * 100)}%` }} />
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1 text-[13px]">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-(--soft)">Net worth</p>
              <p className="num font-bold" style={{ color: worth < 0 ? 'var(--spot)' : 'var(--ink)' }}>{money(worth)}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wide text-(--soft)">{s.debt > 0 ? 'Debt' : 'Assets'}</p>
              <p className="num font-bold" style={{ color: s.debt > 0 ? 'var(--spot)' : 'var(--ink)' }}>{s.debt > 0 ? `-${money(s.debt)}` : money(assets)}</p>
            </div>
          </div>
          {(s.nvdaShares > 0 || s.gpus > 0 || s.hustles.length > 0 || s.sub > 0) && (
            <div className="mt-2 flex flex-wrap gap-1.5 border-t border-[#ffffff14] pt-2 text-[11px] font-semibold text-(--soft)">
              {s.nvdaShares > 0 && <span className="rounded bg-[#ffffff12] px-1.5 py-0.5 text-(--ink)">NVDA {s.nvdaShares.toFixed(1)}</span>}
              {s.gpus > 0 && <span className="rounded bg-[#ffffff12] px-1.5 py-0.5 text-(--ink)">{s.gpus} GPU</span>}
              {s.hustles.length > 0 && <span className="rounded bg-[#ffffff12] px-1.5 py-0.5 text-(--ink)">{s.hustles.length} hustle{s.hustles.length > 1 ? 's' : ''}</span>}
              {s.sub > 0 && <span className="rounded bg-[#ffffff12] px-1.5 py-0.5 text-(--ink)">${s.sub}/mo</span>}
            </div>
          )}
        </div>

        <div className="rounded-[10px] border border-[#ffffff18] bg-[#0b1115b8] px-3 py-2 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="font-semibold text-(--soft)">{pressure.label}</span>
            <span className="num font-bold" style={{ color: pressure.warn ? 'var(--spot)' : 'var(--ink)' }}>{pressure.value}</span>
          </div>
          {pressure.pct !== undefined && (
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#ffffff18]">
              <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${Math.min(100, Math.max(0, pressure.pct))}%`, backgroundColor: pressure.warn ? 'var(--spot)' : 'var(--glow)' }} />
            </div>
          )}
        </div>

        {threat && (
          <div
            className="rounded-[10px] px-3 py-2.5 backdrop-blur-sm"
            style={{
              background: threatPassing ? '#0f2419d4' : '#2a120fd9',
              boxShadow: threatPassing ? 'inset 0 0 0 1px #8fd46a55' : 'inset 0 0 0 1.5px var(--spot)',
            }}
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider">
              <span style={{ color: threatPassing ? '#8fd46a' : 'var(--spot)' }}>
                {threatPassing ? 'Crisis · Passing' : 'Crisis · At risk'}
              </span>
              <span className="num text-(--soft)">Q{qi + 1} check</span>
            </div>
            <p className="mt-0.5 text-[13px] font-extrabold leading-tight text-(--ink)">{threat.title}</p>
            <p className="num mt-0.5 text-[12px] font-bold" style={{ color: threatPassing ? '#bfe7aa' : '#ffb8a6' }}>{threat.checkLabel}</p>
            <p className="mt-1 text-[11px] leading-snug text-(--soft)">
              {threatPassing ? `Pass: ${threat.rewardText}` : `Fail: ${threat.penaltyText}`}
            </p>
          </div>
        )}

        {(s.route || streak > 0) && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#ffffff18] bg-[#0b1115b8] px-3 py-2 text-[12px] backdrop-blur-sm">
            {s.route ? (
              <div className="min-w-0">
                <p className="font-bold leading-tight" style={{ color: `var(--route-${s.route})` }}>{ROUTES[s.route].name}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-(--soft)">{ROUTES[s.route].perk}</p>
              </div>
            ) : <span className="text-(--soft)">No route locked yet</span>}
            {streak > 0 && <span className="num shrink-0 rounded-full bg-(--glow) px-2 py-0.5 text-[11px] font-bold text-(--on-glow)">Bots {streak}x</span>}
          </div>
        )}
      </div>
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
const FEED_BAR_INK: Record<CharacterClassId, string> = {
  white_collar: '#39444b', student: '#eef4ee', neet: '#86d3a4', bro: '#f3e9f8', artist: '#5a4038', retiree: '#f0efe6',
};
/** Sound and menu, for the screens without meters. Title cards lie on top of it. */
export const Corner = ({ bare, feed, who, ...p }: KnobProps & { /** No plate behind them, on the first screen */ bare?: boolean; feed?: boolean; who?: CharacterClassId | null }) => (
  <div
    className={`corner fixed right-2 top-3 z-20 flex rounded-(--corner) md:right-7 md:top-6 ${bare || feed ? '' : 'bg-[color-mix(in_srgb,var(--sky1)_60%,transparent)]'}`}
    style={feed && who ? { color: FEED_BAR_INK[who] } : bare ? { color: '#e4e5dc' } : undefined}
    data-feed={feed || undefined}
  >
    <Knobs {...p} />
  </div>
);

function Icon({ label, onClick, children }: { label: string; onClick(): void; children: ReactNode }) {
  return <button aria-label={label} title={label} onClick={onClick} className="grid size-11 place-items-center rounded-(--corner) hover:bg-(--field-2)"><svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">{children}</svg></button>;
}
