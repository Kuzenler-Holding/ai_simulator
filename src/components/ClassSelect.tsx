import { useEffect, useState } from 'react';
import { CLASSES } from '../data/classes';
import { ENDINGS, GAME_OVERS } from '../data/endings';
import { sfx } from '../lib/audio';
import { foley } from '../lib/foley';
import type { CharacterClassId, Codex } from '../types/game';
import { Portrait } from './Cast';
import type { CodexTab } from './Codex';
import { money } from './ui';

interface Props {
  codex: Codex;
  onCodex(tab: CodexTab): void;
  onPick(id: CharacterClassId): void;
}

/** The poster. Whoever you point at gets the searchlight. */
export function ClassSelect({ codex, onCodex, onPick }: Props) {
  const [id, setId] = useState<CharacterClassId>('white_collar');
  const c = CLASSES.find((x) => x.id === id)!;

  const select = (nextId: CharacterClassId) => {
    if (nextId !== id) {
      foley.comesIn(nextId);
      const next = CLASSES.find((x) => x.id === nextId);
      const line = next?.pitch.split(/[.?!]/)[0] ?? 'Hello.';
      sfx.voice(nextId, line, { short: true });
      setId(nextId);
    }
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('[aria-modal="true"]')) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if ('123456'.includes(e.key)) {
        const picked = CLASSES[Number(e.key) - 1];
        if (picked) select(picked.id);
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const idx = CLASSES.findIndex((x) => x.id === id);
        const step = e.key === 'ArrowRight' ? 1 : -1;
        select(CLASSES[(idx + step + CLASSES.length) % CLASSES.length].id);
        return;
      }
      if (e.key === 'Enter' && target?.tagName !== 'BUTTON') {
        e.preventDefault();
        onPick(id);
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });

  return (
    <div className="poster" data-pick={id}>
      <div className="beam" aria-hidden="true" />
      <div className="px-[max(4vw,16px)] pt-[4dvh] short:max-md:pt-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-[clamp(64px,min(12.2vw,18dvh),210px)] max-md:text-[clamp(44px,13.4vw,72px)] short:max-md:max-w-[5em] short:max-md:text-[52px] !leading-[.82] [font-stretch:62%] md:whitespace-nowrap">Survive the AI Age</h1>
        </div>
        <p className="mt-3 text-[17px] font-medium leading-snug md:mt-[min(2.6vw,2.6dvh)] short:max-md:mt-2 short:max-md:text-[15px] md:text-[23px]">It's November 2022 and ChatGPT has just come out. Make it to 2027 without losing your money or your mind. Who are you?</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            onClick={() => { sfx.tap(); onCodex('leaderboard'); }}
            className="min-h-[40px] rounded-full bg-(--flood) px-4 text-[14px] font-extrabold text-[#17110a] hover:brightness-110"
          >
            Leaderboard
          </button>
          <button
            onClick={() => { sfx.tap(); onCodex(codex.history?.length ? 'history' : 'collection'); }}
            className="min-h-[40px] rounded-full border border-[#ffffff2b] bg-[#0a0f13aa] px-4 text-[14px] font-bold text-[#e4e5dc] hover:bg-[#1e2a30]"
          >
            Lives lived {codex.endings.length ? `(${codex.endings.length}/${ENDINGS.length + GAME_OVERS.length})` : ''}
          </button>
        </div>
      </div>
      <ul className="relative mt-auto grid grid-cols-3 md:grid-cols-6 pt-4 md:px-[4vw]">
        {CLASSES.map((x, idx) => (
          <li key={x.id}><button className="pickme" data-on={x.id === id} aria-pressed={x.id === id} aria-label={`${x.name} (${idx + 1})`} onClick={() => select(x.id)}>
            <span className="bust"><Portrait id={x.id} mood={x.id === id ? 'pleased' : 'neutral'} bust /></span>
            <span className="name">{x.name}</span>
          </button></li>
        ))}
      </ul>
      <div className="relative z-[5] bg-[#12191c] px-[max(4vw,16px)] py-4 text-[#dfe2dc] md:flex md:items-center md:justify-between md:gap-10 md:py-5 short:max-md:py-3">
        <div key={id} style={{ animation: 'rise .3s backwards' }}>
          <p className="max-w-[42em] text-pretty text-[16px] leading-[1.38] max-md:min-h-[3.9em] short:max-md:text-[15px] md:text-[20px]">{c.pitch}</p>
          <div className="num mt-2 flex flex-wrap items-center gap-2 text-[14px] font-bold md:text-[15px]">
            <span className="rounded-full bg-(--flood) px-2.5 py-0.5 text-[#17110a]">{c.difficulty}</span>
            <span className="rounded-full bg-[#ffffff14] px-2.5 py-0.5">Cash {money(c.start.cash)}</span>
            <span className="rounded-full bg-[#ffffff14] px-2.5 py-0.5">Time {c.time}</span>
            <span className="rounded-full bg-[#ffffff14] px-2.5 py-0.5">Sanity {c.start.sanity}</span>
          </div>
        </div>
        <button className="btn mt-3 w-full shrink-0 !bg-(--flood) px-10 text-[20px] !text-[#17110a] md:mt-0 md:w-auto md:py-4 md:text-[24px]" onClick={() => onPick(id)}>This is me</button>
      </div>
    </div>
  );
}
