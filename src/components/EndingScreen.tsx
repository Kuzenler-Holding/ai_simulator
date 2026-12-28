import { useEffect, useState } from 'react';
import { CLASSES } from '../data/classes';
import { endingById } from '../data/endings';
import { describeLife } from '../data/lives';
import { LAST_QI, quarterLabel } from '../data/market';
import { ROUTE_IDS, ROUTES } from '../data/routes';
import { sfx } from '../lib/audio';
import * as E from '../store/engine';
import type { GameState, RouteId } from '../types/game';
import { Portrait } from './Cast';
import { Timeline } from './Timeline';
import { money, STATS } from './ui';

const SQUARE: Record<RouteId | 'none', string> = { builder: '🟦', hustler: '🟥', trader: '🟩', human: '🟨', offline: '⬜', none: '⬛' };

/** The last page: a cover made to be screenshotted, then the longer story of the life underneath it. */
export function EndingScreen({ s, onAgain }: { s: GameState; onAgain(): void }) {
  const e = endingById(s.endingId!), worth = E.netWorth(s), life = describeLife(s, worth);
  const [copied, setCopied] = useState<'yes' | 'no' | null>(null);
  useEffect(() => sfx.end(), []);
  const lost = s.phase === 'GAME_OVER' || s.qi < LAST_QI;
  const when = lost ? `Lasted until ${quarterLabel(s.qi)}` : 'Survived all 18 quarters';
  const job = CLASSES.find((c) => c.id === s.classId)!.name;
  const text = `Survive the AI Age\n${life.name}\n${e.title}. ${when}, ${money(worth)}.\n${s.trail.map((r) => SQUARE[r ?? 'none']).join('')}${life.moments[0] ? `\n${life.moments[0]}` : ''}`;
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied('yes'); sfx.good(); } catch { setCopied('no'); } };
  const turning = s.decisions.filter((d) => d.weight).slice(-40).sort((a, b) => b.weight! - a.weight!).slice(0, 5).sort((a, b) => a.qi - b.qi);
  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 pb-14 pt-5 md:px-8 md:pt-9">
      <div className="grid items-start gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,480px)_1fr]">
        <article className="sheet flex aspect-[4/5] w-full max-md:aspect-[5/7] flex-col overflow-hidden" aria-label="AI Age Survival Report Card">
          <div className="px-5 pt-4 md:px-7 md:pt-6">
            <p className="flex justify-between gap-3 text-[16px] font-semibold leading-tight"><span>AI Age Survival Report Card</span><span>{e.stamp}</span></p>
            <h1 className={`mt-3 ${life.name.length > 26 ? 'text-[clamp(38px,10.500vw,58px)]' : 'text-[clamp(44px,12.500vw,70px)]'} !leading-[.88] [font-stretch:66%]`}>{life.name}</h1>
          </div>
          <div className="relative mt-4 flex-1 overflow-hidden bg-(--field)"><div className="absolute inset-0"><Portrait id={e.cast} mood={lost ? 'worried' : 'neutral'} /></div></div>
          <div className="px-5 pb-4 pt-3 md:px-7 md:pb-5">
            <p className="num text-[17px] font-bold leading-snug md:text-[19px]">{when}. {job}, {money(worth)}.</p>
            {life.moments[0] && <p className="mt-1 text-pretty text-[16px] leading-snug md:text-[17px]">{life.moments[0]}</p>}
            <div className="mt-3 flex gap-[3px]" aria-hidden="true">{Array.from({ length: LAST_QI + 1 }, (_, i) => <span key={i} className="h-3 flex-1" style={{ background: i < s.trail.length ? (s.trail[i] ? `var(--route-${s.trail[i]})` : 'var(--ink)') : '#c9cdc8' }} />)}</div>
          </div>
        </article>
        <div>
          <h2 className="text-[clamp(38px,5vw,64px)]">{e.title}</h2>
          <p className="mt-4 text-pretty text-[20px] leading-[1.45]">{e.text}</p>
          <p className="mt-3 text-pretty text-[20px] leading-[1.45]">{e.epilogue}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="btn btn-main" onClick={copy}>{copied === 'yes' ? 'Copied' : 'Copy result'}</button>
            <button className="btn" onClick={onAgain}>Live another life</button>
          </div>
          {copied === 'no' && <textarea readOnly className="sheet mt-3 h-36 w-full p-3 text-[16px]" value={text} aria-label="Your result, ready to copy" onFocus={(x) => x.currentTarget.select()} />}
        </div>
      </div>

      <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <section>
          <h3 className="mb-3 text-[30px]">Where you ended up</h3>
          <dl className="m-0">
            {life.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[84px_1fr] gap-4 border-t-[1.5px] border-(--ink) py-3"><dt className="font-bold">{f.label}</dt><dd className="m-0 text-pretty">{f.text}</dd></div>
            ))}
          </dl>
        </section>
        <section>
          <h3 className="mb-3 text-[30px]">What people still bring up</h3>
          <ul>{(life.moments.length ? life.moments : ['Nothing. You were very discreet.']).map((m) => <li key={m} className="border-t-[1.5px] border-(--ink) py-3 text-pretty">{m}</li>)}</ul>
          <h3 className="mb-3 mt-8 text-[30px]">Decisions that cost or made you most</h3>
          <ul>{turning.map((d) => <li key={d.qi + d.title} className="border-t-[1.5px] border-(--ink) py-3"><b className="num font-bold">{quarterLabel(d.qi)}.</b> {d.title}: {d.label}</li>)}</ul>
        </section>
      </div>
      <section className="mt-12">
        <h3 className="mb-2 text-[30px]">Your line</h3>
        <Timeline qi={Math.min(s.qi, s.trail.length - 1 < 0 ? 0 : s.trail.length - 1)} trail={s.trail} variant="full" />
        <p className="num mt-5">{STATS.filter((x) => x.key !== 'cash').map((x) => `${x.label} ${Math.round(s.stats[x.key])}`).join(', ')}. {ROUTE_IDS.filter((r) => s.routePoints[r]).map((r) => `${s.routePoints[r]} ${ROUTES[r].name.toLowerCase()}`).join(', ')} choices.</p>
      </section>
    </div>
  );
}
