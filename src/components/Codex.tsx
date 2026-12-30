import { CLASSES } from '../data/classes';
import { ENDINGS, GAME_OVERS } from '../data/endings';
import { EVENTS } from '../data/events';
import type { Codex } from '../types/game';
import { Portrait } from './Cast';
import { Drawer } from './Drawer';
import { money } from './ui';

/** Meta-progression archive: every ending, collapse, card, and life title discovered across runs. */
export function CodexDrawer({ codex, onClose }: { codex: Codex; onClose(): void }) {
  const endingDone = ENDINGS.filter((e) => codex.endings.includes(e.id)).length;
  const overDone = GAME_OVERS.filter((e) => codex.endings.includes(e.id)).length;
  const seenCount = codex.seenCards.length;
  const totalCards = EVENTS.length;

  return (
    <Drawer title="Lives lived" onClose={onClose}>
      <div className="grid grid-cols-2 gap-2.5">
        <Stat label="Endings" value={`${endingDone} / ${ENDINGS.length}`} accent />
        <Stat label="Game overs" value={`${overDone} / ${GAME_OVERS.length}`} />
        <Stat label="Cards seen" value={`${seenCount} / ${totalCards}`} />
        <Stat label="Unique titles" value={`${codex.titles.length}`} />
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
    </Drawer>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-[12px] bg-(--field) px-3.5 py-2.5">
      <p className="text-[12px] font-semibold uppercase tracking-wide text-(--soft)">{label}</p>
      <p className="num mt-0.5 text-[22px] font-extrabold leading-tight" style={accent ? { color: 'var(--glow)' } : undefined}>{value}</p>
    </div>
  );
}
