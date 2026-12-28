import { useState } from 'react';
import { CLASSES } from '../data/classes';
import { sfx } from '../lib/audio';
import type { CharacterClassId } from '../types/game';
import { Hero } from './Hero';
import { money } from './ui';

/** The poster. Three people in a room; one of them is you. */
export function ClassSelect({ onPick }: { onPick(id: CharacterClassId): void }) {
  const [id, setId] = useState<CharacterClassId>('white_collar'), c = CLASSES.find((x) => x.id === id)!;
  return (
    <div className="flex min-h-dvh flex-col overflow-hidden">
      <div className="bg-[linear-gradient(180deg,var(--sky1)_62%,transparent)] px-[max(4vw,16px)] pb-10 pt-[4dvh]">
        <h1 className="text-[clamp(68px,min(12.6vw,19dvh),220px)] short:max-md:text-[60px] !leading-[.82] text-(--glow) [font-stretch:62%] md:whitespace-nowrap">Survive the AI Age</h1>
        <p className="mt-4 text-[18px] leading-snug md:mt-[min(3.2vw,3dvh)] short:max-md:mt-2 md:text-[25px]">Four years, one small room, and something outside the window that is looking at you. Who are you?</p>
      </div>
      <ul className="mt-auto grid grid-cols-3 md:px-[4vw]">
        {CLASSES.map((x) => (
          <li key={x.id}><button className="pickme" data-on={x.id === id} aria-pressed={x.id === id} aria-label={x.name} onClick={() => { sfx.tap(); setId(x.id); }}>
            <span className="rim relative left-1/2 block aspect-[320/340] w-[150%] short:max-md:w-[125%] -translate-x-1/2 md:w-full md:max-w-[38dvh] short:md:max-w-[34dvh]"><Hero id={x.id} mood={x.id === id ? 'pleased' : 'neutral'} /></span>
            <span className="block py-2 text-center text-[16px] font-extrabold leading-tight md:text-[24px]" style={x.id === id ? { background: 'var(--glow)', color: 'var(--on-glow)' } : { background: 'var(--panel)' }}>{x.name}</span>
          </button></li>
        ))}
      </ul>
      <div className="bg-(--panel) px-[max(4vw,16px)] py-4 md:flex md:items-center md:justify-between md:gap-10 md:py-6">
        <div key={id} style={{ animation: 'rise .3s backwards' }}>
          <p className="max-w-[42em] text-pretty text-[17px] leading-[1.38] max-md:min-h-[4.2em] short:max-md:text-[16px] md:text-[21px]">{c.pitch}</p>
          <p className="num mt-1 text-[16px] font-bold text-(--glow) md:text-[18px]">{c.difficulty}. Starts with {money(c.start.cash)}.</p>
        </div>
        <button className="btn btn-main mt-3 w-full shrink-0 px-10 text-[20px] md:mt-0 md:w-auto md:py-4 md:text-[24px]" onClick={() => onPick(id)}>This is me</button>
      </div>
    </div>
  );
}
