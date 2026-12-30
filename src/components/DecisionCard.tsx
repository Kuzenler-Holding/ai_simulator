import { useCallback, useEffect, useRef, useState } from 'react';
import { portraitOn, type CastId } from '../data/cast';
import { quarterLabel } from '../data/market';
import { VOICES } from '../data/people';
import { hush, newsflash, sfx } from '../lib/audio';
import type { CharacterClassId, ChoiceHint, ChoiceProfile, GameEvent } from '../types/game';
import type { Incoming } from '../data/screen';
import { foley } from '../lib/foley';
import { faceOf } from '../data/faces';
import { Portrait } from './Cast';
import { calm, money, Say, WindowBar } from './ui';

const HINT_LABEL: Record<ChoiceHint['key'], string> = {
  cash: 'Cash',
  sanity: 'Sanity',
  authenticity: 'Auth',
  aiSkill: 'AI',
  hype: 'Hype',
  radar: 'Radar',
};

const APP = { mail: ['Mail', 'M3 6h18v13H3zM3 7l9 7 9-7'], chat: ['Messages', 'M3 5h18v12H11l-5 4v-4H3z'], call: ['Calling now', 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z'] } as const;
/** What you click depends on where it reached you. The word is what the button says before and after. */
const ANSWER = {
  mail: { ask: 'Your drafts', act: ['Send', 'Sent'], icon: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4' },
  chat: { ask: 'Write back', act: ['', 'Sent'], icon: '' },
  call: { ask: 'What do you say?', act: ['Say it', 'Said'], icon: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4' },
  note: { ask: 'To do', act: ['', 'Done'], icon: '' },
} as const;

interface Props {
  /** You are at your computer */
  sat: boolean;
  /** It came in on the computer. Nobody is standing in your room */
  via?: Incoming;
  me: CharacterClassId | null; event: GameEvent; speaker: CastId; speakerName: string; trust: number;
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
  /** Safe/Risky tier and directional stat hints per choice id */
  profiles?: Record<string, ChoiceProfile>;
  /** Telegraphed end-of-quarter crisis check (shown as compact strip on mobile) */
  threat?: { title: string; checkLabel: string; passing: boolean; penaltyText: string } | null;
  /** False while a flashback is still on screen */
  live: boolean;
  /** Larger keycaps, Copy Poll button, and optional chat countdown */
  streamerMode?: boolean;
  pollTimer?: boolean;
  onLean(choiceId: string | null): void;
  onChoose(choiceId: string): void;
}

/** Someone turns up with a problem, at your door or on your screen. Four ways to deal with it. */
export function DecisionCard({ me, sat, via, event, speaker, speakerName, trust, because, last, stake, news, tip, locks, profiles, threat, live, streamerMode = false, pollTimer = true, onLean, onChoose }: Props) {
  const { choices } = event;
  const [at, setAt] = useState(-1), [picked, setPicked] = useState<string | null>(null);
  const [pollCopied, setPollCopied] = useState(false);
  const [pollLeft, setPollLeft] = useState(30);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!streamerMode || !pollTimer || !live || picked) return;
    setPollLeft(30);
    const start = performance.now();
    const id = window.setInterval(() => {
      const rem = Math.max(0, 30 - (performance.now() - start) / 1000);
      setPollLeft(rem);
      if (rem === 0) clearInterval(id);
    }, 200);
    return () => clearInterval(id);
  }, [event.id, streamerMode, pollTimer, live, picked]);

  const copyPoll = async () => {
    const lines = choices.map((c, i) => `${i + 1}) ${c.label}${locks[c.id] ? ' [locked]' : ''}`).join('\n');
    const txt = `${event.title}\n${lines}`;
    try {
      await navigator.clipboard.writeText(txt);
      setPollCopied(true);
      sfx.win();
      setTimeout(() => setPollCopied(false), 1800);
    } catch {
      sfx.error();
    }
  };

  const point = useCallback((i: number) => { setAt(i); onLean(i < 0 ? null : choices[i].id); }, [choices, onLean]);
  // The answer you gave stays, the others go. Fast cut keeps tempo snappy.
  const pick = useCallback((i: number) => {
    const c = choices[i];
    if (picked || !live || !c || locks[c.id]) { if (c && locks[c.id]) sfx.error(); return; }
    setPicked(c.id); hush();
    if (stake || !sat) sfx.commit();
    if (via?.via === 'call') foley.hangup();
    else if (sat && !via) foley.scratch();
    else if (via) {
      foley.type(me!, Math.min(8, Math.max(4, Math.round(c.label.length / 4))));
      setTimeout(() => sfx.sent(), 160);
    }
    setTimeout(() => onChoose(c.id), calm() ? 140 : 280);
  }, [choices, live, locks, me, onChoose, picked, sat, stake, via]);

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
    if (via) {
      if (via.via === 'call') {
        const t1 = setTimeout(() => sfx.ring(me === 'retiree'), 160);
        const t2 = setTimeout(sfx.buzz, 340);
        return () => { clearTimeout(t1); clearTimeout(t2); };
      }
      const t = setTimeout(sfx.ping, 200);
      return () => clearTimeout(t);
    }
    if (last || stake) { const t = setTimeout(stake ? () => foley.heartbeat(2) : sfx.remember, 350); return () => clearTimeout(t); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live]);

  const app = via?.via ?? 'note', way = ANSWER[app];
  const feeling = trust >= 2 ? VOICES[speaker].warm : trust <= -2 ? VOICES[speaker].cold : null;
  return (
    <section aria-label={event.title} className={`flex flex-1 flex-col px-4 pb-4 pt-4 short:max-md:pb-2.5 short:max-md:pt-2.5 ${sat && !via ? 'there' : ''} ${sat ? 'win md:!flex-none md:px-[30px] md:pb-7 md:pt-[26px] short:md:pb-5' : 'md:justify-center md:py-8 short:md:py-4 md:pl-4 md:pr-10'}`}>
      {sat && <WindowBar title={app === 'note' ? 'Notes' : APP[app][0]} icon={app === 'note' ? 'M5 3h14v18H5zM8 8h8M8 12h8M8 16h5' : APP[app][1]} />}
      {threat && (
        <div
          className="mb-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 rounded-[9px] px-3 py-1.5 text-[12px] font-bold md:hidden"
          style={{
            background: threat.passing ? '#143022' : '#3a1510',
            color: threat.passing ? '#b7f0a0' : '#ffb8a6',
            boxShadow: threat.passing ? 'inset 0 0 0 1px #8fd46a55' : 'inset 0 0 0 1.5px var(--spot)',
          }}
        >
          <span className="truncate">{threat.passing ? '✓' : '⚠'} {threat.title}</span>
          <span className="num shrink-0">{threat.checkLabel}</span>
        </div>
      )}
      <div className="story">
      {news && <p className="cond mb-2 flex w-max items-center gap-2 bg-[#d6301f] px-2.5 py-1.5 text-[17px] text-white md:mb-3 md:text-[21px]" style={{ animation: 'strap .45s cubic-bezier(.2,.9,.2,1) backwards' }}><span className="size-2.5 rounded-full bg-white" style={{ animation: 'blink 1s steps(1) 6' }} />Breaking news</p>}
      {via ? (
        <div className="flex items-start gap-3 md:gap-4">
          <span className={`size-[52px] shrink-0 overflow-hidden rounded-full md:size-[clamp(72px,13dvh,128px)] ${via.via === 'call' ? 'ringing' : ''}`}><Portrait id={portraitOn(event, me)} mood={faceOf(event, trust)} /></span>
          <div className="flex-1">
            <p className="text-[16px] leading-tight md:text-[18px]"><b className="font-extrabold text-(--glow)">{via.from ?? speakerName}</b>{feeling && !via.from && <span className="font-medium text-(--soft)">, {feeling}</span>}</p>
            <p className="bubble">{via.text}</p>
          </div>
        </div>
      ) : <p className="text-[16px] leading-tight md:text-[19px]"><b className="font-extrabold text-(--glow)">{speakerName}</b>{feeling && <span className="font-medium text-(--soft)">, {feeling}</span>}</p>}
      <h2 className="mt-1.5 text-[29px] md:mt-3 md:text-[clamp(38px,3.7vw,58px)] short:md:mt-1.5 short:md:text-[38px]">{event.title}</h2>
      {because && <p className="mt-2 text-[16px] font-semibold leading-snug text-(--glow) md:text-[18px]">Because in {quarterLabel(because.qi)} you chose: {because.label}</p>}
      {!because && last && <p className="mt-2 text-[16px] font-semibold leading-snug text-(--glow) md:text-[18px]">{last.tone === 'bad' ? 'Has not forgotten' : 'Still remembers'} {quarterLabel(last.qi)}, when you chose: {last.label}</p>}
      {tip && <p className="mt-2 text-[16px] font-semibold text-(--glow)">{tip}</p>}
      <p className="told mt-3 text-pretty text-[17px] leading-[1.42] md:mt-5 md:text-[21px] short:md:mt-3 short:md:text-[19px]">{live ? <Say text={event.description} who={portraitOn(event, me)} phone={via?.via === 'call'} short={!!via && via.via !== 'call'} delay={news ? 650 : 120} wait={via?.via === 'call' ? 380 : via ? 180 : 320} /> : event.description}</p>
      </div>
      <div className={`min-h-3 flex-1 md:max-h-9 md:min-h-5 ${sat && !via ? 'md:hidden' : ''}`} />
      <div className="replies" data-app={app}>
      <p className="ask">
        <span className="flex flex-wrap items-center gap-2">
          <b>{way.ask}</b>
          {streamerMode && (
            <button
              type="button"
              onClick={copyPoll}
              className="rounded-full bg-(--field-2) px-2.5 py-0.5 text-[12px] font-bold text-(--ink) hover:bg-(--glow) hover:text-(--on-glow)"
            >
              {pollCopied ? 'Poll copied!' : 'Copy poll'}
            </button>
          )}
        </span>
        <span className="flex items-center gap-2">
          {streamerMode && pollTimer && (
            <span className="num text-[12px] font-bold text-(--glow)">{pollLeft > 0 ? `Chat poll ${Math.ceil(pollLeft)}s` : 'Time!'}</span>
          )}
          {stake && <span>Your answer here will come up again.</span>}
        </span>
      </p>
      {streamerMode && pollTimer && (
        <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-(--field-2)" aria-hidden="true">
          <div className="h-full bg-(--glow) transition-[width] duration-200" style={{ width: `${(pollLeft / 30) * 100}%` }} />
        </div>
      )}
      <ol>
        {choices.map((c, i) => {
          const lock = locks[c.id], note = lock ?? c.subtext;
          const profile = !lock ? profiles?.[c.id] : undefined;
          const price = -(c.effects.cash ?? 0);
          const gone = picked && picked !== c.id;
          return (
            <li key={c.id} style={{ transition: 'opacity .16s, transform .2s', ...(gone ? { opacity: 0, transform: app === 'chat' ? 'translateY(14px)' : 'translateX(40px)' } : undefined) }}>
              <button ref={(el) => { buttons.current[i] = el; }} aria-disabled={!!lock || undefined} aria-keyshortcuts={`${i + 1}`} style={{ animationDelay: `${100 + i * 45}ms` }} data-picked={picked === c.id || undefined}
                onClick={() => pick(i)} onFocus={() => point(i)} onBlur={() => point(-1)} onPointerEnter={(e) => e.pointerType === 'mouse' && point(i)} onPointerLeave={(e) => e.pointerType === 'mouse' && point(-1)}
                className={`answer btn ${lock ? 'locked' : ''}`}>
                <span
                  aria-hidden="true"
                  className={`num grid shrink-0 place-items-center rounded-[5px] font-bold transition-colors ${streamerMode ? 'size-7 bg-(--glow) text-[14px] text-(--on-glow)' : 'hidden md:grid size-6 bg-[#0001] text-[12px] text-(--soft) ring-1 ring-inset ring-current/25'}`}
                >
                  {i + 1}
                </span>
                {app === 'note' ? <span className="box" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="4"><path d="M4 13l6 6L21 4" /></svg></span> : way.icon && <svg className="shrink-0 opacity-70" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d={way.icon} /></svg>}
                <span className="min-w-0 flex-1">
                  <span className={lock ? 'line-through' : ''}>{c.label}</span>
                  {note && <span className="sub block text-[15px] font-[450] leading-snug text-(--soft) md:text-[16px]">{note}</span>}
                  {profile && (profile.tier !== 'neutral' || profile.hints.length > 0) && (
                    <span className="mt-1 flex flex-wrap items-center gap-1">
                      {profile.tier === 'risky' && (
                        <span className="rounded bg-[#ff6a4d] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider leading-none text-[#1a0c07]">
                          {(c.effects.cash ?? 0) > 0 ? 'RISKY · +25%$' : 'RISKY'}
                        </span>
                      )}
                      {profile.tier === 'safe' && (
                        <span className="rounded bg-[#2b593a] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider leading-none text-[#d7f5dc]">
                          SAFE
                        </span>
                      )}
                      {profile.hints.map((h) => {
                        const arrow = h.dir === 2 ? '↑↑' : h.dir === 1 ? '↑' : h.dir === -2 ? '↓↓' : '↓';
                        const bad = h.key === 'radar' ? h.dir > 0 : h.dir < 0;
                        return (
                          <span
                            key={h.key}
                            className="num rounded px-1.5 py-0.5 text-[10px] font-bold leading-none"
                            style={{
                              background: bad ? '#b3291a' : '#1f6e35',
                              color: '#f5f6f0',
                            }}
                          >
                            {HINT_LABEL[h.key]} {h.key === 'radar' && bad ? '⚠' : arrow}
                          </span>
                        );
                      })}
                    </span>
                  )}
                </span>
                {!lock && price >= 100 && <span className="num shrink-0 text-[17px] font-bold text-(--soft)" aria-label={`Costs ${money(price)}`}>{money(price)}</span>}
                {(picked === c.id || way.act[0]) && !lock && <span className="go" aria-hidden="true">{way.act[picked === c.id ? 1 : 0]}</span>}
              </button>
            </li>
          );
        })}
      </ol>
      </div>
    </section>
  );
}
