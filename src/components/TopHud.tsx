import { Volume2, VolumeX } from 'lucide-react';
import { quarterLabel } from '../data/market';
import type { StatKey } from '../types/game';
import { money, STATS } from './ui';

interface Props {
  qi: number;
  totalQuarters: number;
  className: string;
  stats: Record<StatKey, number>;
  netWorth: number;
  /** Sınıfa özel tehlike sayacı */
  threat?: { label: string; value: number; max: number };
  muted: boolean;
  onToggleSound: () => void;
}

export function TopHud({ qi, totalQuarters, className, stats, netWorth, threat, muted, onToggleSound }: Props) {
  return (
    <header className="sticky top-0 z-20 border-b" style={{ background: 'var(--bg2)', borderColor: 'var(--line)' }}>
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2">
        <div className="mr-auto leading-tight">
          <div className="text-lg font-extrabold">{quarterLabel(qi)}</div>
          <div className="dim text-[13px]">{className}, tur {qi + 1}/{totalQuarters}</div>
        </div>
        <button className="btn order-1 !px-3 md:order-last" onClick={onToggleSound} aria-label={muted ? 'Sesi aç' : 'Sesi kapat'}>
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <div className="order-2 grid w-full grid-cols-5 gap-2 md:order-none md:w-auto md:gap-5">
          {STATS.map(({ key, label, icon: Icon }) => {
            const v = stats[key];
            const low = key === 'cash' ? v < 200 : v < 25 && key !== 'hype' && key !== 'aiSkill';
            return (
              <div key={key} title={label} className="md:w-[104px]">
                <div className="flex items-center gap-1.5 text-[15px] font-bold" style={{ color: low ? 'var(--bad)' : undefined }}>
                  <Icon size={16} aria-hidden="true" className="shrink-0" />
                  <span className={`num ${low ? 'blink' : ''}`}>{key === 'cash' ? money(v) : Math.round(v)}</span>
                </div>
                <div className="dim hidden truncate text-[13px] md:block">{label}</div>
                {key === 'cash'
                  ? <div className="dim num truncate text-[13px]">Σ {money(netWorth)}</div>
                  : <div className="mt-1 h-1.5 overflow-hidden rounded-full" style={{ background: 'var(--line)' }}><div className="h-full transition-[width] duration-500" style={{ width: `${v}%`, background: low ? 'var(--bad)' : 'var(--accent)' }} /></div>}
              </div>
            );
          })}
        </div>
      </div>
      {threat && (
        <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 pb-2 text-[13px]">
          <span className="shrink-0 font-bold">{threat.label}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ background: 'var(--line)' }} role="meter" aria-label={threat.label} aria-valuenow={threat.value} aria-valuemin={0} aria-valuemax={threat.max}>
            <div className="h-full transition-[width] duration-500" style={{ width: `${Math.min(100, (threat.value / threat.max) * 100)}%`, background: threat.value / threat.max > 0.66 ? 'var(--bad)' : 'var(--hot)' }} />
          </div>
          <span className="num dim shrink-0">{Math.round(threat.value)}/{threat.max}</span>
        </div>
      )}
    </header>
  );
}
