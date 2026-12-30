import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { nameOf, type CastId } from '../data/cast';
import { roomUrl } from '../lib/art';
import { sfx } from '../lib/audio';
import { foley } from '../lib/foley';
import type { GameState } from '../types/game';
import * as E from '../store/engine';
import { Portrait } from './Cast';
import { Actor } from './ui';

/** What they say with your cup in their hand */
const LINE: Partial<Record<CastId, string>> = {
  boss: 'So this is where you say your internet is bad.', trent: 'You eat sitting down? Bold.', director: 'The light in here is terrible. I love it.', raj: 'I fixed your printer. You did not ask. Nobody asks.',
  dad: 'Good soup. Did a person make it?', mom: 'You look thin. Or it is the lamp. No, it is you.', granny: 'I brought cake. I also brought a second cake.', uncle: 'I parked on the sidewalk. We have eleven minutes.',
  kid: 'Why do you own so few snacks?', professor: 'You have read half of these. The easy half.', friend: 'Remember when we were going to fix the bike?', rosa: 'This coffee is a crime. Come by tomorrow.',
  barber: 'Who cut this? Do not tell me. I know who.', suit: 'I have never been in a kitchen that was not an investment.', stranger: 'You look different without the compression.', guru: 'Your chairs hold a lot of anger.', client: 'Is this a bad time? I have one small change.',
};

/** Ring somebody. They come over, and for a minute nobody is a user. */
export function Visit({ s, people, onAsk, onClose }: { s: GameState; people: CastId[]; onAsk(id: CastId): void; onClose(): void }) {
  const [here, setHere] = useState<CastId | null>(null), box = useRef<HTMLDivElement>(null), gain = useRef(0);
  useEffect(() => { box.current?.focus(); }, [here]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (here && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClose(); } };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [here, onClose]);
  const ask = (id: CastId) => {
    gain.current = E.shown(s, { sanity: E.TUNING.visit.sanity }).sanity ?? 0;
    onAsk(id); setHere(id); foley.spend('visit', s.classId!);
    setTimeout(() => sfx.voice(id, (LINE[id] ?? '').split(' ').length), 900);
  };
  return createPortal(
    <div ref={box} tabIndex={-1} className="visit" role="dialog" aria-modal="true" aria-label={here ? `${nameOf(here)} came over` : 'Who do you call?'} style={{ backgroundImage: `url(${roomUrl('kitchen')})` }} onClick={() => here && onClose()}>
      {here ? (
        <>
          <div className="actor"><Actor who={here} mood="pleased" className="h-full" /></div>
          <div className="talk">
            <p className="says"><b>{nameOf(here)}</b>{LINE[here]}</p>
            <p className="aside">Sanity +{gain.current}. {nameOf(here)} trusts you more.</p>
            <button className="btn btn-main px-8" onClick={onClose}>See them to the door</button>
          </div>
        </>
      ) : (
        <div className="book">
          <h2>Who do you call?</h2>
          <ul>{people.slice(0, 8).map((id, i) => {
            const t = E.trust(s, id);
            const badge = t >= E.TUNING.bond.rescue ? 'Rescue ready' : t > 0 ? `Trust +${t}` : t < 0 ? `Cold ${t}` : 'Neutral';
            const style = t >= E.TUNING.bond.rescue
              ? { background: '#ffd447', color: '#17110a' }
              : t > 0
                ? { background: '#8fd46a', color: '#12181b' }
                : t < 0
                  ? { background: '#ff6a4d', color: '#1a0c07' }
                  : { background: '#ffffff24', color: '#f4f5f1' };
            return (
              <li key={id} style={{ animationDelay: `${i * 45}ms` }}>
                <button onPointerEnter={(e) => e.pointerType === 'mouse' && sfx.lean()} onClick={() => ask(id)}>
                  <span className="relative"><Portrait id={id} />
                    <em className="num absolute bottom-2 left-2 rounded-full px-2 py-0.5 text-[11px] font-extrabold not-italic shadow" style={style}>{badge}</em>
                  </span>
                  {nameOf(id)}
                </button>
              </li>
            );
          })}</ul>
          <button className="btn" onClick={onClose}>Nobody, actually</button>
        </div>
      )}
    </div>,
    document.body,
  );
}
