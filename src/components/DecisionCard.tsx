import { animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CastId } from '../data/cast';
import type { EventChoice, GameEvent, StatDelta } from '../types/game';
import { Portrait } from './Cast';
import { ModelGap } from './Stage';
import { money, STATS } from './ui';

export interface Resolved { choiceId: string; applied: StatDelta; notes: string[] }
interface Props {
  event: GameEvent;
  speaker: CastId;
  speakerName: string;
  /** Why this card exists, for echoes of earlier decisions */
  because?: string;
  /** Reason per choice id, null when it can be taken */
  locks: Record<string, string | null>;
  resolved: Resolved | null;
  onLean(choiceId: string | null): void;
  onChoose(choiceId: string): void;
  onNext(): void;
}

const SHOW = 20, COMMIT = 110, FLICK = 650;
/** Four answers, four corners of the card. */
const DIR = [{ x: -1, y: -1 }, { x: 1, y: -1 }, { x: -1, y: 1 }, { x: 1, y: 1 }];
const AREA = ['a', 'b', 'c', 'd'];
const ARROW = ['M1 1h10L1 11z', 'M13 1v10L3 1z', 'M1 13V3l10 10z', 'M13 13H3L13 3z'];
/** Which corner an arrow key moves to from the current one (-1 is the middle). */
const STEP: Record<string, (i: number) => number> = {
  ArrowLeft: (i) => (i < 0 ? 0 : i & 2), ArrowRight: (i) => (i < 0 ? 1 : i | 1),
  ArrowUp: (i) => (i < 0 ? 0 : i & 1), ArrowDown: (i) => (i < 0 ? 2 : i | 2),
};
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function DecisionCard(props: Props) {
  // A new event is a new card: everything about the old one is dropped.
  return <Card key={props.event.id} {...props} />;
}

function Card({ event, speaker, speakerName, because, locks, resolved, onLean, onChoose, onNext }: Props) {
  const still = !!useReducedMotion();
  const [lean, setLeanState] = useState(-1);
  const leanRef = useRef(-1);
  const busy = useRef(false);
  const born = useRef(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0), turn = useMotionValue(0), fade = useMotionValue(1);
  const rotate = useTransform(x, [-150, -20, 20, 150], [-11, -4, 4, 11], { clamp: true });
  const choices = event.choices;
  const picked = resolved ? choices.find((c) => c.id === resolved.choiceId) : undefined;

  const setLean = useCallback((i: number) => {
    if (leanRef.current === i) return;
    leanRef.current = i;
    setLeanState(i);
    onLean(i < 0 ? null : choices[i].id);
  }, [choices, onLean]);

  const settle = useCallback((i: number) => {
    const to = i < 0 || still ? { x: 0, y: 0 } : { x: DIR[i].x * 20, y: DIR[i].y * 12 };
    const how = { type: 'spring' as const, duration: 0.25, bounce: i < 0 ? 0.25 : 0 };
    animate(x, to.x, how);
    animate(y, to.y, how);
  }, [still, x, y]);

  const point = useCallback((i: number) => {
    if (busy.current || resolved) return;
    setLean(i);
    settle(i);
  }, [resolved, setLean, settle]);

  const commit = useCallback(async (i: number) => {
    if (busy.current || resolved || !choices[i]) return;
    if (locks[choices[i].id]) return point(i);
    busy.current = true;
    if (still) await animate(fade, 0, { duration: 0.12 });
    else {
      const how = { duration: 0.14, ease: 'easeIn' as const };
      animate(x, DIR[i].x * 90, how);
      animate(y, 0, how);
      await animate(turn, DIR[i].x < 0 ? -90 : 90, how);
    }
    busy.current = false;
    leanRef.current = -1;
    setLeanState(-1);
    onChoose(choices[i].id);
  }, [choices, fade, locks, onChoose, point, resolved, still, turn, x, y]);

  // Turn the paper back towards the reader once the outcome is known.
  useEffect(() => {
    if (!resolved) return;
    born.current = performance.now();
    if (still) { animate(fade, 1, { duration: 0.15 }); turn.set(0); x.set(0); y.set(0); }
    else {
      if (turn.get()) turn.set(-turn.get());
      animate(turn, 0, { duration: 0.2, ease: 'easeOut' });
      animate(x, 0, { duration: 0.2, ease: 'easeOut' });
      animate(y, 0, { duration: 0.2 });
    }
    nextBtn.current?.focus({ preventScroll: true });
  }, [resolved, still, fade, turn, x, y]);

  const next = useCallback(async () => {
    if (busy.current || performance.now() - born.current < 350) return;
    busy.current = true;
    if (still) await animate(fade, 0, { duration: 0.12 });
    else {
      animate(fade, 0, { duration: 0.28, ease: 'easeIn' });
      animate(x, -260, { duration: 0.28, ease: 'easeIn' });
      await wait(280);
    }
    onNext();
  }, [fade, onNext, still, x]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.repeat || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('[aria-modal="true"]')) return;
      const el = document.activeElement;
      const onControl = !!el?.closest('button, a, input, select, textarea');
      if (resolved) {
        if ((e.key === 'Enter' || e.key === ' ') && !onControl) { e.preventDefault(); next(); }
        return;
      }
      const dir = STEP[e.key]?.(leanRef.current) ?? -1, num = '1234'.indexOf(e.key);
      if (dir >= 0 && choices[dir]) {
        e.preventDefault();
        point(dir);
        buttons.current[dir]?.focus({ preventScroll: true });
      } else if (num >= 0 && choices[num]) commit(num);
      else if (e.key === 'Escape') {
        point(-1);
        if (buttons.current.includes(el as HTMLButtonElement)) (el as HTMLElement).blur();
      } else if (e.key === 'Enter' && !onControl && leanRef.current >= 0) { e.preventDefault(); commit(leanRef.current); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [choices, commit, next, point, resolved]);

  const side = (i: PanInfo) => {
    const { x: dx, y: dy } = i.offset;
    if (Math.hypot(dx, dy) < SHOW) return -1;
    return (dx < 0 ? 0 : 1) + (dy < 0 ? 0 : 2);
  };
  const pan = (_: unknown, i: PanInfo) => {
    if (busy.current || resolved) return;
    const s = side(i);
    const drag = s >= 0 && locks[choices[s].id] ? 0.3 : 1;
    if (!still) {
      x.set(i.offset.x * drag);
      y.set(i.offset.y * 0.7 * drag);
    }
    setLean(s);
  };
  const panEnd = (_: unknown, i: PanInfo) => {
    if (busy.current || resolved) return;
    const s = side(i);
    const along = s < 0 ? 0 : Math.hypot(i.offset.x, i.offset.y);
    const speed = s < 0 ? 0 : (i.velocity.x * DIR[s].x + i.velocity.y * DIR[s].y) / 1.4;
    if (s >= 0 && !locks[choices[s].id] && (along >= COMMIT || speed >= FLICK)) commit(s);
    else point(-1);
  };

  const shown = lean >= 0 ? choices[lean] : null;
  return (
    <section aria-label={event.title} className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col px-4 pb-4 pt-3 md:px-6 md:pb-6 md:pt-1">
      <motion.div className="mx-auto max-w-[700px] text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.22 }}>
        {because && !resolved && <p className="mb-1.5 text-[16px] leading-snug md:text-[17px]">{because}</p>}
        <h2 className="text-[27px] md:text-[36px]">{event.title}</h2>
        {resolved
          ? picked && <p className="mt-2 leading-snug">You chose: {picked.label}</p>
          : <p className="mt-2 text-balance text-[18px] leading-[1.36] md:text-[20px]">{event.description}</p>}
      </motion.div>

      <ModelGap className="mt-3 md:mt-4" />

      {resolved ? (
        <div className="flex flex-1 justify-center md:items-start [perspective:1400px]">
          <motion.div style={{ x, y, rotateY: turn, opacity: fade }} className="sheet flex w-full max-w-[820px] flex-col overflow-hidden md:min-h-[min(380px,43dvh)] md:flex-row">
            <div className="relative min-h-[110px] flex-1 overflow-hidden md:w-[42%] md:flex-none" aria-hidden="true"><div className="absolute inset-x-0 -top-[7vw] aspect-[320/340] md:inset-0 md:aspect-auto"><Portrait id={speaker} mood={moodOf(resolved.applied)} /></div></div>
            <div className="flex flex-col px-5 md:flex-1 pb-5 pt-4 md:px-8 md:pb-7 md:pt-6">
              <Result picked={picked} resolved={resolved} />
              <div className="flex-1" />
              <button ref={nextBtn} onClick={next} className="btn btn-main mt-6 w-full">Continue</button>
            </div>
          </motion.div>
        </div>
      ) : (
        <motion.div className="decision" initial={still ? { opacity: 0 } : { opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, ease: 'easeOut' }}>
          <div className="slot [perspective:1400px]">
            <div className="face relative">
              <div className="absolute inset-px rounded-(--corner) bg-[color-mix(in_srgb,var(--paper)_80%,var(--ink))]" aria-hidden="true" />
              <motion.div onPan={pan} onPanEnd={panEnd} aria-hidden="true"
                style={{ x, y, rotate, rotateY: turn, opacity: fade, transformOrigin: '50% 135%', touchAction: 'none' }}
                className="absolute inset-0 cursor-grab select-none overflow-hidden rounded-(--corner) bg-(--field-2) active:cursor-grabbing">
                <div className="absolute inset-0"><Portrait id={speaker} look={lean < 0 ? 0 : DIR[lean].x} mood="neutral" /></div>
                <div className="absolute inset-x-0 bottom-0 bg-(--paper) px-4 py-2.5">
                  <motion.p key={lean} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.12 }}
                    className={`leading-tight ${lean >= 0 && DIR[lean].x < 0 ? 'text-right' : ''} ${shown ? 'text-[20px] font-bold' : 'text-[17px] font-semibold'}`}>
                    {shown ? locks[shown.id] ?? shown.label : speakerName}
                  </motion.p>
                </div>
              </motion.div>
            </div>
          </div>
          {choices.map((c, i) => (
            <Answer key={c.id} i={i} choice={c} lock={locks[c.id] ?? null} active={lean === i}
              refTo={(el) => { buttons.current[i] = el; }} onPoint={point} onPick={commit} />
          ))}
        </motion.div>
      )}
    </section>
  );
}

function Answer({ i, choice, lock, active, refTo, onPoint, onPick }: {
  i: number; choice: EventChoice; lock: string | null; active: boolean;
  refTo(el: HTMLButtonElement | null): void; onPoint(i: number): void; onPick(i: number): void;
}) {
  const note = lock ?? choice.subtext;
  return (
    <button ref={refTo} aria-disabled={!!lock || undefined} aria-keyshortcuts={`${i + 1}`} data-side={DIR[i].x < 0 ? 'left' : 'right'} style={{ gridArea: AREA[i] }}
      onClick={() => onPick(i)} onFocus={(e) => e.currentTarget.matches(':focus-visible') && onPoint(i)} onBlur={() => onPoint(-1)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onPoint(i)} onPointerLeave={(e) => e.pointerType === 'mouse' && onPoint(-1)}
      className={`answer btn flex items-center gap-3 ${DIR[i].x < 0 ? 'text-left min-[900px]:text-right' : 'flex-row-reverse text-left'} ${lock ? 'locked' : active ? 'on' : ''}`}>
      <svg viewBox="0 0 14 14" width="13" height="13" fill="currentColor" aria-hidden="true" className="shrink-0"><path d={ARROW[i]} /></svg>
      <span className="flex-1">
        <span className={lock ? 'line-through decoration-1' : ''}>{choice.label}</span>
        {note && <span className="mt-1 block text-[16px] font-[450] leading-snug">{note}</span>}
      </span>
    </button>
  );
}

/** The speaker reacts to how the choice sat with you. */
const moodOf = (d: StatDelta) => {
  const v = (d.sanity ?? 0) + (d.authenticity ?? 0);
  return v > 3 ? 'pleased' : v < -3 ? 'worried' : 'neutral';
};

function Result({ picked, resolved }: { picked?: EventChoice; resolved: Resolved }) {
  const changes = STATS.filter(({ key }) => Math.round(resolved.applied[key] ?? 0));
  return (
    <div aria-live="polite">
      <p className="text-pretty text-[19px] leading-[1.4] md:text-[21px]">{picked?.outcomeText}</p>
      {changes.length > 0 && (
        <ul className="num mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[18px]">
          {changes.map(({ key, label }) => {
            const v = Math.round(resolved.applied[key]!);
            return <li key={key}>{label} <b className="font-extrabold">{key === 'cash' ? (v > 0 ? '+' : '') + money(v) : `${v > 0 ? '+' : '\u2212'}${Math.abs(v)}`}</b></li>;
          })}
        </ul>
      )}
      {resolved.notes.map((n) => <p key={n} className="mt-3 text-[17px] leading-snug">{n}</p>)}
    </div>
  );
}
