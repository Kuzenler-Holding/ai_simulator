import { useEffect, useRef } from 'react';
import { LAST_QI, quarterLabel } from '../data/market';
import * as E from '../store/engine';
import type { GameState } from '../types/game';
import { Timeline } from './Timeline';
import { money } from './ui';

export function QuarterSummary({ s, onNext }: { s: GameState; onNext(): void }) {
  const sum = s.summary!, go = useRef<HTMLButtonElement>(null);
  useEffect(() => go.current?.focus({ preventScroll: true }), []);
  const change = sum.lines.reduce((n, l) => n + (l.amount ?? 0), 0);
  const worth = E.netWorth(s);
  return (
    <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-4 pb-8 pt-5 md:px-8">
      <h2 className="text-[clamp(38px,6.500vw,88px)] !leading-[.92]">{s.endingId ? 'This is where it stops' : change >= 0 ? `${money(change)} better off` : `${money(-change)} poorer`}</h2>
      <p className="num mt-3 text-[20px]">{money(s.stats.cash)} in cash, {money(worth)} counting everything you own and owe.</p>
      <div className="mt-7 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.1fr]">
        <ul className="num">
          {sum.lines.map((l, i) => (
            <li key={i} className="flex items-baseline justify-between gap-4 border-t-[1.5px] border-(--ink) py-2">
              <span>{l.label}{l.note && <span className="block text-[16px] leading-snug">{l.note}</span>}</span>
              {l.amount !== undefined && <b className="font-bold">{l.amount > 0 ? '+' : ''}{money(l.amount)}</b>}
            </li>
          ))}
        </ul>
        <div className="grid content-start gap-3">
          {sum.alerts.map((a) => (
            <div key={a.title} className="sheet px-5 py-4">
              <h3 className="text-[25px]" style={a.tone === 'bad' ? { color: 'var(--spot)' } : undefined}>{a.title}</h3>
              <p className="mt-1.5 text-pretty leading-[1.4]">{a.text}</p>
            </div>
          ))}
          {!sum.alerts.length && <p className="text-[20px]">Nobody fired you, exposed you or optimized you. Enjoy it.</p>}
        </div>
      </div>
      <div className="mt-9"><Timeline qi={s.qi} trail={s.trail} variant="full" /></div>
      <button ref={go} className="btn btn-main mt-7 w-full px-10 text-[20px] md:w-max" onClick={onNext}>
        {s.endingId ? 'See what became of you' : s.qi >= LAST_QI ? 'See who you became' : `On to ${quarterLabel(s.qi + 1)}`}
      </button>
    </div>
  );
}
