import { useEffect, useState } from 'react';
import { nameOf } from '../data/cast';
import { CLASSES } from '../data/classes';
import { endingById } from '../data/endings';
import { describeLife } from '../data/lives';
import { LAST_QI, quarterLabel } from '../data/market';
import { ROUTE_IDS, ROUTES } from '../data/routes';
import { sfx } from '../lib/audio';
import * as E from '../store/engine';
import { drawCard, gameAddress } from '../lib/shareCard';
import type { GameState, RouteId } from '../types/game';
import { Portrait } from './Cast';
import { Blackout } from './Fire';
import { LastNight } from './Slates';
import { Timeline } from './Timeline';
import { money, STATS } from './ui';

const SQUARE: Record<RouteId | 'none', string> = { builder: '🟦', hustler: '🟥', trader: '🟩', human: '🟨', offline: '⬜', none: '⬛' };

/** The last night, or the night the fire went out. Then a cover made to be screenshotted, and the longer story under it. */
export function EndingScreen({ s, onAgain }: { s: GameState; onAgain(): void }) {
  const e = endingById(s.endingId!), lost = s.phase === 'GAME_OVER' || s.qi < LAST_QI || s.endingId === 'aegean_tomato', [told, setTold] = useState(false);
  if (!told) return lost
    ? <Blackout why={`${quarterLabel(s.qi)}. ${s.endingId === 'family_eviction' ? 'You carry the boxes down past the living room. The TV is on, and nobody is watching it.' : s.phase === 'GAME_OVER' ? 'There is no money left to burn.' : 'You put your phone down, and then you put everything else down.'}`} onDone={() => setTold(true)} />
    : <LastNight who={E.guests(s)} onDone={() => setTold(true)} />;
  return <Report {...{ s, e, lost, onAgain }} />;
}

function Report({ s, e, lost, onAgain }: { s: GameState; e: ReturnType<typeof endingById>; lost: boolean; onAgain(): void }) {
  const worth = E.netWorth(s), life = describeLife(s, worth), guests = E.guests(s);
  const [copied, setCopied] = useState<'yes' | 'no' | null>(null);
  useEffect(() => { sfx.slam(); window.scrollTo(0, 0); }, []);
  const when = lost ? `Lasted until ${quarterLabel(s.qi)}` : 'Survived all 18 quarters', job = CLASSES.find((c) => c.id === s.classId)!.name;
  const biggest = [...s.decisions].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))[0], line = life.moments[0] ?? (biggest ? `${biggest.title}: ${biggest.label}` : 'Nothing anybody can prove.');
  const [pic, setPic] = useState<string | null>(null), [busy, setBusy] = useState(false);
  const save = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const blob = await drawCard({ me: s.classId!, mood: lost ? 'worried' : 'neutral', stamp: e.stamp, name: life.name, result: `${when}. ${job}, ${money(worth)}.`, line, trail: s.trail, quarters: LAST_QI + 1 });
      const file = new File([blob], 'survive-the-ai-age.png', { type: 'image/png' }), url = URL.createObjectURL(blob);
      setPic(url); sfx.good();
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file] }).catch(() => {});
      else { const a = document.createElement('a'); a.href = url; a.download = file.name; a.click(); }
    } catch { setCopied('no'); }
    setBusy(false);
  };
  const text = `Survive the AI Age\n${life.name}\n${e.title}. ${when}, ${money(worth)}.\n${s.trail.map((r) => SQUARE[r ?? 'none']).join('')}\n${line}${gameAddress() ? `\nhttps://${gameAddress()}` : ''}`;
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied('yes'); sfx.good(); } catch { setCopied('no'); } };
  const turning = s.decisions.filter((d) => d.weight).sort((a, b) => b.weight! - a.weight!).slice(0, 5).sort((a, b) => a.qi - b.qi);
  const item = 'border-t border-(--field-2) py-3 text-pretty';
  return (
    <div className="min-h-dvh bg-[color-mix(in_srgb,var(--panel)_90%,transparent)]">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-14 pt-16 md:px-8 md:pt-20">
        <div className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,480px)_1fr]">
          <article className="flex aspect-[5/7] w-full flex-col overflow-hidden rounded-(--corner) bg-[#f0f1ec] text-[#12181b] md:aspect-[4/5]" aria-label="AI Age Survival Report Card" style={{ animation: 'said .6s backwards' }}>
            <div className="px-5 pt-4 md:px-7 md:pt-6">
              <p className="flex justify-between gap-3 text-[16px] font-semibold leading-tight"><span>AI Age Survival Report Card</span><span>{e.stamp}</span></p>
              <h1 className={`mt-3 ${life.name.length > 26 ? 'text-[clamp(38px,10.500vw,58px)]' : 'text-[clamp(44px,12.500vw,70px)]'} !leading-[.88] [font-stretch:66%]`}>{life.name}</h1>
            </div>
            <div className="relative mt-4 flex-1 overflow-hidden"><div className="absolute inset-0"><Portrait id={s.classId!} mood={lost ? 'worried' : 'neutral'} /></div></div>
            <div className="px-5 pb-4 pt-3 md:px-7 md:pb-5">
              <p className="num text-[17px] font-bold leading-snug md:text-[19px]">{when}. {job}, {money(worth)}.</p>
              <p className="mt-1 text-pretty text-[16px] leading-snug md:text-[17px]">{line}</p>
              <div className="mt-3 flex gap-[3px]" aria-hidden="true">{Array.from({ length: LAST_QI + 1 }, (_, i) => <span key={i} className="h-3 flex-1" style={{ background: s.trail[i] ? `var(--route-${s.trail[i]})` : i < s.trail.length ? '#12181b' : '#c9cdc8' }} />)}</div>
            </div>
          </article>
          <div>
            <h2 className="text-[clamp(40px,5.500vw,76px)] text-(--glow)">{e.title}</h2>
            <p className="mt-4 text-pretty text-[20px] leading-[1.45]">{e.text}</p>
            <p className="mt-3 text-pretty text-[20px] leading-[1.45]">{e.epilogue}</p>
            <p className="mt-3 text-pretty text-[20px] font-semibold leading-[1.45]">{life.name}? {life.why}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="btn btn-main px-8 text-[20px]" onClick={onAgain}>Live another life</button>
              <button className="btn" onClick={save}>{busy ? 'Drawing it' : 'Get the picture'}</button>
              <button className="btn" onClick={copy}>{copied === 'yes' ? 'Copied' : 'Copy as text'}</button>
            </div>
            {pic && <figure className="mt-4 w-[210px]"><img src={pic} alt="Your report card as a picture" className="block w-full rounded-(--corner)" /><figcaption className="mt-2 text-[16px] leading-snug text-(--soft)">Not in your downloads? Hold the picture, or right-click it, and save it.</figcaption></figure>}
            {copied === 'no' && <textarea readOnly className="sheet mt-3 h-36 w-full p-3 text-[16px]" value={text} aria-label="Your result, ready to copy" onFocus={(x) => x.currentTarget.select()} />}
          </div>
        </div>
        <section className="mt-12">
          <h3 className="mb-3 text-[30px]">Who would still pick up the phone</h3>
          {guests.length ? <ul className="flex flex-wrap gap-3">{guests.map((id) => <li key={id} className="w-[92px] text-[15px] font-semibold leading-tight"><span className="mb-1.5 block aspect-[320/340] overflow-hidden rounded-(--corner)"><Portrait id={id} mood="pleased" /></span>{nameOf(id)}</li>)}</ul> : <p>Nobody, this time. The Model asked how you were.</p>}
          {s.rescue && <p className="mt-4 text-pretty text-[18px]">In {quarterLabel(s.rescue.qi)}, {nameOf(s.rescue.who)} came up the stairs. Without that, this page would be shorter.</p>}
        </section>
        <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <section>
            <h3 className="mb-3 text-[30px]">Where you ended up</h3>
            <dl>{life.facts.map((f) => <div key={f.label} className={`grid grid-cols-[84px_1fr] gap-4 ${item}`}><dt className="font-bold">{f.label}</dt><dd>{f.text}</dd></div>)}</dl>
          </section>
          <section>
            <h3 className="mb-3 text-[30px]">What people still bring up</h3>
            <ul>{(life.moments.length ? life.moments : ['Nothing. You were very discreet.']).map((m) => <li key={m} className={item}>{m}</li>)}</ul>
            <h3 className="mb-3 mt-8 text-[30px]">Your five biggest decisions</h3>
            <ul>{turning.map((d) => <li key={d.qi + d.title} className={item}><b className="num font-bold">{quarterLabel(d.qi)}.</b> {d.title}: {d.label}</li>)}</ul>
          </section>
        </div>
        <section className="mt-12">
          <h3 className="mb-2 text-[30px]">How you got here</h3>
          <Timeline qi={Math.max(0, Math.min(s.qi, s.trail.length - 1))} trail={s.trail} variant="full" />
          <p className="num mt-5">{STATS.filter((x) => x.key !== 'cash').map((x) => `${x.label} ${Math.round(s.stats[x.key])}`).join(', ')}. Your answers: {ROUTE_IDS.filter((r) => s.routePoints[r] >= 1).map((r) => `${ROUTES[r].name.toLowerCase()} ${Math.round(s.routePoints[r])}`).join(', ')}.</p>
        </section>
      </div>
    </div>
  );
}
