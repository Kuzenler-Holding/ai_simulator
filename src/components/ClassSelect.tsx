import { CLASSES } from '../data/classes';
import type { CharacterClassId } from '../types/game';
import { Scene } from './Scene';
import { money } from './ui';

export function ClassSelect({ onPick }: { onPick: (id: CharacterClassId) => void }) {
  return (
    <main className="mx-auto max-w-[1240px] px-4 py-8 sm:py-12">
      <h1 className="text-[clamp(2.1rem,6.4vw,4rem)]">AI Çağında Hayatta Kalma</h1>
      <p className="mt-3 max-w-[60ch] text-[18px]">30 Kasım 2022 akşamı. Birazdan biri sana bir link atacak. 2027'ye kadar batmadan, delirmeden ve "bunu ChatGPT'ye yazdırmışsın" denmeden dayan.</p>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {CLASSES.map((c) => (
          <article key={c.id} className="panel flex flex-col overflow-hidden">
            <Scene classId={c.id} era="classic_2022" sanity={c.start.sanity} className="block h-52 w-full" />
            <div className="flex flex-1 flex-col p-5">
              <h2 className="text-2xl">{c.name}</h2>
              <p className="dim">{c.nick}, {c.difficulty.toLocaleLowerCase('tr')} seviye</p>
              <p className="mt-3">{c.pitch}</p>
              <ul className="mt-4 grid list-none gap-1.5 p-0 text-[15px]">
                {c.strengths.map((s) => <li key={s} style={{ color: 'var(--good)' }}>+ {s}</li>)}
                {c.risks.map((s) => <li key={s} style={{ color: 'var(--bad)' }}>− {s}</li>)}
              </ul>
              <p className="num dim mt-4 text-[15px]">Başlangıç: {money(c.start.cash)}, çeyrekte {c.time} zaman</p>
              <button className="btn btn-main mt-4" onClick={() => onPick(c.id)}>Bu hayatı seç</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
