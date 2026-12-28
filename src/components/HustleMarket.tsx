import type { ReactNode } from 'react';
import { hustleById } from '../data/hustles';
import { quarterLabel } from '../data/market';
import * as E from '../store/engine';
import type { GameState } from '../types/game';
import { PortfolioPanel } from './PortfolioPanel';
import { money } from './ui';

export type Act = (fn: (s: GameState) => void, sound?: 'tap' | 'cash' | 'drop' | 'commit') => void;

/** One line of the ledger: what it is on the left, what you can do about it on the right. */
export function Row({ title, note, children }: { title: ReactNode; note?: ReactNode; children?: ReactNode }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t-[1.5px] border-(--ink) py-3">
      <div className="flex-[1_1_190px]">
        <p className="font-bold leading-snug">{title}</p>
        {note && <p className="num text-pretty text-[16px] leading-snug">{note}</p>}
      </div>
      <div className="flex flex-wrap justify-end gap-2">{children}</div>
    </li>
  );
}

export function Do({ off, on, children, onClick, label }: { off?: boolean; on?: boolean; children: ReactNode; onClick(): void; label?: string }) {
  return (
    <button aria-label={label} aria-disabled={off || undefined} aria-pressed={on} onClick={() => !off && onClick()}
      className={`btn num !px-4 text-[17px] ${on ? 'btn-main' : ''} ${off ? '!bg-(--field-2) opacity-70' : ''}`}>{children}</button>
  );
}

/** Between the cards and the bills: spend your time, then your money. */
export function HustleMarket({ s, act, onDone }: { s: GameState; act: Act; onDone(): void }) {
  const open = E.availableHustles(s).filter((h) => !s.hustles.some((a) => a.id === h.id) && E.saturation(h, s.qi) > 0.25)
    .sort((a, b) => E.hustleAge(a, s.qi) - E.hustleAge(b, s.qi)).slice(0, 5);
  const total = Math.max(s.time + Object.entries(s.actions).filter(([k]) => k !== 'nvda').reduce((n, [, v]) => n + v, 0), s.time);
  return (
    <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-4 pb-8 pt-5 md:px-8">
      <h2 className="text-[clamp(34px,5vw,64px)]">The rest of {quarterLabel(s.qi)} is yours</h2>
      <div className="mt-6 grid gap-x-16 gap-y-10 lg:grid-cols-[1.15fr_1fr]">
        <section>
          <div className="mb-3 flex items-end justify-between gap-4">
            <h3 className="text-[28px]">Your time</h3>
            <p className="flex items-center gap-1.5" aria-label={`${s.time} time left`}>
              {Array.from({ length: total }, (_, i) => <span key={i} className={`h-6 w-3.5 rounded-[2px] border-2 border-(--ink) ${i < s.time ? 'bg-(--ink)' : ''}`} />)}
              <span className="num ml-2 font-bold">{s.time} left</span>
            </p>
          </div>
          <ul>
            {s.hustles.map((a) => {
              const h = hustleById(a.id), ran = !!s.actions[`run:${a.id}`], sat = E.saturation(h, s.qi), worth = E.exitValue(s, a);
              const fresh = h.kind === 'human' ? 'Never goes out of fashion.' : sat < 0.6 ? 'The market is full of slop.' : E.saturation(h, s.qi + 1) < 1 ? 'Others are catching on.' : 'The market is still fresh.';
              return (
                <Row key={a.id} title={h.name} note={<>{fresh} About {money(E.hustleNet(s, h, a.startQi))} this quarter if you work on it, a third if you don't.</>}>
                  <Do on={ran} off={!ran && s.time < 1} onClick={() => act((g) => E.runHustle(g, a.id))}>{ran ? 'Working on it' : 'Work, 1 time'}</Do>
                  <Do onClick={() => act((g) => E.closeHustle(g, a.id), worth ? 'cash' : 'tap')}>{worth ? `Sell for ${money(worth)}` : 'Shut down'}</Do>
                </Row>
              );
            })}
            {E.QUICK_ACTIONS.map((q) => {
              const n = s.actions[q.id] ?? 0, d = q.effect(s);
              return (
                <Row key={q.id} title={q.label} note={q.id === 'gig' ? `Pays ${money(d.cash!)}, costs some sanity.` : `${q.hint}.`}>
                  <Do off={s.time < 1 || n >= q.max} onClick={() => act((g) => E.quickAction(g, q.id), q.id === 'gig' ? 'cash' : 'tap')}>{n >= q.max ? 'Done' : n ? 'Again, 1 time' : '1 time'}</Do>
                </Row>
              );
            })}
          </ul>
          <h3 className="mb-3 mt-9 text-[28px]">Start something on the side</h3>
          <ul>
            {open.map((h) => {
              const why = E.hustleBlock(s, h), sat = E.saturation(h, s.qi);
              return (
                <Row key={h.id} title={h.name} note={<>{h.description} <b className="font-bold">{sat > 1 ? 'Nobody else is doing it yet.' : sat < 0.6 ? 'Everybody is already doing it.' : 'Still some room.'}</b></>}>
                  <div className="w-[132px] text-right">
                    <Do off={!!why} onClick={() => act((g) => E.openHustle(g, h.id), 'commit')}>{h.setupCost ? money(h.setupCost) : 'Free'}, 2 time</Do>
                    {why && <p className="mt-1 text-[15px] leading-tight">{why}</p>}
                  </div>
                </Row>
              );
            })}
          </ul>
        </section>
        <PortfolioPanel s={s} act={act} />
      </div>
      <div className="mt-9 border-t-[1.5px] border-(--ink) pt-5">
        <button className="btn btn-main w-full px-10 text-[20px] md:w-auto" onClick={onDone}>{s.time > 0 ? `End the quarter with ${s.time} time unused` : 'End the quarter'}</button>
      </div>
    </div>
  );
}
