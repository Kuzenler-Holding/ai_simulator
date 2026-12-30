import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { sfx } from '../lib/audio';
import { foley } from '../lib/foley';
import type { Buzz, CharacterClassId, GameEvent, Resolved, StatKey } from '../types/game';
import { Avatar } from './Feed';
import { Portrait, type Mood } from './Cast';
import { portraitOn, type CastId } from '../data/cast';
import { Picture, SAFE } from './Picture';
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

const KNOWN: Record<string, CastId | CharacterClassId> = { 'Your granddaughter': 'student', 'The model': 'model', Dad: 'dad', Mom: 'mom', Raj: 'raj', June: 'granny', Rosa: 'rosa', Trent: 'trent', 'Your friend': 'friend', 'Your uncle': 'uncle', Uncle: 'uncle', 'Your barber': 'barber', 'The professor': 'professor', Professor: 'professor', Render: 'cat', 'The Model': 'model', 'Raj, IT': 'raj', 'Trent, 10x': 'trent', 'The CEO': 'boss', 'Your boss': 'boss', 'The director': 'director', 'June, 81': 'granny' };
/** Said out loud: a balloon, with whoever said it next to it. */
function Balloon({ b, known }: { b: Buzz; known?: CastId | CharacterClassId }) {
  return (
    <div className="balloon">
      <span className="who">{known ? <Portrait id={known} /> : <Avatar of={b.from} size={64} />}</span>
      <div><p className="at">{b.at}</p><p className="quote">"{b.text}"</p>{b.shown && <p className="held"><b>{b.shown.from}</b> {b.shown.text}</p>}</div>
    </div>
  );
}
/** On the phone: black glass, small, and it buzzes. */
function Ping({ b, known }: { b: Buzz; known?: CastId | CharacterClassId }) {
  return (
    <div className="ping">
      {b.kind === 'push' || !known ? b.kind === 'push' ? <span className="app">{b.from.replace(/^(Your|The) /, '')[0].toUpperCase()}</span> : <Avatar of={b.from} size={38} /> : <span className="app"><Portrait id={known} /></span>}
      <div><p className="from"><b>{b.from}</b><span className="num">{b.kind === 'dm' ? 'Message' : b.kind === 'post' ? `${b.likes} likes` : 'Now'}</span></p><p>{b.text}</p></div>
    </div>
  );
}

interface Props { event: GameEvent; r: Resolved; /** Whose life it is */ me: CharacterClassId; /** Behind them, on a picture */ room: string; name: string; before: Record<StatKey, number>; /** Cards answered so far */ seen: number; onBeat(shot: 'hold' | 'good' | 'bad'): void; onDone(): void }

/**
 * What an answer does to somebody. Your words first, alone, on black. Then their face, before they
 * have decided how to take it. Then how they take it, one line at a time, and what it cost.
 */
export function Aftermath({ event, r, me, room, name, before, seen, onBeat, onDone }: Props) {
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
    if (beat >= 1 && beat <= lines.length) {
      const line = lines[beat - 1];
      sfx.voice(portraitOn(event, me), line, {
        feeling: beat === 1 && feel < 0 ? 'cross' : undefined,
        asks: /\?["'\u201d\u2019)]*\s*$/.test(line),
      });
    }
    if (beat === lines.length + 1) changes.forEach(({ key }, i) => setTimeout(() => (r.applied[key]! > 0 ? (key === 'cash' ? sfx.cash() : sfx.up(i)) : key === 'cash' ? sfx.drop() : sfx.down(i)), i * 110));
    if (beat === lines.length + 1 && (r.life?.thing || r.life?.job || r.life?.self)) setTimeout(sfx.arrive, 140 + changes.length * 110);
    if (beat === last) foley.verdict(feel, r.big, r.applied.cash ?? 0, seen);
    if (beat === 1 && r.big) foley.gasp();
    if (beat === lines.length + 2 && r.buzz.length) {
      const b = r.buzz.find((x) => x.kind === 'say') ?? r.buzz[0];
      const who = b.from === name ? r.who : b.who ?? (KNOWN[b.from] as CastId | undefined);
      if (b.kind === 'say') {
        sfx.lean();
        sfx.voice(who ?? 'client', b.text, { asks: /\?["'\u201d\u2019)]*\s*$/.test(b.text) });
      } else (b.kind === 'dm' ? sfx.ping : sfx.buzz)();
    }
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

  // One reaction at a time, and whoever bothered to come over goes first
  const b = r.buzz.find((x) => x.kind === 'say') ?? r.buzz[0], known = b && (b.from === name ? portraitOn(event, me) : b.who ?? KNOWN[b.from]);
  const costs = beat > lines.length, heard = !!b && beat >= lines.length + 2, small = name.split(',')[0], life = r.life, thing = life?.thing;
  const asides: { pic: ReactNode; text: string; does?: string }[] = [
    ...(life?.job ? [{ pic: <Portrait id={me} />, text: `New job: ${life.job[1]}` }] : life?.self ? [{ pic: <Portrait id={me} />, text: `You are now: ${life.self[1]}` }] : []),
    ...(thing ? [{ pic: <ThingIcon id={thing.id} size={34} />, text: `New in your room: ${thing.name}`, does: thing.does }] : []),
    ...(r.bond ? [{ pic: <Portrait id={portraitOn(event, me)} />, text: `${small} trusts you ${r.bond > 0 ? 'more' : 'less'}` }] : []),
    ...(r.remembered ? [{ pic: null, text: 'This will come back' }] : []), ...r.notes.map((text) => ({ pic: null, text })),
  ].slice(0, 3);
  const reaction = heard && b && (b.kind === 'say' ? <Balloon b={b} known={known} /> : <Ping b={b} known={known} />);
  const [pic, setPic] = useState(false), safe = SAFE(`${event.title} ${choice.label} ${choice.outcomeText}`);
  return (
    <div ref={root} tabIndex={-1} className={`after fallout outline-none ${beat === 1 && r.big && feel < 0 ? 'shake' : ''}`} onClick={tap} role="group" aria-label="What happened">
      <div className="shade" />
      {beat >= 0 && <div className="actor" style={{ animation: `zoomface ${r.big ? '.55s' : '.3s'} cubic-bezier(.2,.9,.2,1)` }}><Actor who={portraitOn(event, me)} mood={beat >= 1 ? mood : r.big ? 'shock' : 'neutral'} className="h-full" /></div>}
      {beat >= 0 && (
        <div ref={script} className="script" aria-live="polite">
          {beat >= 1 && (
            <div className="note toast">
              <div className="flex items-start gap-3.5">
                <span className="pic"><Portrait id={me} /></span>
                <div className="min-w-0 flex-1"><p className="did">{choice.label}</p>{lines.slice(0, beat).map((l, i) => <p key={i} className="line">{l}</p>)}</div>
              </div>
              {costs && changes.length > 0 && (
                <ul className="costs" style={{ '--n': changes.length } as CSSProperties}>
                  {changes.map(({ key, label }, i) => {
                    const v = r.applied[key]!, tint = `color-mix(in srgb, ${statColor(key)} 82%, #12181b)`;
                    return (
                      <li key={key} style={{ animationDelay: `${i * 90}ms` }}>
                        <StatIcon k={key} size={22} style={{ fill: `color-mix(in srgb, ${statColor(key)} 58%, #12181b)` }} /><span className="name">{label}</span><b className="num" style={{ color: v > 0 ? '#1f6e35' : '#b02a18' }}>{signed(key, v)}</b>
                        {key !== 'cash' && <span className="meter"><Slide from={before[key]} to={before[key] + v} color={tint} /></span>}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
          {costs && asides.length > 0 && <ul className="asides">{asides.map((a, i) => <li key={a.text} style={{ animationDelay: `${220 + i * 120}ms` }}>{a.pic && <span>{a.pic}</span>}<p>{a.text}{a.does && <small>Every quarter: {a.does}</small>}</p></li>)}</ul>}
          {reaction && <div className="heard md:hidden">{reaction}</div>}
          <div className="onward" style={{ visibility: beat >= last ? 'visible' : 'hidden' }}>
            <button className="go btn" onClick={(e) => { e.stopPropagation(); tap(); }}>Continue</button>
            {safe && <button className="snap" aria-label="Make a picture of this" title="Make a picture of this" onClick={(e) => { e.stopPropagation(); setPic(true); }}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M3 7h4l2-3h6l2 3h4v13H3z" /><circle cx="12" cy="13" r="4" /></svg></button>}
          </div>
        </div>
      )}
      {/* On a desk there is room beside the face, on a phone it is one more line */}
      {reaction && <div className={`heard max-md:hidden ${b!.kind === 'say' ? 'aloud' : 'onphone'}`}>{reaction}</div>}
      {pic && <div onClick={(e) => e.stopPropagation()}><Picture shot={{ me, small: event.title, lead: choice.label, face: portraitOn(event, me), mood, room, text: choice.outcomeText }} onClose={() => setPic(false)} /></div>}
      {seen <= 5 && beat < last && <p className="absolute inset-x-0 bottom-0 z-[7] grid h-[6.5dvh] place-items-center text-[16px] font-semibold text-(--soft)">Tap to skip ahead</p>}
      {beat === -1 && <div className="mine"><h2>{choice.label}</h2></div>}
    </div>
  );
}

function Slide({ from, to, color }: { from: number; to: number; color: string }) {
  const [v, setV] = useState(from);
  useEffect(() => { const t = setTimeout(() => setV(to), 60); return () => clearTimeout(t); }, [to]);
  return <div className="absolute inset-0 origin-left transition-transform duration-700" style={{ transform: `scaleX(${Math.max(0, Math.min(100, v)) / 100})`, background: color }} />;
}
