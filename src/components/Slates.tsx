import { useCallback, useEffect, useRef, useState } from 'react';
import { nameOf, proseName, type CastId } from '../data/cast';
import { LAST_QI, MARKET, quarterLabel } from '../data/market';
import { VOICES } from '../data/people';
import { sfx } from '../lib/audio';
import { foley } from '../lib/foley';
import type { GameState } from '../types/game';
import { Actor, calm, money, useOnward } from './ui';

export const ACTS: Record<number, string> = {
  2022: 'The first night', 2023: 'Everybody is a genius now', 2024: 'Wait, it can do that?', 2025: 'They stop asking you', 2026: 'Brought to you by', 2027: 'The last night',
};
const MONTH = ['January', 'April', 'July', 'October'];

function useTimed(ms: number, done: () => void) {
  const over = useRef(false), fn = useRef(done);
  fn.current = done;
  const end = useCallback(() => { if (!over.current) { over.current = true; fn.current(); } }, []);
  useEffect(() => { const t = setTimeout(end, calm() ? Math.min(ms, 1400) : ms); return () => clearTimeout(t); }, [end, ms]);
  useOnward(end);
  return end;
}

/** Black. Then the year. A new act gets its name as well. */
export function QuarterSlate({ qi, onDone }: { qi: number; onDone(): void }) {
  const m = MARKET[qi], act = m.quarter === 1 || qi === 0;
  useEffect(() => { (act ? sfx.slam : sfx.commit)(); foley.clock(); }, [act]);
  const end = useTimed(act ? 2000 : 900, onDone);
  return (
    <div className="slate" onClick={end}>
      {act ? <><h1>{m.year}</h1><p>{ACTS[m.year]}</p></> : <h1 className="!text-[clamp(64px,15vw,240px)]">{MONTH[m.quarter - 1]}<br />{m.year}</h1>}
    </div>
  );
}

/** You did this. Two years ago, in black and white, for a second and a half. */
export function Flashback({ qi, label, who, onDone }: { qi: number; label: string; who: CastId; onDone(): void }) {
  useEffect(() => { sfx.rewind(); }, []);
  const end = useTimed(2100, onDone);
  return (
    <div className="slate !place-content-stretch !p-0" onClick={end} role="status">
      <div className="past absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 right-[4vw] h-[88dvh] max-md:right-1/2 max-md:h-[60dvh] max-md:translate-x-1/2" style={{ aspectRatio: '320/340', animation: 'zoomface 2.4s ease-out' }}><Actor who={who} className="h-full" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#000_18%,#0000_55%)] max-md:bg-[linear-gradient(180deg,#000_30%,#0000_55%)]" />
      </div>
      <div className="absolute left-[max(5vw,20px)] top-[12dvh] max-w-[min(88vw,13em)] text-[clamp(36px,5.6vw,84px)] md:top-1/2 md:-translate-y-1/2">
        <p className="cond num !m-0 !text-[.5em] text-[#b9beb9]">{MARKET[qi].year}, {qi ? MONTH[MARKET[qi].quarter - 1] : 'December'}</p>
        <h2 className="mt-4 -rotate-1 rounded-[12px] bg-[#e9dfc4] px-[.4em] py-[.28em] !text-[.72em] text-[#1d1a12]" style={{ animation: 'rise .5s .2s backwards' }}>{label}</h2>
      </div>
    </div>
  );
}

/** The worst night of the run, and footsteps on the stairs. */
export function Rescue({ s, onDone }: { s: GameState; onDone(): void }) {
  const { who, kind, amount } = s.rescue!, [step, setStep] = useState(0), go = useRef<HTMLButtonElement>(null), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.focus(); // or Enter would still press whatever is behind the dark
    sfx.end();
    const t = [setTimeout(() => setStep(1), calm() ? 0 : 2100), setTimeout(() => { setStep(2); sfx.trust(); }, calm() ? 0 : 3300)];
    return () => t.forEach(clearTimeout);
  }, []);
  useEffect(() => { if (step === 2) { sfx.voice(who, VOICES[who].rescue); go.current?.focus({ preventScroll: true }); } }, [step, who]);
  return (
    <div ref={box} tabIndex={-1} className="after outline-none" onClick={() => setStep(2)} style={{ background: '#000', cursor: step < 2 ? 'pointer' : 'default' }} role="dialog" aria-modal="true" aria-label="Somebody comes up the stairs">
      {step >= 1 && <div className="actor" style={{ animation: 'zoomface 1.2s ease-out' }}><Actor who={who} mood={step === 2 ? 'pleased' : 'neutral'} className="h-full" /></div>}
      <div className="shade" style={{ background: step ? undefined : 'none' }} />
      <div className="script">
        <p className="line" style={{ fontWeight: 700 }}>{kind === 'cash' ? 'You have nothing left. They have switched off the lights.' : 'You have not slept in four days. You are not sure this is your room.'}</p>
        {step >= 1 && <p className="line">Footsteps on the stairs.</p>}
        {step >= 2 && <><p className="line text-(--glow)">{VOICES[who].rescue}</p>
          <p className="mt-5 text-[17px] font-semibold leading-snug md:text-[20px]">{proseName(who)} {kind === 'cash' ? `puts ${money(amount)} on the desk and doesn't mention it again` : 'stays until you sleep'}. This happens once.</p>
          <button ref={go} className="btn btn-main mt-6 px-10 text-[19px]" onClick={(e) => { e.stopPropagation(); onDone(); }}>Get up again</button></>}
      </div>
    </div>
  );
}

/** Four years on. Who comes up, and what they say. The Model is always free. */
export function LastNight({ who, onDone }: { who: CastId[]; onDone(): void }) {
  const cast = who.slice(0, 4), shots: { who: CastId | null; text: string; by: string }[] = [
    { who: null, text: who.length ? 'Four years later. Everybody you kept close comes up to the roof. You light a fire and put out chairs.' : 'Four years later. You go up to the roof and light a fire. You put out one more chair, in case.', by: '' },
    ...cast.map((id) => ({ who: id, text: VOICES[id].lastNight, by: nameOf(id) })),
    ...(who.length ? [] : [{ who: 'model' as CastId, text: VOICES.model.lastNight, by: nameOf('model') }]),
  ];
  const [i, setI] = useState(0), shot = shots[i];
  const born = useRef(0);
  useEffect(() => { born.current = performance.now(); }, [i]);
  const next = useCallback(() => { if (performance.now() - born.current < 400) return; if (i + 1 < shots.length) setI(i + 1); else onDone(); }, [i, onDone, shots.length]);
  useEffect(() => { if (shot.who) sfx.voice(shot.who, shot.text, { asks: /\?["'\u201d\u2019)]*\s*$/.test(shot.text) }); else sfx.fire(); }, [shot]);
  useEffect(() => { const t = setTimeout(next, 2600 + shot.text.split(' ').length * 260); return () => clearTimeout(t); }, [next, shot]);
  useOnward(next);
  return (
    <div className="after" style={{ background: 'transparent' }} onClick={next} role="group" aria-label="The last night">
      <div className="shade" style={{ background: 'linear-gradient(90deg, rgba(6,10,14,.92) 0%, rgba(6,10,14,.72) 48%, rgba(6,10,14,.18) 100%)' }} />
      {shot.who && <div key={i} className="actor" style={{ animation: 'zoomface 1s ease-out' }}><Actor who={shot.who} mood={shot.by ? 'pleased' : 'neutral'} className="h-full" /></div>}
      <div key={`t${i}`} className="script" style={{ opacity: 1 }} aria-live="polite">
        {shot.by && <p className="mb-2 text-[19px] font-extrabold text-(--glow)">{shot.by}</p>}
        <p className="line [text-shadow:0_2px_18px_#000]" style={{ fontWeight: 600, opacity: 1, animation: 'none' }}>{shot.text}</p>
        <p className="mt-5 text-[16px] font-semibold text-(--soft)">{i + 1 < shots.length ? 'Tap to go on' : 'Tap to see the rest'}</p>
      </div>
    </div>
  );
}

export const isFinale = (s: GameState) => s.qi >= LAST_QI && s.phase === 'ENDING';
export const spokenQuarter = quarterLabel;
