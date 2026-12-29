import { useState } from 'react';
import { CLASSES } from '../data/classes';
import { sfx } from '../lib/audio';
import { foley } from '../lib/foley';
import type { CharacterClassId } from '../types/game';
import { Portrait } from './Cast';
import { money } from './ui';

/** The poster. Whoever you point at gets the searchlight. */
export function ClassSelect({ onPick }: { onPick(id: CharacterClassId): void }) {
  const [id, setId] = useState<CharacterClassId>('white_collar'), c = CLASSES.find((x) => x.id === id)!;
  return (
    <div className="poster" data-pick={id}>
      <div className="beam" aria-hidden="true" />
      <div className="px-[max(4vw,16px)] pt-[4dvh] short:max-md:pt-3">
        <h1 className="text-[clamp(68px,min(12.6vw,19dvh),220px)] short:max-md:max-w-[5em] short:max-md:text-[56px] !leading-[.82] [font-stretch:62%] md:whitespace-nowrap">Survive the AI Age</h1>
        <p className="mt-4 text-[18px] font-medium leading-snug md:mt-[min(3.2vw,3dvh)] short:max-md:mt-2 short:max-md:text-[16px] md:text-[25px]">It's November 2022 and ChatGPT has just come out. Make it to 2027 without losing your money or your mind. Who are you?</p>
      </div>
      <ul className="relative mt-auto grid grid-cols-3 md:grid-cols-6 pt-6 md:px-[4vw]">
        {CLASSES.map((x) => (
          <li key={x.id}><button className="pickme" data-on={x.id === id} aria-pressed={x.id === id} aria-label={x.name} onClick={() => { if (x.id !== id) { foley.comesIn(x.id); sfx.voice(x.id, 5, { feeling: 'happy' }); } setId(x.id); }}>
            <span className="bust"><Portrait id={x.id} mood={x.id === id ? 'pleased' : 'neutral'} bust /></span>
            <span className="name">{x.name}</span>
          </button></li>
        ))}
      </ul>
      <div className="relative z-[5] bg-[#12191c] px-[max(4vw,16px)] py-4 text-[#dfe2dc] md:flex md:items-center md:justify-between md:gap-10 md:py-6 short:max-md:py-3">
        <div key={id} style={{ animation: 'rise .3s backwards' }}>
          <p className="max-w-[42em] text-pretty text-[17px] leading-[1.38] max-md:min-h-[4.2em] short:max-md:text-[16px] md:text-[21px]">{c.pitch}</p>
          <p className="num mt-1 text-[16px] font-bold text-(--flood) md:text-[18px]">{c.difficulty}. Starts with {money(c.start.cash)}.</p>
        </div>
        <button className="btn mt-3 w-full shrink-0 !bg-(--flood) px-10 text-[20px] !text-[#17110a] md:mt-0 md:w-auto md:py-4 md:text-[24px]" onClick={() => onPick(id)}>This is me</button>
      </div>
    </div>
  );
}
