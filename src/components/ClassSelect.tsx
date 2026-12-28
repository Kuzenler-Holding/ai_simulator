import type { CastId } from '../data/cast';
import { CLASSES } from '../data/classes';
import type { CharacterClassId } from '../types/game';
import { Portrait } from './Cast';
import { ModelGap } from './Stage';
import { money } from './ui';

const FACE: Record<CharacterClassId, CastId> = { white_collar: 'raj', student: 'friend', neet: 'stranger' };

export function ClassSelect({ onPick }: { onPick(id: CharacterClassId): void }) {
  return (
    <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-4 pb-8 pt-7 md:px-8 md:pb-10 md:pt-10">
      <h1 className="text-[clamp(58px,12.400vw,176px)] !leading-[.84] [font-stretch:66%] md:whitespace-nowrap">Survive the AI Age</h1>
      <p className="mt-4 max-w-[36em] text-[20px] leading-[1.35] md:mt-5 md:text-[24px]">Late 2022 to early 2027, one decision at a time. Who are you when it starts?</p>
      <div className="mt-4 grid flex-1 items-end md:grid-cols-3 md:gap-8"><ModelGap fit className="w-[124px] md:col-start-2 md:w-auto" /></div>
      <ul className="grid gap-5 md:grid-cols-3 md:gap-8">
        {CLASSES.map((c) => (
          <li key={c.id}>
            <button onClick={() => onPick(c.id)} className="group grid h-full w-full grid-cols-[124px_1fr] gap-4 text-left md:grid-cols-1 md:gap-0">
              <span className="block aspect-[320/340] w-full self-start overflow-hidden rounded-(--corner) md:aspect-auto md:h-[clamp(200px,calc(100dvh-540px),400px)]"><Portrait id={FACE[c.id]} look={0} mood="neutral" /></span>
              <span className="flex flex-col md:mt-4">
                <span className="text-[26px] font-extrabold leading-none [font-stretch:75%] md:text-[32px]">{c.name}</span>
                <span className="mt-1.5 leading-[1.36]">{c.pitch}</span>
                <span className="num mt-2 font-bold">{c.difficulty}, starts with {money(c.start.cash)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
