import { useEffect, useRef } from 'react';
import type { StatKey } from '../types/game';
import { StatIcon, STATS } from './ui';

const STEPS = [
  ['Answer whoever turns up', 'Every three months the news changes and four people come to you with a problem. Pick one answer. There is no right one, and people remember it.'],
  ['Then pay the bills', 'After that you get a little time to earn money, learn something or lie down. Then the rent is due.'],
  ['Don\'t run out', 'No money or no sanity, and it\'s over. Too much of anything is trouble too.'],
] as const;

/** What each bar does, in as few words as possible. The surprises stay surprises. */
const GOOD_FOR: Record<StatKey, string> = { cash: 'pays the rent', sanity: 'keeps you standing', authenticity: 'people believe it\'s you', aiSkill: 'gets you better side jobs', hype: 'makes side jobs pay more' };

export const LEGAL = 'This is satire. The characters and all the posts are made up. Real companies and people appear only because they were in the news, and none of them has anything to do with this game.';

/** Read once, before the first run. */
export function Brief({ onDone }: { onDone(): void }) {
  const go = useRef<HTMLButtonElement>(null);
  useEffect(() => { go.current?.focus({ preventScroll: true }); }, []);
  return (
    <div className="grid min-h-dvh place-items-center bg-[#0b1013e8] px-5 py-14 short:max-md:py-6" role="dialog" aria-modal="true" aria-label="How to play">
      <div className="w-full max-w-[760px]">
        <h1 className="text-[clamp(42px,11vw,84px)] !leading-[.92]">Make it to 2027</h1>
        <p className="mt-3 text-pretty text-[18px] leading-[1.4] md:mt-5 md:text-[23px]">AI is about to change everybody's job, including yours. Most of the headlines in this game really happened. How you get through them is up to you.</p>
        <ol className="mt-6 grid gap-4 md:mt-9 md:gap-6">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="grid grid-cols-[34px_1fr] md:grid-cols-[52px_1fr]" style={{ animation: `rise .4s ${120 + i * 120}ms backwards` }}>
              <span className="num cond text-[30px] leading-none text-(--glow) md:text-[44px]">{i + 1}</span>
              <div>
                <h2 className="text-[23px] md:text-[30px]">{title}</h2>
                <p className="mt-1 text-pretty text-[17px] leading-[1.38] md:text-[20px]">{text}</p>
                {i === 2 && (
                  <ul className="mt-3 grid gap-x-8 gap-y-2 text-[16px] leading-snug md:grid-cols-2 md:text-[18px]">
                    {STATS.map(({ key, label }) => <li key={key} className="flex items-start gap-2.5"><StatIcon k={key} size={22} /><span><b className="font-bold">{label}</b> <span className="text-(--soft)">{GOOD_FOR[key]}</span></span></li>)}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
        <button ref={go} className="btn btn-main sticky bottom-4 z-10 mt-7 w-full px-12 text-[20px] md:mt-10 md:w-auto md:text-[23px]" onClick={onDone}>Start</button>
        <p className="mt-5 text-pretty text-[15px] leading-snug text-(--soft)">{LEGAL}</p>
      </div>
    </div>
  );
}
