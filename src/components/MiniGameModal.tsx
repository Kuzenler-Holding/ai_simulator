import { useEffect, useRef, useState } from 'react';
import { sfx } from '../lib/audio';
import type { MiniGameId, StatDelta } from '../types/game';
import { money } from './ui';

type Finish = (reward: StatDelta, result: string) => void;

export function MiniGameModal({ id, cash, onFinish }: { id: MiniGameId; cash: number; onFinish: Finish }) {
  const [end, setEnd] = useState<{ reward: StatDelta; result: string } | null>(null);
  const done: Finish = (reward, result) => {
    setEnd((e) => e ?? { reward, result });
    ((reward.cash ?? 0) + (reward.authenticity ?? 0) * 20 >= 0 ? sfx.good : sfx.error)();
  };
  const Game = { detector: Detector, real_or_slop: RealOrSlop, vibe_fix: VibeFix }[id];
  return (
    <div className="grid min-h-dvh bg-[color-mix(in_srgb,var(--panel)_88%,transparent)]"><div className="mx-auto flex w-full max-w-[860px] flex-col justify-center px-4 py-6">
      {end ? (
        <div className="sheet p-6 md:p-10">
          <h2 className="text-[40px]">{end.result}</h2>
          <p className="num mt-4 text-[20px]">
            {Object.entries(end.reward).filter(([, v]) => v).map(([k, v]) => `${{ cash: 'Cash', sanity: 'Sanity', authenticity: 'Authenticity', aiSkill: 'AI skill', hype: 'Hype' }[k]} ${v > 0 ? '+' : ''}${k === 'cash' ? money(v) : v}`).join(', ') || 'Nothing changed.'}
          </p>
          <button autoFocus className="btn btn-main mt-7 w-full" onClick={() => onFinish(end.reward, end.result)}>Continue</button>
        </div>
      ) : <Game cash={cash} onFinish={done} />}
    </div></div>
  );
}

function useClock(seconds: number, running: boolean, onZero: () => void) {
  const [left, setLeft] = useState(seconds);
  const zero = useRef(onZero);
  zero.current = onZero;
  useEffect(() => {
    if (!running) return;
    const until = performance.now() + seconds * 1000;
    const t = setInterval(() => {
      const l = Math.max(0, (until - performance.now()) / 1000);
      setLeft(l);
      if (l === 0) { clearInterval(t); zero.current(); }
    }, 100);
    return () => clearInterval(t);
  }, [running, seconds]);
  return left;
}
const Clock = ({ left, of }: { left: number; of: number }) => (
  <div className="mt-5 h-3 rounded-[2px] border-2 border-(--ink)" role="timer" aria-label={`${Math.ceil(left)} seconds left`}>
    <div className="h-full bg-(--ink)" style={{ width: `${(left / of) * 100}%` }} />
  </div>
);
const Intro = ({ title, text, onGo }: { title: string; text: string; onGo(): void }) => (
  <div>
    <h2 className="text-[clamp(44px,8vw,92px)] !leading-[.9]">{title}</h2>
    <p className="mt-5 max-w-[34em] text-[21px] leading-[1.4]">{text}</p>
    <button autoFocus className="btn btn-main mt-7 px-10 text-[20px]" onClick={onGo}>Start</button>
  </div>
);

/** Words wrapped in * are the clichés to remove. */
const ESSAY = `*In today's fast-paced world,* my summer job at the pool was hard. *It is important to note that* the water was cold. *Let us delve into* why I was late every day: the bus. My boss Karen was *a rich tapestry of* anger and sunscreen. *Furthermore,* a boy lost his tooth and we all looked for it. We found nine. *This was not just a job, it was a journey.* I was paid in coins. *In conclusion, **like a conductor leading an orchestra,* I blew the whistle and everyone got out. I miss it.`
  .split('*').map((t, i) => ({ t, bad: i % 2 === 1 })).filter((x) => x.t.trim());

function Detector({ onFinish }: { cash: number; onFinish: Finish }) {
  const [on, setOn] = useState(false), [cut, setCut] = useState<number[]>([]), born = useRef(0);
  const total = ESSAY.filter((x) => x.bad).length;
  const end = (list: number[]) => {
    const hit = list.filter((i) => ESSAY[i].bad).length, wrong = list.length - hit, score = Math.max(0, hit - wrong);
    if (score >= total) onFinish({ authenticity: 14, sanity: 6, cash: 200 }, '3% AI. "Deeply human," says the software.');
    else if (score >= total - 3) onFinish({ authenticity: 5 }, `${(total - score) * 11}% AI. Suspicious, but you may go.`);
    else onFinish({ authenticity: -10, sanity: -4 }, '94% AI. A meeting has been scheduled.');
  };
  const left = useClock(15, on, () => end(cut));
  if (!on) return <Intro title="Get past the detector" text="Your text goes through the AI detector in 15 seconds. Tap every phrase that sounds like a machine wrote it. Leave the human parts alone." onGo={() => { born.current = performance.now(); setOn(true); }} />;
  return (
    <div>
      <h2 className="text-[32px]">Cut what sounds like a machine</h2>
      <Clock left={left} of={15} />
      <p className="sheet mt-5 p-5 text-[20px] leading-[1.75] md:p-8 md:text-[23px]">
        {ESSAY.map(({ t, bad }, i) => (
          <span key={i} role="button" tabIndex={0} aria-disabled={cut.includes(i)} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.click()} className={`cursor-pointer ${cut.includes(i) ? (bad ? 'line-through opacity-40' : 'text-(--spot) line-through') : 'hover:underline'}`}
            onClick={() => { if (cut.includes(i) || performance.now() - born.current < 400) return; const n = [...cut, i]; setCut(n); (bad ? sfx.commit : sfx.error)(); if (n.filter((x) => ESSAY[x].bad).length === total) end(n); }}>{t}</span>
        ))}
      </p>
    </div>
  );
}

const CLUES: { text: string; slop: boolean; why: string }[] = [
  { text: 'A photo of a grandmother with her 104th birthday cake. The cake says "HAPY BRITHDAY." She has a hand on each side of the plate and one on her cheek.', slop: true, why: 'Three hands. The spelling could have been anyone.' },
  { text: 'A review: "Chair is ok. My husband sat on it and now it is his chair. I would like to buy another chair."', slop: false, why: 'Nobody could make up that marriage.' },
  { text: 'A comment: "What a powerful testament to resilience! This truly resonates." It is under a photo of a parking garage.', slop: true, why: 'Nothing resonates like that except the garage.' },
  { text: 'A shaky video of a goose stealing a sandwich from a bride. It is mostly thumb.', slop: false, why: 'The thumb is the signature of the human race.' },
  { text: 'A recipe that opens with 900 words on autumn, delves into cinnamon four times and forgets the oven.', slop: true, why: 'Four delves. You also cannot eat it.' },
];

function RealOrSlop({ onFinish }: { cash: number; onFinish: Finish }) {
  const [n, setN] = useState(-1), [right, setRight] = useState(0), [said, setSaid] = useState<boolean | null>(null);
  const c = CLUES[n];
  const answer = (slop: boolean | null) => {
    if (said !== null || !c) return;
    const ok = slop === c.slop;
    setSaid(ok);
    if (ok) setRight((r) => r + 1);
    (ok ? sfx.tap : sfx.error)();
  };
  if (n < 0) return <Intro title="Real, or slop?" text="Five things from your feed, eight seconds each. Which ones did a person make?" onGo={() => setN(0)} />;
  const next = () => {
    if (n + 1 < CLUES.length) { setN(n + 1); setSaid(null); return; }
    if (right === 5) onFinish({ authenticity: 10, hype: 8, cash: 300 }, '5 of 5. You can still tell. Use it while it lasts.');
    else if (right >= 3) onFinish({ authenticity: 4 }, `${right} of 5. About as good as a sleepy moderator.`);
    else onFinish({ sanity: -8, authenticity: -4 }, `${right} of 5. You liked the grandmother, didn't you?`);
  };
  return <Clue key={n} n={n} said={said} onAnswer={answer} onNext={next} />;
}

function Clue({ n, said, onAnswer, onNext }: { n: number; said: boolean | null; onAnswer(slop: boolean | null): void; onNext(): void }) {
  const c = CLUES[n], left = useClock(8, said === null, () => onAnswer(null));
  return (
    <div>
      <h2 className="num text-[32px]">{n + 1} of {CLUES.length}</h2>
      <Clock left={left} of={8} />
      <p className="sheet mt-5 min-h-[190px] text-pretty p-6 text-[23px] leading-[1.4] md:p-9 md:text-[28px]">{c.text}</p>
      {said === null ? (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="btn text-[20px]" onClick={() => onAnswer(false)}>A person made this</button>
          <button className="btn text-[20px]" onClick={() => onAnswer(true)}>Slop</button>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[24em] text-[20px]"><b className="font-bold">{said ? 'Right.' : c.slop ? 'It was slop.' : 'It was real.'}</b> {c.why}</p>
          <button autoFocus className="btn btn-main px-8" onClick={onNext}>Next</button>
        </div>
      )}
    </div>
  );
}

const payout = (q: number): StatDelta =>
  q >= 100 ? { cash: 4000, hype: 15 } : q >= 80 ? { cash: 1800, hype: 6 } : q >= 60 ? { cash: 700 } : q >= 40 ? { cash: 200, authenticity: -3 } : { authenticity: -10, sanity: -4 };
const FIXED = ['The hero stands on the floor now. Mostly.', 'The jump button jumps.', 'It fixed the bug, and renamed everything.', 'Something is faster. Nobody knows what.', 'The menu opens. It could not before. You had not noticed.'];
const BROKE = ['It deleted the working login.', 'Payments now go to a stranger in Utrecht.', 'It removed the bug and also the game.', 'The hero is gone. The floor is playable.', 'It wrote 4,000 lines and an apology.'];

function VibeFix({ cash, onFinish }: { cash: number; onFinish: Finish }) {
  const [q, setQ] = useState(40), [bill, setBill] = useState(0), [log, setLog] = useState('Quality 40. The hero falls through the map.'), [tries, setTries] = useState(0);
  const pay = payout(q), broke = cash - bill < 150;
  const fix = () => {
    setTries(tries + 1);
    if (Math.random() < 0.6) { setQ(Math.min(100, q + 20)); setLog(FIXED[tries % 5]); sfx.good(); }
    else { setQ(Math.max(0, q - 35)); setBill(bill + 150); setLog(BROKE[tries % 5]); sfx.error(); }
  };
  const ship = () => onFinish({ ...pay, cash: (pay.cash ?? 0) - bill }, q >= 100 ? 'It works. All of it. You are afraid to touch it.' : q >= 60 ? 'Shipped. People are actually playing it.' : q >= 40 ? 'Shipped. The floor gets good reviews.' : 'Shipped. It opens, says sorry and closes.');
  return (
    <div>
      <h2 className="text-[clamp(44px,8vw,84px)] !leading-[.9]">"Fix it"</h2>
      <p className="mt-4 max-w-[34em] text-[20px]">Six times out of ten the AI fixes something, +20 quality. The other four it breaks something that worked, 35 off, and sends you a $150 bill. Stop whenever you like.</p>
      <div className="sheet mt-6 p-6 md:p-8">
        <div className="flex items-baseline justify-between"><p className="num text-[56px] font-extrabold leading-none [font-stretch:75%]">{q}</p><p className="num">Bills so far: {money(bill)}</p></div>
        <div className="mt-3 h-4 rounded-[2px] border-2 border-(--ink)"><div className="h-full bg-(--ink) transition-[width] duration-[400ms]" style={{ width: `${q}%` }} /></div>
        <p className="mt-4 min-h-[3em] text-[20px]" aria-live="polite">{log}</p>
        <div className="grid gap-3 md:grid-cols-2">
          <button className="btn btn-dim" aria-disabled={broke || q >= 100 || undefined} onClick={() => !broke && q < 100 && fix()}>{q >= 100 ? 'Nothing left to fix' : broke ? 'You cannot afford another bill' : 'Type "fix it"'}</button>
          <button className="btn btn-main num" onClick={ship}>Ship it for {money(pay.cash ?? 0)}</button>
        </div>
      </div>
    </div>
  );
}
