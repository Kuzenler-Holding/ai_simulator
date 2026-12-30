/** Balance test with bots: npm run simulate [-- games_per_bot] */
import { eventById } from '../src/data/events';
import { HUSTLES } from '../src/data/hustles';
import { describeLife } from '../src/data/lives';
import { LAST_QI, MARKET } from '../src/data/market';
import * as E from '../src/store/engine';
import type { CharacterClassId, EventChoice, GameState, RouteId } from '../src/types/game';

type Bot = 'random' | 'balanced' | 'trader' | 'slop' | 'cards' | 'craft' | 'ignore';
const WANT: Partial<Record<Bot, RouteId>> = { balanced: 'builder', trader: 'trader', slop: 'hustler', cards: 'trader', craft: 'human', ignore: 'offline' };
const lives = new Set<string>(), names = new Set<string>();
let played = 0;
const N = Number(process.argv[2] ?? 400);

const score = (s: GameState, c: EventChoice, bot: Bot) => {
  const e = c.effects, st = s.stats;
  const need = (v: number, target: number) => (v < target ? 2.2 : 0.7);
  let x = (e.cash ?? 0) / (st.cash < 600 ? 35 : 90)
    + (e.sanity ?? 0) * need(st.sanity, 45) + (e.authenticity ?? 0) * (bot === 'slop' ? (st.authenticity < 22 ? 2.5 : -0.4) : need(st.authenticity, 50))
    + (e.aiSkill ?? 0) * need(st.aiSkill, 45) + (e.hype ?? 0) * 0.6 - (c.radar ?? 0) * 0.9;
  if (c.special === 'QUIT_JOB' || c.special === 'PANIC_SELL') x -= 60;
  if (c.special === 'LOAN_DIP' && bot === 'trader') x += 60;
  if (c.addFlags?.includes('human_craft_pivot') && bot === 'craft') x += 80;
  if (c.special === 'GET_JUNIOR_JOB') x += 25;
  if (c.route === WANT[bot]) x += 14;
  if (bot === 'ignore' && c.route === 'offline') x += 100;
  return x;
};

function play(cls: CharacterClassId, bot: Bot, seed: number) {
  const s = E.startGame(cls, seed * 7919 + 13);
  let words = 0;
  for (let guard = 0; guard < 2000 && s.phase !== 'ENDING' && s.phase !== 'GAME_OVER'; guard++) {
    if (s.phase === 'EVENT_DECK' && !s.resolved) {
      const ev = eventById(s.deck[s.deckPos]);
      const ok = ev.choices.filter((c) => !E.lockReason(s, c));
      const pool = ok.length ? ok : ev.choices;
      const c = bot === 'random' ? pool[Math.floor(E.rand(s) * pool.length)] : [...pool].sort((a, b) => score(s, b, bot) - score(s, a, bot))[0];
      words += [ev.title, ev.description, ...ev.choices.map((x) => x.label + ' ' + (x.subtext ?? '')), c.outcomeText].join(' ').split(/\s+/).length;
      E.choose(s, c.id);
    } else if (s.phase === 'ACTION_MARKET') { act(s, bot); E.endActions(s); }
    else if (s.phase === 'MINIGAME') E.finishMinigame(s, s.pendingMinigame!, { cash: 150, authenticity: 4 }, 'bot');
    else E.advance(s);
  }
  return { s, words };
}

function act(s: GameState, bot: Bot) {
  if (bot === 'ignore') {
    while (s.time > 0) { const t = s.time; E.quickAction(s, s.stats.sanity < 50 ? 'grass' : 'gig'); E.quickAction(s, 'gig'); E.quickAction(s, 'human'); E.quickAction(s, 'grass'); if (t === s.time) break; }
    return;
  }
  if (bot === 'random') {
    const open = E.availableHustles(s).filter((h) => !E.hustleBlock(s, h));
    if (open.length && E.rand(s) < 0.4) E.openHustle(s, open[Math.floor(E.rand(s) * open.length)].id);
    s.hustles.forEach((h) => { if (E.rand(s) < 0.7) E.runHustle(s, h.id); });
    while (s.time > 0) { const t = s.time; E.quickAction(s, E.QUICK_ACTIONS[Math.floor(E.rand(s) * 5)].id); if (t === s.time && E.rand(s) < 0.4) break; }
    if (E.rand(s) < 0.25) E.buyNvda(s, s.stats.cash * 0.4);
    return;
  }
  for (const a of [...s.hustles]) {
    const h = HUSTLES.find((x) => x.id === a.id)!;
    const next = E.saturation(h, s.qi + 1), v = E.exitValue(s, a);
    if ((next < 0.6 && v > 0) || E.hustleNet(s, h, a.startQi) < 80 || s.qi === LAST_QI) E.closeHustle(s, a.id);
  }
  if (s.stats.sanity < 45) E.quickAction(s, 'grass');
  if (s.stats.sanity < 28) E.quickAction(s, 'grass');
  s.hustles.forEach((h) => { if (!s.actions[`run:${h.id}`]) E.runHustle(s, h.id); });
  const cand = E.availableHustles(s).filter((h) => !E.hustleBlock(s, h) && E.saturation(h, s.qi) >= 0.95 && (bot !== 'craft' || s.qi < 13 || h.kind === 'human'))
    .sort((a, b) => E.hustleNet(s, b, s.qi) - E.hustleNet(s, a, s.qi));
  if (cand[0] && s.hustles.length < 2 && E.hustleNet(s, cand[0], s.qi) > cand[0].setupCost * 0.4) E.openHustle(s, cand[0].id);
  if (s.qi >= 1 && s.stats.cash > 500) E.setSub(s, 20);
  if (s.stats.cash > 7000) E.setSub(s, 200);
  if (s.stats.cash < 500) E.quickAction(s, 'gig');
  if (s.stats.aiSkill < 50) E.quickAction(s, 'learn');
  if (s.stats.authenticity < (bot === 'slop' ? 22 : 55)) E.quickAction(s, 'human');
  if (s.stats.hype < 45) E.quickAction(s, 'posting');
  E.quickAction(s, 'gig');
  const reserve = 700 + E.expensesNow(s) * 0.6;
  const spare = s.stats.cash - reserve;
  if (bot === 'trader') { if (s.qi === 15) E.sellNvda(s, 1); else if (s.qi < 15 && spare > 200) E.buyNvda(s, spare); }
  if (bot === 'balanced' && s.qi < 14 && spare > 800) E.buyNvda(s, spare * 0.25);
  if (bot === 'cards') {
    if (MARKET[s.qi].gpuPremium) while (s.gpus > 0) E.sellGpu(s);
    else while (s.stats.cash - reserve > E.gpuBuyPrice(s) && s.gpus < E.TUNING.maxGpus) E.buyGpu(s);
  }
  if (s.qi === LAST_QI) { E.sellNvda(s, 1); while (s.gpus) E.sellGpu(s); }
}

const med = (a: number[]) => a.sort((x, y) => x - y)[Math.floor(a.length / 2)] ?? 0;
for (const cls of ['white_collar', 'student', 'neet', 'bro', 'artist', 'retiree'] as const) for (const bot of ['random', 'balanced', 'trader', 'slop', 'cards', 'craft', 'ignore'] as const) {
  const ends: Record<string, number> = {};
  const nw: number[] = [], qs: number[] = [], w: number[] = [];
  let fired = 0;
  for (let i = 0; i < N; i++) {
    const { s, words } = play(cls, bot, i);
    const life = describeLife(s, E.netWorth(s)); lives.add(life.key); names.add(life.name); played++;
    ends[s.endingId!] = (ends[s.endingId!] ?? 0) + 1;
    if (s.qi === LAST_QI) { nw.push(E.netWorth(s)); w.push(words); } else qs.push(s.qi);
    if (E.hasFlag(s, 'laid_off')) fired++;
  }
  console.log(cls.padEnd(13), bot.padEnd(10), `final %${Math.round((nw.length / N) * 100)}`.padEnd(11), `worth ${Math.round(med(nw))}`.padEnd(14), `died at ${med(qs)}`, cls === 'white_collar' ? `fired %${Math.round((fired / N) * 100)}` : '', `words ${med(w)}`,
    Object.entries(ends).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${Math.round((v / N) * 100)}`).join(' '));
}

console.log(`${lives.size} different lives and ${names.size} names in ${played} games`);
