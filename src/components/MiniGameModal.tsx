import { useEffect, useRef, useState } from 'react';
import { sfx } from '../lib/audio';
import { makeRng } from '../store/engine';
import type { MiniGameId, StatDelta } from '../types/game';
import { money } from './ui';

type Finish = (reward: StatDelta, result: string) => void;
type GameProps = { cash: number; rngSeed: number; onFinish: Finish };

const META: Record<MiniGameId, { label: string; when: string }> = {
  scam_call: { label: 'Deepfake Call', when: '2023 Q1' },
  detector: { label: 'AI Detector', when: '2023 Q3' },
  prompt_rush: { label: 'Deadline Crunch', when: '2024 Q3' },
  real_or_slop: { label: 'Real or Slop?', when: '2025 Q3' },
  ram_haggle: { label: 'RAM Shortage', when: '2025 Q4' },
  vibe_fix: { label: 'Vibe Coding', when: '2026 Q2' },
};

export function MiniGameModal({ id, cash, rngSeed = 1, onFinish }: { id: MiniGameId; cash: number; rngSeed?: number; onFinish: Finish }) {
  const [end, setEnd] = useState<{ reward: StatDelta; result: string } | null>(null);
  const done: Finish = (reward, result) => {
    setEnd((e) => e ?? { reward, result });
    ((reward.cash ?? 0) + (reward.authenticity ?? 0) * 20 >= 0 ? sfx.fanfare : sfx.fail)();
  };
  const Game = { detector: Detector, real_or_slop: RealOrSlop, vibe_fix: VibeFix, ram_haggle: RamHaggle, scam_call: ScamCall, prompt_rush: PromptRush }[id];
  const meta = META[id];
  return (
    <div className="grid min-h-dvh bg-[#0a0f13e6] backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[860px] flex-col justify-center px-4 py-14 md:py-10">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ffffff24] bg-[#ffffff12] px-3 py-1 text-[13px] font-bold uppercase tracking-wider text-(--glow)">
            <span>{meta.when}</span>
            <span className="text-[#ffffff66]">·</span>
            <span className="text-[#f0efe6]">{meta.label}</span>
          </span>
        </div>
        {end ? (
          <div className="sheet rounded-[14px] border border-[#ffffff1f] p-6 shadow-2xl md:p-10">
            <h2 className="text-[40px]">{end.result}</h2>
            <p className="num mt-4 text-[20px]">
              {Object.entries(end.reward).filter(([, v]) => v).map(([k, v]) => `${{ cash: 'Cash', sanity: 'Sanity', authenticity: 'Authenticity', aiSkill: 'AI skill', hype: 'Hype' }[k]} ${v > 0 ? '+' : ''}${k === 'cash' ? money(v) : v}`).join(', ') || 'Nothing changed.'}
            </p>
            <button autoFocus className="btn btn-main mt-7 w-full" onClick={() => onFinish(end.reward, end.result)}>Continue</button>
          </div>
        ) : <Game cash={cash} rngSeed={rngSeed} onFinish={done} />}
      </div>
    </div>
  );
}

function useClock(seconds: number, running: boolean, onZero: () => void) {
  const [left, setLeft] = useState(seconds);
  const zero = useRef(onZero);
  const lastTick = useRef(4);
  zero.current = onZero;
  useEffect(() => {
    if (!running) return;
    lastTick.current = 4;
    const until = performance.now() + seconds * 1000;
    const t = setInterval(() => {
      const l = Math.max(0, (until - performance.now()) / 1000);
      setLeft(l);
      const sec = Math.ceil(l);
      if (sec >= 1 && sec <= 3 && sec < lastTick.current) {
        lastTick.current = sec;
        sfx.count();
      }
      if (l === 0) { clearInterval(t); zero.current(); }
    }, 100);
    return () => clearInterval(t);
  }, [running, seconds]);
  return left;
}
const Clock = ({ left, of }: { left: number; of: number }) => (
  <div className="mt-5 h-3 overflow-hidden rounded-full border-2 border-[#ffffff44] bg-[#0005]" role="timer" aria-label={`${Math.ceil(left)} seconds left`}>
    <div className="h-full bg-(--glow) transition-[width] duration-100" style={{ width: `${(left / of) * 100}%` }} />
  </div>
);
const Intro = ({ title, text, onGo }: { title: string; text: string; onGo(): void }) => (
  <div className="rounded-[14px] border border-[#ffffff1a] bg-[#121a20ee] p-6 shadow-2xl md:p-10">
    <h2 className="text-[clamp(40px,7vw,84px)] !leading-[.92] text-[#f4f5f1]">{title}</h2>
    <p className="mt-5 max-w-[34em] text-[20px] leading-[1.45] text-[#d5dcd9]">{text}</p>
    <button autoFocus className="btn btn-main mt-7 px-10 text-[20px]" onClick={onGo}>Start</button>
  </div>
);

/** Words wrapped in * are the clichés to remove. */
const ESSAY = `*In today's fast-paced world,* my summer job at the pool was hard. *It is important to note that* the water was cold. *Let us delve into* why I was late every day: the bus. My boss Karen was *a rich tapestry of* anger and sunscreen. *Furthermore,* a boy lost his tooth and we all looked for it. We found nine. *This was not just a job, it was a journey.* I was paid in coins. *In conclusion, **like a conductor leading an orchestra,* I blew the whistle and everyone got out. I miss it.`
  .split('*').map((t, i) => ({ t, bad: i % 2 === 1 })).filter((x) => x.t.trim());

function Detector({ onFinish }: GameProps) {
  const [on, setOn] = useState(false), [cut, setCut] = useState<number[]>([]), born = useRef(0);
  const total = ESSAY.filter((x) => x.bad).length;
  const end = (list: number[]) => {
    const hit = list.filter((i) => ESSAY[i].bad).length, wrong = list.length - hit, score = Math.max(0, hit - wrong);
    if (score >= total) onFinish({ authenticity: 14, sanity: 6, cash: 200 }, '3% AI. "Deeply human," says the software.');
    else if (score >= total - 3) onFinish({ authenticity: 5 }, `${(total - score) * 11}% AI. Suspicious, but you may go.`);
    else onFinish({ authenticity: -10, sanity: -4 }, '94% AI. A meeting has been scheduled.');
  };
  const left = useClock(15, on, () => end(cut));
  if (!on) return <Intro title="Get past the detector" text="Your text goes through the AI detector in 15 seconds. Tap (or press Space/Enter on) every phrase that sounds like a machine wrote it. Leave the human parts alone." onGo={() => { born.current = performance.now(); setOn(true); }} />;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[30px] text-[#f4f5f1]">Cut what sounds like a machine</h2>
        <span className="num text-[16px] font-bold text-(--glow)">{Math.ceil(left)}s</span>
      </div>
      <Clock left={left} of={15} />
      <p className="sheet mt-5 rounded-[14px] p-5 text-[20px] leading-[1.75] md:p-8 md:text-[23px]">
        {ESSAY.map(({ t, bad }, i) => (
          <span
            key={i}
            role="button"
            tabIndex={0}
            aria-disabled={cut.includes(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.currentTarget.click();
              }
            }}
            className={`cursor-pointer rounded px-0.5 ${cut.includes(i) ? (bad ? 'line-through opacity-40' : 'text-(--spot) line-through') : 'hover:underline focus-visible:outline-2 focus-visible:outline-(--glow)'}`}
            onClick={() => { if (cut.includes(i) || performance.now() - born.current < 400) return; const n = [...cut, i]; setCut(n); (bad ? sfx.win : sfx.buzzer)(); if (n.filter((x) => ESSAY[x].bad).length === total) end(n); }}
          >{t}</span>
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

function RealOrSlop({ onFinish }: GameProps) {
  const [n, setN] = useState(-1), [right, setRight] = useState(0), [said, setSaid] = useState<boolean | null>(null);
  const c = CLUES[n];
  const answer = (slop: boolean | null) => {
    if (said !== null || !c) return;
    const ok = slop === c.slop;
    setSaid(ok);
    if (ok) setRight((r) => r + 1);
    (ok ? sfx.win : sfx.buzzer)();
  };
  if (n < 0) return <Intro title="Real, or slop?" text="Five things from your feed, eight seconds each. Which ones did a person make? Keys 1 and 2 work too." onGo={() => setN(0)} />;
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
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (said === null) {
        if (e.key === '1') onAnswer(false);
        else if (e.key === '2') onAnswer(true);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [said, onAnswer, onNext]);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="num text-[32px] text-[#f4f5f1]">{n + 1} of {CLUES.length}</h2>
        <span className="num text-[16px] font-bold text-(--glow)">{Math.ceil(left)}s</span>
      </div>
      <Clock left={left} of={8} />
      <p className="sheet mt-5 min-h-[190px] rounded-[14px] text-pretty p-6 text-[23px] leading-[1.4] md:p-9 md:text-[28px]">{c.text}</p>
      {said === null ? (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="btn text-[20px]" onClick={() => onAnswer(false)}><span className="mr-2 opacity-60">[1]</span>A person made this</button>
          <button className="btn text-[20px]" onClick={() => onAnswer(true)}><span className="mr-2 opacity-60">[2]</span>Slop</button>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[12px] bg-[#121a20ee] p-4 text-[#f4f5f1]">
          <p className="max-w-[24em] text-[20px]"><b className="font-bold text-(--glow)">{said ? 'Right.' : c.slop ? 'It was slop.' : 'It was real.'}</b> {c.why}</p>
          <button autoFocus className="btn btn-main px-8" onClick={onNext}>Next</button>
        </div>
      )}
    </div>
  );
}

const RAM_BUYERS = [
  {
    name: 'Local-LLM Neighbor',
    line: 'He pulls up in a Subaru with thermal paste on his sleeve. "Need 64 GB before midnight. Don\'t ask what model."',
    safe: 240,
    push: 360,
    pushChance: 0.72,
    pushWin: 'He paid cash and handed you a spare fan.',
    pushLose: 'He flinched and bought DDR4 from a cousin instead.',
  },
  {
    name: 'Seed-Stage Startup',
    line: 'Two founders in identical vests. "We have $4M in compute credits and zero laptops that open Excel."',
    safe: 310,
    push: 480,
    pushChance: 0.62,
    pushWin: 'They expensed it as "Strategic Memory Acquisition."',
    pushLose: 'Their CFO woke up and muted the thread.',
  },
  {
    name: 'Nervous Wholesaler',
    line: 'He only texts in capitals. "THE SHIPMENT IS DELAYED. SELL ME THE OLD PC. DO NOT BLINK."',
    safe: 220,
    push: 410,
    pushChance: 0.5,
    pushWin: 'A courier arrived in eleven minutes with an envelope.',
    pushLose: 'He vanished and left three thumbs-up reactions.',
  },
];

function RamHaggle({ rngSeed, onFinish }: GameProps) {
  const rngRef = useRef<() => number>(makeRng(rngSeed ^ 0x51a7));
  const [step, setStep] = useState(-1);
  const [total, setTotal] = useState(0);
  const [hits, setHits] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const buyer = RAM_BUYERS[step];

  const finishAll = (sum: number, won: number) => {
    if (won === 3) onFinish({ cash: sum + 120, hype: 6 }, `Cleared the drawer for ${money(sum + 120)}. Dragon status achieved.`);
    else if (sum >= 450) onFinish({ cash: sum, hype: 2 }, `Sold the sticks for ${money(sum)}. The drawer echoes.`);
    else onFinish({ cash: sum, sanity: -4 }, sum > 0 ? `Scraped ${money(sum)} from the shortage.` : 'All three buyers walked. You still have 64 GB of ego.');
  };

  const offer = (hardball: boolean) => {
    if (!buyer || msg !== null) return;
    if (!hardball) {
      setTotal((t) => t + buyer.safe);
      setHits((h) => h + 1);
      setMsg(`Sold at ${money(buyer.safe)}. No drama, crisp bills.`);
      sfx.cash();
      return;
    }
    if (rngRef.current() < buyer.pushChance) {
      setTotal((t) => t + buyer.push);
      setHits((h) => h + 1);
      setMsg(`Jackpot! ${money(buyer.push)}. ${buyer.pushWin}`);
      sfx.pour();
    } else {
      setMsg(`Walked away. ${buyer.pushLose}`);
      sfx.buzzer();
    }
  };

  const next = () => {
    if (step + 1 < RAM_BUYERS.length) { setStep(step + 1); setMsg(null); }
    else finishAll(total, hits);
  };

  useEffect(() => {
    if (step < 0) return;
    const key = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (msg === null) {
        if (e.key === '1') offer(false);
        else if (e.key === '2') offer(true);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  if (step < 0) {
    return (
      <Intro
        title="Haggle the RAM drawer"
        text="It's late 2025 and memory prices just exploded. Three desperate buyers want the 64 GB sticks from your old PC. Play it safe for guaranteed cash, or push your luck for shortage prices."
        onGo={() => setStep(0)}
      />
    );
  }

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="num text-[30px] text-[#f4f5f1]">Buyer {step + 1} of {RAM_BUYERS.length}</h2>
        <span className="num text-[18px] font-bold text-(--glow)">Drawer total: {money(total)}</span>
      </div>
      <div className="sheet mt-4 rounded-[14px] p-6 md:p-8">
        <p className="text-[14px] font-bold uppercase tracking-wider text-(--glow)">{buyer.name}</p>
        <p className="mt-2 text-pretty text-[21px] leading-[1.42] md:text-[24px]">{buyer.line}</p>
        {msg === null ? (
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <button className="btn btn-dim text-left text-[18px]" onClick={() => offer(false)}>
              <span className="block font-bold">[1] Safe deal: {money(buyer.safe)}</span>
              <span className="text-[14px] opacity-80">100% chance · instant cash</span>
            </button>
            <button className="btn btn-main text-left text-[18px]" onClick={() => offer(true)}>
              <span className="block font-bold">[2] Hardball: {money(buyer.push)}</span>
              <span className="text-[14px] opacity-85">{Math.round(buyer.pushChance * 100)}% chance · $0 if they walk</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-(--field-2) pt-4">
            <p className="text-[19px] font-semibold">{msg}</p>
            <button autoFocus className="btn btn-main px-8" onClick={next}>{step + 1 < RAM_BUYERS.length ? 'Next buyer' : 'Count the cash'}</button>
          </div>
        )}
      </div>
    </div>
  );
}

const payout = (q: number): StatDelta =>
  q >= 100 ? { cash: 4000, hype: 15 } : q >= 80 ? { cash: 1800, hype: 6 } : q >= 60 ? { cash: 700 } : q >= 40 ? { cash: 200, authenticity: -3 } : { authenticity: -10, sanity: -4 };
const FIXED = ['The hero stands on the floor now. Mostly.', 'The jump button jumps.', 'It fixed the bug, and renamed everything.', 'Something is faster. Nobody knows what.', 'The menu opens. It could not before. You had not noticed.'];
const BROKE = ['It deleted the working login.', 'Payments now go to a stranger in Utrecht.', 'It removed the bug and also the game.', 'The hero is gone. The floor is playable.', 'It wrote 4,000 lines and an apology.'];

function VibeFix({ cash, rngSeed, onFinish }: GameProps) {
  const rngRef = useRef<() => number>(makeRng(rngSeed ^ 0x71b3));
  const [q, setQ] = useState(40), [bill, setBill] = useState(0), [log, setLog] = useState('Quality 40. The hero falls through the map.'), [tries, setTries] = useState(0);
  const pay = payout(q), broke = cash - bill < 150;
  const fix = () => {
    setTries(tries + 1);
    if (rngRef.current() < 0.6) { setQ(Math.min(100, q + 20)); setLog(FIXED[tries % 5]); sfx.win(); }
    else { setQ(Math.max(0, q - 35)); setBill(bill + 150); setLog(BROKE[tries % 5]); sfx.buzzer(); }
  };
  const ship = () => onFinish({ ...pay, cash: (pay.cash ?? 0) - bill }, q >= 100 ? 'It works. All of it. You are afraid to touch it.' : q >= 60 ? 'Shipped. People are actually playing it.' : q >= 40 ? 'Shipped. The floor gets good reviews.' : 'Shipped. It opens, says sorry and closes.');
  return (
    <div>
      <h2 className="text-[clamp(44px,8vw,84px)] !leading-[.9] text-[#f4f5f1]">"Fix it"</h2>
      <p className="mt-4 max-w-[34em] text-[20px] text-[#d5dcd9]">Six times out of ten the AI fixes something, +20 quality. The other four it breaks something that worked, 35 off, and sends you a $150 bill. Stop whenever you like.</p>
      <div className="sheet mt-6 rounded-[14px] p-6 md:p-8">
        <div className="flex items-baseline justify-between"><p className="num text-[56px] font-extrabold leading-none [font-stretch:75%]">{q}</p><p className="num">Bills so far: {money(bill)}</p></div>
        <div className="mt-3 h-4 overflow-hidden rounded-full border-2 border-(--ink)"><div className="h-full bg-(--ink) transition-[width] duration-[400ms]" style={{ width: `${q}%` }} /></div>
        <p className="mt-4 min-h-[3em] text-[20px]" aria-live="polite">{log}</p>
        <div className="grid gap-3 md:grid-cols-2">
          <button className="btn btn-dim" aria-disabled={broke || q >= 100 || undefined} onClick={() => !broke && q < 100 && fix()}>{q >= 100 ? 'Nothing left to fix' : broke ? 'You cannot afford another bill' : 'Type "fix it"'}</button>
          <button className="btn btn-main num" onClick={ship}>Ship it for {money(pay.cash ?? 0)}</button>
        </div>
      </div>
    </div>
  );
}

interface CallPrompt {
  from: string;
  line: string;
  scam: boolean;
  tell: string;
}

const SCAM_CALLS: CallPrompt[] = [
  { from: 'Mom (unknown #)', line: 'Lost my wallet at the airport, send $350 in gift cards right now. Don\'t call Dad.', scam: true, tell: 'Gift cards + urgency + new number = classic clone scam.' },
  { from: 'Bank Fraud Desk', line: 'Your real card ending 4421 was declined at a bakery. Please check your banking app directly.', scam: false, tell: 'Never asks for codes or transfers; sends you to the official app.' },
  { from: 'CEO Voice Note', line: '"Hey it\'s me, wired the wrong account, buy 4 crypto vouchers before 5pm." (Flat breathing.)', scam: true, tell: 'Zero background noise, unnatural pauses, voucher demand.' },
  { from: 'IT — Raj', line: 'Your laptop battery is swollen. Drop it at desk 3B whenever you walk past today.', scam: false, tell: 'Specific desk, calm tone, zero financial ask.' },
  { from: 'Grandson? (FaceTime)', line: 'Voice sounds right, video frozen. "Read me the 6-digit code that just popped up."', scam: true, tell: 'Never share a 6-digit OTP code—even to family.' },
  { from: 'Post Office Alert', line: 'Package held for $1.99 customs fee at http://post-parcel-vip.xyz/pay', scam: true, tell: 'Random .xyz link demanding a tiny urgent fee.' },
];

function ScamCall({ rngSeed, onFinish }: GameProps) {
  const rngRef = useRef<() => number>(makeRng(rngSeed ^ 0x3a11));
  const [deck] = useState<CallPrompt[]>(() => {
    const rng = rngRef.current;
    return [...SCAM_CALLS].sort(() => rng() - 0.5).slice(0, 3);
  });
  const [step, setStep] = useState(-1);
  const [feedback, setFeedback] = useState<{ ok: boolean; perfect: boolean; text: string } | null>(null);
  const [scoreCash, setScoreCash] = useState(0);
  const [scoreSan, setScoreSan] = useState(0);
  const [hits, setHits] = useState(0);
  const [perfects, setPerfects] = useState(0);
  const roundStart = useRef(0);
  const answeredRef = useRef(false);

  const cur = deck[step];
  const running = step >= 0 && feedback === null;

  const commit = (choseScam: boolean | null) => {
    if (answeredRef.current || !cur) return;
    answeredRef.current = true;
    const elapsed = (performance.now() - roundStart.current) / 1000;
    const ok = choseScam !== null && choseScam === cur.scam;
    const perfect = ok && elapsed <= 2.0;
    if (ok) {
      const bonus = perfect ? 200 : 100;
      setScoreCash((c) => c + bonus);
      setScoreSan((s) => s + (perfect ? 2 : 1));
      setHits((h) => h + 1);
      if (perfect) setPerfects((p) => p + 1);
      if (perfect) sfx.fanfare(); else sfx.win();
      setFeedback({ ok: true, perfect, text: `${perfect ? '⚡ PERFECT READ! ' : 'Good catch. '}${cur.tell}` });
    } else {
      setScoreCash((c) => c - 150);
      setScoreSan((s) => s - 4);
      sfx.buzzer();
      setFeedback({ ok: false, perfect: false, text: `${choseScam === null ? 'Too slow! ' : 'Wrong call. '}${cur.tell}` });
    }
  };

  const left = useClock(5, running, () => commit(null));

  const next = () => {
    if (step + 1 < deck.length) {
      answeredRef.current = false;
      roundStart.current = performance.now();
      setFeedback(null);
      setStep(step + 1);
    } else {
      onFinish(
        { cash: scoreCash, sanity: scoreSan, authenticity: hits === 3 ? 6 : hits === 0 ? -6 : 0 },
        hits === 3
          ? `3/3 calls nailed${perfects ? ` (${perfects} instant)` : ''}. Unscammable.`
          : hits >= 2
            ? `${hits}/3 right. You kept your wallet mostly shut.`
            : `${hits}/3 right. Someone has your voice sample now.`,
      );
    }
  };

  useEffect(() => {
    if (step < 0) return;
    const key = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (feedback === null) {
        if (e.key === '1') commit(true);
        else if (e.key === '2') commit(false);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  if (step < 0) {
    return (
      <Intro
        title="Deepfake Call!"
        text="Three rapid-fire calls & texts. You have 5 seconds each. Decide if it's a scam or legit—answer right in under 2 seconds for a ⚡ PERFECT READ (2× cash)."
        onGo={() => { answeredRef.current = false; roundStart.current = performance.now(); setStep(0); }}
      />
    );
  }

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="num text-[30px] text-[#f4f5f1]">Call {step + 1} of {deck.length}</h2>
        <span className="num text-[18px] font-bold" style={{ color: scoreCash < 0 ? 'var(--spot)' : 'var(--glow)' }}>
          {scoreCash >= 0 ? `+${money(scoreCash)}` : `-${money(-scoreCash)}`}
        </span>
      </div>
      {running && <Clock key={step} left={left} of={5} />}
      <div className="sheet mt-4 rounded-[14px] p-6 md:p-8">
        <p className="text-[13px] font-extrabold uppercase tracking-wider text-(--glow)">{cur.from}</p>
        <p className="mt-2 text-pretty text-[22px] font-semibold leading-[1.38] md:text-[25px]">{cur.line}</p>
        {feedback === null ? (
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <button className="btn btn-main text-left text-[18px]" onClick={() => commit(true)}>
              <span className="block font-extrabold">[1] Hang up (Scam)</span>
              <span className="text-[13px] opacity-85">Under 2s = 2× bonus</span>
            </button>
            <button className="btn btn-dim text-left text-[18px]" onClick={() => commit(false)}>
              <span className="block font-extrabold">[2] Trust it</span>
              <span className="text-[13px] opacity-80">Under 2s = 2× bonus</span>
            </button>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-(--field-2) pt-4">
            <p className="text-[18px] font-bold" style={{ color: feedback.perfect ? '#ffd447' : feedback.ok ? '#8fd46a' : 'var(--spot)' }}>
              {feedback.text}
            </p>
            <button autoFocus className="btn btn-main px-8" onClick={next}>
              {step + 1 < deck.length ? 'Next call' : 'Finish'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const RUSH_SPEED = [0.78, 1.05, 1.35];

function PromptRush({ onFinish }: GameProps) {
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);
  const [pos, setPos] = useState(0);
  const [locked, setLocked] = useState<{ label: string; tone: 'perfect' | 'good' | 'miss'; cash: number; skill: number; sanity: number } | null>(null);
  const [totals, setTotals] = useState({ cash: 0, skill: 0, sanity: 0, perfects: 0 });
  const posRef = useRef(0);
  const dirRef = useRef(1);
  const rafRef = useRef(0);
  const lastTs = useRef(0);

  useEffect(() => {
    if (!started || locked) return;
    lastTs.current = performance.now();
    const speed = RUSH_SPEED[round] ?? 1.1;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs.current) / 1000);
      lastTs.current = now;
      let next = posRef.current + dirRef.current * speed * dt;
      if (next >= 1) { next = 1; dirRef.current = -1; }
      else if (next <= 0) { next = 0; dirRef.current = 1; }
      posRef.current = next;
      setPos(next);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [started, locked, round]);

  const deploy = () => {
    if (!started || locked) return;
    cancelAnimationFrame(rafRef.current);
    const p = posRef.current;
    if (p >= 0.44 && p <= 0.56) {
      sfx.fanfare();
      setLocked({ label: '⚡ PERFECT! 3× Deploy (+$450, +3 AI Skill)', tone: 'perfect', cash: 450, skill: 3, sanity: 1 });
      setTotals((t) => ({ cash: t.cash + 450, skill: t.skill + 3, sanity: t.sanity + 1, perfects: t.perfects + 1 }));
    } else if (p >= 0.32 && p <= 0.68) {
      sfx.win();
      setLocked({ label: 'Good ship! (+$150, +1 AI Skill)', tone: 'good', cash: 150, skill: 1, sanity: 0 });
      setTotals((t) => ({ ...t, cash: t.cash + 150, skill: t.skill + 1 }));
    } else {
      sfx.buzzer();
      setLocked({ label: 'Prod broke! (−$100, −4 Sanity)', tone: 'miss', cash: -100, skill: 0, sanity: -4 });
      setTotals((t) => ({ ...t, cash: t.cash - 100, sanity: t.sanity - 4 }));
    }
  };

  const nextRound = () => {
    if (round + 1 < RUSH_SPEED.length) {
      posRef.current = 0;
      dirRef.current = 1;
      setPos(0);
      setLocked(null);
      setRound(round + 1);
    } else {
      onFinish(
        { cash: totals.cash, aiSkill: totals.skill, sanity: totals.sanity },
        totals.perfects >= 2
          ? `${totals.perfects}/3 PERFECT deploys! Shipped before the crash.`
          : totals.cash > 0
            ? `Survived the crunch for +${money(totals.cash)}.`
            : 'Three bad deploys. Rollback complete.',
      );
    }
  };

  useEffect(() => {
    if (!started) return;
    const key = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (locked) nextRound(); else deploy();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  if (!started) {
    return (
      <Intro
        title="Deadline Crunch!"
        text="3 live deployments. Hit Space or Deploy inside the green zone for +$150—nail the glowing gold center for a 3× PERFECT (+$450). Miss and prod goes down."
        onGo={() => { posRef.current = 0; dirRef.current = 1; setStarted(true); }}
      />
    );
  }

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="num text-[30px] text-[#f4f5f1]">Deploy {round + 1} of {RUSH_SPEED.length}</h2>
        <span className="num text-[18px] font-bold" style={{ color: totals.cash < 0 ? 'var(--spot)' : 'var(--glow)' }}>
          {totals.cash >= 0 ? `+${money(totals.cash)}` : `-${money(-totals.cash)}`}
        </span>
      </div>
      <div className="sheet mt-4 rounded-[14px] p-6 md:p-8">
        <div className="flex justify-between text-[12px] font-bold uppercase tracking-wider text-(--soft)">
          <span>Miss</span>
          <span className="text-[#8fd46a]">Good (+$150)</span>
          <span className="text-[#ffd447]">Perfect 3× (+$450)</span>
          <span>Miss</span>
        </div>
        <div className="relative mt-3 h-12 overflow-hidden rounded-[10px] border-2 border-[#ffffff2b] bg-[#0a0f13]">
          <div className="absolute inset-y-0 left-[32%] w-[36%] bg-[#3d8047]/70" />
          <div className="absolute inset-y-0 left-[44%] w-[12%] bg-[#ffd447]/90 shadow-[0_0_20px_#ffd447aa]" />
          <div
            className="absolute inset-y-0 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_#fff]"
            style={{ left: `${pos * 100}%` }}
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          {locked ? (
            <>
              <p className="text-[19px] font-extrabold" style={{ color: locked.tone === 'perfect' ? '#ffd447' : locked.tone === 'good' ? '#8fd46a' : 'var(--spot)' }}>
                {locked.label}
              </p>
              <button autoFocus className="btn btn-main px-8" onClick={nextRound}>
                {round + 1 < RUSH_SPEED.length ? 'Next deploy' : 'Collect payout'}
              </button>
            </>
          ) : (
            <button autoFocus className="btn btn-main w-full py-4 text-[22px] font-extrabold" onClick={deploy}>
              Deploy! [Space]
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
