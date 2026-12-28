import { useLayoutEffect, type ReactNode } from 'react';
import type { GameState } from '../types/game';
import { Scene } from './Scene';
import { eraOf } from './ui';

interface Props {
  s: GameState;
  look?: number;
  /** Shown over the scene on the left: vitals and the line */
  hud?: ReactNode;
  /** split: the scene keeps the left side, the panel sits right. full: one wide panel over the scene. */
  layout?: 'split' | 'full';
  children: ReactNode;
}

export function Stage({ s, look = 0, hud, layout = 'split', children }: Props) {
  useLayoutEffect(() => { document.documentElement.dataset.era = eraOf(s.qi); }, [s.qi]);
  const scene = <Scene qi={s.qi} classId={s.classId} gpus={s.gpus} sanity={s.stats.sanity} cash={s.stats.cash} cat={s.flags.includes('real_cat')} look={look} />;
  if (layout === 'full') return (
    <div className="relative min-h-dvh">
      <div className="fixed inset-0">{scene}</div>
      <main className="relative mx-auto min-h-dvh w-full max-w-[1280px] bg-(--panel) md:my-0">{children}</main>
    </div>
  );
  return (
    <div className="split relative flex min-h-dvh flex-col md:h-dvh md:flex-row">
      <div className="relative h-[27dvh] min-h-[190px] md:absolute md:inset-0 md:h-auto">{scene}</div>
      <div className="contents md:pointer-events-none md:absolute md:inset-y-0 md:left-0 md:right-[min(46vw,680px)] md:block">{hud}</div>
      <main className="relative flex flex-1 flex-col bg-(--panel) md:ml-auto md:h-dvh md:w-[min(46vw,680px)] md:flex-none md:overflow-y-auto">{children}</main>
    </div>
  );
}
