import { useEffect, useState } from 'react';
import { CLASSES } from '../data/classes';
import { ENDINGS, GAME_OVERS } from '../data/endings';
import { EVENTS } from '../data/events';
import { sfx } from '../lib/audio';
import { leaderboard, runToLeaderboardEntry, type LeaderboardEntry } from '../lib/leaderboard';
import type { CharacterClassId, Codex, RunRecord, ScoreGrade } from '../types/game';
import { Portrait } from './Cast';
import { Drawer } from './Drawer';
import { money } from './ui';

export type CodexTab = 'leaderboard' | 'history' | 'collection';

const SHORT_CLASS: Record<CharacterClassId, string> = {
  white_collar: 'White Collar',
  student: 'Student',
  neet: 'NEET',
  bro: 'Crypto Bro',
  artist: 'Artist',
  retiree: 'Retiree',
};

const GRADE_STYLE: Record<ScoreGrade, { bg: string; fg: string }> = {
  'S+': { bg: '#ffd447', fg: '#17110a' },
  S: { bg: '#8fe3f0', fg: '#081519' },
  A: { bg: '#8fd46a', fg: '#12181b' },
  B: { bg: '#e4e5dc', fg: '#14191a' },
  C: { bg: '#f0a04b', fg: '#17110a' },
  D: { bg: '#ff6a4d', fg: '#1a0c07' },
};

function fmtDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

interface Props {
  codex: Codex;
  playerName: string;
  initialTab?: CodexTab;
  onSubmitted(runId: string, name: string): void;
  onClose(): void;
}

/** 3-tab drawer: global Leaderboard preview, personal Run History, and Collection archive. */
export function CodexDrawer({ codex, playerName, initialTab = 'leaderboard', onSubmitted, onClose }: Props) {
  const [tab, setTab] = useState<CodexTab>(initialTab);
  const [lbVersion, setLbVersion] = useState(0);

  useEffect(() => { setTab(initialTab); }, [initialTab]);

  const history = codex.history ?? [];
  const tabs: { id: CodexTab; label: string; count?: number }[] = [
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'history', label: 'History', count: history.length },
    { id: 'collection', label: 'Collection' },
  ];

  const handlePosted = (runId: string, name: string) => {
    onSubmitted(runId, name);
    setLbVersion((v) => v + 1);
  };

  return (
    <Drawer title="Lives lived" wide onClose={onClose}>
      <div
        role="tablist"
        aria-label="Lives lived sections"
        className="mb-4 grid grid-cols-3 gap-1 rounded-[12px] bg-(--field) p-1"
      >
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              onClick={() => { sfx.tap(); setTab(t.id); }}
              className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-[9px] px-2 text-[14px] font-bold transition-colors"
              style={active ? { background: 'var(--glow)', color: 'var(--on-glow)' } : { color: 'var(--soft)' }}
            >
              <span>{t.label}</span>
              {t.count !== undefined && t.count > 0 && (
                <span
                  className="num rounded-full px-1.5 py-0.5 text-[11px] font-extrabold leading-none"
                  style={active ? { background: '#0003', color: 'var(--on-glow)' } : { background: 'var(--field-2)', color: 'var(--ink)' }}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {tab === 'leaderboard' && <LeaderboardTab version={lbVersion} />}
      {tab === 'history' && (
        <HistoryTab
          codex={codex}
          playerName={playerName}
          onPosted={handlePosted}
        />
      )}
      {tab === 'collection' && <CollectionTab codex={codex} />}
    </Drawer>
  );
}

function LeaderboardTab({ version }: { version: number }) {
  const [filter, setFilter] = useState<CharacterClassId | 'all'>('all');
  const [sort, setSort] = useState<'score' | 'worth'>('score');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    leaderboard.fetch({ classId: filter, sort }).then((list) => {
      if (alive) { setEntries(list); setLoading(false); }
    });
    return () => { alive = false; };
  }, [filter, sort, version]);

  const yourBest = entries.find((e) => e.isYou);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-[#ffffff1f] bg-(--field) px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider"
          style={{ color: leaderboard.mode === 'live' ? '#8fd46a' : 'var(--glow)' }}
        >
          <span
            className="size-1.5 rounded-full"
            style={{ background: leaderboard.mode === 'live' ? '#8fd46a' : 'var(--glow)' }}
          />
          {leaderboard.mode === 'live' ? 'Live global board' : 'Preview board · Local sync'}
        </span>

        <div className="inline-flex rounded-full bg-(--field) p-0.5" role="group" aria-label="Sort leaderboard">
          {([['score', 'Survival Score'], ['worth', 'Net Worth']] as const).map(([key, label]) => (
            <button
              key={key}
              aria-pressed={sort === key}
              onClick={() => { sfx.tap(); setSort(key); }}
              className="rounded-full px-2.5 py-1 text-[12px] font-bold transition-colors"
              style={sort === key ? { background: 'var(--field-2)', color: 'var(--ink)' } : { color: 'var(--soft)' }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter by character">
        <button
          aria-pressed={filter === 'all'}
          onClick={() => { sfx.tap(); setFilter('all'); }}
          className="min-h-[32px] rounded-full px-3 text-[12px] font-bold transition-colors"
          style={filter === 'all' ? { background: 'var(--ink)', color: '#12181b' } : { background: 'var(--field)', color: 'var(--soft)' }}
        >
          All
        </button>
        {CLASSES.map((c) => (
          <button
            key={c.id}
            aria-pressed={filter === c.id}
            onClick={() => { sfx.tap(); setFilter(c.id); }}
            className="min-h-[32px] rounded-full px-3 text-[12px] font-bold transition-colors"
            style={filter === c.id ? { background: 'var(--ink)', color: '#12181b' } : { background: 'var(--field)', color: 'var(--soft)' }}
          >
            {SHORT_CLASS[c.id]}
          </button>
        ))}
      </div>

      {yourBest ? (
        <div
          className="mt-3 flex items-center justify-between gap-3 rounded-[12px] px-3.5 py-2.5"
          style={{
            background: 'color-mix(in srgb, var(--glow) 16%, var(--field))',
            boxShadow: 'inset 0 0 0 1.5px var(--glow)',
          }}
        >
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-(--glow)">Your best in view</p>
            <p className="truncate text-[15px] font-bold">
              <span className="num mr-1.5 text-(--glow)">#{yourBest.rank}</span>
              {yourBest.playerName}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="num text-[20px] font-extrabold leading-none">{sort === 'worth' ? money(yourBest.worth) : yourBest.score}</span>
            <GradeBadge grade={yourBest.grade} />
          </div>
        </div>
      ) : (
        <p className="mt-3 rounded-[10px] bg-(--field) px-3.5 py-2 text-[13px] font-medium text-(--soft)">
          Finish a run to post your Survival Score.
        </p>
      )}

      {loading ? (
        <p className="py-8 text-center text-[15px] text-(--soft)">Loading board…</p>
      ) : (
        <ol className="mt-3 grid gap-2">
          {entries.map((e) => {
            const rank = e.rank ?? 1;
            const rankColor = rank === 1 ? '#ffd447' : rank === 2 ? '#d7dce0' : rank === 3 ? '#d49a6a' : 'var(--soft)';
            return (
              <li
                key={e.id}
                className="flex items-center gap-2.5 rounded-[12px] px-2.5 py-2.5 sm:gap-3 sm:px-3"
                style={e.isYou ? {
                  background: 'color-mix(in srgb, var(--glow) 14%, var(--field))',
                  boxShadow: 'inset 0 0 0 1.5px var(--glow)',
                } : {
                  background: 'var(--field)',
                }}
              >
                <span className="num w-7 shrink-0 text-center text-[16px] font-extrabold" style={{ color: rankColor }}>
                  #{rank}
                </span>
                <span className="size-10 shrink-0 overflow-hidden rounded-full bg-[#0b1115]">
                  <Portrait id={e.classId} mood={e.survived ? 'pleased' : 'worried'} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="truncate text-[15px] font-extrabold leading-tight">{e.playerName}</span>
                    {e.isYou && (
                      <span className="rounded bg-(--glow) px-1.5 py-0.5 text-[10px] font-extrabold uppercase leading-none text-(--on-glow)">
                        YOU
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-[12px] font-medium text-(--soft)">
                    {e.lifeName} · {e.endingTitle}
                  </p>
                  <p className="num mt-0.5 flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] font-semibold text-(--soft)">
                    <span>Q{e.quarters}/18</span>
                    <span>San {e.sanity}</span>
                    <span>Auth {e.authenticity}</span>
                    <span>{money(e.worth)}</span>
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="num text-[18px] font-extrabold leading-none">
                    {sort === 'worth' ? money(e.worth) : e.score}
                  </span>
                  <GradeBadge grade={e.grade} />
                </div>
              </li>
            );
          })}
        </ol>
      )}

      <details className="mt-4 rounded-[12px] bg-(--field) px-3.5 py-2.5 text-[13px] text-(--soft)">
        <summary className="cursor-pointer font-bold text-(--ink)">How Survival Score works</summary>
        <p className="mt-2 leading-relaxed">
          Up to <b className="text-(--ink)">1,000 points</b> balanced across surviving the AI age — not just hoarding stock:
        </p>
        <ul className="num mt-2 grid grid-cols-2 gap-1.5 text-[12px]">
          <li className="rounded bg-(--field-2) px-2.5 py-1.5"><b className="text-(--ink)">Survival</b> · max 500</li>
          <li className="rounded bg-(--field-2) px-2.5 py-1.5"><b className="text-(--ink)">Mind (Sanity)</b> · max 150</li>
          <li className="rounded bg-(--field-2) px-2.5 py-1.5"><b className="text-(--ink)">Humanity &amp; Bots</b> · max 150</li>
          <li className="rounded bg-(--field-2) px-2.5 py-1.5"><b className="text-(--ink)">Wealth (capped)</b> · max 120</li>
          <li className="col-span-2 rounded bg-(--field-2) px-2.5 py-1.5"><b className="text-(--ink)">Bonds (Roof guests)</b> · max 80</li>
        </ul>
        <p className="mt-2 text-[12px] leading-snug">
          Preview entries are local placeholders. Once connected to a live backend, real global rankings replace them automatically.
        </p>
      </details>
    </div>
  );
}

function HistoryTab({ codex, playerName, onPosted }: { codex: Codex; playerName: string; onPosted(runId: string, name: string): void }) {
  const history = codex.history ?? [];
  const survivedCount = history.filter((r) => r.survived).length;
  const bestScore = codex.bestScore ?? history.reduce((m, r) => Math.max(m, r.score), 0);
  const [postingId, setPostingId] = useState<string | null>(null);
  const [handle, setHandle] = useState(playerName);
  const [postedRank, setPostedRank] = useState<Record<string, number>>({});

  useEffect(() => { if (!handle && playerName) setHandle(playerName); }, [playerName, handle]);

  const submitRun = async (run: RunRecord) => {
    const clean = (handle || playerName || 'Anonymous').trim().slice(0, 20) || 'Anonymous';
    const res = await leaderboard.submit(runToLeaderboardEntry(run, clean));
    sfx.win();
    setPostedRank((prev) => ({ ...prev, [run.id]: res.rank }));
    setPostingId(null);
    onPosted(run.id, res.entry.playerName);
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <Stat label="Runs" value={`${Math.max(codex.runs, history.length)}`} />
        <Stat label="Survived" value={`${survivedCount}`} accent />
        <Stat label="Best score" value={bestScore ? `${bestScore}` : '—'} />
        <Stat label="Best worth" value={codex.runs ? money(codex.bestWorth) : '—'} />
      </div>

      {history.length === 0 ? (
        <div className="mt-4 rounded-[12px] bg-(--field) px-4 py-8 text-center">
          <p className="text-[17px] font-bold">No completed runs yet.</p>
          <p className="mt-1 text-[14px] text-(--soft)">Reach 2027 (or crash out trying) and every life will be logged here.</p>
        </div>
      ) : (
        <ul className="mt-4 grid gap-2.5">
          {history.map((run) => {
            const rank = postedRank[run.id];
            const isOpen = postingId === run.id;
            return (
              <li key={run.id} className="rounded-[12px] bg-(--field) p-3">
                <div className="flex items-start gap-3">
                  <span className="size-11 shrink-0 overflow-hidden rounded-full bg-[#0b1115]">
                    <Portrait id={run.classId} mood={run.survived ? 'pleased' : 'worried'} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate text-[15px] font-extrabold leading-tight">{run.lifeName}</p>
                      <span className="num shrink-0 text-[11px] font-semibold text-(--soft)">{fmtDate(run.date)}</span>
                    </div>
                    <p className="mt-0.5 truncate text-[13px] text-(--soft)">{run.endingTitle}</p>
                    <div className="num mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-semibold text-(--soft)">
                      <span style={{ color: run.survived ? '#8fd46a' : 'var(--spot)' }}>
                        {run.survived ? `Q${run.quarters}/18` : `Q${run.quarters} · Over`}
                      </span>
                      <span>{money(run.worth)}</span>
                      <span>San {run.sanity}</span>
                      <span>Auth {run.authenticity}</span>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="num text-[19px] font-extrabold leading-none">{run.score}</span>
                    <GradeBadge grade={run.grade} />
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#ffffff14] pt-2">
                  {run.submitted ? (
                    <span className="rounded-full bg-[#8fd46a22] px-2.5 py-0.5 text-[12px] font-bold text-[#8fd46a]">
                      Posted as {run.playerName || playerName || 'Anonymous'}{rank ? ` · #${rank}` : ''}
                    </span>
                  ) : isOpen ? (
                    <div className="flex w-full flex-wrap items-center gap-2">
                      <input
                        type="text"
                        maxLength={20}
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') void submitRun(run); }}
                        placeholder="Your name or @handle"
                        aria-label="Player handle"
                        className="min-h-[36px] flex-1 rounded-[8px] border border-[#ffffff24] bg-[#0b1115] px-2.5 text-[14px] font-semibold text-(--ink) outline-none focus:border-(--glow)"
                      />
                      <button
                        className="btn btn-main !min-h-[36px] !px-3.5 text-[13px]"
                        onClick={() => void submitRun(run)}
                      >
                        Submit
                      </button>
                      <button
                        className="btn !min-h-[36px] !bg-(--field-2) !px-2.5 text-[13px]"
                        onClick={() => setPostingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      className="rounded-full bg-(--field-2) px-3 py-1 text-[12px] font-bold text-(--ink) hover:bg-(--glow) hover:text-(--on-glow)"
                      onClick={() => { sfx.tap(); setPostingId(run.id); }}
                    >
                      Post to board
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function CollectionTab({ codex }: { codex: Codex }) {
  const endingDone = ENDINGS.filter((e) => codex.endings.includes(e.id)).length;
  const overDone = GAME_OVERS.filter((e) => codex.endings.includes(e.id)).length;
  const seenCount = codex.seenCards.length;
  const totalCards = EVENTS.length;
  const bestScore = codex.bestScore ?? 0;

  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5">
        <Stat label="Endings" value={`${endingDone} / ${ENDINGS.length}`} accent />
        <Stat label="Game overs" value={`${overDone} / ${GAME_OVERS.length}`} />
        <Stat label="Cards seen" value={`${seenCount} / ${totalCards}`} />
        <Stat label="Best score" value={bestScore ? `${bestScore}` : '—'} />
        <Stat label="Best net worth" value={codex.runs ? money(codex.bestWorth) : '—'} />
        <Stat label="Best bot streak" value={codex.bestBotStreak ? `${codex.bestBotStreak}x` : '—'} />
      </div>

      <h3 className="mb-2.5 mt-7 text-[21px]">Characters survived</h3>
      <ul className="grid grid-cols-3 gap-2">
        {CLASSES.map((c) => {
          const done = codex.classes.includes(c.id);
          return (
            <li
              key={c.id}
              className="flex flex-col items-center gap-1 rounded-[12px] p-2 text-center"
              style={{
                background: done ? 'color-mix(in srgb, var(--glow) 18%, var(--field))' : 'var(--field)',
                boxShadow: done ? 'inset 0 0 0 1.5px var(--glow)' : undefined,
                opacity: done ? 1 : 0.62,
              }}
            >
              <span className={`block size-12 overflow-hidden rounded-full ${done ? '' : 'grayscale contrast-75'}`}>
                <Portrait id={c.id} mood={done ? 'pleased' : 'neutral'} />
              </span>
              <span className="text-[13px] font-bold leading-tight">{c.name}</span>
              <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: done ? 'var(--glow)' : 'var(--soft)' }}>
                {done ? 'Cleared' : 'Pending'}
              </span>
            </li>
          );
        })}
      </ul>

      <h3 className="mb-2.5 mt-7 text-[21px]">Endings ({endingDone}/{ENDINGS.length})</h3>
      <ul className="grid gap-2">
        {ENDINGS.map((e) => {
          const got = codex.endings.includes(e.id);
          return (
            <li key={e.id} className="flex items-center gap-3 rounded-[12px] bg-(--field) px-3 py-2.5" style={{ opacity: got ? 1 : 0.55 }}>
              <span className={`size-10 shrink-0 overflow-hidden rounded-full ${got ? '' : 'brightness-0 opacity-40'}`}>
                <Portrait id={e.cast} mood={got ? 'pleased' : 'neutral'} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[16px] font-bold leading-snug">{got ? e.title : '???'}</p>
                <p className="text-[13px] text-(--soft)">{got ? e.stamp : 'Reach 2027 to unlock'}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <h3 className="mb-2.5 mt-7 text-[21px]">Ways to go under ({overDone}/{GAME_OVERS.length})</h3>
      <ul className="grid gap-2">
        {GAME_OVERS.map((e) => {
          const got = codex.endings.includes(e.id);
          return (
            <li key={e.id} className="flex items-center gap-3 rounded-[12px] bg-(--field) px-3 py-2.5" style={{ opacity: got ? 1 : 0.55 }}>
              <span className={`size-10 shrink-0 overflow-hidden rounded-full ${got ? '' : 'brightness-0 opacity-40'}`}>
                <Portrait id={e.cast} mood={got ? 'worried' : 'neutral'} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[16px] font-bold leading-snug">{got ? e.title : '???'}</p>
                <p className="text-[13px] text-(--soft)">{got ? e.stamp : 'Lose a run this way'}</p>
              </div>
            </li>
          );
        })}
      </ul>

      {codex.titles.length > 0 && (
        <>
          <h3 className="mb-2.5 mt-7 text-[21px]">Collected titles ({codex.titles.length})</h3>
          <ul className="flex flex-wrap gap-1.5">
            {codex.titles.map((t) => (
              <li key={t} className="rounded-full bg-(--field) px-3 py-1 text-[13px] font-semibold text-(--ink)">{t}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function GradeBadge({ grade }: { grade: ScoreGrade }) {
  const st = GRADE_STYLE[grade];
  return (
    <span
      className="num rounded px-1.5 py-0.5 text-[11px] font-extrabold leading-none"
      style={{ background: st.bg, color: st.fg }}
    >
      {grade}
    </span>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-[12px] bg-(--field) px-3 py-2.5">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-(--soft)">{label}</p>
      <p className="num mt-0.5 text-[20px] font-extrabold leading-tight" style={accent ? { color: 'var(--glow)' } : undefined}>{value}</p>
    </div>
  );
}
