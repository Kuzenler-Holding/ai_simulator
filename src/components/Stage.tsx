import { useCallback, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react';
import * as E from '../store/engine';
import type { GameState } from '../types/game';
import { Desk } from './Desk';
import { Scene, useView } from './Scene';
import { eraOf } from './ui';

export type Shot = 'wide' | 'feed' | 'talk' | 'lean' | 'close' | 'work' | 'end';
interface Props {
  s: GameState;
  shot?: Shot;
  look?: number;
  /** Over the scene on the left: vitals and the line */
  hud?: ReactNode;
  /** Whoever is in the room with you */
  visitor?: ReactNode;
  /** split: the scene keeps the left side, words sit right. over: children lie across the whole picture. */
  layout?: 'split' | 'over';
  /** Through your own eyes. near: leaning into the screen. far: leaning back, because somebody is there */
  pov?: 'near' | 'far';
  typing?: boolean; /** One hand on the keys, the other on the mouse */ reading?: boolean;
  /** Changes with every new screen. A thumb still tapping the last one must not answer this one */
  screen?: string;
  children: ReactNode;
}

/** The set. It never leaves the screen: every moment of the game is a different shot of the same room. */
export function Stage({ s, shot = 'wide', look = 0, hud, visitor, layout = 'split', pov, typing = false, reading = false, screen = '', children }: Props) {
  useLayoutEffect(() => { document.documentElement.dataset.era = eraOf(s.qi); }, [s.qi]);
  const guests = useMemo(() => E.guests(s), [s]);
  const view = useView(s, guests, look, shot === 'feed');
  const main = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = main.current!;
    el.dataset.fresh = '';
    const born = performance.now(), open = () => { delete el.dataset.fresh; };
    let t = setTimeout(open, 420);
    // A thumb that is still drumming gets a little longer, but never locks itself out
    const again = () => { if ('fresh' in el.dataset && performance.now() - born < 1800) { clearTimeout(t); t = setTimeout(open, 420); } };
    window.addEventListener('pointerdown', again);
    return () => { clearTimeout(t); window.removeEventListener('pointerdown', again); };
  }, [screen]);
  // On a phone the panel climbs with the text. The bars and the ads ride on its edge
  useLayoutEffect(() => {
    if (layout !== 'split') return;
    const el = main.current!, put = () => document.documentElement.style.setProperty('--edge', `${el.offsetTop}px`);
    const o = new ResizeObserver(put);
    o.observe(el); put();
    return () => o.disconnect();
  }, [layout, screen]);
  const keep = useCallback((e: React.UIEvent) => e.stopPropagation(), []);
  return (
    <div className={`stage ${layout}`} data-pov={pov} data-who={s.classId ?? undefined}>
      <div className="set"><div className="camera" data-shot={shot}><Scene {...view} pov={!!pov} /></div>{visitor && <div className="room absolute inset-0 md:right-[min(47vw,700px)]">{visitor}</div>}</div>
      {pov && <div className="monitor" aria-hidden="true"><i /></div>}
      {hud && <div className="hud">{hud}</div>}
      {layout === 'split' ? <main ref={main} className="side" onScroll={keep}>{children}</main> : <main ref={main} className="relative z-[4] min-h-dvh">{children}</main>}
      {pov && s.classId && <Desk who={s.classId} things={view.things} gpus={s.gpus} pose={reading ? 'read' : typing ? 'type' : 'rest'} office={view.place !== 'home'} />}
    </div>
  );
}
