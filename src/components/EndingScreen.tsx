import { useEffect, useState } from 'react';
import { nameOf, proseName } from '../data/cast';
import { CLASSES } from '../data/classes';
import { endingById } from '../data/endings';
import { describeLife } from '../data/lives';
import { LAST_QI, MARKET_TWISTS, quarterLabel } from '../data/market';
import { ROUTE_IDS, ROUTES } from '../data/routes';
import { sfx } from '../lib/audio';
import * as E from '../store/engine';
import { roomUrl } from '../lib/art';
import { gameAddress } from '../lib/shareCard';
import type { GameState, RouteId } from '../types/game';
import { Portrait } from './Cast';
import { Picture } from './Picture';
import { Blackout } from './Fire';
import { LastNight } from './Slates';
import { Timeline } from './Timeline';
import { money, statColor, STATS } from './ui';

const SQUARE: Record<RouteId | 'none', string> = { builder: '🟦', hustler: '🟥', trader: '🟩', human: '🟨', offline: '⬜', none: '⬛' };

/** The last night, or the night the fire went out. Then a cover made to be screenshotted, and the longer story under it. */
export function EndingScreen({ s, isNew, onCodex, onAgain }: { s: GameState; isNew?: { ending: boolean; title: boolean }; onCodex(): void; onAgain(): void }) {
  const e = endingById(s.endingId!), lost = s.phase === 'GAME_OVER' || s.qi < LAST_QI || s.endingId === 'aegean_tomato', [told, setTold] = useState(false);
  if (!told) return lost
    ? <Blackout why={`${quarterLabel(s.qi)}. ${s.endingId === 'family_eviction' ? 'You carry the boxes down past the living room. The TV is on, and nobody is watching it.' : s.phase === 'GAME_OVER' ? 'There is no money left to burn.' : 'You put your phone down, and then you put everything else down.'}`} onDone={() => setTold(true)} />
    : <LastNight who={E.guests(s)} onDone={() => setTold(true)} />;
  return <Report {...{ s, e, lost, isNew, onCodex, onAgain }} />;
}

function Report({ s, e, lost, isNew, onCodex, onAgain }: { s: GameState; e: ReturnType<typeof endingById>; lost: boolean; isNew?: { ending: boolean; title: boolean }; onCodex(): void; onAgain(): void }) {
  const worth = E.netWorth(s), life = describeLife(s, worth), guests = E.guests(s);
  const [copied, setCopied] = useState<'yes' | 'no' | null>(null);
  useEffect(() => {
    if (lost) {
      sfx.fail();
      const t = setTimeout(sfx.end, 350);
      window.scrollTo(0, 0);
      return () => clearTimeout(t);
    }
    sfx.fanfare();
    let t: ReturnType<typeof setTimeout> | undefined;
    if (isNew?.ending || isNew?.title) t = setTimeout(sfx.popper, 220);
    window.scrollTo(0, 0);
    return () => { if (t) clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const when = lost ? `Lasted until ${quarterLabel(s.qi)}` : 'Survived all 18 quarters', job = CLASSES.find((c) => c.id === s.classId)!.name;
  const biggest = [...s.decisions].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))[0], line = life.moments[0] ?? (biggest ? `${biggest.title}: ${biggest.label}` : 'Nothing anybody can prove.');
  const modeLabel = s.mode === 'daily' ? `Daily · ${s.dailyKey ?? ''}` : s.mode === 'whatif' ? (MARKET_TWISTS[s.marketTwist ?? 'historic']?.name ?? 'What If?') : 'Classic';
  const [pic, setPic] = useState(false);
  const text = `Survive the AI Age (${modeLabel})\n${life.name}\n${e.title}. ${when}, ${money(worth)}.\n${s.trail.map((r) => SQUARE[r ?? 'none']).join('')}\n${line}${gameAddress() ? `\nhttps://${gameAddress()}` : ''}`;
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied('yes'); sfx.good(); } catch { setCopied('no'); } };
  const turning = s.decisions.filter((d) => d.weight).sort((a, b) => b.weight! - a.weight!).slice(0, 5).sort((a, b) => a.qi - b.qi);
  const item = 'border-t border-(--field-2) py-3 text-pretty';
  return (
    <div className="min-h-dvh overflow-x-clip bg-[color-mix(in_srgb,var(--panel)_90%,transparent)]">
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-14 pt-16 md:px-8 md:pt-20">
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,480px)_1fr]">
          <article className="flex w-full min-w-0 max-w-full flex-col overflow-hidden rounded-(--corner) bg-[#f0f1ec] text-[#12181b] md:aspect-[4/5]" aria-label="AI Age Survival Report Card" style={{ animation: 'said .6s backwards' }}>
            <div className="px-5 pt-4 md:px-7 md:pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] font-semibold leading-tight md:text-[15px]">
                <span className="truncate">AI Age Report Card</span>
                <span className="whitespace-nowrap rounded-full bg-[#12181b] px-2.5 py-0.5 text-[12px] font-bold text-[#f0f1ec]">{e.stamp}</span>
              </div>
              <h1 className={`mt-3 ${life.name.length > 26 ? 'text-[clamp(34px,9vw,54px)]' : 'text-[clamp(40px,10.5vw,68px)]'} !leading-[.88] [font-stretch:66%]`}>{life.name}</h1>
            </div>
            <div className="relative mt-3 aspect-[4/3] w-full overflow-hidden bg-[radial-gradient(circle_at_30%_75%,#35525f,#1a2a34_55%,#0c1319)] md:aspect-auto md:flex-1">
              <div className="absolute inset-0"><Portrait id={s.classId!} mood={lost ? 'worried' : 'neutral'} bust /></div>
            </div>
            <div className="px-5 pb-4 pt-3 md:px-7 md:pb-5">
              <p className="num text-[17px] font-bold leading-snug md:text-[19px]">{when}. {job}, {money(worth)}.</p>
              <p className="mt-1 text-pretty text-[15px] leading-snug md:text-[17px]">{line}</p>
              {guests.length > 0 && <div className="mt-3 flex -space-x-2" aria-hidden="true">{guests.slice(0, 6).map((id) => <span key={id} className="size-10 overflow-hidden rounded-full border-2 border-[#f0f1ec] md:size-11"><Portrait id={id} mood="pleased" /></span>)}</div>}
            </div>
          </article>
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#ffffff18] px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-(--soft)">{modeLabel}</span>
              {isNew?.ending && <span className="rounded-full bg-(--glow) px-3 py-1 text-[12px] font-extrabold uppercase tracking-wider text-(--on-glow)">New ending!</span>}
              {isNew?.title && <span className="rounded-full bg-[#8fd46a] px-3 py-1 text-[12px] font-extrabold uppercase tracking-wider text-[#12181b]">New title!</span>}
              {(s.botsCaught ?? 0) >= 2 && <span className="rounded-full bg-[#62d9f0] px-3 py-1 text-[12px] font-extrabold uppercase tracking-wider text-[#081519]">Bot hunter ({s.botsCaught})</span>}
            </div>
            <h2 className="text-[30px] text-(--glow)">{e.title}</h2>
            <p className="mt-4 text-pretty text-[20px] leading-[1.45]">{e.text}</p>
            <p className="mt-3 text-pretty text-[20px] leading-[1.45]">{e.epilogue}</p>
            <p className="mt-3 text-pretty text-[20px] font-semibold leading-[1.45]">{life.name}? {life.why}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="btn btn-main px-8 text-[20px]" onClick={() => setPic(true)}>Get the picture</button>
              <button className="btn" onClick={onAgain}>Live another life</button>
              <button className="btn" onClick={onCodex}>Lives lived</button>
              <button className="btn" onClick={copy}>{copied === 'yes' ? 'Copied' : 'Copy as text'}</button>
            </div>
            {pic && (
              <Picture
                shot={{
                  me: s.classId!,
                  small: `${job} · ${when}`,
                  lead: life.name,
                  face: s.classId!,
                  mood: lost ? 'worried' : 'neutral',
                  room: roomUrl(s.classId!),
                  text: line,
                  crew: guests,
                  endingTitle: e.title,
                  worth: money(worth),
                  mode: modeLabel,
                  trail: s.trail,
                }}
                onClose={() => setPic(false)}
              />
            )}
            {copied === 'no' && <textarea readOnly className="sheet mt-3 h-36 w-full p-3 text-[16px]" value={text} aria-label="Your result, ready to copy" onFocus={(x) => x.currentTarget.select()} />}
          </div>
        </div>
        <section className="mt-12">
          <h3 className="mb-3 text-[30px]">Who would still pick up the phone</h3>
          {guests.length ? <ul className="flex flex-wrap gap-3">{guests.map((id) => <li key={id} className="w-[92px] text-[15px] font-semibold leading-tight"><span className="mb-1.5 block aspect-[320/340] overflow-hidden rounded-(--corner)"><Portrait id={id} mood="pleased" /></span>{nameOf(id)}</li>)}</ul> : <p>Nobody, this time. The Model asked how you were.</p>}
          {s.rescue && <p className="mt-4 text-pretty text-[18px]">In {quarterLabel(s.rescue.qi)}, {proseName(s.rescue.who)} came up the stairs. Without that, this page would be shorter.</p>}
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
          <div className="mt-5 flex flex-wrap gap-2">
            {STATS.filter((x) => x.key !== 'cash').map((x) => (
              <span key={x.key} className="num inline-flex items-center gap-1.5 rounded-full bg-(--field) px-3.5 py-1.5 text-[15px] font-bold">
                <span className="size-2.5 rounded-full" style={{ backgroundColor: statColor(x.key) }} />
                {x.label} {Math.round(s.stats[x.key])}
              </span>
            ))}
            {ROUTE_IDS.filter((r) => s.routePoints[r] >= 1).map((r) => (
              <span key={r} className="num rounded-full px-3.5 py-1.5 text-[14px] font-bold text-[#12181b]" style={{ background: `var(--route-${r})` }}>
                {ROUTES[r].name} {Math.round(s.routePoints[r])}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
