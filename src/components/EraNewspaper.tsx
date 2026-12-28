import { useEffect, useRef } from 'react';
import { MARKET } from '../data/market';
import type { SocialPost } from '../types/game';
import { money } from './ui';

/** Opens a quarter: one headline as big as it fits, then what people said about it. */
export function EraNewspaper({ qi, posts, onNext }: { qi: number; posts: SocialPost[]; onNext(): void }) {
  const m = MARKET[qi], go = useRef<HTMLButtonElement>(null);
  useEffect(() => { go.current?.focus({ preventScroll: true }); }, [qi]);
  return (
    <article className="flex flex-1 flex-col px-4 pb-5 pt-5 md:justify-center md:px-10 md:py-8">
      <h1 className={`!leading-[.94] ${m.headline.length > 40 ? 'text-[34px] md:text-[52px]' : 'text-[42px] md:text-[68px]'}`}>{m.headline}</h1>
      <p className="mt-3 text-pretty text-[18px] leading-[1.4] md:mt-5 md:text-[22px]">{m.subheadline}</p>
      <ul className="mt-5 grid gap-2 text-[16px] leading-[1.4] text-(--soft) md:mt-7 md:text-[17px]">
        {m.facts.map((f) => <li key={f}>{f}</li>)}
        <li className="num">Nvidia closed the quarter at ${m.nvdaPrice.toFixed(2)}. A used RTX 4090 costs {money(m.gpuPrice)}.</li>
      </ul>
      <ul className="mt-5 grid gap-3 text-[17px] leading-[1.4] md:mt-7">
        {posts.slice(0, 3).map((p) => (
          <li key={p.content}><q>{p.content}</q> <span className="whitespace-nowrap font-bold text-(--ember)">{p.author.split(' | ')[0]}</span></li>
        ))}
      </ul>
      <div className="min-h-5 flex-1 md:max-h-9" />
      <button ref={go} onClick={onNext} className="btn btn-main w-full text-[19px]">Live through it</button>
    </article>
  );
}
