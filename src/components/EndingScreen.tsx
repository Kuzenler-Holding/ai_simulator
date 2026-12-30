import { useEffect, useState } from 'react';
import { nameOf } from '../data/cast';
import { CLASSES } from '../data/classes';
import { endingById } from '../data/endings';
import { describeLife } from '../data/lives';
import { LAST_QI, quarterLabel } from '../data/market';
import { ROUTE_IDS, ROUTES } from '../data/routes';
import { ownedBy } from '../data/things';
import { sfx } from '../lib/audio';
import { roomUrl } from '../lib/art';
import { computeSurvivalScore, leaderboard, runToLeaderboardEntry } from '../lib/leaderboard';
import * as E from '../store/engine';
import type { GameState } from '../types/game';
import { Portrait } from './Cast';
import type { CodexTab } from './Codex';
import { EndingPoster, ScoreRing, WealthChart } from './EndingVisuals';
import { Blackout } from './Fire';
import { Picture } from './Picture';
import { LastNight } from './Slates';
import { ThingIcon } from './Things';
import { Timeline } from './Timeline';
import { money, statColor, StatIcon, STATS } from './ui';

interface EndingProps {
  s: GameState;
  isNew?: { ending: boolean; title: boolean };
  playerName: string;
  runId?: string;
  submitted?: boolean;
  bestQuarter?: number;
  onSubmitted(runId: string, handle: string): void;
  onCodex(tab?: CodexTab): void;
  onInstantRetry(): void;
  onAgain(): void;
}

/** First sentence only so the hero stays punchy and visual. */
function shortTagline(text: string): string {
  const m = text.match(/^[^.!?]+[.!?]/);
  return m ? m[0].trim() : text;
}

/** Clean 1–3 word trophy label from room thing description (no dangling prepositions/clauses). */
function shortThingName(raw: string): string {
  const clean = raw
    .split(/[.,]/)[0]
    .replace(/^(a |an |the |your )/i, '')
    .split(/\s+(?:that|which|where|from|for|with|behind|between|next|under|over|you|your|people|just|in|on|about)\b/i)[0]
    .trim();
  const words = clean.split(/\s+/).filter(Boolean).slice(0, 3);
  const label = words.join(' ');
  return label ? label[0].toUpperCase() + label.slice(1) : raw;
}

/** The last night, or the night the fire went out. Then a visual-first poster report with charts & trophies. */
export function EndingScreen({ s, isNew, playerName, runId, submitted, bestQuarter, onSubmitted, onCodex, onInstantRetry, onAgain }: EndingProps) {
  const e = endingById(s.endingId!), lost = s.phase === 'GAME_OVER' || s.qi < LAST_QI || s.endingId === 'aegean_tomato' || s.endingId === 'canceled_ai', [told, setTold] = useState(false);
  if (!told) return lost
    ? <Blackout why={`${quarterLabel(s.qi)}. ${s.endingId === 'family_eviction' ? 'Boxes by the door.' : s.endingId === 'canceled_ai' ? 'Nobody buys your name anymore.' : s.phase === 'GAME_OVER' ? 'Out of cash.' : 'You logged off for good.'}`} onDone={() => setTold(true)} />
    : <LastNight who={E.guests(s)} onDone={() => setTold(true)} />;
  return <Report {...{ s, e, lost, isNew, playerName, runId, submitted, bestQuarter, onSubmitted, onCodex, onInstantRetry, onAgain }} />;
}

function Report({ s, e, lost, isNew, playerName, runId, submitted, bestQuarter, onSubmitted, onCodex, onInstantRetry, onAgain }: EndingProps & { e: ReturnType<typeof endingById>; lost: boolean }) {
  const worth = E.netWorth(s), life = describeLife(s, worth), guests = E.guests(s);
  const scored = computeSurvivalScore(s, worth, guests.length);
  const clsDef = CLASSES.find((c) => c.id === s.classId)!;
  const job = clsDef.name;
  const things = ownedBy(s);
  const hasCat = s.flags.includes('real_cat');

  const [handle, setHandle] = useState(playerName);
  const [posting, setPosting] = useState(false);
  const [postedInfo, setPostedInfo] = useState<{ handle: string; rank: number; total: number } | null>(null);
  const [gapNote, setGapNote] = useState<string | null>(null);
  const [pic, setPic] = useState(false);

  useEffect(() => { if (!handle && playerName) setHandle(playerName); }, [playerName, handle]);
  useEffect(() => {
    if (!lost) return;
    let alive = true;
    leaderboard.fetch({ sort: 'score' }).then((rows) => {
      if (!alive || !rows.length) return;
      const top10 = rows[Math.min(9, rows.length - 1)];
      if (top10 && scored.total < top10.score) setGapNote(`${top10.score - scored.total} pts from #${top10.rank}`);
      else if (rows[0] && scored.total < rows[0].score) setGapNote(`${rows[0].score - scored.total} pts from #1`);
      else setGapNote('Top rank pace!');
    });
    return () => { alive = false; };
  }, [lost, scored.total]);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (ev.repeat || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const t = ev.target as HTMLElement | null;
      if (t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return;
      if (ev.key.toLowerCase() === 'r') {
        ev.preventDefault();
        onInstantRetry();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onInstantRetry]);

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

  const when = lost ? `Q${Math.min(18, s.qi + 1)}/18` : 'Survived 18/18';
  const reachedQ = Math.min(18, s.qi + 1), pctReached = Math.round((reachedQ / 18) * 100);
  const biggest = [...s.decisions].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))[0];
  const line = life.moments[0] ?? (biggest ? `${biggest.title}: ${biggest.label}` : shortTagline(e.text));
  const turning = s.decisions.filter((d) => d.weight).sort((a, b) => b.weight! - a.weight!).slice(0, 5).sort((a, b) => a.qi - b.qi);
  const effectiveRunId = runId ?? `ending_${s.classId}_${s.endingId}_${s.qi}`;

  const submitScore = async () => {
    if (posting) return;
    setPosting(true);
    try {
      const cleanName = (handle || playerName || 'Anonymous').trim().slice(0, 20) || 'Anonymous';
      const entry = runToLeaderboardEntry({
        id: effectiveRunId,
        date: new Date().toISOString(),
        classId: s.classId!,
        endingId: s.endingId!,
        endingTitle: e.title,
        lifeName: life.name,
        survived: !lost,
        quarters: reachedQ,
        score: scored.total,
        grade: scored.grade,
        worth: Math.round(worth),
        sanity: Math.round(s.stats.sanity),
        authenticity: Math.round(s.stats.authenticity),
        guests: guests.length,
        botsCaught: s.botsCaught ?? 0,
        route: s.route,
      }, cleanName);
      const res = await leaderboard.submit(entry);
      sfx.win();
      setPostedInfo({ handle: res.entry.playerName, rank: res.rank, total: res.total });
      onSubmitted(effectiveRunId, res.entry.playerName);
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="min-h-dvh overflow-x-clip bg-[color-mix(in_srgb,var(--panel)_92%,transparent)]">
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-14 pt-16 md:px-8 md:pt-20">
        {/* HERO: Illustrated Poster + Visual Score/Stats Dashboard */}
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-12">
          <EndingPoster
            s={s}
            e={e}
            lifeName={life.name}
            lost={lost}
            score={scored.total}
            grade={scored.grade}
            worth={worth}
            guests={guests}
          />

          <div className="grid gap-4">
            {/* So Close + Instant Retry when lost */}
            {lost && (
              <div className="rounded-[14px] border border-[#ff6a4d66] bg-[#2a120fd9] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-extrabold uppercase tracking-wider">
                  <span className="text-[#ff9880]">Q{reachedQ}/18 ({pctReached}%)</span>
                  <div className="flex items-center gap-2">
                    {gapNote && <span className="num rounded-full bg-[#ffd447] px-2 py-0.5 text-[11px] font-extrabold text-[#17110a]">{gapNote}</span>}
                    {bestQuarter && bestQuarter > 0 ? <span className="num text-(--soft)">Best Q{Math.min(18, bestQuarter)}</span> : null}
                  </div>
                </div>
                <div className="relative mt-2.5 h-3 overflow-hidden rounded-full bg-[#0b1115]">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#ff6a4d] to-[#ffd447] transition-[width] duration-700" style={{ width: `${pctReached}%` }} />
                  {bestQuarter && bestQuarter > 0 && bestQuarter < 18 && (
                    <div
                      className="absolute inset-y-0 w-1 bg-white shadow-[0_0_8px_#fff]"
                      style={{ left: `${Math.min(100, (bestQuarter / 18) * 100)}%` }}
                      title={`Best: Q${bestQuarter}/18`}
                    />
                  )}
                </div>
                <button className="btn btn-main mt-3 w-full py-3 text-[18px] font-extrabold" onClick={onInstantRetry}>
                  Try again as {job} [R]
                </button>
              </div>
            )}

            {/* Badges + punchy single-line title */}
            <div>
              <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                {isNew?.ending && <span className="rounded-full bg-(--glow) px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-(--on-glow)">New ending</span>}
                {isNew?.title && <span className="rounded-full bg-[#8fd46a] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#12181b]">New title</span>}
                {(s.botsCaught ?? 0) >= 2 && <span className="rounded-full bg-[#62d9f0] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#081519]">Bot hunter ×{s.botsCaught}</span>}
                {(s.threatsPassed ?? 0) >= 1 && <span className="num rounded-full bg-(--field-2) px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-(--ink)">Crises {s.threatsPassed}</span>}
              </div>
              <h2 className="text-[28px] leading-tight text-(--glow) md:text-[32px]">{e.title}</h2>
              <p className="mt-1 line-clamp-2 text-[16px] text-(--soft)">{shortTagline(e.text)}</p>
            </div>

            {/* Visual Score Ring + 5 bars */}
            <ScoreRing scored={scored} />

            {/* 4 Visual Stat Tiles */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {STATS.filter((x) => x.key !== 'cash').map((x) => {
                const v = Math.round(s.stats[x.key]);
                const col = statColor(x.key);
                return (
                  <div key={x.key} className="rounded-[12px] border border-[#ffffff14] bg-(--field) p-3">
                    <div className="flex items-center justify-between gap-1 text-[11px] font-bold uppercase tracking-wide text-(--soft)">
                      <span className="truncate">{x.label}</span>
                      <span style={{ color: col }}><StatIcon k={x.key} size={14} /></span>
                    </div>
                    <p className="num mt-1 text-[24px] font-extrabold leading-none text-(--ink)">{v}</p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#0a0f13]">
                      <div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min(100, v))}%`, background: v <= 15 ? 'var(--spot)' : col }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap gap-2.5">
              <button className="btn btn-main px-6 text-[18px]" onClick={() => setPic(true)}>Get the picture</button>
              <button className="btn" onClick={onAgain}>{lost ? 'Switch character' : 'Live another life'}</button>
              <button className="btn" onClick={() => onCodex('history')}>Lives lived</button>
            </div>

            {/* Compact Leaderboard Post */}
            <div className="rounded-[12px] border border-[#ffffff18] bg-(--field) p-3.5">
              {postedInfo || submitted ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[14px] font-bold text-[#8fd46a]">
                    {postedInfo
                      ? `Posted as ${postedInfo.handle} · #${postedInfo.rank} / ${postedInfo.total}`
                      : `Posted as ${playerName || 'Anonymous'}`}
                  </p>
                  <button className="btn btn-main !min-h-[38px] !px-4 text-[14px]" onClick={() => onCodex('leaderboard')}>
                    Leaderboard
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    maxLength={20}
                    value={handle}
                    onChange={(ev) => setHandle(ev.target.value)}
                    onKeyDown={(ev) => { if (ev.key === 'Enter') void submitScore(); }}
                    placeholder="@handle"
                    aria-label="Your name or handle for the leaderboard"
                    className="min-h-[42px] flex-1 basis-[160px] rounded-[8px] border border-[#ffffff24] bg-[#0b1115] px-3 text-[15px] font-semibold text-(--ink) outline-none focus:border-(--glow)"
                  />
                  <button className="btn btn-main !min-h-[42px] px-5 text-[15px]" disabled={posting} onClick={() => void submitScore()}>
                    Post score
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 2×2 VISUAL BENTO GRID */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <section className="rounded-[16px] border border-[#ffffff18] bg-(--field) p-5">
            <h3 className="mb-3 text-[18px] font-extrabold uppercase tracking-wider text-(--glow)">Net Worth</h3>
            <WealthChart history={s.history} finalWorth={worth} startCash={clsDef.start.cash} />
          </section>

          <section className="rounded-[16px] border border-[#ffffff18] bg-(--field) p-5">
            <h3 className="mb-3 text-[18px] font-extrabold uppercase tracking-wider text-(--glow)">Your Route</h3>
            <Timeline qi={Math.max(0, Math.min(s.qi, Math.max(0, s.trail.length - 1)))} trail={s.trail} variant="full" />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {ROUTE_IDS.filter((r) => s.routePoints[r] >= 1).map((r) => (
                <span key={r} className="num rounded-full px-2.5 py-0.5 text-[12px] font-extrabold text-[#12181b]" style={{ background: `var(--route-${r})` }}>
                  {ROUTES[r].name} {Math.round(s.routePoints[r])}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-[16px] border border-[#ffffff18] bg-(--field) p-5">
            <h3 className="mb-3 text-[18px] font-extrabold uppercase tracking-wider text-(--glow)">Room Trophies</h3>
            {things.length > 0 || hasCat ? (
              <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {hasCat && (
                  <li className="flex flex-col items-center gap-1.5 rounded-[12px] bg-[#0a0f13] p-2.5 text-center">
                    <span className="size-11 overflow-hidden rounded-full"><Portrait id="cat" mood="pleased" /></span>
                    <span className="text-[11px] font-bold leading-tight text-(--ink)">Render the cat</span>
                  </li>
                )}
                {things.slice(0, hasCat ? 7 : 8).map((t) => (
                  <li key={t.id} className="flex flex-col items-center gap-1.5 rounded-[12px] bg-[#0a0f13] p-2.5 text-center">
                    <ThingIcon id={t.id} size={42} />
                    <span className="line-clamp-2 text-[11px] font-bold leading-tight text-(--ink)">{shortThingName(t.name)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex items-center gap-3 rounded-[12px] bg-[#0a0f13] p-3">
                <span className="size-14 shrink-0 overflow-hidden rounded-full"><Portrait id={e.cast} mood={lost ? 'worried' : 'neutral'} /></span>
                <p className="text-[14px] font-semibold text-(--soft)">Empty desk.</p>
              </div>
            )}
          </section>

          <section className="rounded-[16px] border border-[#ffffff18] bg-(--field) p-5">
            <h3 className="mb-3 text-[18px] font-extrabold uppercase tracking-wider text-(--glow)">Who Picks Up</h3>
            {guests.length ? (
              <ul className="flex flex-wrap gap-3">
                {guests.map((id) => {
                  const saved = s.rescue?.who === id;
                  return (
                    <li key={id} className="relative w-[84px] text-center">
                      <span className="mb-1 block aspect-[320/340] overflow-hidden rounded-[12px] bg-[#0a0f13]">
                        <Portrait id={id} mood="pleased" />
                      </span>
                      {saved && (
                        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#ffd447] px-1.5 py-0.5 text-[9px] font-extrabold uppercase leading-none text-[#17110a]">
                          Saved you
                        </span>
                      )}
                      <span className="block truncate text-[12px] font-bold text-(--ink)">{nameOf(id)}</span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="flex items-center gap-3 rounded-[12px] bg-[#0a0f13] p-3">
                <span className="size-14 shrink-0 overflow-hidden rounded-full"><Portrait id="model" mood="pleased" /></span>
                <p className="text-[14px] font-bold text-(--ink)">Just The Model</p>
              </div>
            )}
          </section>
        </div>

        {/* Optional collapsed prose archive */}
        <details className="mt-8 rounded-[14px] border border-[#ffffff18] bg-(--field) p-4">
          <summary className="cursor-pointer select-none text-[14px] font-extrabold uppercase tracking-wider text-(--soft) hover:text-(--ink)">
            Read full story &amp; key decisions
          </summary>
          <div className="mt-4 grid gap-6 border-t border-(--field-2) pt-4 lg:grid-cols-2">
            <div className="space-y-3 text-[16px] leading-relaxed text-(--ink)">
              <p>{e.text}</p>
              <p>{e.epilogue}</p>
              <p className="font-semibold text-(--glow)">{life.name}? {life.why}</p>
            </div>
            <div className="space-y-4">
              <dl className="divide-y divide-(--field-2)">
                {life.facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[84px_1fr] gap-3 py-2 text-[15px]">
                    <dt className="font-bold text-(--soft)">{f.label}</dt>
                    <dd>{f.text}</dd>
                  </div>
                ))}
              </dl>
              {turning.length > 0 && (
                <ul className="divide-y divide-(--field-2)">
                  {turning.map((d) => (
                    <li key={d.qi + d.title} className="py-2 text-[15px]">
                      <b className="num font-bold text-(--glow)">{quarterLabel(d.qi)}.</b> {d.title}: {d.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </details>

        {pic && (
          <Picture
            shot={{
              me: s.classId!,
              small: `${job} · ${when}`,
              lead: life.name,
              face: s.classId!,
              mood: lost ? 'worried' : 'pleased',
              room: roomUrl(s.classId!),
              text: line,
              crew: guests,
              endingTitle: e.title,
              worth: money(worth),
              score: scored.total,
              grade: scored.grade,
              trail: s.trail,
            }}
            onClose={() => setPic(false)}
          />
        )}
      </div>
    </div>
  );
}
