import { motion } from 'framer-motion';
import { MARKET, quarterLabel } from '../data/market';
import { money } from './ui';

const AGE: Record<string, string> = {
  classic_2022: 'The innocent days', hype_2023: 'The prompt bubble', purple_2024: 'Sparkles on everything',
  agent_2025: 'The age of agents', slop_ad_2026: 'The age of slop and ads',
};

export function EraNewspaper({ qi, onNext }: { qi: number; onNext: () => void }) {
  const m = MARKET[qi];
  const prev = MARKET[qi - 1];
  const rows = [
    { label: 'NVDA', value: `$${m.nvdaPrice.toFixed(2)}`, now: m.nvdaPrice, was: prev?.nvdaPrice },
    { label: 'Used RTX 4090', value: money(m.gpuPrice), now: m.gpuPrice, was: prev?.gpuPrice },
    { label: 'AI plan', value: m.aiSubCost ? `$${m.aiSubCost}/mo` : 'Free', now: 0, was: undefined },
  ];
  return (
    <motion.section className="plate p-6 sm:p-9" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex flex-wrap items-center gap-3"><span className="tag">{quarterLabel(qi)}</span><span className="dim">{AGE[m.eraTheme]}</span></div>
      <h1 className="mt-4 text-[clamp(1.9rem,4.2vw,3.1rem)]">{m.headline}</h1>
      <p className="mt-3 max-w-[60ch] text-[19px]">{m.subheadline}</p>
      <dl className="m-0 mt-6 grid grid-cols-3 gap-4 border-y py-3" style={{ borderColor: 'var(--line)' }}>
        {rows.map((r) => {
          const pct = r.was ? Math.round((r.now / r.was - 1) * 100) : null;
          return <div key={r.label}><dt className="dim text-[15px]">{r.label}</dt><dd className="num display m-0 text-[clamp(1.15rem,2.4vw,1.7rem)]">{r.value} {pct !== null && <span className="text-[15px]" style={{ color: pct >= 0 ? 'var(--good)' : 'var(--bad)' }}>{pct >= 0 ? '+' : ''}{pct}%</span>}</dd></div>;
        })}
      </dl>
      <h2 className="mt-5 text-xl">Oh right, that happened</h2>
      <ul className="mt-2 grid list-none gap-2 p-0">{m.facts.map((f) => <li key={f} className="flex gap-3"><i className="mt-[9px] h-2 w-2 shrink-0 rotate-45" style={{ background: 'var(--hot)' }} />{f}</li>)}</ul>
      <button className="btn btn-main mt-7 w-full sm:w-auto" onClick={onNext} autoFocus>Enter the quarter</button>
    </motion.section>
  );
}
