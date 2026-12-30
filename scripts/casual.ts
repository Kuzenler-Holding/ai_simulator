/**
 * A more human bot: it clicks what it likes.
 *   npx tsx scripts/casual.ts [games per persona] [class,class] [quiet|curve]
 *   SRC=../orig/src npx tsx scripts/casual.ts ...   plays another copy of the engine
 *
 * - One favourite kind of answer per persona; 35% of the answers are noise. No favourite on the card: anything goes.
 * - About 60% of its time is spent sensibly. The rest is a random button, or nothing at all.
 * - It only reacts to sanity and cash once the number on screen is visibly low. It rarely trades.
 */
import type { CharacterClassId, GameState, RouteId } from '../src/types/game';

const SRC = process.env.SRC ?? '../src';
const E: typeof import('../src/store/engine') = await import(`${SRC}/store/engine.ts`);
/** What the next bill holds on top: the January tax, seen from December */
const nextTax = (g: GameState) => { const y = (g as { yearEarned?: number }).yearEarned ?? 0; return (g.qi + 1) % 4 === 1 ? y * ((E.TUNING as { taxRate?: number }).taxRate ?? 0) : 0; };
if (process.env.TUNE) Object.assign(E.TUNING, JSON.parse(process.env.TUNE));
const { eventById }: typeof import('../src/data/events') = await import(`${SRC}/data/events.ts`);
const { hustleById }: typeof import('../src/data/hustles') = await import(`${SRC}/data/hustles.ts`);
const { LAST_QI }: typeof import('../src/data/market') = await import(`${SRC}/data/market.ts`);

export type Persona = RouteId | 'random';
export const PERSONAS: Persona[] = ['builder', 'hustler', 'human', 'trader', 'offline', 'random'];
const NOISE = 0.35, SENSIBLE = 0.6;
const LIKES: Record<Persona, string> = { builder: 'tech', hustler: 'content', human: 'human', trader: 'any', offline: '', random: 'any' };
const HABIT: Record<Persona, string[]> = {
  builder: ['learn', 'gig'], hustler: ['posting', 'gig'], human: ['human', 'grass'], trader: ['gig', 'learn'], offline: ['grass', 'gig'], random: ['gig', 'learn', 'grass', 'human', 'posting'],
};
/** Rings the closest friend, if this copy of the engine has friends */
const visit = (s: GameState) => { const who = E.haveOver && E.callable(s)[0]; if (who) E.haveOver(s, who); };
const TRADES: Record<Persona, number> = { builder: 0.1, hustler: 0.1, human: 0.05, trader: 0.4, offline: 0.03, random: 0.1 };

export function playCasual(cls: CharacterClassId, persona: Persona, seed: number, watch?: (s: GameState) => void) {
  const s = E.startGame(cls, seed * 7919 + 13);
  // The player's own dice, so that a rule change never reshuffles the player
  let r = (seed * 2654435761 + cls.length * 97 + persona.length) | 0;
  const dice = () => { r = (r + 0x6d2b79f5) | 0; let t = r; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const any = <T,>(a: T[]) => a[Math.floor(dice() * a.length)];
  for (let guard = 0; guard < 2000 && s.phase !== 'ENDING' && s.phase !== 'GAME_OVER'; guard++) {
    if (s.phase === 'EVENT_DECK' && !s.resolved) {
      const all = eventById(s.deck[s.deckPos]).choices, open = all.filter((c) => !E.lockReason(s, c)), pool = open.length ? open : all;
      const mine = pool.filter((c) => c.route === persona);
      E.choose(s, (mine.length && dice() > NOISE ? any(mine) : any(pool)).id);
    } else if (s.phase === 'ACTION_MARKET') { act(s, persona, dice, any); E.endActions(s); }
    else if (s.phase === 'MINIGAME') {
      const d = dice();
      const id = s.pendingMinigame!;
      E.finishMinigame(s, id, id === 'vibe_fix' ? (d < 0.3 ? { cash: 700 } : d < 0.7 ? { cash: 200, authenticity: -3 } : { authenticity: -10, sanity: -4 })
        : id === 'ram_haggle' ? (d < 0.35 ? { cash: 550, hype: 3 } : d < 0.75 ? { cash: 260 } : { cash: 90, sanity: -3 })
        : id === 'scam_call' ? (d < 0.45 ? { cash: 280, sanity: 5 } : d < 0.75 ? { cash: 100 } : { cash: -240, sanity: -8 })
        : id === 'prompt_rush' ? (d < 0.3 ? { cash: 550, aiSkill: 8 } : d < 0.7 ? { cash: 220, aiSkill: 3 } : { cash: -120, sanity: -7 })
        : d < 0.2 ? { authenticity: 12, cash: 250 } : d < 0.75 ? { authenticity: 4 } : { authenticity: -7, sanity: -6 }, 'casual');
    } else { if (s.phase === 'QUARTER_SUMMARY') watch?.(s); E.advance(s); }
  }
  return s;
}

function act(s: GameState, p: Persona, dice: () => number, any: <T>(a: T[]) => T) {
  const bills = E.expensesNow(s) + s.sub * 3 - E.salaryNow(s);
  // Money first: a glance, not a plan
  for (const a of [...s.hustles]) {
    const h = hustleById(a.id), sat = E.saturation(h, s.qi), v = E.exitValue(s, a);
    if (h.kind !== 'human' && ((sat < 0.6 && dice() < 0.6) || (v > 0 && E.saturation(h, s.qi + 1) < 1 && dice() < 0.25))) E.closeHustle(s, a.id);
  }
  if (E.unlocked.nvda(s.qi)) {
    if (dice() < TRADES[p] && s.stats.cash > 500 + Math.max(0, bills)) E.buyNvda(s, 500);
    if (s.nvdaShares > 0 && (s.stats.cash < bills || dice() < 0.06)) E.sellNvda(s, dice() < 0.5 ? 1 : 0.5);
    if (!s.sub && dice() < (p === 'builder' || p === 'hustler' ? 0.3 : 0.08) && s.stats.cash > 500) E.setSub(s, 20);
    if (s.qi >= 8 && s.sub === 20 && s.stats.cash > 6000 && dice() < 0.15) E.setSub(s, 200);
    if (s.sub && s.stats.cash < 300) E.setSub(s, 0);
  }
  if (E.unlocked.gpu(s.qi)) {
    if (s.stats.cash > E.gpuBuyPrice(s) * 1.4 && dice() < TRADES[p] * 0.5) E.buyGpu(s);
    if (s.gpus > 0 && (s.stats.cash < bills || dice() < (E.market(s).gpuPremium ? 0.4 : 0.08))) E.sellGpu(s);
  }
  for (let i = 0; i < 12 && s.time > 0; i++) {
    const low = s.stats.sanity < 30, poor = s.stats.cash < bills * 1.2;
    const run = s.hustles.find((h) => !s.actions[`run:${h.id}`] && E.hustleNet(s, hustleById(h.id), h.startQi) > 0);
    const d = dice();
    if (d < SENSIBLE) {
      const t = s.time;
      if (low) { if (dice() < 0.5) visit(s); if (t === s.time) E.quickAction(s, 'grass'); }
      if (t === s.time && run) E.runHustle(s, run.id);
      if (t === s.time && poor) E.quickAction(s, 'gig');
      if (t === s.time && LIKES[p] && s.hustles.length < 2 && s.time >= 2 && dice() < 0.5) {
        const open = E.availableHustles(s).filter((h) => !E.hustleBlock(s, h) && E.saturation(h, s.qi) >= 0.6 && h.setupCost < s.stats.cash * 0.6);
        const liked = open.filter((h) => h.kind === LIKES[p]);
        if (open.length) E.openHustle(s, any(liked.length ? liked : open).id);
      }
      if (t === s.time) E.quickAction(s, any(HABIT[p]));
    } else if (d < SENSIBLE + 0.25) { const n = Math.floor(dice() * (E.QUICK_ACTIONS.length + 1)); if (n < E.QUICK_ACTIONS.length) E.quickAction(s, E.QUICK_ACTIONS[n].id); else visit(s); }
    else s.time -= 1; // looked at the chart instead
  }
  if (s.stats.cash < bills && dice() < 0.5) { E.borrow(s); if (s.stats.cash < bills) E.borrow(s); }
  if (s.debt > 0 && s.stats.cash > bills + 1500 && dice() < 0.5) E.repay(s);
}

const q = (a: number[], p: number) => { const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(b.length * p))] ?? 0; };
const pct = (n: number, of: number) => Math.round((n / Math.max(1, of)) * 100);

if (process.argv[1]?.endsWith('casual.ts')) {
  const N = Number(process.argv[2] ?? 400), classes = (process.argv[3] ?? 'white_collar,student,neet,bro,artist,retiree').split(',') as CharacterClassId[], mode = process.argv[4] ?? '';
  const total: Record<string, number> = {}, routes: Record<string, number> = {}, rrand: Record<string, number> = {}, byEnd: Record<string, Record<string, number>> = {};
  let games = 0, alive = 0, rescued = 0;
  const rows = Array.from({ length: LAST_QI + 1 }, () => ({ san: [] as number[], run: [] as number[], worth: [] as number[], lowS: 0, lowC: 0, n: 0, dead: 0 }));
  for (const cls of classes) for (const p of PERSONAS) {
    const ends: Record<string, number> = {}, lead: Record<string, number> = {}, worth: number[] = [], sanity: number[] = [], closeQ: number[] = [];
    let ok = 0, resc = 0, fired = 0;
    for (let i = 0; i < N; i++) {
      let close = 0;
      const s = playCasual(cls, p, i, (g) => {
        const bills = Math.max(1, E.expensesNow(g) + E.lifestyle(g) + nextTax(g) + g.sub * 3 + Math.round(g.debt * 0.1) - E.salaryNow(g));
        const liquid = g.stats.cash + E.portfolioValue(g) * 0.85 + g.gpus * E.gpuSellPrice(g) * 0.85, runway = g.salary && bills < 50 ? 20 : liquid / Math.max(50, bills);
        if (g.stats.sanity < 25 || runway < 1) close++;
        const row = rows[g.qi]; row.n++; row.san.push(g.stats.sanity); row.run.push(Math.min(20, runway)); row.worth.push(E.netWorth(g));
        if (g.stats.sanity < 25) row.lowS++; if (runway < 1) row.lowC++; if (g.endingId && g.qi < LAST_QI) row.dead++;
      });
      const e = s.endingId!; ends[e] = (ends[e] ?? 0) + 1; closeQ.push(close);
      if ((s as { rescue?: unknown }).rescue) { resc++; }
      if (E.hasFlag(s, 'laid_off')) fired++;
      const done = s.phase === 'ENDING' && e !== 'aegean_tomato';
      if (done) { ok++; worth.push(E.netWorth(s)); sanity.push(s.stats.sanity); const l = s.route ?? 'none'; lead[l] = (lead[l] ?? 0) + 1; (p === 'random' ? rrand : routes)[l] = ((p === 'random' ? rrand : routes)[l] ?? 0) + 1; }
      if (p !== 'random') { total[e] = (total[e] ?? 0) + 1; (byEnd[p] ??= {})[e] = (byEnd[p][e] ?? 0) + 1; }
    }
    if (p !== 'random') { games += N; alive += ok; }
    rescued += resc;
    if (mode !== 'quiet') console.log(cls.padEnd(13), p.padEnd(8), `lives ${String(pct(ok, N)).padStart(3)}%`, `worth ${String(Math.round(q(worth, 0.5))).padStart(6)} (p10 ${Math.round(q(worth, 0.1))}, p90 ${Math.round(q(worth, 0.9))})`, `sanity ${Math.round(q(sanity, 0.5))}`, `close ${q(closeQ, 0.5)}`, resc ? `rescued ${pct(resc, N)}%` : '', cls === 'white_collar' ? `fired ${pct(fired, N)}%` : '',
      '|', Object.entries(ends).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${pct(v, N)}`).join(' '), '| led by', Object.entries(lead).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${pct(v, ok)}`).join(' '));
  }
  const show = (o: Record<string, number>) => { const n = Object.values(o).reduce((a, b) => a + b, 0); return Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${((v / n) * 100).toFixed(1)}%`).join(', '); };
  console.log(`\n${classes} | casual personas: ${pct(alive, games)}% reach the end; rescued ${pct(rescued, games * 1.2)}%`);
  console.log('endings (5 personas):', show(total));
  console.log('route leading at the end, personas:', show(routes), '\nroute leading at the end, random:  ', show(rrand));
  if (mode === 'curve') rows.forEach((r, i) => console.log(`q${String(i).padStart(2)} n ${String(r.n).padStart(5)} sanity p10 ${Math.round(q(r.san, 0.1))} p50 ${Math.round(q(r.san, 0.5))} | runway(q) p10 ${q(r.run, 0.1).toFixed(1)} p50 ${q(r.run, 0.5).toFixed(1)} | sanity<25 ${pct(r.lowS, r.n)}% runway<1 ${pct(r.lowC, r.n)}% | worth p50 ${Math.round(q(r.worth, 0.5))} | died here ${(r.dead / r.n * 100).toFixed(1)}%`));
}
