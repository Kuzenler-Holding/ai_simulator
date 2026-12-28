import { useCallback, useEffect, useRef, useState } from 'react';
import type { CastId } from '../data/cast';
import { quarterLabel } from '../data/market';
import { VOICES } from '../data/people';
import { sfx } from '../lib/audio';
import type { GameEvent } from '../types/game';
import { hintsFor } from './Meters';
import { Say, STATS, StatIcon } from './ui';

interface Props {
  event: GameEvent; speaker: CastId; speakerName: string; trust: number;
  /** The old decision that brought them here */
  because?: { qi: number; label: string } | null;
  tip?: string;
  /** Reason per choice id, null when it can be taken */
  locks: Record<string, string | null>;
  /** False while a flashback is still on screen */
  live: boolean;
  onLean(choiceId: string | null): void;
  onChoose(choiceId: string): void;
}

/** Someone turns up at the camp with a problem. Four ways to deal with it. */
export function DecisionCard({ event, speaker, speakerName, trust, because, tip, locks, live, onLean, onChoose }: Props) {
  const { choices } = event;
  const [at, setAt] = useState(-1), [picked, setPicked] = useState<string | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const point = useCallback((i: number) => { setAt(i); onLean(i < 0 ? null : choices[i].id); }, [choices, onLean]);
  // The answer you gave stays, the others go. Only then does the picture cut.
  const pick = useCallback((i: number) => {
    const c = choices[i];
    if (picked || !live || !c || locks[c.id]) { if (c && locks[c.id]) sfx.error(); return; }
    setPicked(c.id); sfx.commit();
    setTimeout(() => onChoose(c.id), 240);
  }, [choices, live, locks, onChoose, picked]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (!live || document.querySelector('main[data-fresh]') || e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('[aria-modal="true"]')) return;
      if ('1234'.includes(e.key)) return pick(Number(e.key) - 1);
      const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      buttons.current[at < 0 ? (step > 0 ? 0 : 3) : (at + step + choices.length) % choices.length]?.focus();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [at, choices, live, pick]);

  const feeling = trust >= 2 ? VOICES[speaker].warm : trust <= -2 ? VOICES[speaker].cold : null;
  return (
    <section aria-label={event.title} className="flex flex-1 flex-col px-4 pb-4 pt-4 md:justify-center md:py-8 md:pl-4 md:pr-10">
      <p className="text-[16px] leading-tight md:text-[19px]"><b className="font-extrabold text-(--glow)">{speakerName}</b>{feeling && <span className="font-medium text-(--soft)">, {feeling}</span>}</p>
      <h2 className="mt-1.5 text-[29px] md:mt-3 md:text-[clamp(38px,3.7vw,58px)]">{event.title}</h2>
      {because && <p className="mt-2 text-[16px] font-semibold leading-snug text-(--glow) md:text-[18px]">Because in {quarterLabel(because.qi)} you chose: {because.label}</p>}
      {tip && <p className="mt-2 text-[16px] font-semibold text-(--glow)">{tip}</p>}
      <p className="mt-3 text-pretty text-[17px] leading-[1.42] md:mt-5 md:text-[21px]">{live ? <Say text={event.description} who={speaker} delay={160} /> : event.description}</p>
      <div className="min-h-3 flex-1 md:max-h-9 md:min-h-5" />
      <ol className="grid gap-2 md:gap-2.5">
        {choices.map((c, i) => {
          const lock = locks[c.id], note = lock ?? c.subtext, touch = hintsFor(c);
          const gone = picked && picked !== c.id;
          return (
            <li key={c.id} style={{ transition: 'opacity .18s, transform .24s', ...(gone ? { opacity: 0, transform: 'translateX(40px)' } : undefined) }}>
              <button ref={(el) => { buttons.current[i] = el; }} aria-disabled={!!lock || undefined} aria-keyshortcuts={`${i + 1}`} style={{ animationDelay: `${260 + i * 75}ms`, ...(picked === c.id ? { background: 'var(--glow)', color: 'var(--on-glow)' } : undefined) }}
                onClick={() => pick(i)} onFocus={() => point(i)} onBlur={() => point(-1)} onPointerEnter={(e) => e.pointerType === 'mouse' && point(i)} onPointerLeave={(e) => e.pointerType === 'mouse' && point(-1)}
                className={`answer btn ${lock ? 'locked' : ''}`}>
                <span className="cond num w-3 shrink-0 text-(--soft)" aria-hidden="true">{i + 1}</span>
                <span className="flex-1"><span className={lock ? 'line-through' : ''}>{c.label}</span>{note && <span className="block text-[15px] font-[450] leading-snug text-(--soft) md:text-[16px]">{note}</span>}</span>
                {!lock && <span className="flex shrink-0 items-center gap-1" aria-label={`Touches ${STATS.filter(({ key }) => touch[key]).map((x) => x.label.toLowerCase()).join(', ') || 'nothing'}`}>{STATS.filter(({ key }) => touch[key]).map(({ key }) => <span key={key} className="grid size-6 place-items-center rounded-full bg-[#0b1115] max-md:size-[21px]"><StatIcon k={key} size={touch[key] === 2 ? 16 : 11} /></span>)}</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
