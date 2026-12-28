import { useEffect, useRef, useState } from 'react';
import { nameOf } from '../data/cast';
import { PROMISES, type PromiseId } from '../data/eventsPromise';
import { sfx } from '../lib/audio';
import { Actor, calm } from './ui';

const HOOK: Record<PromiseId, string> = { dad: 'is halfway through the canoe story', friend: 'has brought the notebook', june: 'is burning page 212' };

/** Night one. The only promise you make in the whole game, and to whom. */
export function PromiseNight({ onPromise }: { onPromise(id: PromiseId): void }) {
  const [open, setOpen] = useState(false), [at, setAt] = useState<PromiseId | null>(null), [said, setSaid] = useState(false);
  const p = PROMISES.find((x) => x.id === at), yes = useRef<HTMLButtonElement>(null);
  useEffect(() => { sfx.fire(); const t = setTimeout(() => setOpen(true), calm() ? 900 : 2700); return () => clearTimeout(t); }, []);
  useEffect(() => { if (p) { sfx.voice(p.who, 14); yes.current?.focus({ preventScroll: true }); } }, [p]);
  if (!open) return (
    <button className="slate w-full text-left" onClick={() => setOpen(true)}>
      <h1 className="!text-[clamp(52px,11vw,170px)]">30 November 2022</h1>
      <p>The whole building is up on the roof, around a fire. Something called ChatGPT came out today. Nobody up here has tried it.</p>
    </button>
  );
  if (p && said) return <div className="after"><div className="mine"><h2>{p.words}</h2></div></div>;
  if (p) return (
    <section className="after !cursor-default" aria-label={nameOf(p.who)}>
      <div className="shade" />
      <div className="actor" style={{ animation: 'zoomface .6s ease-out' }}><Actor who={p.who} mood="pleased" className="h-full" /></div>
      <div className="script">
        <p className="text-pretty text-[17px] leading-[1.42] text-(--soft) md:text-[21px]">{p.scene}</p>
        <p className="line mt-3 !text-[clamp(22px,2.5vw,36px)] font-semibold">{p.ask}</p>
        <div className="mt-5 grid justify-items-start gap-2">
          <button ref={yes} className="btn btn-main text-left text-[18px] md:px-8 md:text-[20px]" onClick={() => { setSaid(true); sfx.commit(); setTimeout(() => onPromise(p.id), calm() ? 700 : 1400); }}>{p.words}</button>
          <button className="link text-[16px]" onClick={() => { sfx.tap(); setAt(null); }}>Sit with somebody else</button>
        </div>
      </div>
    </section>
  );
  return (
    <section className="flex min-h-dvh flex-col justify-between overflow-hidden">
      <div className="bg-[linear-gradient(180deg,var(--sky1)_60%,transparent)] px-[max(5vw,20px)] pb-16 pt-[7dvh] short:pb-4 short:pt-[5dvh]">
        <h1 className="text-[clamp(44px,min(8vw,13dvh),120px)] !leading-[.88]">Who do you sit down with?</h1>
        <p className="mt-3 max-w-[32em] text-[18px] leading-snug md:text-[23px]">You will make one promise tonight. It is a small one. The next four years will make it difficult.</p>
      </div>
      <ul className="grid grid-cols-3 px-1 md:gap-6 md:px-[5vw]">
        {PROMISES.map((x) => (
          <li key={x.id}><button className="pickme" onClick={() => { sfx.tap(); setAt(x.id); }}>
            <Actor who={x.who} className="mx-auto aspect-[320/340] w-full max-w-[50dvh] short:md:max-w-[42dvh]" />
            <span className="block min-h-[104px] bg-(--panel) px-2.5 py-3 text-left md:px-5"><b className="block text-[19px] font-extrabold leading-tight text-(--glow) md:text-[26px]">{nameOf(x.who)}</b><span className="mt-1 block text-[16px] leading-tight md:text-[19px]">{HOOK[x.id]}</span></span>
          </button></li>
        ))}
      </ul>
    </section>
  );
}

/** The lights go out. Nothing happens for a moment, and then you see who you were. */
export function Blackout({ why, onDone }: { why: string; onDone(): void }) {
  const done = useRef(onDone); done.current = onDone;
  useEffect(() => { sfx.end(); const t = setTimeout(() => done.current(), calm() ? 1600 : 4600); return () => clearTimeout(t); }, []);
  return <button className="slate w-full text-left" onClick={onDone}><h1 className="!text-[clamp(56px,12vw,190px)]" style={{ animationDelay: calm() ? undefined : '1.3s' }}>Lights out</h1><p style={{ animationDelay: calm() ? undefined : '2.2s' }}>{why}</p></button>;
}
