import { useCallback, useEffect, useRef, useState } from 'react';
import { nameOf } from '../data/cast';
import { LAST_QI, quarterLabel } from '../data/market';
import { sfx } from '../lib/audio';
import * as E from '../store/engine';
import type { GameState } from '../types/game';
import { Timeline } from './Timeline';
import { calm, money, useOnward, WindowBar } from './ui';

/** The quarter comes out of the till, one line at a time. Then the total, then whatever went wrong. */
export function QuarterSummary({ s, paused, onNext }: { s: GameState; paused: boolean; onNext(): void }) {
  const sum = s.summary!, lines = sum.lines.length, last = lines + 1 + sum.alerts.length;
  const [at, setAt] = useState(() => (calm() ? last : 0));
  const saved = s.rescue?.kind === 'cash' && s.rescue.qi === s.qi ? s.rescue : null, broke = saved && !saved.shown;
  const total = sum.lines.reduce((n, l) => n + (l.amount ?? 0), 0);
  useEffect(() => {
    if (at && at <= lines) sfx.print();
    if (at === lines + 1) (total >= 0 ? sfx.cash : sfx.drop)();
    if (at > lines + 1) (sum.alerts[at - lines - 2].tone === 'bad' ? sfx.slam : sfx.good)();
    if (paused || at >= last) return;
    const t = setTimeout(() => setAt((a) => a + 1), at < lines ? 130 : at === lines ? 380 : 750);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at, paused]);
  const go = useCallback(() => { if (at < last) setAt(last); else onNext(); }, [at, last, onNext]);
  useOnward(go, !paused);
  const box = useRef<HTMLDivElement>(null);
  return (
    <section ref={box} className="win wide flex flex-1 flex-col overflow-x-clip px-4 pt-4 md:px-[30px] md:pt-[26px]" aria-label="The bill">
      <WindowBar title="The bill" icon="M5 3h14v18l-3-2-4 2-4-2-3 2zM8 8h8M8 12h8" />
      <div className="receipt num" onClick={() => setAt(last)}>
        <p className="cond text-center text-[24px]">{quarterLabel(s.qi)}</p>
        <ul className="mt-3 text-[17px]">
          {sum.lines.map((l, i) => (
            <li key={i} className="flex items-baseline justify-between gap-4 border-t border-dashed border-[#12181b66] py-1.5 leading-snug" style={{ visibility: i < at ? 'visible' : 'hidden' }}>
              <span>{l.label}{l.note && <span className="block text-[15px] text-[#4f5a5f]">{l.note}</span>}</span>
              {l.amount !== undefined && <b className="font-bold">{l.amount > 0 ? '+' : ''}{money(l.amount)}</b>}
            </li>
          ))}
        </ul>
        <div className="border-t-2 border-[#12181b] pt-3" style={{ visibility: at > lines ? 'visible' : 'hidden', animation: at > lines ? 'said .35s backwards' : undefined }}>
          <h2 className="text-[38px] md:text-[46px]" style={{ color: total < 0 ? '#b3291a' : '#1d6b35' }}>{total >= 0 ? `${money(total)} better off` : `${money(-total)} poorer`}</h2>
          <p className="mt-1 text-[16px] font-semibold">{broke ? `${money(s.stats.cash - saved.amount)} in cash. That is less than nothing.` : `${money(s.stats.cash)} in cash, ${money(E.netWorth(s))} counting everything.`}</p>
          {saved?.shown && <p className="mt-2 flex justify-between gap-4 border-t border-dashed border-[#12181b66] pt-2 text-[17px] font-bold text-[#1d6b35]" style={{ animation: 'said .4s backwards' }}><span>{nameOf(saved.who)}, on the desk</span><span>+{money(saved.amount)}</span></p>}
        </div>
      </div>
      <div className="mt-4 grid gap-2">
        {at > lines && !sum.alerts.length && !saved && !s.endingId && <p className="text-[18px] text-(--soft)">{total >= 0 ? 'Nobody fired you, exposed you or optimized you. Enjoy it.' : 'Nobody fired you, exposed you or optimized you. It just costs money to be here.'}</p>}
        {at >= last && s.endingId?.startsWith('bankrupt') && <p className="text-[21px] font-semibold" style={{ animation: 'said .4s backwards' }}>You listen for footsteps on the stairs. It's the elevator, and it's going down.</p>}
        {sum.alerts.slice(0, Math.max(0, at - lines - 1)).map((a) => (
          <div key={a.title} className="rounded-(--corner) p-4" style={{ animation: 'said .4s backwards', ...(a.tone === 'bad' ? { background: 'var(--spot)', color: '#1a0c07' } : { background: 'var(--glow)', color: 'var(--on-glow)' }) }}>
            <h3 className="text-[27px]">{a.title}</h3><p className="mt-1.5 text-pretty text-[17px] font-medium leading-[1.4]">{a.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex-1"><Timeline qi={s.qi} trail={s.trail} variant="full" /></div>
      <div className="sticky bottom-0 -mx-4 bg-(--panel) px-4 py-3 md:mx-0 md:px-0 md:py-5">
        <button className="btn btn-main w-full text-[20px]" onClick={go}>{broke ? 'Sit in the dark' : s.endingId ? 'See what became of you' : s.qi >= LAST_QI ? 'Go up to the roof' : `On to ${quarterLabel(s.qi + 1)}`}</button>
      </div>
    </section>
  );
}
