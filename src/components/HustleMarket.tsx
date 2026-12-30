import { useState, type ReactNode } from 'react';
import { hustleById } from '../data/hustles';
import { marketAt, quarterLabel } from '../data/market';
import { FEED } from '../data/socialFeed';
import { sfx, type SfxName } from '../lib/audio';
import { foley } from '../lib/foley';
import * as E from '../store/engine';
import type { GameState, StatDelta, SubTier } from '../types/game';
import { money, signed, STATS, statColor, StatIcon } from './ui';
import { Visit } from './Visit';

export type Act = (fn: (s: GameState) => void, sound?: SfxName) => void;

function Gains({ d }: { d: StatDelta }) {
  return <span className="num flex flex-wrap gap-x-3 gap-y-1 text-[16px] font-bold">{STATS.filter(({ key }) => d[key]).map(({ key, label }) => <span key={key} className="inline-flex items-center gap-1" style={{ color: d[key]! > 0 ? statColor(key) : 'var(--spot)' }}><StatIcon k={key} size={15} />{signed(key, d[key]!)}<span className="sr-only">{label}</span></span>)}</span>;
}
function Row({ title, note, children }: { title: ReactNode; note?: ReactNode; children?: ReactNode }) {
  return (
    <li className="sheet flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-3.5 md:p-4">
      <div className="flex-[1_1_200px]"><p className="num text-[18px] font-bold leading-snug">{title}</p>{note && <p className="num mt-0.5 text-pretty text-[16px] leading-snug text-(--soft)">{note}</p>}</div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </li>
  );
}
function Do({ off, on, children, onClick }: { off?: boolean; on?: boolean; children: ReactNode; onClick(): void }) {
  return <button aria-disabled={off || undefined} aria-pressed={on} onClick={() => (off ? sfx.error() : onClick())} className={`btn num !px-4 text-[17px] ${on ? 'btn-main' : 'btn-dim'}`}>{children}</button>;
}

const TABS = ['Your time', 'Side jobs', 'Your money'] as const;

/** Between the cards and the bills: spend your time, then your money. */
export function HustleMarket({ s, act, onDone }: { s: GameState; act: Act; onDone(): void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Your time'), [ringing, setRinging] = useState(false);
  const spent = Object.entries(s.actions).filter(([k]) => k !== 'nvda' && !k.startsWith('push:')).reduce((n, [, v]) => n + v, 0), total = s.time + spent;
  const people = E.callable(s);
  const jobs = s.hustles.map((a) => ({ a, h: hustleById(a.id, s.classId) }));
  // What already went into this quarter, in the order of the list
  const used = [...jobs.flatMap(({ a, h }) => (s.actions[`run:${a.id}`] ? [h.name] : [])), ...E.QUICK_ACTIONS.flatMap((q) => Array(s.actions[q.id] ?? 0).fill(q.label) as string[]), ...(s.actions.visit ? ['Company'] : [])];
  while (used.length < spent) used.push('Setting up');
  return (
    <section className="win wide plan" aria-label="Your own time">
      <header><h2>The rest of {quarterLabel(s.qi)} is yours</h2>
        <div role="tablist">{TABS.map((t) => <button key={t} role="tab" aria-selected={t === tab} onClick={() => { (t === 'Side jobs' ? sfx.shopBell : foley.tab)(); setTab(t); }}>{t}</button>)}</div>
      </header>
      <div className="flex-1 py-4" role="tabpanel" aria-label={tab}>
        {tab === 'Your time' && (
          <ul className="todo">
            {jobs.map(({ a, h }) => {
              const on = !!s.actions[`run:${a.id}`], pushed = !!s.actions[`push:${a.id}`], off = !on && s.time < 1;
              const pot = Math.round(a.pot ?? 0), risk = E.hustleBustRisk(a), canLuck = h.kind !== 'human';
              return (
                <li key={a.id} className="grid gap-1.5">
                  <button className="slip" data-on={on || undefined} aria-pressed={on} aria-disabled={off || undefined} onClick={() => { if (off) return sfx.error(); foley.spend('gig', s.classId!); act((g) => E.runHustle(g, a.id), 'lean'); }}>
                    <Doodle id="job" /><span><b>{h.name}{pot > 0 && <i className="num ml-1.5 rounded bg-[#ffd447] px-1.5 py-0.5 text-[11px] font-extrabold text-[#17110a]">Pot {money(pot)}</i>}</b><Gains d={{ cash: E.hustleNet(s, h, a.startQi) }} /></span>
                  </button>
                  {canLuck && (
                    <div className="flex flex-wrap gap-1.5 px-1">
                      <button
                        type="button"
                        aria-pressed={pushed}
                        aria-disabled={(!on && s.time < 1) || undefined}
                        onClick={() => {
                          if (!on && s.time < 1) { sfx.error(); return; }
                          act((g) => E.togglePushHustle(g, a.id), pushed ? 'tap' : 'commit');
                        }}
                        className="num min-h-[34px] flex-1 rounded-[8px] px-2.5 text-[12px] font-extrabold transition-colors"
                        style={pushed
                          ? { background: '#ff6a4d', color: '#1a0c07' }
                          : { background: 'var(--field)', color: 'var(--ink)', boxShadow: 'inset 0 0 0 1px #ffffff24' }}
                        title="Double earnings into unbanked Trend Pot, or lose pot & -14 Sanity on bust"
                      >
                        {pushed ? `🔥 Pushing Luck (${risk}% bust)` : `🔥 Push Luck (${risk}% bust)`}
                      </button>
                      {pot > 0 && (
                        <button
                          type="button"
                          onClick={() => act((g) => E.bankHustle(g, a.id), 'pour')}
                          className="num min-h-[34px] rounded-[8px] bg-[#8fd46a] px-3 text-[12px] font-extrabold text-[#12181b] hover:brightness-110"
                        >
                          Bank {money(pot)} now
                        </button>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
            {E.QUICK_ACTIONS.map((q) => {
              const n = s.actions[q.id] ?? 0, off = s.time < 1 || n >= q.max;
              return <li key={q.id}><button className="slip" data-on={n > 0 || undefined} aria-disabled={off || undefined} onClick={() => { if (off) return sfx.error(); foley.spend(q.id, s.classId!); act((g) => E.quickAction(g, q.id), q.id === 'gig' ? 'cash' : 'lean'); }}>
                <Doodle id={q.id} /><span><b>{q.label}{n > 0 && q.max > 1 && <i className="num whitespace-nowrap"> {n} of {q.max}</i>}</b><Gains d={E.shown(s, q.effect(s))} /></span></button></li>;
            })}
            {people.length > 0 && (
              <li><button className="slip" data-on={!!s.actions.visit || undefined} aria-disabled={s.time < 1 || !!s.actions.visit || undefined} onClick={() => (s.time < 1 || s.actions.visit ? sfx.error() : setRinging(true))}>
                <Doodle id="visit" /><span><b>{s.actions.visit ? 'Somebody came over' : 'Have someone over'}</b><Gains d={E.shown(s, { sanity: E.TUNING.visit.sanity })} /></span></button></li>
            )}
          </ul>
        )}
        {tab === 'Side jobs' && <Jobs s={s} act={act} onNeedTime={() => { foley.tab(); setTab('Your time'); }} />}
        {tab === 'Your money' && <Money s={s} act={act} />}
      </div>
      <footer>
        <ol aria-label={`Time left: ${s.time}`}>{Array.from({ length: total }, (_, i) => <li key={`${i}${used[i] ?? ''}`} data-used={i < used.length || undefined}>{used[i] ?? 'Free'}</li>)}</ol>
        {!spent && E.canRepeat(s) && <button className="btn" onClick={() => { foley.spend('gig', s.classId!); act(E.repeatPlan, 'lean'); }}>Same as last time</button>}
        <button className={`btn ${s.time ? '' : 'btn-main'}`} onClick={onDone}>End the quarter</button>
      </footer>
      {ringing && <Visit s={s} people={people} onAsk={(id) => act((g) => E.haveOver(g, id), 'lean')} onClose={() => setRinging(false)} />}
    </section>
  );
}

/** Drawn like everything else that stands in your room */
const D = '#1c272e', DOODLE: Record<string, ReactNode> = {
  learn: <><path fill="#4d7780" d="M6 14q14-6 26 2 12-8 26-2v36q-14-6-26 2-12-8-26-2Z" /><path fill="#e9e4d8" d="M10 16q11-4 21 2v31q-10-6-21-3ZM54 16q-11-4-21 2v31q10-6 21-3Z" /><path fill="none" stroke={D} strokeWidth="2" d="M14 24h12M14 30h12M14 36h9M38 24h12M38 30h8" /></>,
  grass: <><path fill="#6fb074" d="M4 56q2-22-4-34 10 8 12 24 0-22 8-36 2 20-2 38 6-20 16-28-6 16-6 30 6-14 18-20-8 12-10 26Z" transform="translate(6)" /><path fill="#4e8a55" d="M2 54h60v6H2Z" /><circle cx="50" cy="16" r="8" fill="#e2b04a" /></>,
  human: <><path fill="#e9e4d8" d="M8 8h36v50H8Z" /><path fill="none" stroke="#5f727c" strokeWidth="2" d="M14 20h22M14 28h24M14 36h16" /><path fill="#e2b04a" d="M56 12l6 6-28 28-8 2 2-8Z" /><path fill={D} d="M28 40l6 6-8 2Z" /></>,
  posting: <><path fill="#c43d2b" d="M8 26h12l28-16v44L20 38H8Z" /><path fill="#8e2a1e" d="M8 32h40v22L20 38H8Z" /><path fill={D} d="M16 38h10l4 18H20Z" /><path fill="none" stroke="#c98d4c" strokeWidth="3" d="M54 24q6 8 0 16M59 18q9 14 0 28" /></>,
  gig: <><path fill="#44693f" d="M6 22h48v26H6Z" /><path fill="#8dbb7c" d="M10 18h48v26H10Z" /><circle cx="34" cy="31" r="8" fill="#44693f" /><path fill="#44693f" d="M14 22h6v3h-6ZM48 37h6v3h-6Z" /></>,
  job: <><path fill="#8a6040" d="M6 22h52v32H6Z" /><path fill="none" stroke="#5f4029" strokeWidth="4" d="M22 21v-8h20v8" /><path fill="#5f4029" d="M6 34h52v4H6Z" /><path fill="#e2b04a" d="M28 32h8v8h-8Z" /></>,
  visit: <><path fill="#b5643c" d="M8 10h14v24H8ZM42 10h14v24H42Z" /><path fill="#8a4a2b" d="M6 34h18v5H6ZM40 34h18v5H40ZM7 39h3v18H7ZM20 39h3v18h-3ZM41 39h3v18h-3ZM54 39h3v18h-3Z" /><path fill="#e9e4d8" d="M27 26h10v9H27Z" /><path fill="none" stroke="#9fb0b7" strokeWidth="2" d="M30 22q3-4 0-8M35 22q3-4 0-8" /></>,
};
const Doodle = ({ id }: { id: string }) => <svg className="doodle" viewBox="0 0 64 64" aria-hidden="true">{DOODLE[id]}</svg>;

function Jobs({ s, act, onNeedTime }: { s: GameState; act: Act; onNeedTime(): void }) {
  const open = E.availableHustles(s).filter((h) => !s.hustles.some((a) => a.id === h.id) && E.saturation(h, s.qi) > 0.25).sort((a, b) => E.hustleAge(a, s.qi) - E.hustleAge(b, s.qi)).slice(0, 5);
  const kindLabel = { tech: 'Tech', content: 'Content', human: 'Human' } as const;
  return (
    <ul className="grid gap-2 pb-10">
      {s.time < 2 && (
        <li className="flex flex-wrap items-center justify-between gap-2 rounded-(--corner) bg-[#e9dfc4] px-3.5 py-2.5 text-[15px] font-semibold text-[#1d1a12]">
          <span>Starting a side job takes two free evenings.</span>
          <button className="btn !min-h-[38px] !bg-[#1d1a12] !px-3.5 text-[14px] !text-[#f4f5f1]" onClick={onNeedTime}>Free up evenings in Your time</button>
        </li>
      )}
      {s.hustles.map((a) => {
        const h = hustleById(a.id, s.classId), sat = E.saturation(h, s.qi), worth = E.exitValue(s, a);
        const pot = Math.round(a.pot ?? 0), risk = E.hustleBustRisk(a), pushed = !!s.actions[`push:${a.id}`], on = !!s.actions[`run:${a.id}`];
        return (
          <Row
            key={a.id}
            title={
              <span className="flex flex-wrap items-center gap-2">
                <span>Yours: {h.name}</span>
                <span className="rounded-full bg-(--field-2) px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-(--soft)">{kindLabel[h.kind]}</span>
                {pot > 0 && <span className="num rounded-full bg-[#ffd447] px-2 py-0.5 text-[11px] font-extrabold text-[#17110a]">Trend Pot {money(pot)}</span>}
              </span>
            }
            note={
              <>
                {h.kind === 'human'
                  ? 'Never goes out of fashion.'
                  : `${sat < 0.6 ? 'The market is full of slop.' : E.saturation(h, s.qi + 1) < 1 ? 'Others are catching on. A good time to sell.' : 'The market is still fresh.'} Push Luck multiplies into an unbanked pot—bust loses the pot and hits Sanity −14.`}
              </>
            }
          >
            {h.kind !== 'human' && (
              <Do on={pushed} off={!on && s.time < 1} onClick={() => act((g) => E.togglePushHustle(g, a.id), pushed ? 'tap' : 'commit')}>
                {`🔥 Push (${risk}% bust)`}
              </Do>
            )}
            {pot > 0 && (
              <Do onClick={() => act((g) => E.bankHustle(g, a.id), 'pour')}>
                Bank {money(pot)}
              </Do>
            )}
            <Do onClick={() => act((g) => E.closeHustle(g, a.id), worth + pot ? 'cash' : 'drop')}>
              {worth + pot ? `Sell for ${money(worth + pot)}` : 'Shut it down'}
            </Do>
          </Row>
        );
      })}
      {open.map((h) => {
        const why = E.hustleBlock(s, h), sat = E.saturation(h, s.qi);
        const satBadge = h.kind === 'human' ? 'Evergreen' : sat > 1 ? 'Fresh' : sat < 0.6 ? 'Slop' : 'Cooling';
        return (
          <Row
            key={h.id}
            title={<span className="flex flex-wrap items-center gap-2"><span>{h.name}</span><span className="rounded-full bg-(--field-2) px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-(--soft)">{kindLabel[h.kind]}</span><span className="rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide" style={{ background: sat < 0.6 ? 'var(--spot)' : 'var(--glow)', color: sat < 0.6 ? '#1a0c07' : 'var(--on-glow)' }}>{satBadge}</span></span>}
            note={<>{h.description} <span className="font-semibold text-(--ink)">Brings about {money(E.hustleNet(s, h, s.qi))} a quarter if you work on it.</span> <b className="font-bold text-(--glow)">{sat > 1 ? 'Nobody else is doing it yet.' : sat < 0.6 ? 'Everybody is already doing it.' : 'Still some room.'}</b>{why && <span className="block text-(--spot)">{why}</span>}</>}
          >
            <Do off={!!why} onClick={() => act((g) => E.openHustle(g, h.id), 'commit')}>Start: {h.setupCost ? money(h.setupCost) : 'free'}, 2 evenings</Do>
          </Row>
        );
      })}
    </ul>
  );
}

function Money({ s, act }: { s: GameState; act: Act }) {
  const m = E.market(s), room = E.nvdaRoom(s), value = E.portfolioValue(s), cash = s.stats.cash;
  const tip = s.feedUse.tip === undefined ? null : FEED[s.qi][s.feedUse.tip];
  const plan: [SubTier, string][] = [[0, 'Free'], [20, '$20'], [200, '$200 Pro']];
  const loanInt = E.loanInterestNow(s), bills = E.projectedBills(s), gpuPow = E.gpuPower(s);
  return (
    <ul className="grid gap-2 pb-12">
      {tip && <li className="rounded-(--corner) p-3.5" style={{ boxShadow: 'inset 0 0 0 2px var(--glow)' }}><p className="text-[16px] font-bold text-(--glow)">The tip you saved</p><p className="mt-1 text-pretty">{tip.content}</p><p className="text-[16px] text-(--soft)">{tip.author.split(' | ')[0]}</p></li>}
      <Row
        title={`${money(cash)} in cash`}
        note={`Bills this quarter: about ${money(bills)}${m.quarter === 1 && s.yearEarned ? ` (incl. ${money(E.taxNextJanuary(s))} tax)` : ''}${loanInt ? ` (incl. ${money(loanInt)} interest)` : ''}.${s.salary ? ` ${E.salaryLabel(s)}: ${money(E.salaryNow(s))}.` : ''}${gpuPow ? ` GPU power: -${money(gpuPow)} (offset by ${money(E.gpuRent(s))} rent).` : ''}${m.quarter !== 1 && E.taxNextJanuary(s) >= 1 ? ` Tax due next January, so far: ${money(E.taxNextJanuary(s))}.` : ''}`}
      />
      {E.unlocked.nvda(s.qi) && (
        <li className="sheet p-3.5 md:p-4">
          <p className="num text-[18px] font-bold">Nvidia, ${m.nvdaPrice.toFixed(2)}</p>
          <p className="num text-[16px] text-(--soft)">{value > 0.5 ? `You own ${money(value)}, ${value >= s.nvdaBasis ? 'up' : 'down'} ${money(Math.abs(value - s.nvdaBasis))}.` : 'They make the cards everything runs on. You own none.'}</p>
          <Sketch s={s} />
          <div className="mt-2 flex flex-wrap gap-2">
            <Do off={cash < 100 || room < 1} onClick={() => act((g) => E.buyNvda(g, 500), 'commit')}>{room < 1 ? 'Limit reached' : `Buy ${money(Math.min(500, room, Math.max(100, cash)))}`}</Do>
            {value > 0.5 && <><Do onClick={() => act((g) => E.sellNvda(g, 0.5), 'pour')}>Sell half</Do><Do onClick={() => act((g) => E.sellNvda(g, 1), 'pour')}>Sell all</Do></>}
          </div>
        </li>
      )}
      {E.unlocked.gpu(s.qi) && (
        <Row title={`Graphics cards, ${money(E.gpuBuyPrice(s))} each`} note={<>{s.gpus ? `You have ${s.gpus}. Rent brings ${money(E.gpuRent(s) - gpuPow)} a quarter.` : 'Rent them out, or wait for a shortage.'}{m.gpuPremium ? ' Shortage premium active: buys and sells move together.' : ''}</>}>
          <Do off={cash < E.gpuBuyPrice(s) || s.gpus >= E.TUNING.maxGpus} onClick={() => act(E.buyGpu, 'commit')}>{s.gpus >= E.TUNING.maxGpus ? 'Room is full' : 'Buy one'}</Do>
          {s.gpus > 0 && <Do onClick={() => act(E.sellGpu, 'pour')}>Sell for {money(E.gpuSellPrice(s))}</Do>}
        </Row>
      )}
      {E.unlocked.loan(s.qi) && (
        <>
          <Row title="AI subscription, per month" note={s.qi >= 13 && s.sub !== 200 ? 'Free and $20 plans now come with ads.' : 'Better tools, better side income, more AI skill.'}>
            {plan.filter(([t]) => E.subUnlocked(s.qi, t)).map(([t, label]) => <Do key={t} on={s.sub === t} onClick={() => act((g) => E.setSub(g, t))}>{label}</Do>)}
          </Row>
          <Row title={s.debt ? `You owe ${money(s.debt)}` : 'The bank would lend you something'} note={`${s.route === 'trader' ? 5 : 10}% interest every quarter.`}>
            <Do off={s.debt + E.TUNING.loanStep > E.TUNING.loanMax} onClick={() => act(E.borrow, 'cash')}>Borrow $500</Do>
            {s.debt > 0 && <Do off={cash < 1} onClick={() => act(E.repay, 'drop')}>Pay back {money(Math.min(500, s.debt))}</Do>}
          </Row>
        </>
      )}
    </ul>
  );
}

function Sketch({ s }: { s: GameState }) {
  const { qi } = s;
  const p = Array.from({ length: qi + 1 }, (_, i) => marketAt(i, s.marketTwist ?? 'historic', s.marketSeed ?? 1).nvdaPrice), hi = Math.max(...p);
  const pts = p.map((v, i) => `${(i / Math.max(1, qi)) * 292 + 4},${54 - (v / hi) * 46}`), [x, y] = pts[qi].split(',');
  return (
    <svg viewBox="0 0 300 60" className="mt-2 block w-full" role="img" aria-label={`Nvidia since late 2022, now $${p[qi].toFixed(2)}`}>
      <polyline points={pts.join(' ')} fill="none" stroke="var(--glow)" strokeWidth="3" strokeLinejoin="round" /><circle cx={x} cy={y} r="4.500" fill="var(--glow)" />
    </svg>
  );
}
