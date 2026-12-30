import { useEffect, useState } from 'react';
import { classById } from '../data/classes';
import { jobOf, selfOf } from '../data/path';
import { ROUTE_IDS, ROUTES } from '../data/routes';
import { fxText, ownedBy, roomFx } from '../data/things';
import { sfx } from '../lib/audio';
import type { GameState, StatKey } from '../types/game';
import { LEGAL } from './Brief';
import { Portrait } from './Cast';
import { Drawer } from './Drawer';
import { dayOf, HELP } from './Meters';
import { ThingIcon } from './Things';
import { StatIcon, statColor, STATS } from './ui';

/** The two that end the game */
const FATAL: Partial<Record<StatKey, string>> = { cash: 'Below zero, it\'s over. ', sanity: 'At zero, it\'s over. ' };
const money = (v: number) => `${v < 0 ? '-' : ''}$${Math.abs(Math.round(v)).toLocaleString('en-US')}`;

/** Every bar, how full it is, and what it is good for */
export function Bars({ s }: { s: GameState }) {
  return (
    <ul className="overflow-hidden rounded-[14px] bg-(--field)">
      {STATS.map(({ key, label }) => {
        const v = s.stats[key];
        return (
          <li key={key} className="grid grid-cols-[34px_1fr] items-start gap-x-3 border-t border-(--field-2) px-4 py-3 first:border-t-0">
            <span className="mt-0.5"><StatIcon k={key} size={28} /></span>
            <div>
              <h3 className="flex items-baseline justify-between text-[19px]">{label}<span className="num" style={{ color: statColor(key) }}>{key === 'cash' ? money(v) : Math.round(v)}</span></h3>
              {key !== 'cash' && <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#0007]"><div className="h-full rounded-full" style={{ width: `${v}%`, background: statColor(key) }} /></div>}
              <p className="mt-1.5 text-[16px] leading-snug text-(--soft)">{FATAL[key] && <b className="text-(--ink)">{FATAL[key]}</b>}{HELP[key]}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** What your answers brought home, and what each thing does while it stands there */
function RoomList({ s }: { s: GameState }) {
  const all = ownedBy(s);
  if (!all.length) return <p className="text-[16px] leading-snug text-(--soft)">Nothing yet. How you live brings things home, and each of them helps a little every quarter.</p>;
  return (
    <>
      <p className="mb-2.5 text-[16px] leading-snug text-(--soft)">Your answers brought these home. Together, every quarter: <b className="text-(--ink)">{fxText(roomFx(s)) || 'nothing, it evens out'}</b></p>
      <ul className="overflow-hidden rounded-[14px] bg-(--field)">
        {all.map((t) => (
          <li key={t.id} className="flex items-center gap-3.5 border-t border-(--field-2) px-4 py-2.5 first:border-t-0">
            <ThingIcon id={t.id} size={40} />
            <p className="text-[16px] font-bold leading-snug">{t.name[0].toUpperCase() + t.name.slice(1)}<span className="block font-semibold text-(--soft)">{fxText(t.fx)}</span></p>
          </li>
        ))}
      </ul>
    </>
  );
}

const Title = ({ children }: { children: string }) => <h3 className="mb-2.5 mt-7 text-[21px]">{children}</h3>;

const Volume = ({ label, value, onChange, onDone }: { label: string; value: number; onChange(v: number): void; onDone?(): void }) => (
  <label className="block rounded-[14px] bg-(--field) px-4 pb-1 pt-3 text-[16px] font-bold">
    <span className="flex justify-between">{label}<span className="num text-(--soft)">{Math.round(value * 100)}</span></span>
    <input type="range" aria-label={`${label} volume`} min="0" max="1" step="0.05" value={value} onChange={(e) => onChange(+e.target.value)} onPointerUp={onDone} />
  </label>
);

interface Props {
  s: GameState;
  music: number;
  fx: number;
  voices: boolean;
  streamerMode: boolean;
  pollTimer: boolean;
  set(v: { music?: number; fx?: number; voices?: boolean; muted?: boolean; streamerMode?: boolean; pollTimer?: boolean }): void;
  onClose(): void;
  onHelp(): void;
  onCodex(): void;
  onAgain(): void;
}

export function Menu({ s, music, fx, voices, streamerMode, pollTimer, set, onClose, onHelp, onCodex, onAgain }: Props) {
  const who = s.phase === 'CLASS_SELECT' ? null : s.classId, [sure, setSure] = useState(false);
  useEffect(() => { if (!sure) return; const t = setTimeout(() => setSure(false), 4000); return () => clearTimeout(t); }, [sure]);
  return (
    <Drawer title="Menu" onClose={onClose}>
      {who && (
        <>
          <div className="flex items-end gap-4 overflow-hidden rounded-[14px] bg-(--field) pr-4">
            <span className="min-h-[124px] w-[118px] shrink-0 self-stretch"><Portrait id={who} mood={s.stats.sanity >= 60 ? 'pleased' : 'neutral'} /></span>
            <div className="self-center py-3">
              <p className="num text-[32px] font-bold leading-none">Day {dayOf(s.qi)}</p>
              <p className="mt-1.5 text-[18px] font-bold leading-tight">{classById(who).name}</p>
              <p className="mt-0.5 text-[16px] leading-snug text-(--soft)">{[jobOf(s), selfOf(s)].filter(Boolean).join(' · ')}</p>
            </div>
          </div>
          <Title>What you live on</Title>
          <Bars s={s} />
          <Title>In your room</Title>
          <RoomList s={s} />
          <Title>You are the one who...</Title>
          <ul className="flex flex-wrap gap-2">
            {ROUTE_IDS.map((r) => (
              <li key={r} className="rounded-full px-3.5 py-1.5 text-[16px] font-bold" style={r === s.route ? { background: `var(--route-${r})`, color: '#12181b' } : { background: 'var(--field)', color: 'var(--soft)' }}>{ROUTES[r].name.toLowerCase()}</li>
            ))}
          </ul>
          <p className="mt-2.5 text-[16px] leading-snug text-(--soft)">{s.route ? ROUTES[s.route].line : 'Nobody can tell yet. It comes from your answers.'}</p>
        </>
      )}
      <Title>Sound</Title>
      <div className="grid grid-cols-2 gap-2.5">
        <Volume label="Music" value={music} onChange={(v) => set({ music: v, muted: false })} />
        <Volume label="Effects" value={fx} onChange={(v) => set({ fx: v, muted: false })} onDone={() => sfx.win()} />
      </div>
      <button
        aria-pressed={voices}
        onClick={() => {
          const next = !voices;
          set({ voices: next, muted: false });
          if (next) setTimeout(() => sfx.voice(who ?? 'white_collar', 'Hello there!', { short: true }), 40);
          else sfx.tap();
        }}
        className="mt-2.5 flex min-h-[48px] w-full items-center justify-between rounded-[14px] bg-(--field) px-4 py-2.5 text-left text-[16px] font-bold"
      >
        <span>Character voices (blabla)</span>
        <span className="rounded-full px-2.5 py-0.5 text-[12px]" style={{ background: voices ? 'var(--glow)' : 'var(--field-2)', color: voices ? 'var(--on-glow)' : 'var(--soft)' }}>{voices ? 'ON' : 'OFF'}</span>
      </button>
      <Title>Streamer mode</Title>
      <div className="grid gap-2">
        <button
          aria-pressed={streamerMode}
          onClick={() => { sfx.tap(); set({ streamerMode: !streamerMode }); }}
          className="flex min-h-[48px] items-center justify-between rounded-[14px] bg-(--field) px-4 py-2.5 text-left text-[16px] font-bold"
        >
          <span>Chat Poll &amp; big keycaps</span>
          <span className="rounded-full px-2.5 py-0.5 text-[12px]" style={{ background: streamerMode ? 'var(--glow)' : 'var(--field-2)', color: streamerMode ? 'var(--on-glow)' : 'var(--soft)' }}>{streamerMode ? 'ON' : 'OFF'}</span>
        </button>
        {streamerMode && (
          <button
            aria-pressed={pollTimer}
            onClick={() => { sfx.tap(); set({ pollTimer: !pollTimer }); }}
            className="flex min-h-[44px] items-center justify-between rounded-[14px] bg-(--field) px-4 py-2 text-left text-[15px] font-semibold"
          >
            <span>30s Chat Timer bar</span>
            <span className="rounded-full px-2.5 py-0.5 text-[12px]" style={{ background: pollTimer ? 'var(--glow)' : 'var(--field-2)', color: pollTimer ? 'var(--on-glow)' : 'var(--soft)' }}>{pollTimer ? 'ON' : 'OFF'}</span>
          </button>
        )}
      </div>
      <div className="mt-7 grid gap-2.5">
        <button className="btn justify-center !bg-(--field) text-center" onClick={onCodex}>Leaderboard &amp; Lives lived</button>
        <button className="btn justify-center !bg-(--field) text-center" onClick={onHelp}>How to play</button>
        {who && <button className={`btn justify-center text-center ${sure ? "btn-main" : "!bg-(--field)"}`} onClick={() => (sure ? onAgain() : setSure(true))}>{sure ? 'Tap again to give up this life' : 'Start over'}</button>}
      </div>
      <p className="mt-5 text-[14px] leading-snug text-(--soft)">Your game saves itself in this browser. {LEGAL}</p>
    </Drawer>
  );
}
