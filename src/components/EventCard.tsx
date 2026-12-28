import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import type { EventChoice, GameEvent, GameState, StatKey } from '../types/game';
import { money, STATS, WinBar } from './ui';

interface Props {
  event: GameEvent;
  index: number;
  total: number;
  resolved: GameState['resolved'];
  /** Seçilemiyorsa nedeni, seçilebiliyorsa null */
  lockReason: (c: EventChoice) => string | null;
  onChoose: (choiceId: string) => void;
  onNext: () => void;
}

const weight = (key: StatKey, v: number) => (key === 'cash' ? Math.abs(v) >= 300 : Math.abs(v) >= 10) ? 2 : 1;

/** Reigns usulü: hangi statın oynayacağını gösterir, yönünü göstermez. */
function Hints({ c }: { c: EventChoice }) {
  return (
    <span className="dim flex shrink-0 gap-2" aria-label="Etkilenecek statlar">
      {STATS.filter(({ key }) => c.effects[key]).map(({ key, icon: Icon, label }) => (
        <span key={key} className="flex flex-col items-center gap-1" title={label}>
          <Icon size={17} aria-hidden="true" />
          <span className="flex gap-0.5">{Array.from({ length: weight(key, c.effects[key]!) }, (_, i) => <i key={i} className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--hot)' }} />)}</span>
          <span className="sr-only">{label}</span>
        </span>
      ))}
    </span>
  );
}

export function EventCard({ event, index, total, resolved, lockReason, onChoose, onNext }: Props) {
  const chosen = resolved && event.choices.find((c) => c.id === resolved.choiceId);
  return (
    <motion.article key={event.id} className="panel overflow-hidden"
      initial={{ opacity: 0, x: 60, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
      <WinBar name={`olay_${index + 1}.md`} />
      <div className="p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="tag">{event.tag}</span>
          <span className="dim num text-[13px]">Kart {index + 1}/{total}</span>
        </div>
        <h2 className="mt-3 text-[clamp(1.45rem,3.4vw,2.1rem)]">{event.title}</h2>
        <p className="mt-3 max-w-[64ch] text-[17px]">{event.description}</p>
        {!chosen ? (
          <div className="mt-6 grid gap-3">
            {event.choices.map((c, i) => {
              const lock = lockReason(c);
              return (
                <button key={c.id} className="btn flex items-center gap-4 !py-3 text-left" disabled={!!lock} onClick={() => onChoose(c.id)}>
                  <kbd className="hidden h-7 w-7 shrink-0 place-items-center rounded border text-[13px] sm:grid" style={{ borderColor: 'var(--line)', fontFamily: 'inherit' }}>{i + 1}</kbd>
                  <span className="flex-1 leading-snug">
                    {c.label}
                    {(lock || c.subtext) && <span className="dim block text-[14px] font-normal">{lock ? <><Lock size={13} className="mr-1 inline" aria-hidden="true" />{lock}</> : c.subtext}</span>}
                  </span>
                  <Hints c={c} />
                </button>
              );
            })}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mt-6" aria-live="polite">
            <p className="dim text-[15px]">Seçimin: {chosen.label}</p>
            <p className="mt-2 max-w-[64ch] text-[19px] font-semibold leading-snug">{chosen.outcomeText}</p>
            <Deltas applied={resolved!.applied} />
            {resolved!.notes.map((n) => <p key={n} className="mt-2 text-[15px] font-semibold" style={{ color: 'var(--hot)' }}>{n}</p>)}
            <button className="btn btn-main mt-5 w-full sm:w-auto" onClick={onNext} autoFocus>{index + 1 < total ? 'Sıradaki kart' : 'Aksiyon ekranına geç'}</button>
          </motion.div>
        )}
      </div>
    </motion.article>
  );
}

export function Deltas({ applied }: { applied: Partial<Record<StatKey, number>> }) {
  const items = STATS.filter(({ key }) => applied[key]);
  if (!items.length) return null;
  return (
    <ul className="m-0 mt-4 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-[15px] font-bold">
      {items.map(({ key, label, icon: Icon }) => {
        const v = applied[key]!;
        return <li key={key} className="num flex items-center gap-1.5" style={{ color: v > 0 ? 'var(--good)' : 'var(--bad)' }}><Icon size={16} aria-hidden="true" />{label} {v > 0 ? '+' : ''}{key === 'cash' ? money(v) : Math.round(v)}</li>;
      })}
    </ul>
  );
}
