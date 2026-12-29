import { useId } from 'react';
import type { CastId } from '../data/cast';
import { faceUrl, type Mood } from '../lib/art';
import type { CharacterClassId } from '../types/game';

export type { Mood };

/** bust: no backdrop and all of the picture, for people who stand in the scene. Otherwise a close-up in the light of a screen. */
export function Portrait({ id, mood = 'neutral', bust = false }: { id: CastId | CharacterClassId; mood?: Mood; bust?: boolean }) {
  const back = useId(); // its own: a hidden twin would take the light with it
  return (
    <svg viewBox={bust ? '0 0 320 340' : '34 14 252 268'} preserveAspectRatio={bust ? 'xMidYMax meet' : 'xMidYMid slice'} width="100%" height="100%" aria-hidden="true" style={{ display: 'block', overflow: bust ? 'visible' : undefined }}>
      {!bust && (
        <>
          <defs><radialGradient id={back} cx=".3" cy=".75" r="1"><stop offset="0" stopColor="#35525f" /><stop offset=".55" stopColor="#1a2a34" /><stop offset="1" stopColor="#0c1319" /></radialGradient></defs>
          <rect width="320" height="340" fill={`url(#${back})`} />
          <g fill="#f0a060"><circle cx="268" cy="70" r="11" opacity=".34" /><circle cx="238" cy="38" r="7" opacity=".26" /><circle cx="60" cy="52" r="9" opacity=".2" /></g><circle cx="282" cy="130" r="8" fill="#7cc4e6" opacity=".28" />
        </>
      )}
      <image href={faceUrl(id, mood)} width="320" height="340" />
    </svg>
  );
}
