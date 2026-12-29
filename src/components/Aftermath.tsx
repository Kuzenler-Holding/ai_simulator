import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { sfx } from '../lib/audio';
import type { LifeStep } from '../data/path';
import type { Buzz, GameEvent, Resolved, StatKey } from '../types/game';
import { Avatar } from './Feed';
import { Portrait, type Mood } from './Cast';
import { portraitOn, type CastId } from '../data/cast';
import { ThingIcon } from './Things';
import { Actor, calm, signed, STATS, statColor, StatIcon } from './ui';

/** One sentence per shot. Abbreviations and quoted full stops stay together. */
export function sentences(text: string): string[] {
  const raw = text.match(/[^.?!]+(?:[.?!]+["'\u201d\u2019)]*|$)/g) ?? [text];
  const out: string[] = [];
  for (const piece of raw) {
    const last = out[out.length - 1];
    const joined = last !== undefined && (/\b(?:Dr|Mr|Mrs|Ms|St|vs|a\.m|p\.m|\d)\.$/.test(last.trim()) || !/^\s+["'\u201c\u2018(]?[A-Z0-9\u201c"]/.test(piece));
    if (joined) out[out.length - 1] = last + piece; else out.push(piece);
  }
  // A very short opener belongs to the next line, unless it is the punchline
  return out.map((x) => x.trim()).filter(Boolean);
}

const KNOWN: Record<string, CastId> = { Dad: 'dad', Mom: 'mom', Raj: 'raj', June: 'granny', Rosa: 'rosa', Trent: 'trent', 'Your friend': 'friend', 'Your uncle': 'uncle', Uncle: 'uncle', 'Your barber': 'barber', 'The professor': 'professor', Professor: 'professor', Render: 'cat', 'The Model': 'model', 'Raj, IT': 'raj', 'Trent, 10x': 'trent', 'The CEO': 'boss', 'Your boss': 'boss', 'The director': 'director', 'June, 81': 'granny' };
/** Somebody who came over to say it. */
function SayNote({ b, known }: { b: Buzz; known?: CastId }) {
  return (
    <div className={`flex w-full items-end gap-3 border-b-2 border-(--glow) bg-(--field) pr-4 text-left md:gap-4 ${known ? '' : 'pl-4'}`} style={{ animation: 'enter .5s cubic-bezier(.2,.9,.2,1) backwards' }}>
      {known && <span className="h-[104px] w-[84px] shrink-0 self-end overflow-hidden md:h-[150px] md:w-[122px]"><Portrait id={known} /></span>}
      <div className="flex-1 self-center py-3">
        <p className="text-[16px] font-medium leading-snug text-(--soft)">{b.at}</p>
        <p className="mt-1 text-pretty text-[18px] font-semibold leading-[1.3] md:text-[21px]">"{b.text}"</p>
        {b.shown && <p className="mt-2 rounded-[8px] bg-[#f2f3f0] px-2.5 py-2 text-[16px] font-medium leading-[1.3] text-[#12181b]"><b className="font-extrabold">{b.shown.from}</b> {b.shown.text}</p>}
      </div>
    </div>
  );
}

/** The phone on the table. */
export function BuzzNote({ b, delay = 0, known = KNOWN[b.from] }: { b: Buzz; delay?: number; known?: CastId }) {
  if (b.kind === 'say') return <SayNote b={b} known={known} />;
  const app = b.kind === 'dm' ? 'Message' : b.kind === 'post' ? `${b.likes} likes` : 'Now';
  return (
    <div className="toast !relative flex w-full items-start gap-3 rounded-[14px] bg-[#f2f3f0] p-3 text-left text-[#12181b] shadow-[0_14px_40px_#000a]" style={{ animationDelay: `${delay}ms` }}>
      {b.kind === 'push' ? <span className="grid size-[42px] shrink-0 place-items-center rounded-[10px] bg-[#12181b] text-[22px] font-extrabold text-[#f2f3f0] [font-stretch:75%]">{b.from.replace(/^(Your|The) /, '')[0].toUpperCase()}</span> : known ? <span className="size-[42px] shrink-0 overflow-hidden rounded-full"><Portrait id={known} /></span> : <Avatar of={b.from} size={42} />}
      <div className="flex-1">
        <p className="flex justify-between gap-3 text-[15px] leading-tight"><b className="truncate font-extrabold">{b.from}</b><span className="num shrink-0 text-[#5a666b]">{app}</span></p>
        <p className="mt-0.5 text-[17px] font-medium leading-[1.3] md:text-[18px]">{b.text}</p>
      </div>
    </div>
  );
}

interface Props { event: GameEvent; r: Resolved; name: string; before: Record<StatKey, number>; /** Cards answered so far */ seen: number; onBeat(shot: 'hold' | 'good' | 'bad'): void; onDone(): void }

/**
 * What an answer does to somebody. Your words first, alone, on black. Then their face, before they
 * have decided how to take it. Then how they take it, one line at a time, and what it cost.
 */
export function Aftermath({ event, r, name, before, seen, onBeat, onDone }: Props) {
  const choice = event.choices.find((c) => c.id === r.choiceId)!;
  const lines = useMemo(() => sentences(choice.outcomeText), [choice]);
  const feel = r.bond !== 0 ? r.bond : (r.applied.sanity ?? 0) + (r.applied.authenticity ?? 0) > 3 ? 1 : (r.applied.sanity ?? 0) + (r.applied.authenticity ?? 0) < -3 ? -1 : 0;
  // First it lands, then it shows. A small disappointment is a raised eyebrow, not a tragedy
  const mood: Mood = feel > 0 ? 'pleased' : feel < 0 ? (r.big || r.bond < -1 ? 'worried' : 'doubt') : r.big ? 'shock' : 'neutral';
  // beats: -1 your words, 0 the face, 1..n the lines, n+1 the cost, n+2 the phone
  const last = lines.length + (r.buzz.length ? 2 : 1);
  // By the third quarter you know how this goes: small answers land all at once, big ones still take their time
  const quick = !r.big && seen > 8;
  const [beat, setBeat] = useState(() => (calm() ? last : r.big ? -1 : quick ? lines.length : 0)), struck = useRef(false);
  const born = useRef(performance.now()), root = useRef<HTMLDivElement>(null);
  const changes = STATS.filter(({ key }) => Math.round(r.applied[key] ?? 0));

  useEffect(() => { root.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    onBeat(beat < 1 ? 'hold' : feel < 0 ? 'bad' : 'good');
    if (beat >= 1 && !struck.current) { struck.current = true; (feel < 0 ? sfx.snap : feel > 0 ? sfx.trust : sfx.lean)(); }
    if (beat >= 1 && beat <= lines.length) sfx.voice(r.who, lines[beat - 1].split(' ').length * 0.55);
    if (beat === lines.length + 1) changes.forEach(({ key }, i) => setTimeout(() => (r.applied[key]! > 0 ? (key === 'cash' ? sfx.cash() : sfx.up(i)) : key === 'cash' ? sfx.drop() : sfx.down(i)), i * 110));
    if (beat === lines.length + 1 && (r.life?.thing || r.life?.job || r.life?.self)) setTimeout(sfx.arrive, 140 + changes.length * 110);
    if (beat === lines.length + 2 && r.buzz.length) { const b = r.buzz[0], who = b.who ?? KNOWN[b.from] ?? (b.from === name ? r.who : undefined); if (b.kind === 'say') { sfx.lean(); sfx.voice(who ?? 'client', b.text.split(' ').length * 0.5); } else (b.kind === 'dm' ? sfx.ping : sfx.buzz)(); }
    if (beat >= last) return;
    const wait = beat === -1 ? 900 : beat === 0 ? (r.big ? 620 : 180) : beat <= lines.length ? quick ? 620 : 340 + lines[beat - 1].split(' ').length * (r.big ? 85 : 60) : 380;
    const t = setTimeout(() => setBeat((b) => b + 1), wait);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beat]);

  // One tap shows the rest, the next one goes on
  const tap = useCallback(() => {
    if (performance.now() - born.current < 220) return;
    born.current = performance.now();
    if (beat < last) setBeat(last); else onDone();
  }, [beat, last, onDone]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (!e.repeat && (e.key === 'Enter' || e.key === ' ') && !document.querySelector('[aria-modal="true"]')) { e.preventDefault(); tap(); } };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [tap]);

  // Long ones scroll on a small phone. The newest line stays in sight
  const script = useRef<HTMLDivElement>(null);
  useEffect(() => { script.current?.scrollTo({ top: script.current.scrollHeight }); }, [beat]);

  const trustLine = r.bond > 0 ? `${name} trusts you more` : r.bond < 0 ? `${name} trusts you less` : null;
  const face = r.buzz[0]?.kind === 'say', costs = beat > lines.length, phone = beat >= lines.length + 2, notes = r.buzz.map((b, i) => <div key={i} className={i ? 'max-md:hidden' : ''}><BuzzNote b={b} delay={i * 420} known={b.from === name ? r.who : b.who ?? KNOWN[b.from]} /></div>);
  return (
    <div ref={root} tabIndex={-1} className={`after outline-none ${beat === 1 && r.big && feel < 0 ? 'shake' : ''}`} onClick={tap} role="group" aria-label="What happened">
      <div className="shade" />
      {beat >= 0 && <div className="actor" style={{ animation: `zoomface ${r.big ? '.55s' : '.3s'} cubic-bezier(.2,.9,.2,1)` }}><Actor who={portraitOn(event)} mood={beat >= 1 ? mood : r.big ? 'shock' : 'neutral'} className="h-full" /></div>}
      {beat >= 0 && (
        <div ref={script} className="script" aria-live="polite">
          {lines.slice(0, Math.max(0, beat)).map((l, i) => <p key={i} className="line" style={{ fontWeight: i === lines.length - 1 && lines.length > 1 ? 700 : 450, color: i === lines.length - 1 ? undefined : 'color-mix(in srgb, var(--ink) 82%, transparent)' }}>{l}</p>)}
          {costs && (
            <>
              <ul className="mt-4 flex flex-wrap gap-x-2.5 gap-y-2 md:mt-7 md:gap-x-6 md:gap-y-3">
                {changes.map(({ key, label }, i) => {
                  const v = r.applied[key]!, up = v > 0;
                  return (
                    <li key={key} className="w-[80px] md:w-[158px]" style={{ animation: `rise .35s ${i * 90}ms cubic-bezier(.2,1.3,.4,1) backwards` }}>
                      <p className="num cond flex items-center gap-1.5 text-[24px] md:gap-2 md:text-[42px]" style={{ color: up ? statColor(key) : 'var(--spot)' }}><StatIcon k={key} size={20} />{signed(key, v)}</p>
                      <p className="mt-0.5 text-[14px] font-semibold leading-tight md:text-[16px]">{label}</p>
                      {key !== 'cash' && <div className="relative mt-1.5 h-2 overflow-hidden rounded-[2px] bg-[#0008]"><Slide from={before[key]} to={before[key] + v} color={up ? statColor(key) : 'var(--spot)'} /></div>}
                    </li>
                  );
                })}
              </ul>
              {r.life && <Life step={r.life} />}
              {(trustLine || r.remembered || r.notes.length > 0) && <p className="mt-4 text-pretty text-[16px] font-semibold leading-snug md:text-[19px]" style={{ animation: 'rise .4s .25s backwards' }}>{trustLine && <span style={{ color: r.bond > 0 ? 'var(--glow)' : 'var(--spot)' }}>{trustLine}. </span>}{r.remembered && 'This will come back. '}{r.notes.join(' ')}</p>}
            </>
          )}
          {phone && <div className="mt-4 grid gap-2 md:hidden" style={{ animation: face ? undefined : 'ring .42s linear' }}>{notes}</div>}
          <button className="mt-4 min-h-11 text-[17px] font-semibold underline underline-offset-4 md:mt-6" style={{ visibility: beat >= last ? 'visible' : 'hidden' }} onClick={(e) => { e.stopPropagation(); tap(); }}>Continue</button>
        </div>
      )}
      {/* Whoever came over stands at the bottom, the phone buzzes at the top, and the face in between stays free */}
      {phone && face && <div className="absolute bottom-[9dvh] right-[4vw] z-[6] w-[470px] max-md:hidden">{notes[0]}</div>}
      {phone && notes.length > +face && <div className="absolute right-[4vw] top-[9dvh] z-[6] grid w-[400px] gap-2 max-md:hidden" style={{ animation: 'ring .42s linear' }}>{notes.slice(+face)}</div>}
      {seen <= 5 && beat < last && <p className="absolute inset-x-0 bottom-0 z-[7] grid h-[6.5dvh] place-items-center text-[16px] font-semibold text-(--soft)">Tap to skip ahead</p>}
      {beat === -1 && <div className="mine"><h2>{choice.label}</h2></div>}
    </div>
  );
}

/** What it did to your life: a job, a new name for yourself, something in your room. Or only a small habit. */
function Life({ step }: { step: LifeStep }) {
  const { job, self, thing, drift } = step, turn = job ?? self;
  if (!turn && !thing) return drift ? <p className="mt-3 text-[16px] font-medium leading-snug text-(--soft) md:mt-5 md:text-[19px]" style={{ animation: 'rise .4s .3s backwards' }}>{drift}</p> : null;
  return (
    <div className="mt-3 flex items-center gap-3 border-l-4 border-(--glow) bg-[#0006] py-2 pl-3 pr-4 md:mt-6 md:w-max md:max-w-full md:gap-4 md:py-3" style={{ animation: 'rise .45s .3s cubic-bezier(.2,1.3,.4,1) backwards' }}>
      {thing && <ThingIcon id={thing.id} size={52} />}
      <div className="text-[16px] font-semibold leading-snug md:text-[19px]">
        {job && <p><s className="font-medium text-(--soft)">{job[0]}</s> <b className="text-(--glow)">{job[1]}</b></p>}
        {self && <p>{self[0] ? <><s className="font-medium text-(--soft)">{self[0]}</s> </> : 'You are now: '}<b className="text-(--glow)">{self[1]}</b></p>}
        {thing && <p>New in your room: {thing.name}</p>}
      </div>
    </div>
  );
}

function Slide({ from, to, color }: { from: number; to: number; color: string }) {
  const [v, setV] = useState(from);
  useEffect(() => { const t = setTimeout(() => setV(to), 60); return () => clearTimeout(t); }, [to]);
  return <div className="absolute inset-0 origin-left transition-transform duration-700" style={{ transform: `scaleX(${Math.max(0, Math.min(100, v)) / 100})`, background: color }} />;
}
