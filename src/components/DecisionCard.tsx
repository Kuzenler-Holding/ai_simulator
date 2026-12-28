import { useCallback, useEffect, useRef, useState } from 'react';
import type { CastId } from '../data/cast';
import { quarterLabel } from '../data/market';
import { VOICES } from '../data/people';
import { newsflash, sfx } from '../lib/audio';
import type { GameEvent } from '../types/game';
import { money, Say } from './ui';

interface Props {
  event: GameEvent; speaker: CastId; speakerName: string; trust: number;
  /** The old decision that brought them here */
  because?: { qi: number; label: string } | null;
  /** What you did the last time this person stood here */
  last?: { qi: number; label: string; tone: 'good' | 'bad' } | null;
  /** One of the answers will be brought up again */
  stake?: boolean;
  /** A headline: comes with a strap and a jingle */
  news?: boolean;
  tip?: string;
  /** Reason per choice id, null when it can be taken */
  locks: Record<string, string | null>;
  /** False while a flashback is still on screen */
  live: boolean;
  onLean(choiceId: string | null): void;
  onChoose(choiceId: string): void;
}

/** Someone turns up at your door with a problem. Four ways to deal with it. */
export function DecisionCard({ event, speaker, speakerName, trust, because, last, stake, news, tip, locks, live, onLean, onChoose }: Props) {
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

  useEffect(() => {
    if (!live) return;
    if (news) { newsflash(); return; }
    if (last || stake) { const t = setTimeout(sfx.remember, 350); return () => clearTimeout(t); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live]);

  const feeling = trust >= 2 ? VOICES[speaker].warm : trust <= -2 ? VOICES[speaker].cold : null;
  return (
    <section aria-label={event.title} className="flex flex-1 flex-col px-4 pb-4 pt-4 short:max-md:pb-2.5 short:max-md:pt-2.5 md:justify-center md:py-8 short:md:py-4 md:pl-4 md:pr-10">
      {news && <p className="cond mb-2 flex w-max items-center gap-2 bg-[#d6301f] px-2.5 py-1.5 text-[17px] text-white md:mb-3 md:text-[21px]" style={{ animation: 'strap .45s cubic-bezier(.2,.9,.2,1) backwards' }}><span className="size-2.5 rounded-full bg-white" style={{ animation: 'blink 1s steps(1) 6' }} />Breaking news</p>}
      <p className="text-[16px] leading-tight md:text-[19px]"><b className="font-extrabold text-(--glow)">{speakerName}</b>{feeling && <span className="font-medium text-(--soft)">, {feeling}</span>}</p>
      <h2 className="mt-1.5 text-[29px] md:mt-3 md:text-[clamp(38px,3.7vw,58px)] short:md:mt-1.5 short:md:text-[38px]">{event.title}</h2>
      {because && <p className="mt-2 text-[16px] font-semibold leading-snug text-(--glow) md:text-[18px]">Because in {quarterLabel(because.qi)} you chose: {because.label}</p>}
      {!because && last && <p className="mt-2 text-[16px] font-semibold leading-snug text-(--glow) md:text-[18px]">{last.tone === 'bad' ? 'Has not forgotten' : 'Still remembers'} {quarterLabel(last.qi)}, when you chose: {last.label}</p>}
      {tip && <p className="mt-2 text-[16px] font-semibold text-(--glow)">{tip}</p>}
      <p className="told mt-3 text-pretty text-[17px] leading-[1.42] md:mt-5 md:text-[21px] short:md:mt-3 short:md:text-[19px]">{live ? <Say text={event.description} who={speaker} delay={news ? 900 : 160} /> : event.description}</p>
      <div className="min-h-3 flex-1 md:max-h-9 md:min-h-5" />
      {stake && <p className="mb-2 text-[15px] font-semibold text-(--soft) md:text-[17px]">Your answer here will come up again.</p>}
      <ol className="grid gap-2 md:gap-2.5">
        {choices.map((c, i) => {
          const lock = locks[c.id], note = lock ?? c.subtext;
          // What it does to you is yours to find out. Only a price is on the table beforehand
          const price = -(c.effects.cash ?? 0);
          const gone = picked && picked !== c.id;
          return (
            <li key={c.id} style={{ transition: 'opacity .18s, transform .24s', ...(gone ? { opacity: 0, transform: 'translateX(40px)' } : undefined) }}>
              <button ref={(el) => { buttons.current[i] = el; }} aria-disabled={!!lock || undefined} aria-keyshortcuts={`${i + 1}`} style={{ animationDelay: `${260 + i * 75}ms`, ...(picked === c.id ? { background: 'var(--glow)', color: 'var(--on-glow)' } : undefined) }}
                onClick={() => pick(i)} onFocus={() => point(i)} onBlur={() => point(-1)} onPointerEnter={(e) => e.pointerType === 'mouse' && point(i)} onPointerLeave={(e) => e.pointerType === 'mouse' && point(-1)}
                className={`answer btn ${lock ? 'locked' : ''}`}>
                <span className="cond num w-3 shrink-0 text-(--soft)" aria-hidden="true">{i + 1}</span>
                <span className="flex-1"><span className={lock ? 'line-through' : ''}>{c.label}</span>{note && <span className="block text-[15px] font-[450] leading-snug text-(--soft) md:text-[16px]">{note}</span>}</span>
                {!lock && price >= 100 && <span className="num shrink-0 text-[17px] font-bold text-(--soft)" aria-label={`Costs ${money(price)}`}>{money(price)}</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
