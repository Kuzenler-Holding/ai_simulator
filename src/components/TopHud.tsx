import { Radio, Volume2, VolumeX } from 'lucide-react';
import { quarterLabel } from '../data/market';
import type { StatKey } from '../types/game';
import { money, STATS } from './ui';

interface Props {
  qi: number;
  stats: Record<StatKey, number>;
  netWorth: number;
  threat?: { label: string; value: number; max: number };
  muted: boolean;
  onToggleSound: () => void;
  onToggleFeed: () => void;
}

export function TopHud({ qi, stats, netWorth, threat, muted, onToggleSound, onToggleFeed }: Props) {
  return (
    <header className="sticky top-0 z-20 px-3 pt-3 sm:px-5">
      <div className="plate mx-auto max-w-[1500px] !px-4 !py-2 sm:!px-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div className="display mr-auto text-2xl">{quarterLabel(qi)}</div>
          <div className="order-3 grid w-full grid-cols-[1.45fr_1fr_1fr_1fr_1fr] gap-3 sm:gap-5 lg:order-none lg:w-auto lg:grid-cols-[repeat(5,112px)]">
            {STATS.map(({ key, label, icon: Icon }) => {
              const v = stats[key];
              const low = key === 'cash' ? v < 200 : (key === 'sanity' || key === 'authenticity') && v < 25;
              return (
                <div key={key} title={label} style={{ color: low ? 'var(--bad)' : undefined }}>
                  <div className="flex items-center gap-1.5">
                    <Icon size={17} aria-hidden="true" className="shrink-0" style={{ color: low ? 'var(--bad)' : 'var(--accent)' }} />
                    <span className={`num display text-[16px] sm:text-[19px] ${low ? 'blink' : ''}`}>{key === 'cash' ? money(v) : Math.round(v)}</span>
                    <span className="sr-only">{label}</span>
                  </div>
                  {key === 'cash'
                    ? <div className="dim num truncate text-[13px]">net {money(netWorth)}</div>
                    : <div className="mt-1.5 flex gap-[2px]" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} className="h-[6px] flex-1 -skew-x-12 transition-colors duration-500" style={{ background: v >= i * 10 + 5 ? (low ? 'var(--bad)' : 'var(--accent)') : 'color-mix(in srgb, var(--line) 45%, transparent)' }} />)}</div>}
                </div>
              );
            })}
          </div>
          <div className="flex gap-2">
            <button className="btn btn-sm !px-3 xl:hidden" onClick={onToggleFeed} aria-label="Open the feed"><Radio size={18} /></button>
            <button className="btn btn-sm !px-3" onClick={onToggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
          </div>
        </div>
        {threat && (
          <div className="mt-2 flex items-center gap-3 text-[14px]">
            <span className="shrink-0 font-bold">{threat.label}</span>
            <div className="flex flex-1 gap-[3px]" role="meter" aria-label={threat.label} aria-valuenow={threat.value} aria-valuemin={0} aria-valuemax={threat.max}>
              {Array.from({ length: 25 }, (_, i) => { const on = (threat.value / threat.max) * 25 > i; return <i key={i} className="h-2 flex-1 -skew-x-12" style={{ background: on ? (i > 16 ? 'var(--bad)' : 'var(--hot)') : 'color-mix(in srgb, var(--line) 40%, transparent)' }} />; })}
            </div>
            <span className="num dim shrink-0">{Math.round(threat.value)}/{threat.max}</span>
          </div>
        )}
      </div>
    </header>
  );
}
