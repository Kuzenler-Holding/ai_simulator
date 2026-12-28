import { useEffect, useRef } from 'react';
import { MARKET, quarterLabel } from '../data/market';
import type { SocialPost } from '../types/game';
import { money } from './ui';

/** Opens a quarter: one headline as big as it fits, then what people said about it. */
export function EraNewspaper({ qi, posts, onNext }: { qi: number; posts: SocialPost[]; onNext(): void }) {
  const m = MARKET[qi];
  const go = useRef<HTMLButtonElement>(null);
  useEffect(() => go.current?.focus({ preventScroll: true }), [qi]);
  const long = m.headline.length > 40;
  return (
    <article className="news mx-auto flex w-full max-w-[1500px] flex-1 flex-col px-4 pb-6 pt-4 md:px-8 md:pb-8 md:pt-6">
      <p className="num text-[22px] font-semibold leading-none md:text-[26px]">{quarterLabel(qi)}</p>
      <h1 className={`mt-3 ${long ? 'max-w-[13.5em]' : 'max-w-[9.5em]'} md:mt-4 ${long ? 'text-[clamp(44px,min(7.8vw,12.5dvh),150px)]' : 'text-[clamp(54px,min(11vw,15.5dvh),200px)]'} !leading-[.9] [font-stretch:68%]`}>{m.headline}</h1>
      <p className="mt-4 max-w-[34em] text-pretty text-[20px] leading-[1.35] md:mt-6 md:text-[24px]">{m.subheadline}</p>
      <div className="mt-7 grid flex-1 content-end gap-x-12 gap-y-7 md:mt-8 md:grid-cols-[1fr_1fr_minmax(220px,.9fr)]">
        <div className="flex max-w-[30em] flex-col">
          <ul className="grid gap-2.5">{m.facts.map((f) => <li key={f} className="text-pretty leading-[1.38] min-[1400px]:text-[20px]">{f}</li>)}</ul>
          <p className="num mt-4 leading-[1.38] min-[1400px]:text-[20px]">Nvidia closed the quarter at ${m.nvdaPrice.toFixed(2)}. A used RTX 4090 costs {money(m.gpuPrice)}.</p>
        </div>
        <ul className="grid max-w-[30em] content-start gap-4">
          {posts.slice(0, 3).map((p) => (
            <li key={p.author + p.content} className="text-pretty leading-[1.38] min-[1400px]:text-[20px]">
              <q>{p.content}</q> <span className="whitespace-nowrap font-bold">{p.author.split(' | ')[0]}</span>
            </li>
          ))}
        </ul>
        <div data-model="sun" aria-hidden="true" className="hidden h-[34dvh] self-end md:-mb-[120px] md:block" />
      </div>
      <div className="-mb-6 mt-6 flex items-end gap-5 md:mb-0 md:mt-7">
        <button ref={go} onClick={onNext} className="btn btn-main mb-6 flex-1 px-10 text-[20px] md:mb-0 md:flex-none">Live through it</button>
        <div data-model="sun" aria-hidden="true" className="h-[84px] w-[112px] md:hidden" />
      </div>
    </article>
  );
}
