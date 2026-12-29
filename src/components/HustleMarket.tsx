import { useState, type ReactNode } from 'react';
import { nameOf } from '../data/cast';
import { hustleById } from '../data/hustles';
import { MARKET, quarterLabel } from '../data/market';
import { FEED } from '../data/socialFeed';
import { sfx, type SfxName } from '../lib/audio';
import * as E from '../store/engine';
import type { GameState, StatDelta, SubTier } from '../types/game';
import { Portrait } from './Cast';
import { money, signed, STATS, statColor, StatIcon, WindowBar } from './ui';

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
  const spent = Object.entries(s.actions).filter(([k]) => k !== 'nvda').reduce((n, [, v]) => n + v, 0), total = s.time + spent;
  const people = E.callable(s);
  const tile = 'btn flex min-h-[104px] w-full flex-col items-start justify-between gap-2 !p-3.5 text-left md:!p-4';
  return (
    <section className="win wide flex flex-1 flex-col px-4 pt-4 md:px-[30px] md:pt-[26px]" aria-label="Your own time">
      <WindowBar title="Planner" icon="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4" />
      <h2 className="text-[34px] md:text-[clamp(34px,3vw,46px)]">The rest of {quarterLabel(s.qi)} is yours</h2>
      <div role="tablist" className="mt-4 grid grid-cols-3 gap-1.5">
        {TABS.map((t) => <button key={t} role="tab" aria-selected={t === tab} className={`btn !px-1 text-[16px] md:text-[18px] ${t === tab ? 'btn-main' : 'btn-dim'}`} onClick={() => { sfx.swipe(); setTab(t); }}>{t}</button>)}
      </div>
      <div className="flex-1 py-4" role="tabpanel" aria-label={tab}>
        {tab === 'Your time' && (
          <>
            <ul className="grid grid-cols-2 gap-2">
              {s.hustles.map((a) => {
                const h = hustleById(a.id, s.classId), on = !!s.actions[`run:${a.id}`];
                return <li key={a.id} className="col-span-2"><button className={`${tile} !min-h-[84px]`} style={on ? { boxShadow: 'inset 0 0 0 3px var(--glow)' } : undefined} aria-pressed={on} aria-disabled={(!on && s.time < 1) || undefined} onClick={() => (on || s.time ? act((g) => E.runHustle(g, a.id), on ? 'tap' : 'up') : sfx.error())}>
                  <span className="text-[18px] font-bold leading-tight">{on ? `Working on ${h.name}` : `Work on ${h.name}`}</span><Gains d={{ cash: E.hustleNet(s, h, a.startQi) }} /></button></li>;
              })}
              {E.QUICK_ACTIONS.map((q) => {
                const n = s.actions[q.id] ?? 0, off = s.time < 1 || n >= q.max;
                return <li key={q.id}><button className={tile} aria-disabled={off || undefined} onClick={() => (off ? sfx.error() : act((g) => E.quickAction(g, q.id), q.id === 'gig' ? 'cash' : 'up'))}>
                  <span className="text-[18px] font-bold leading-tight">{q.label}{n > 0 && <span className="num text-(--glow)"> {n} of {q.max}</span>}</span><Gains d={E.shown(s, q.effect(s))} /></button></li>;
              })}
              {people.length > 0 && (
                <li><button className={tile} aria-expanded={ringing} aria-disabled={s.time < 1 || !!s.actions.visit || undefined} onClick={() => (s.time < 1 || s.actions.visit ? sfx.error() : (sfx.ping(), setRinging(!ringing)))}>
                  <span className="text-[18px] font-bold leading-tight">{s.actions.visit ? 'Somebody came over' : 'Have someone over'}</span><span className="flex flex-wrap gap-x-3 text-[16px] font-bold text-(--glow)"><Gains d={E.shown(s, { sanity: E.TUNING.visit.sanity })} />Trust +1</span></button></li>
              )}
              {ringing && !s.actions.visit && (
                <li className="sheet col-span-2 p-3.5"><p className="font-bold">Who do you call?</p>
                  <ul className="mt-2 grid grid-cols-4 gap-2">{people.slice(0, 8).map((id) => <li key={id}><button className="w-full text-[15px] font-semibold leading-tight" onClick={() => { act((g) => E.haveOver(g, id), 'trust'); setRinging(false); }}><span className="mb-1 block aspect-[320/340] overflow-hidden rounded-(--corner)"><Portrait id={id} /></span>{nameOf(id)}</button></li>)}</ul></li>
              )}
            </ul>
          </>
        )}
        {tab === 'Side jobs' && <Jobs s={s} act={act} />}
        {tab === 'Your money' && <Money s={s} act={act} />}
      </div>
      <div className="sticky bottom-0 -mx-4 flex items-center gap-3 bg-(--panel) px-4 py-3 md:mx-0 md:px-0 md:py-5">
        <p className="flex flex-1 flex-wrap items-center gap-1.5" aria-label={`Time left: ${s.time}`}>
          {Array.from({ length: total }, (_, i) => <span key={i} className="h-7 w-3.5 rounded-[2px] transition-colors" style={{ background: i < s.time ? 'var(--glow)' : 'var(--field-2)' }} />)}
          <span className="num ml-1 font-bold">Time left: {s.time}</span>
        </p>
        <button className={`btn px-6 text-[18px] md:px-10 md:text-[20px] ${s.time ? '' : 'btn-main'}`} onClick={onDone}>End the quarter</button>
      </div>
    </section>
  );
}

function Jobs({ s, act }: { s: GameState; act: Act }) {
  const open = E.availableHustles(s).filter((h) => !s.hustles.some((a) => a.id === h.id) && E.saturation(h, s.qi) > 0.25).sort((a, b) => E.hustleAge(a, s.qi) - E.hustleAge(b, s.qi)).slice(0, 5);
  return (
    <ul className="grid gap-2">
      {s.hustles.map((a) => {
        const h = hustleById(a.id, s.classId), sat = E.saturation(h, s.qi), worth = E.exitValue(s, a);
        return <Row key={a.id} title={`Yours: ${h.name}`} note={<>{h.kind === 'human' ? 'Never goes out of fashion.' : sat < 0.6 ? 'The market is full of slop.' : E.saturation(h, s.qi + 1) < 1 ? 'Others are catching on. A good time to sell.' : 'The market is still fresh.'} Left alone it earns about a third.</>}><Do onClick={() => act((g) => E.closeHustle(g, a.id), worth ? 'cash' : 'drop')}>{worth ? `Sell for ${money(worth)}` : 'Shut it down'}</Do></Row>;
      })}
      {open.map((h) => {
        const why = E.hustleBlock(s, h), sat = E.saturation(h, s.qi);
        return <Row key={h.id} title={h.name} note={<>{h.description} <span className="font-semibold text-(--ink)">Brings about {money(E.hustleNet(s, h, s.qi))} a quarter if you work on it.</span> <b className="font-bold text-(--glow)">{sat > 1 ? 'Nobody else is doing it yet.' : sat < 0.6 ? 'Everybody is already doing it.' : 'Still some room.'}</b>{why && <span className="block text-(--spot)">{why}</span>}</>}><Do off={!!why} onClick={() => act((g) => E.openHustle(g, h.id), 'commit')}>Start: {h.setupCost ? money(h.setupCost) : 'free'}, 2 time</Do></Row>;
      })}
    </ul>
  );
}

function Money({ s, act }: { s: GameState; act: Act }) {
  const m = E.market(s), room = E.nvdaRoom(s), value = E.portfolioValue(s), cash = s.stats.cash;
  const tip = s.feedUse.tip === undefined ? null : FEED[s.qi][s.feedUse.tip];
  const plan: [SubTier, string][] = [[0, 'Free'], [20, '$20'], [200, '$200 Pro']];
  return (
    <ul className="grid gap-2">
      {tip && <li className="rounded-(--corner) p-3.5" style={{ boxShadow: 'inset 0 0 0 2px var(--glow)' }}><p className="text-[16px] font-bold text-(--glow)">The tip you saved</p><p className="mt-1 text-pretty">{tip.content}</p><p className="text-[16px] text-(--soft)">{tip.author.split(' | ')[0]}</p></li>}
      <Row title={`${money(cash)} in cash`} note={`Bills this quarter: about ${money(E.expensesNow(s) + E.lifestyle(s) + s.sub * 3 + (m.quarter === 1 ? E.taxNextJanuary(s) : 0))}${m.quarter === 1 && s.yearEarned ? `, ${money(E.taxNextJanuary(s))} of it tax on last year` : ''}.${s.salary ? ` Salary: ${money(E.salaryNow(s))}.` : ''}${m.quarter !== 1 && E.taxNextJanuary(s) >= 1 ? ` Tax due next January, so far: ${money(E.taxNextJanuary(s))}.` : ''}`} />
      {E.unlocked.nvda(s.qi) && (
        <li className="sheet p-3.5 md:p-4">
          <p className="num text-[18px] font-bold">Nvidia, ${m.nvdaPrice.toFixed(2)}</p>
          <p className="num text-[16px] text-(--soft)">{value > 0.5 ? `You own ${money(value)}, ${value >= s.nvdaBasis ? 'up' : 'down'} ${money(Math.abs(value - s.nvdaBasis))}.` : 'They make the cards everything runs on. You own none.'}</p>
          <Sketch qi={s.qi} />
          <div className="mt-2 flex flex-wrap gap-2">
            <Do off={cash < 100 || room < 1} onClick={() => act((g) => E.buyNvda(g, 500), 'commit')}>{room < 1 ? 'Limit reached' : `Buy ${money(Math.min(500, room, Math.max(100, cash)))}`}</Do>
            {value > 0.5 && <><Do onClick={() => act((g) => E.sellNvda(g, 0.5), 'cash')}>Sell half</Do><Do onClick={() => act((g) => E.sellNvda(g, 1), 'cash')}>Sell all</Do></>}
          </div>
        </li>
      )}
      {E.unlocked.gpu(s.qi) && (
        <Row title={`Graphics cards, ${money(E.gpuBuyPrice(s))} each`} note={<>{s.gpus ? `You have ${s.gpus}. Rent brings ${money(E.gpuRent(s) - E.gpuPower(s))} a quarter.` : 'Rent them out, or wait for a shortage.'}{m.gpuPremium ? ' There is a shortage: buyers pay over the odds.' : ''}</>}>
          <Do off={cash < E.gpuBuyPrice(s) || s.gpus >= E.TUNING.maxGpus} onClick={() => act(E.buyGpu, 'commit')}>{s.gpus >= E.TUNING.maxGpus ? 'Room is full' : 'Buy one'}</Do>
          {s.gpus > 0 && <Do onClick={() => act(E.sellGpu, 'cash')}>Sell for {money(E.gpuSellPrice(s))}</Do>}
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

function Sketch({ qi }: { qi: number }) {
  const p = MARKET.slice(0, qi + 1).map((m) => m.nvdaPrice), hi = Math.max(...p);
  const pts = p.map((v, i) => `${(i / qi) * 292 + 4},${54 - (v / hi) * 46}`), [x, y] = pts[qi].split(',');
  return (
    <svg viewBox="0 0 300 60" className="mt-2 block w-full" role="img" aria-label={`Nvidia since late 2022, now $${p[qi].toFixed(2)}`}>
      <polyline points={pts.join(' ')} fill="none" stroke="var(--glow)" strokeWidth="3" strokeLinejoin="round" /><circle cx={x} cy={y} r="4.500" fill="var(--glow)" />
    </svg>
  );
}
