import { CLASSES } from '../data/classes';
import type { CharacterClassId } from '../types/game';
import { Survivor } from './Survivor';
import { money } from './ui';

export function ClassSelect({ onPick }: { onPick: (id: CharacterClassId) => void }) {
  return (
    <main className="mx-auto max-w-[1400px] px-4 pb-10 pt-8 sm:px-6">
      <h1 className="text-[clamp(2.6rem,7vw,5.4rem)]">Survive the AI Age</h1>
      <p className="mt-2 max-w-[58ch] text-[19px]">November 30, 2022. Someone is about to send you a link. Make it to 2027 without going broke, losing your mind, or hearing "did ChatGPT write this?"</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {CLASSES.map((c) => (
          <article key={c.id} className="flex flex-col">
            <Survivor classId={c.id} sanity={c.start.sanity} className="mx-auto -mb-5 block h-[300px] w-full" />
            <div className="plate flex flex-1 flex-col p-6">
              <h2 className="text-[27px]">{c.name}</h2>
              <p className="dim">{c.nick}. {c.difficulty}</p>
              <p className="mt-3">{c.pitch}</p>
              <ul className="mb-4 mt-4 grid list-none gap-1 p-0 text-[16px]">
                {c.strengths.map((s) => <li key={s} style={{ color: 'var(--good)' }}>+ {s}</li>)}
                {c.risks.map((s) => <li key={s} style={{ color: 'var(--bad)' }}>− {s}</li>)}
              </ul>
              <button className="btn btn-main mt-auto" onClick={() => onPick(c.id)}>Start with {money(c.start.cash)}</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
