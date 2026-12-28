import { motion } from 'framer-motion';
import { GitBranch, Lock } from 'lucide-react';
import { ROUTES } from '../data/routes';
import type { EventChoice, GameEvent, GameState, StatKey } from '../types/game';
import { money, STATS } from './ui';

interface Props {
  event: GameEvent;
  index: number;
  total: number;
  resolved: GameState['resolved'];
  /** The earlier decision that put this card on the table */
  because?: string;
  lockReason: (c: EventChoice) => string | null;
  onChoose: (choiceId: string) => void;
  onNext: () => void;
}

const weight = (key: StatKey, v: number) => (key === 'cash' ? Math.abs(v) >= 300 : Math.abs(v) >= 10) ? 2 : 1;

/** Reigns style: shows which stats will move, never which way. */
function Hints({ c }: { c: EventChoice }) {
  return (
    <span className="flex shrink-0 gap-2.5">
      {STATS.filter(({ key }) => c.effects[key]).map(({ key, icon: Icon, label }) => (
        <span key={key} className="flex flex-col items-center gap-1" title={label}>
          <Icon size={18} aria-hidden="true" />
          <span className="flex gap-0.5">{Array.from({ length: weight(key, c.effects[key]!) }, (_, i) => <i key={i} className="h-1.5 w-1.5 rotate-45" style={{ background: 'var(--hot)' }} />)}</span>
          <span className="sr-only">{label} will change</span>
        </span>
      ))}
    </span>
  );
}

export function EventCard({ event, index, total, resolved, because, lockReason, onChoose, onNext }: Props) {
  const chosen = resolved && event.choices.find((c) => c.id === resolved.choiceId);
  return (
    <motion.article key={event.id} className="plate p-6 sm:p-9"
      initial={{ opacity: 0, y: 40, rotateX: 18 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 24 }}>
      <div className="flex items-center justify-between gap-3">
        <span className="tag" style={event.route ? { background: ROUTES[event.route].color } : undefined}>{event.tag}</span>
        <span className="dim num text-[15px]">Card {index + 1} of {total}</span>
      </div>
      {because && <p className="mt-3 flex gap-2 text-[15px] font-semibold" style={{ color: 'var(--hot)' }}><GitBranch size={17} className="mt-[3px] shrink-0" aria-hidden="true" />{because}</p>}
      <h2 className="mt-3 text-[clamp(1.6rem,3.2vw,2.4rem)]">{event.title}</h2>
      <p className="mt-3 max-w-[62ch] text-[18px]">{event.description}</p>
      {!chosen ? (
        <div className="mt-6 grid gap-3">
          {event.choices.map((c, i) => {
            const lock = lockReason(c);
            return (
              <button key={c.id} className="btn flex items-center gap-4 !px-5 !py-3.5 text-left" disabled={!!lock} onClick={() => onChoose(c.id)}>
                <kbd className="display hidden w-5 shrink-0 text-xl sm:block" style={{ color: 'var(--accent)' }}>{i + 1}</kbd>
                <span className="flex-1 leading-snug">
                  {c.label}
                  {(lock || c.subtext) && <span className="dim block text-[15px] font-normal">{lock ? <><Lock size={13} className="mr-1 inline" aria-hidden="true" />{lock}</> : c.subtext}</span>}
                </span>
                <Hints c={c} />
              </button>
            );
          })}
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mt-6" aria-live="polite">
          <p className="dim">You chose: {chosen.label}</p>
          <p className="mt-2 max-w-[58ch] text-[21px] font-semibold leading-snug">{chosen.outcomeText}</p>
          <Deltas applied={resolved!.applied} />
          {chosen.route && <p className="mt-2 text-[16px] font-semibold" style={{ color: ROUTES[chosen.route].color }}>Your timeline bends towards {ROUTES[chosen.route].name}</p>}
          {resolved!.notes.map((n) => <p key={n} className="mt-1 text-[16px] font-semibold" style={{ color: 'var(--hot)' }}>{n}</p>)}
          <button className="btn btn-main mt-5 w-full sm:w-auto" onClick={onNext} autoFocus>{index + 1 < total ? 'Next card' : 'Plan the quarter'}</button>
        </motion.div>
      )}
    </motion.article>
  );
}

export function Deltas({ applied }: { applied: Partial<Record<StatKey, number>> }) {
  const items = STATS.filter(({ key }) => applied[key]);
  if (!items.length) return null;
  return (
    <ul className="m-0 mt-4 flex list-none flex-wrap gap-x-6 gap-y-1 p-0 font-bold">
      {items.map(({ key, label, icon: Icon }) => {
        const v = applied[key]!;
        return <li key={key} className="num flex items-center gap-1.5" style={{ color: v > 0 ? 'var(--good)' : 'var(--bad)' }}><Icon size={17} aria-hidden="true" />{label} {v > 0 ? '+' : ''}{key === 'cash' ? money(v) : Math.round(v)}</li>;
      })}
    </ul>
  );
}
