import { motion } from 'framer-motion';
import { MARKET, quarterLabel } from '../data/market';
import type { CharacterClassId } from '../types/game';
import { Scene } from './Scene';
import { money, WinBar } from './ui';

const AGE: Record<string, string> = {
  classic_2022: 'Masum yıllar', hype_2023: 'Prompt balonu', purple_2024: 'Her yere parıltı',
  agent_2025: 'Ajanlar çağı', slop_ad_2026: 'Slop ve reklam çağı',
};

interface Props { qi: number; classId: CharacterClassId; sanity: number; gpus: number; onNext: () => void }

export function EraNewspaper({ qi, classId, sanity, gpus, onNext }: Props) {
  const m = MARKET[qi];
  const prev = MARKET[qi - 1];
  const rows = [
    { label: 'NVDA', value: `$${m.nvdaPrice.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}`, now: m.nvdaPrice, was: prev?.nvdaPrice },
    { label: 'RTX 4090 (2. el)', value: money(m.gpuPrice), now: m.gpuPrice, was: prev?.gpuPrice },
    { label: 'AI aboneliği', value: m.aiSubCost ? `$${m.aiSubCost}/ay` : 'Bedava', now: m.aiSubCost, was: undefined },
    { label: 'Dolar', value: `${m.usdTry.toLocaleString('tr-TR')} ₺`, now: m.usdTry, was: prev?.usdTry },
  ];
  return (
    <motion.section className="panel overflow-hidden" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
      <WinBar name="bulten.html" />
      <Scene classId={classId} era={m.eraTheme} sanity={sanity} gpus={gpus} className="block h-[clamp(190px,34vw,330px)] w-full" />
      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-3"><span className="tag">{quarterLabel(qi)}</span><span className="dim text-[15px]">{AGE[m.eraTheme]}</span></div>
        <h1 className="mt-3 text-[clamp(1.7rem,4.4vw,2.8rem)]">{m.headline}</h1>
        <p className="mt-3 max-w-[62ch] text-[18px]">{m.subheadline}</p>
        <div className="mt-6 grid gap-6 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-lg">Aaa, bu da olmuştu</h2>
            <ul className="mt-2 grid list-disc gap-2 pl-5">{m.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <dl className="m-0 grid content-start gap-2">
            {rows.map((r) => {
              const pct = r.was ? Math.round((r.now / r.was - 1) * 100) : null;
              return (
                <div key={r.label} className="flex items-baseline justify-between gap-3 border-b pb-2" style={{ borderColor: 'var(--line)' }}>
                  <dt className="dim">{r.label}</dt>
                  <dd className="num m-0 font-bold">{r.value}{pct !== null && <span className="ml-2 text-[14px]" style={{ color: pct >= 0 ? 'var(--good)' : 'var(--bad)' }}>{pct >= 0 ? '+' : ''}{pct}%</span>}</dd>
                </div>
              );
            })}
          </dl>
        </div>
        <button className="btn btn-main mt-7 w-full sm:w-auto" onClick={onNext}>Çeyreğe başla</button>
      </div>
    </motion.section>
  );
}
