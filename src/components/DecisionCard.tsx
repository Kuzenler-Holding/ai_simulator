import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CastId } from '../data/cast';
import type { GameEvent, StatDelta } from '../types/game';
import { Portrait } from './Cast';
import { money, STATS } from './ui';

export interface Resolved { choiceId: string; applied: StatDelta; notes: string[] }
interface Props {
  event: GameEvent; speaker: CastId; speakerName: string;
  /** Why this card exists, for echoes of earlier decisions */
  because?: string;
  /** Reason per choice id, null when it can be taken */
  locks: Record<string, string | null>;
  resolved: Resolved | null;
  onLean(choiceId: string | null): void;
  onChoose(choiceId: string): void;
  onNext(): void;
}

/** Someone turns up at the camp with a problem. Four ways to deal with it. */
export function DecisionCard({ event, speaker, speakerName, because, locks, resolved, onLean, onChoose, onNext }: Props) {
  const { choices } = event;
  const [at, setAt] = useState(-1);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const born = useRef(0);
  const picked = choices.find((c) => c.id === resolved?.choiceId);

  const point = useCallback((i: number) => { setAt(i); onLean(i < 0 ? null : choices[i].id); }, [choices, onLean]);
  const pick = useCallback((i: number) => { if (!resolved && choices[i] && !locks[choices[i].id]) { setAt(-1); onChoose(choices[i].id); } }, [choices, locks, onChoose, resolved]);
  // Guards against a double click skipping the outcome
  const go = useCallback(() => { if (performance.now() - born.current > 300) onNext(); }, [onNext]);

  useEffect(() => { if (resolved) { born.current = performance.now(); next.current?.focus({ preventScroll: true }); } }, [resolved]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('[aria-modal="true"]')) return;
      const onButton = document.activeElement instanceof HTMLButtonElement;
      if (resolved) { if ((e.key === 'Enter' || e.key === ' ') && !onButton) { e.preventDefault(); go(); } return; }
      if ('1234'.includes(e.key)) return pick(Number(e.key) - 1);
      const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      buttons.current[at < 0 ? (step > 0 ? 0 : 3) : (at + step + choices.length) % choices.length]?.focus();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [at, choices, go, pick, resolved]);

  const changes = resolved ? STATS.filter(({ key }) => Math.round(resolved.applied[key] ?? 0)) : [];
  const mood = !resolved ? 'neutral' : (resolved.applied.sanity ?? 0) + (resolved.applied.authenticity ?? 0) > 3 ? 'pleased' : (resolved.applied.sanity ?? 0) + (resolved.applied.authenticity ?? 0) < -3 ? 'worried' : 'neutral';
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.section key={event.id + !!resolved} aria-label={event.title} className="flex flex-1 flex-col px-4 pb-4 pt-3 md:px-10 md:pb-8 md:justify-center md:pt-8"
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
        <div className="flex gap-4 md:gap-6">
          <figure className="m-0 w-[84px] shrink-0 md:w-[168px]">
            <div className="visitor aspect-[320/340] overflow-hidden rounded-(--corner)"><Portrait id={speaker} mood={mood} look={-0.5} /></div>
          </figure>
          <div className="flex flex-col justify-end">
            <p className="text-[15px] font-semibold leading-tight text-(--soft) md:text-[17px]">{speakerName}</p>
            <h2 className="mt-1 text-[25px] md:mt-2 md:text-[42px]">{event.title}</h2>
          </div>
        </div>
        {because && !resolved && <p className="mt-3 border-l-0 text-[16px] font-semibold leading-snug text-(--ember) md:mt-5 md:text-[18px]">{because}</p>}
        {resolved ? (
          <div aria-live="polite" className="flex flex-1 flex-col">
            <p className="mt-4 text-[16px] font-semibold text-(--soft) md:mt-6 md:text-[18px]">You chose: {picked?.label}</p>
            <p className="mt-2 text-pretty text-[20px] leading-[1.45] md:text-[25px]">{picked?.outcomeText}</p>
            <ul className="num mt-5 flex flex-wrap gap-x-7 gap-y-1 text-[18px] md:text-[20px]">
              {changes.map(({ key, label }) => {
                const v = Math.round(resolved.applied[key]!);
                return <li key={key}>{label} <b className="font-extrabold" style={{ color: v > 0 ? 'var(--ember)' : 'var(--spot)' }}>{key === 'cash' ? (v > 0 ? '+' : '') + money(v) : `${v > 0 ? '+' : '\u2212'}${Math.abs(v)}`}</b></li>;
              })}
            </ul>
            {resolved.notes.map((n) => <p key={n} className="mt-3 text-[17px] text-(--soft)">{n}</p>)}
            <div className="min-h-6 flex-1 md:max-h-12" />
            <button ref={next} onClick={go} className="btn btn-main w-full text-[19px]">Continue</button>
          </div>
        ) : (
          <>
            <p className="mt-3 text-pretty text-[17px] leading-[1.42] md:mt-6 md:text-[21px]">{event.description}</p>
            <div className="min-h-3 flex-1 md:max-h-10 md:min-h-6" />
            <ol className="grid gap-2 md:gap-2.5">
              {choices.map((c, i) => {
                const lock = locks[c.id], note = lock ?? c.subtext;
                return (
                  <li key={c.id}>
                    <button ref={(el) => { buttons.current[i] = el; }} aria-disabled={!!lock || undefined} aria-keyshortcuts={`${i + 1}`}
                      onClick={() => pick(i)} onFocus={() => point(i)} onBlur={() => point(-1)} onPointerEnter={(e) => e.pointerType === 'mouse' && point(i)} onPointerLeave={(e) => e.pointerType === 'mouse' && point(-1)}
                      className={`answer btn flex w-full items-baseline gap-3 text-left md:gap-4 ${lock ? 'locked' : ''}`}>
                      <span className="num w-3 shrink-0 text-(--soft) [font-family:Saira]" aria-hidden="true">{i + 1}</span>
                      <span><span className={lock ? 'line-through' : ''}>{c.label}</span>{note && <span className="block text-[15px] font-[450] leading-snug text-(--soft) md:text-[16px]">{note}</span>}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </motion.section>
    </AnimatePresence>
  );
}
