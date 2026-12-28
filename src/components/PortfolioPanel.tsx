import { MARKET } from '../data/market';
import * as E from '../store/engine';
import type { GameState, SubTier } from '../types/game';
import { Do, Row, type Act } from './HustleMarket';
import { money } from './ui';

/** Your money, as four sentences and one hand-sized line. No trading screen. */
export function PortfolioPanel({ s, act }: { s: GameState; act: Act }) {
  const m = E.market(s), room = E.nvdaRoom(s), value = E.portfolioValue(s), cash = s.stats.cash;
  const rumor = s.feed.find((p) => p.rumor && p.qi === s.qi);
  const plan: [SubTier, string][] = [[0, 'Free'], [20, '$20'], [200, '$200 Pro']];
  return (
    <section>
      <h3 className="mb-3 text-[28px]">Your money</h3>
      <ul>
        <Row title={`${money(cash)} in cash`} note={`Bills this quarter: about ${money(E.expensesNow(s) + E.lifestyle(s) + s.sub * 3)}.${s.salary ? ` Salary: ${money(E.salaryNow(s))}.` : ''}`} />
        {E.unlocked.nvda(s.qi) && (
          <Row title={`Nvidia, $${m.nvdaPrice.toFixed(2)}`} note={value > 0.5 ? `You own ${money(value)}, ${value >= s.nvdaBasis ? 'up' : 'down'} ${money(Math.abs(value - s.nvdaBasis))}.` : 'They make the cards everything runs on. You own none.'}>
            <Do off={cash < 100 || room < 1} onClick={() => act((g) => E.buyNvda(g, 500))}>{room < 1 ? 'Limit reached' : `Buy ${money(Math.min(500, room, Math.max(100, cash)))}`}</Do>
            {value > 0.5 && <Do onClick={() => act((g) => E.sellNvda(g, 0.5), 'cash')}>Sell half</Do>}
            {value > 0.5 && <Do onClick={() => act((g) => E.sellNvda(g, 1), 'cash')}>Sell all</Do>}
          </Row>
        )}
        {E.unlocked.gpu(s.qi) && (
          <Row title={`Graphics cards, ${money(E.gpuBuyPrice(s))} each`} note={<>{s.gpus ? `You have ${s.gpus}. Rent brings ${money(E.gpuRent(s) - E.gpuPower(s))} a quarter.` : 'Rent them out, or wait for a shortage.'}{m.gpuPremium ? ' There is a shortage: buyers pay over the odds.' : ''}</>}>
            <Do off={cash < E.gpuBuyPrice(s) || s.gpus >= E.TUNING.maxGpus} onClick={() => act(E.buyGpu)}>{s.gpus >= E.TUNING.maxGpus ? 'Room is full' : 'Buy one'}</Do>
            {s.gpus > 0 && <Do onClick={() => act(E.sellGpu, 'cash')}>Sell for {money(E.gpuSellPrice(s))}</Do>}
          </Row>
        )}
        {E.unlocked.loan(s.qi) && (
          <Row title="AI subscription, per month" note={s.qi >= 13 && s.sub !== 200 ? 'Free and $20 plans now come with ads.' : 'Better tools, better side income, more AI skill.'}>
            {plan.filter(([t]) => E.subUnlocked(s.qi, t)).map(([t, label]) => <Do key={t} on={s.sub === t} onClick={() => act((g) => E.setSub(g, t))}>{label}</Do>)}
          </Row>
        )}
        {E.unlocked.loan(s.qi) && (
          <Row title={s.debt ? `You owe ${money(s.debt)}` : 'The bank would lend you something'} note={`${s.route === 'trader' ? 5 : 10}% interest every quarter.`}>
            <Do off={s.debt + E.TUNING.loanStep > E.TUNING.loanMax} onClick={() => act(E.borrow)}>Borrow $500</Do>
            {s.debt > 0 && <Do off={cash < 1} onClick={() => act(E.repay)}>Pay back {money(Math.min(500, s.debt))}</Do>}
          </Row>
        )}
      </ul>
      {E.unlocked.nvda(s.qi) && <Sketch qi={s.qi} />}
      {rumor && <p className="mt-6 text-pretty border-t-[1.5px] border-(--ink) pt-3">Overheard: <q>{rumor.content}</q> <b className="font-bold">{rumor.author}</b></p>}
    </section>
  );
}

function Sketch({ qi }: { qi: number }) {
  const p = MARKET.slice(0, qi + 1).map((m) => m.nvdaPrice), hi = Math.max(...p);
  const pts = p.map((v, i) => `${(i / qi) * 292 + 4},${74 - (v / hi) * 66}`);
  return (
    <figure className="m-0 border-t-[1.5px] border-(--ink) pt-3">
      <svg viewBox="0 0 300 80" className="block w-full max-w-[420px]" role="img" aria-label={`Nvidia since late 2022, now $${p[qi].toFixed(2)}`}>
        <polyline points={pts.join(' ')} fill="none" stroke="var(--ink)" strokeWidth="3.500" strokeLinejoin="round" />
        <circle cx={pts[qi].split(',')[0]} cy={pts[qi].split(',')[1]} r="4" fill="var(--ink)" />
      </svg>
      <figcaption className="text-[16px]">Nvidia since the night it all started</figcaption>
    </figure>
  );
}
