import { useEffect, useRef } from 'react';
import { sfx } from '../lib/audio';
import { calm } from './ui';

/** The lights go out. Nothing happens for a moment, and then you see who you were. */
export function Blackout({ why, onDone }: { why: string; onDone(): void }) {
  const done = useRef(onDone); done.current = onDone;
  useEffect(() => { sfx.end(); const t = setTimeout(() => done.current(), calm() ? 1600 : 4600); return () => clearTimeout(t); }, []);
  return <button className="slate w-full text-left" onClick={onDone}><h1 className="!text-[clamp(56px,12vw,190px)]" style={{ animationDelay: calm() ? undefined : '1.3s' }}>Lights out</h1><p style={{ animationDelay: calm() ? undefined : '2.2s' }}>{why}</p></button>;
}
