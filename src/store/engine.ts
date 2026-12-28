import { classById } from '../data/classes';
import { eventById, EVENTS } from '../data/events';
import { HUSTLES, hustleById } from '../data/hustles';
import { LAST_QI, MARKET, quarterIndex } from '../data/market';
import { ROUTE_IDS, ROUTES } from '../data/routes';
import { FEED } from '../data/socialFeed';
import type {
  ActiveHustle, CharacterClassId, EventChoice, GameState, Hustle, MiniGameId, QuarterSummary, RouteId, StatDelta, StatKey, SubTier,
} from '../types/game';

/**
 * Every rule of the game. Functions mutate the state they are given: gameStore.ts calls them on a
 * copy, and scripts/simulate.ts plays the same engine with bots.
 */

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));

export const TUNING = {
  skillDecay: 0.72, // 28% of what you know rots every Q1
  tradeFee: 0.02,
  gpuSpread: 0.1,
  loanStep: 500,
  loanMax: 3000,
  loanInterest: 0.1,
  fireSale: 0.85,
  baseSanityDrain: [2, 3, 3, 4, 4, 3], // 2022 .. 2027
  exposedAt: 20,
  /** What a new account may put into one stock per quarter, and how many cards fit in the room */
  nvdaPerQuarter: 1000,
  maxGpus: 6,
  /** Life gets more expensive once there is money: share of everything above the threshold, per quarter */
  lifestyle: { above: 5000, rate: 0.06 },
  hustleIncome: 0.8,
  hustleDrain: 0.65,
  /** Card effects are written as jokes first; these keep big paydays and bad moods in proportion */
  cardCash: { above: 300, share: 0.55 },
  cardStress: 0.7,
  cardsPerQuarter: 4,
  /** 2023 Q4: from here the leading storyline deals its own cards and perk */
  routeStart: 4,
};

export function initialState(): GameState {
  return {
    phase: 'CLASS_SELECT', classId: null, qi: 0,
    stats: { cash: 0, sanity: 70, authenticity: 60, aiSkill: 20, hype: 20 },
    flags: [], origins: {}, routePoints: { builder: 0, hustler: 0, human: 0, trader: 0, offline: 0 }, route: null, trail: [], deck: [], deckPos: 0, resolved: null, seen: [],
    nvdaShares: 0, nvdaBasis: 0, gpus: 0, gpuBasis: 0, gpusSold: 0, gpuProfit: 0, stockProfit: 0,
    sub: 0, hustles: [], exits: 0, debt: 0, time: 0, salary: 0, radar: 0, familyPressure: 0, ultimatums: 0,
    earnedThisQuarter: 0, actions: {}, pendingMinigame: null, minigameResults: {}, summary: null,
    feed: [], history: [], decisions: [], scandals: 0, endingId: null, rng: 1,
  };
}

/** Randomness lives in the state, so reloading the page never rerolls a result. */
export function rand(s: GameState): number {
  s.rng = (s.rng + 0x6d2b79f5) | 0;
  let t = s.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const market = (s: GameState) => MARKET[s.qi];
export const hasFlag = (s: GameState, f: string) => s.flags.includes(f);
const addFlag = (s: GameState, f: string) => { if (!hasFlag(s, f)) s.flags.push(f); };
/** Systems arrive one at a time so the first quarters stay simple. */
export const unlocked = { nvda: (qi: number) => qi >= 1, loan: (qi: number) => qi >= 1, gpu: (qi: number) => qi >= 3 };
export const gpuSellPrice = (s: GameState) => Math.round(market(s).gpuPrice * (1 - TUNING.gpuSpread) * (market(s).gpuPremium ?? 1));
export const gpuBuyPrice = (s: GameState) => market(s).gpuPrice;
export const portfolioValue = (s: GameState) => s.nvdaShares * market(s).nvdaPrice;
export const netWorth = (s: GameState) => s.stats.cash + portfolioValue(s) + s.gpus * gpuSellPrice(s) - s.debt;

/** The effects of a choice as they actually land. */
export function landed(d: StatDelta): StatDelta {
  const { above, share } = TUNING.cardCash;
  const out = { ...d };
  if (d.cash && d.cash > above) out.cash = Math.round((above + (d.cash - above) * share) / 10) * 10;
  if (d.sanity && d.sanity < 0) out.sanity = Math.round(d.sanity * TUNING.cardStress);
  return out;
}

function applyDelta(s: GameState, d: StatDelta) {
  (Object.keys(d) as StatKey[]).forEach((k) => {
    const v = d[k] ?? 0;
    s.stats[k] = k === 'cash' ? s.stats.cash + v : clamp(s.stats[k] + v);
  });
}

// ------------------------------------------------------------------ setup
export function startGame(classId: CharacterClassId, seed: number): GameState {
  const c = classById(classId);
  const s = initialState();
  s.classId = classId;
  s.stats = { ...c.start };
  s.salary = c.salary;
  s.radar = classId === 'white_collar' ? 15 : 0;
  s.rng = seed | 0;
  beginQuarter(s);
  return s;
}

function beginQuarter(s: GameState) {
  const m = market(s);
  s.phase = 'QUARTER_INTRO';
  s.resolved = null;
  s.summary = null;
  s.actions = {};
  s.earnedThisQuarter = 0;
  s.pendingMinigame = null;
  s.time = classById(s.classId!).time + (hasFlag(s, 'laid_off') ? 2 : 0) + (s.classId === 'student' && hasFlag(s, 'graduated') && !hasFlag(s, 'junior_job') ? 1 : 0);
  if (s.qi >= TUNING.routeStart) s.route = leadingRoute(s);
  if (m.quarter === 1 && s.qi > 0) s.stats.aiSkill = Math.round(s.stats.aiSkill * TUNING.skillDecay);
  s.feed = [...FEED[s.qi].map((p) => ({ ...p, qi: s.qi })), ...s.feed].slice(0, 24);
  s.deck = buildDeck(s);
  s.deckPos = 0;
}

/** Recent decisions weigh more, and the current route wins ties, so the line bends but does not flicker. */
export function leadingRoute(s: GameState): RouteId | null {
  const best = ROUTE_IDS.reduce((a, b) => (s.routePoints[b] > s.routePoints[a] ? b : a));
  if (s.routePoints[best] === 0) return null;
  return s.route && s.routePoints[s.route] >= s.routePoints[best] - 1 ? s.route : best;
}

export function buildDeck(s: GameState): string[] {
  const m = market(s);
  const open = EVENTS.filter((e) =>
    !s.seen.includes(e.id)
    && (!e.classes || e.classes.includes(s.classId!))
    && (!e.requiredFlag || hasFlag(s, e.requiredFlag))
    && (!e.excludedFlag || !hasFlag(s, e.excludedFlag))
    && (!e.route || e.route === s.route)
    && s.qi >= (e.from ?? 0));
  const now = open.filter((e) => e.year === m.year && e.quarter === m.quarter);
  const undated = open.filter((e) => e.year === 0);
  const shuffled = <T,>(a: T[]) => a.map((v) => [rand(s), v] as const).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const echoes = shuffled(undated.filter((e) => e.requiredFlag));
  const life = shuffled(undated.filter((e) => !e.requiredFlag));
  const news = shuffled(now.filter((e) => !e.must && !e.classes && !e.route));
  // Your storyline and your past come first, then the class, then the news everybody gets
  const ranked = [
    ...now.filter((e) => e.must),
    ...now.filter((e) => e.route && !e.must).slice(0, 1),
    ...echoes.slice(0, 1),
    ...shuffled(now.filter((e) => !e.must && e.classes)).slice(0, 1),
    ...(rand(s) < 0.25 ? life.slice(0, 1) : []),
    ...news, ...echoes.slice(1), ...life,
  ];
  const deck = [...new Set(ranked)].slice(0, TUNING.cardsPerQuarter);
  // A must card opens the quarter, the storyline card closes it
  const weight = (e: (typeof deck)[number]) => (e.route ? 2 : e.must ? 0 : 1);
  return deck.sort((a, b) => weight(a) - weight(b)).map((e) => e.id);
}

/** The earlier decision that put this card in the deck, if there was one. */
export function becauseOf(s: GameState, eventId: string): string | null {
  const f = eventById(eventId).requiredFlag;
  const o = f ? s.origins[f] : undefined;
  if (!o) return null;
  const at = MARKET[o.qi];
  return `${at.year} Q${at.quarter}, you chose: "${o.label}"`;
}

// ------------------------------------------------------------------ decision cards
export const STAT_NAME: Record<StatKey, string> = { cash: 'Cash', sanity: 'Sanity', authenticity: 'Authenticity', aiSkill: 'AI skill', hype: 'Hype' };

export function lockReason(s: GameState, c: EventChoice): string | null {
  const { requiredFlag, ...req } = c.requirements ?? {};
  if (requiredFlag && !hasFlag(s, requiredFlag)) return 'You would have needed to do something about this earlier';
  for (const k of Object.keys(req) as StatKey[]) if (s.stats[k] < req[k]!) return `Needs ${STAT_NAME[k]} ${req[k]}`;
  const cost = c.effects.cash ?? 0;
  if (cost < 0 && s.stats.cash + cost < 0) return `Costs $${-cost}, more than you have`;
  return null;
}

export function choose(s: GameState, choiceId: string) {
  const event = eventById(s.deck[s.deckPos]);
  const c = event.choices.find((x) => x.id === choiceId)!;
  const before = { ...s.stats };
  const notes: string[] = [];
  const effects = landed(c.effects);
  applyDelta(s, effects);
  c.addFlags?.forEach((f) => { addFlag(s, f); s.origins[f] = { qi: s.qi, label: c.label }; });
  if (c.route) s.routePoints[c.route] += 1;
  if (c.removeFlags) s.flags = s.flags.filter((f) => !c.removeFlags!.includes(f));
  if (c.radar && s.classId === 'white_collar' && !hasFlag(s, 'laid_off')) {
    s.radar = clamp(s.radar + c.radar);
    notes.push(c.radar > 0 ? 'The Optimization Radar moves closer.' : 'The Optimization Radar looks elsewhere.');
  }
  runSpecial(s, c, notes);
  if ((effects.cash ?? 0) > 0) s.earnedThisQuarter += effects.cash!;
  if (c.socialPostTrigger) s.feed.unshift({ ...c.socialPostTrigger, mine: true, qi: s.qi });
  const applied: StatDelta = {};
  (Object.keys(before) as StatKey[]).forEach((k) => { const d = s.stats[k] - before[k]; if (Math.round(d)) applied[k] = d; });
  s.seen.push(event.id);
  const weight = Math.round((Object.keys(applied) as StatKey[]).reduce((n, k) => n + Math.abs(applied[k]!) / (k === 'cash' ? 60 : 1), 0));
  s.decisions.push({ qi: s.qi, title: event.title, label: c.label, weight });
  s.resolved = { choiceId, applied, notes };
  checkSanity(s);
}

function runSpecial(s: GameState, c: EventChoice, notes: string[]) {
  const m = market(s);
  switch (c.special) {
    case 'PANIC_SELL':
      if (s.nvdaShares > 0) {
        const got = s.nvdaShares * m.nvdaPrice * 0.88;
        s.stockProfit += got - s.nvdaBasis;
        s.stats.cash += got;
        s.nvdaShares = 0;
        s.nvdaBasis = 0;
        notes.push('All your NVDA was sold.');
      } else notes.push('You owned no shares. You panicked anyway.');
      break;
    case 'LOAN_DIP': {
      const own = Math.min(1000, Math.max(0, s.stats.cash - 200));
      s.stats.cash -= own;
      s.debt += 1000 - own;
      s.nvdaShares += 1000 / m.nvdaPrice;
      s.nvdaBasis += 1000;
      notes.push(`You bought ${(1000 / m.nvdaPrice).toFixed(1)} NVDA shares.${own < 1000 ? ` Your debt grew by $${Math.round(1000 - own)}.` : ''}`);
      break;
    }
    case 'VIBE_MINIGAME': s.pendingMinigame = 'vibe_fix'; break;
    case 'GET_JUNIOR_JOB':
      s.salary = 1050;
      addFlag(s, 'junior_job');
      notes.push('Junior salary: $1,050 a quarter.');
      break;
    case 'QUIT_JOB':
      s.salary = 0;
      s.radar = 0;
      addFlag(s, 'laid_off');
      notes.push('No more salary, but 2 extra time every quarter.');
      break;
    case 'GAIN_GPU':
      s.gpus += 1;
      s.gpuBasis += -(c.effects.cash ?? 0);
      notes.push('One graphics card joins your desk.');
      break;
  }
  if (eventById(s.deck[s.deckPos]).id === 'q6_graduation') {
    addFlag(s, 'graduated');
    if (c.special !== 'GET_JUNIOR_JOB') s.salary = 0;
  }
}

export function nextCard(s: GameState) {
  s.resolved = null;
  if (s.deckPos + 1 < s.deck.length) s.deckPos += 1;
  else s.phase = 'ACTION_MARKET';
}

// ------------------------------------------------------------------ side hustles
export const hustleAge = (h: Hustle, qi: number) => qi - quarterIndex(h.unlockYear, h.unlockQuarter);

/** 1 is a fresh market. Past peakQuarters it melts by slopPenaltyRate every quarter. */
export function saturation(h: Hustle, qi: number): number {
  const age = hustleAge(h, qi);
  if (h.kind === 'human') return 1;
  if (age < h.peakQuarters) return age === 0 ? 1.25 : 1;
  return Math.max(0.08, 1 - h.slopPenaltyRate * (age - h.peakQuarters + 1));
}

export function hustleGross(s: GameState, h: Hustle, startQi: number): number {
  const { aiSkill, hype, authenticity } = s.stats;
  if (h.kind === 'human') {
    const age = s.qi - startQi;
    return h.baseIncome * (0.5 + authenticity / 100) * (1 + 0.25 * age) * (0.8 + hype / 250) * (hasFlag(s, 'human_craft_pivot') ? 1.35 : 1);
  }
  const sub = s.sub === 200 ? 1.3 : s.sub === 20 ? 1.12 : 1;
  const guru = h.id === 'prompt_ebook' && hasFlag(s, 'prompt_guru') ? 1.3 : 1;
  const vibe = h.id === 'vibe_saas' && (hasFlag(s, 'real_coder') || hasFlag(s, 'vibe_native')) ? 1.2 : 1;
  const perk = s.route === 'builder' && h.kind === 'tech' ? 1.2 : s.route === 'hustler' && h.kind === 'content' ? 1.25 : 1;
  return TUNING.hustleIncome * perk * h.baseIncome * saturation(h, s.qi) * (0.55 + aiSkill / 130) * (0.75 + hype / 150) * sub * guru * vibe;
}

export const hustleNet = (s: GameState, h: Hustle, startQi: number) => Math.round(hustleGross(s, h, startQi) - h.monthlyUpkeep * 3);
/** What a buyer pays. Only worth something while the market is still fresh. */
export const exitValue = (s: GameState, a: ActiveHustle) => {
  const h = hustleById(a.id);
  const sat = h.kind === 'human' ? 1 : saturation(h, s.qi);
  if (s.qi === a.startQi) return 0;
  return sat >= 0.6 ? Math.round(Math.max(0, hustleNet(s, h, a.startQi)) * 1.6) : 0;
};
export const availableHustles = (s: GameState) => HUSTLES.filter((h) => hustleAge(h, s.qi) >= 0 && !(h.id === 'homework_bureau' && s.qi > 8));

export function hustleBlock(s: GameState, h: Hustle): string | null {
  if (s.hustles.some((a) => a.id === h.id)) return 'Already running';
  if (h.requirements) for (const k of Object.keys(h.requirements) as StatKey[]) if (s.stats[k] < h.requirements[k]!) return `Needs ${STAT_NAME[k]} ${h.requirements[k]}`;
  if (s.stats.cash < h.setupCost) return 'Not enough cash to start';
  if (s.time < 2) return 'Takes 2 time';
  return null;
}

export function openHustle(s: GameState, id: string) {
  const h = hustleById(id);
  if (hustleBlock(s, h)) return;
  s.stats.cash -= h.setupCost;
  s.time -= 2;
  s.hustles.push({ id, startQi: s.qi, earned: 0, lastNet: 0 });
  // Setting it up already counts as working on it this quarter
  s.actions[`run:${id}`] = 1;
}

export function runHustle(s: GameState, id: string) {
  if (s.actions[`run:${id}`]) { delete s.actions[`run:${id}`]; s.time += 1; return; }
  if (s.time < 1) return;
  s.time -= 1;
  s.actions[`run:${id}`] = 1;
}

export function closeHustle(s: GameState, id: string) {
  const a = s.hustles.find((x) => x.id === id);
  if (!a) return;
  const v = exitValue(s, a);
  s.stats.cash += v;
  s.earnedThisQuarter += v;
  if (v > 0) { s.exits += 1; if (v >= 1500) addFlag(s, 'clean_exit'); }
  s.hustles = s.hustles.filter((x) => x.id !== id);
  delete s.actions[`run:${id}`];
}

// ------------------------------------------------------------------ actions that cost time
export interface QuickAction { id: string; label: string; hint: string; max: number; effect: (s: GameState) => StatDelta }
export const QUICK_ACTIONS: QuickAction[] = [
  { id: 'learn', label: 'Learn the new model', hint: 'More AI skill, slightly less you', max: 2, effect: (s) => ({ aiSkill: s.classId === 'student' ? 11 : 8, sanity: -3 }) },
  { id: 'grass', label: 'Touch grass', hint: 'A walk without your phone restores sanity', max: 2, effect: () => ({ sanity: 11, hype: -2 }) },
  { id: 'human', label: 'Write something yourself', hint: 'Slow and boring, and people can tell it was you', max: 1, effect: () => ({ authenticity: 7, sanity: -1 }) },
  { id: 'posting', label: 'Post to the feed', hint: 'More hype, mild shame', max: 1, effect: (s) => ({ hype: s.classId === 'neet' ? 13 : 10, authenticity: -2, sanity: -2 }) },
  { id: 'gig', label: 'Take a one-off gig', hint: 'Quick cash, better with AI skill', max: 2, effect: (s) => ({ cash: Math.round((90 + (s.route === 'offline' ? Math.max(s.stats.authenticity, s.stats.aiSkill) : s.stats.aiSkill) * 4) * (1 + s.qi * 0.03)), sanity: s.route === 'offline' ? -3 : -5 }) },
];

export function quickAction(s: GameState, id: string) {
  const a = QUICK_ACTIONS.find((x) => x.id === id)!;
  if (s.time < 1 || (s.actions[id] ?? 0) >= a.max) return;
  const d = a.effect(s);
  s.time -= 1;
  s.actions[id] = (s.actions[id] ?? 0) + 1;
  applyDelta(s, d);
  if ((d.cash ?? 0) > 0) s.earnedThisQuarter += d.cash!;
  checkSanity(s);
}

// ------------------------------------------------------------------ stocks, cards, loans, subscriptions
const tradeFee = (s: GameState) => (s.route === 'trader' ? 0 : TUNING.tradeFee);
export const nvdaRoom = (s: GameState) => TUNING.nvdaPerQuarter - (s.actions.nvda ?? 0);
export function buyNvda(s: GameState, dollars: number) {
  const spend = Math.min(dollars, s.stats.cash, nvdaRoom(s));
  if (spend < 1) return;
  s.stats.cash -= spend;
  s.nvdaShares += (spend * (1 - tradeFee(s))) / market(s).nvdaPrice;
  s.nvdaBasis += spend;
  s.actions.nvda = (s.actions.nvda ?? 0) + spend;
}
export function sellNvda(s: GameState, fraction: number) {
  if (s.nvdaShares <= 0) return;
  const shares = s.nvdaShares * fraction;
  const basis = s.nvdaBasis * fraction;
  const got = shares * market(s).nvdaPrice * (1 - tradeFee(s));
  s.stats.cash += got;
  s.stockProfit += got - basis;
  if (got > basis) s.earnedThisQuarter += got - basis;
  s.nvdaShares = fraction >= 1 ? 0 : s.nvdaShares - shares;
  s.nvdaBasis = fraction >= 1 ? 0 : s.nvdaBasis - basis;
}
export function buyGpu(s: GameState) {
  const p = gpuBuyPrice(s);
  if (s.stats.cash < p || s.gpus >= TUNING.maxGpus) return;
  s.stats.cash -= p;
  s.gpus += 1;
  s.gpuBasis += p;
}
export function sellGpu(s: GameState) {
  if (s.gpus < 1) return;
  const got = gpuSellPrice(s);
  const basis = s.gpuBasis / s.gpus;
  s.stats.cash += got;
  s.gpuProfit += got - basis;
  if (got > basis) s.earnedThisQuarter += got - basis;
  s.gpus -= 1;
  s.gpusSold += 1;
  s.gpuBasis -= basis;
  if (market(s).gpuPremium) s.stats.authenticity = clamp(s.stats.authenticity - 1);
}
export const subUnlocked = (qi: number, tier: SubTier) => tier === 0 || (tier === 20 ? qi >= 1 : qi >= 8);
export function setSub(s: GameState, tier: SubTier) { if (subUnlocked(s.qi, tier)) s.sub = tier; }
export function borrow(s: GameState) {
  if (s.debt + TUNING.loanStep > TUNING.loanMax) return;
  s.debt += TUNING.loanStep;
  s.stats.cash += TUNING.loanStep;
}
export function repay(s: GameState) {
  const pay = Math.min(TUNING.loanStep, s.debt, s.stats.cash);
  if (pay <= 0) return;
  s.debt -= pay;
  s.stats.cash -= pay;
}

export const expensesNow = (s: GameState) => {
  const c = classById(s.classId!);
  let e = c.expenses * 1.02 ** s.qi;
  if (s.classId === 'student' && hasFlag(s, 'graduated')) e += 330;
  if (s.classId === 'white_collar' && hasFlag(s, 'laid_off')) e *= 0.62;
  return Math.round(e + s.ultimatums * 200);
};
export const lifestyle = (s: GameState) => Math.round(Math.max(0, netWorth(s) - TUNING.lifestyle.above) * TUNING.lifestyle.rate);
export const salaryNow = (s: GameState) => Math.round(s.salary * 1.02 ** s.qi);
export const gpuRent = (s: GameState) => Math.round(s.gpus * (hasFlag(s, 'local_llm_nerd') ? 150 : 115));
export const gpuPower = (s: GameState) => s.gpus * (s.classId === 'neet' ? 65 : 55);

// ------------------------------------------------------------------ end of quarter
export function endActions(s: GameState) {
  if (s.qi === 3) s.pendingMinigame = 'detector';
  if (s.qi === 11) s.pendingMinigame = 'real_or_slop';
  if (s.qi === 14 && s.hustles.some((h) => h.id === 'vibe_saas')) s.pendingMinigame = 'vibe_fix';
  if (s.pendingMinigame) s.phase = 'MINIGAME';
  else settleQuarter(s);
}

export function finishMinigame(s: GameState, id: MiniGameId, reward: StatDelta, result: string) {
  applyDelta(s, reward);
  if ((reward.cash ?? 0) > 0) s.earnedThisQuarter += reward.cash!;
  s.minigameResults[id] = result;
  s.pendingMinigame = null;
  settleQuarter(s);
}

export function settleQuarter(s: GameState) {
  const m = market(s);
  const before = { ...s.stats };
  const sum: QuarterSummary = { lines: [], alerts: [], before, after: before };
  const line = (label: string, amount: number, note?: string) => {
    s.stats.cash += amount;
    sum.lines.push({ label, amount: Math.round(amount), note, tone: amount > 0 ? 'good' : amount < 0 ? 'bad' : 'neutral' });
  };

  if (s.salary > 0) line(s.classId === 'student' && !hasFlag(s, 'junior_job') ? 'Family money' : 'Salary', salaryNow(s));
  if (hasFlag(s, 'exposed') && s.stats.authenticity < TUNING.exposedAt) sum.lines.push({ label: 'Your reputation', note: 'Side hustles earn 35% less until authenticity is back above 20', tone: 'bad' });

  // Side hustles
  let slopDrain = 0;
  for (const a of s.hustles) {
    const h = hustleById(a.id);
    const ran = !!s.actions[`run:${a.id}`];
    const sat = saturation(h, s.qi);
    let gross = hustleGross(s, h, a.startQi) * (ran ? 1 : 0.35);
    if (hasFlag(s, 'exposed') && s.stats.authenticity < TUNING.exposedAt && h.kind !== 'human') gross *= 0.65;
    const net = Math.round(gross - h.monthlyUpkeep * 3);
    line(h.name, net, !ran ? 'You left it alone' : sat < 0.6 ? 'Market full of slop' : sat > 1 ? 'Early bird bonus' : undefined);
    a.earned += net;
    a.lastNet = net;
    s.earnedThisQuarter += Math.max(0, net);
    slopDrain += h.sanityDrainPerQuarter * TUNING.hustleDrain * (ran ? 1 : 0.4);
    if (h.kind !== 'human' && sat < 0.6) {
      s.stats.hype = clamp(s.stats.hype - 5);
      if (sat + h.slopPenaltyRate >= 0.6) sum.alerts.push({ title: 'The market is full of slop', text: `Everybody does ${h.name} now. Income is falling fast and hype is following it down.`, tone: 'bad' });
    }
    if (h.kind === 'human') s.stats.authenticity = clamp(s.stats.authenticity + 5);
    if (h.authenticityRisk && rand(s) * 100 < h.authenticityRisk * (ran ? 1 : 0.5) * (s.route === 'hustler' ? 1.3 : 1)) {
      s.stats.authenticity = clamp(s.stats.authenticity - 10);
      s.stats.hype = clamp(s.stats.hype - 5);
      sum.alerts.push({ title: '"This is AI"', text: `Someone called out ${h.name}. The comment got more likes than you ever have. Authenticity −10.`, tone: 'bad' });
    }
  }
  if (s.gpus > 0) line(`Renting out ${s.gpus} graphics card${s.gpus > 1 ? 's' : ''}`, gpuRent(s) - gpuPower(s), 'After electricity');
  line(s.classId === 'neet' ? 'House money, internet, energy drinks' : 'Rent, bills, groceries', -expensesNow(s));
  const extra = lifestyle(s);
  if (extra > 0) line('Lifestyle', -extra, 'You used to be fine without this');
  if (s.sub) line(`AI subscription ($${s.sub}/month)`, -s.sub * 3);
  if (s.debt > 0) line('Loan interest', -Math.round(s.debt * TUNING.loanInterest * (s.route === 'trader' ? 0.5 : 1)));

  // Everyday wear
  let drain = TUNING.baseSanityDrain[m.year - 2022] + slopDrain;
  const heavy = portfolioValue(s) / Math.max(1, s.stats.cash + portfolioValue(s)) > 0.6 && portfolioValue(s) > 1500;
  if (heavy) { drain += 3; sum.lines.push({ label: 'Checking the chart', note: 'Most of your money is in one stock: sanity −3', tone: 'bad' }); }
  if (m.year === 2026 && s.sub !== 200) { drain += 3; sum.lines.push({ label: 'Ads everywhere', note: 'No ad-free plan: sanity −3', tone: 'bad' }); }
  if (hasFlag(s, 'real_cat')) { drain -= 3; sum.lines.push({ label: 'Render slept on your lap', note: 'Cat: sanity +3', tone: 'good' }); }
  if (s.route === 'offline') drain -= 3;
  if (s.route === 'human') { drain -= 2; s.stats.authenticity = clamp(s.stats.authenticity + 2); }
  s.stats.sanity = clamp(s.stats.sanity - drain);
  s.stats.aiSkill = clamp(s.stats.aiSkill + (s.sub === 200 ? 6 : s.sub === 20 ? 3 : 0));
  s.stats.hype = clamp(s.stats.hype - 3);

  if (s.stats.hype >= 75 && s.stats.authenticity < 50 && rand(s) < 0.45) {
    s.stats.hype = clamp(s.stats.hype - 25);
    s.stats.sanity = clamp(s.stats.sanity - 10);
    sum.alerts.push({ title: 'Main character of the day', text: 'You were very visible and not very believable. They quoted your posts one by one, going back three years.', tone: 'bad' });
  }
  if (s.stats.authenticity < TUNING.exposedAt && !hasFlag(s, 'exposed')) {
    addFlag(s, 'exposed');
    s.scandals += 1;
    s.stats.hype = clamp(s.stats.hype - 15);
    sum.alerts.push({ title: 'Branded: "This was written by AI"', text: 'It is now the first thing people say when your name comes up. Until authenticity is back above 20, side hustles earn less.', tone: 'bad' });
  }

  classPressure(s, sum);
  bendTimeline(s, sum);

  // Before bankruptcy, everything you own is sold in a hurry
  if (s.stats.cash < 0 && (s.nvdaShares > 0 || s.gpus > 0)) {
    let got = 0;
    if (s.nvdaShares > 0) { got += portfolioValue(s) * TUNING.fireSale; s.nvdaShares = 0; s.nvdaBasis = 0; }
    while (s.gpus > 0 && s.stats.cash + got < 0) { got += market(s).gpuPrice * (1 - TUNING.gpuSpread) * TUNING.fireSale; s.gpuBasis -= s.gpuBasis / s.gpus; s.gpus -= 1; }
    line('Fire sale', got, 'You ran out of cash and sold what you had, cheap');
  }
  sum.after = { ...s.stats };
  s.summary = sum;
  s.history.push({ qi: s.qi, netWorth: Math.round(netWorth(s)), stats: { ...s.stats } });
  s.phase = 'QUARTER_SUMMARY';
  if (s.stats.cash < 0) lose(s, `bankrupt_${s.classId}`);
  else if (s.ultimatums >= 2) lose(s, 'family_eviction');
  else checkSanity(s);
}

function bendTimeline(s: GameState, sum: QuarterSummary) {
  const lead = leadingRoute(s);
  s.trail.push(s.qi + 1 >= TUNING.routeStart ? lead : null);
  if (s.qi + 1 >= TUNING.routeStart && lead && lead !== s.route) {
    const r = ROUTES[lead];
    sum.alerts.push({ title: s.route ? `Your line bends: ${r.name}` : `Your line is set: ${r.name}`, text: `${r.line} ${r.perk}. Other cards will find you now.`, tone: 'good' });
  }
}

const RADAR_WAVE = [4, 7, 8, 9, 13, 14, 12, 12, 13, 15, 16, 16, 20, 21, 18, 18, 20, 0];
export const radarDelta = (s: GameState) =>
  Math.round(RADAR_WAVE[s.qi] - s.stats.aiSkill / 9 - s.stats.hype / 25 - (s.stats.authenticity >= 60 ? 3 : 0) + s.hustles.length * 2);

function classPressure(s: GameState, sum: QuarterSummary) {
  if (s.classId === 'white_collar' && !hasFlag(s, 'laid_off')) {
    s.radar = clamp(s.radar + radarDelta(s));
    if (s.radar >= 100) {
      const pack = salaryNow(s) * 2;
      s.stats.cash += pack;
      s.salary = 0;
      s.radar = 0;
      addFlag(s, 'laid_off');
      s.stats.sanity = clamp(s.stats.sanity - 15);
      sum.lines.push({ label: 'Severance', amount: pack, tone: 'good' });
      sum.alerts.push({ title: 'You have been optimized', text: 'The meeting was called "Quick sync" and lasted six minutes. No more salary. You now have 2 extra time every quarter, and a cardboard box.', tone: 'bad' });
    } else if (s.radar >= 70) sum.alerts.push({ title: 'HR avoids eye contact', text: `Optimization Radar: ${Math.round(s.radar)} of 100. AI skill, authenticity and the right decisions push it back.`, tone: 'bad' });
  }
  if (s.classId === 'neet') {
    if (s.earnedThisQuarter >= 200) s.familyPressure = 0;
    else s.familyPressure += 1;
    if (s.familyPressure >= 3) {
      s.familyPressure = 0;
      s.ultimatums += 1;
      s.stats.sanity = clamp(s.stats.sanity - 18);
      if (s.ultimatums < 2) sum.alerts.push({ title: 'Dad turned the TV off', text: 'Three quarters without real income. Your share of the house money goes up by $200 a quarter. There will not be a third talk.', tone: 'bad' });
    } else if (s.familyPressure > 0) sum.alerts.push({ title: 'A sigh from the living room', text: `You made less than $200 this quarter. ${3 - s.familyPressure} more like it and there will be a talk.`, tone: 'bad' });
  }
}

function lose(s: GameState, id: string) { s.endingId = id; }
function checkSanity(s: GameState) { if (s.stats.sanity <= 0) s.endingId = 'aegean_tomato'; }

/** Moves on once the player has read the current screen, or ends the run. */
export function advance(s: GameState) {
  if (s.endingId) {
    s.phase = s.endingId.startsWith('bankrupt') || s.endingId === 'family_eviction' ? 'GAME_OVER' : 'ENDING';
    return;
  }
  if (s.phase === 'QUARTER_INTRO') s.phase = 'EVENT_DECK';
  else if (s.phase === 'EVENT_DECK') nextCard(s);
  else if (s.phase === 'QUARTER_SUMMARY') {
    if (s.qi >= LAST_QI) { s.endingId = pickEnding(s); s.phase = 'ENDING'; }
    else { s.qi += 1; beginQuarter(s); }
  }
}

export const ENDING_RULES = { silicon: 50000, slop: 12000, slopAuth: 30, gpuProfit: 4500, gpuSold: 6, craftAuth: 70, dinoAuth: 60, naturalSkill: 40 };

export function pickEnding(s: GameState): string {
  const w = netWorth(s);
  const r = ENDING_RULES;
  const { authenticity } = s.stats;
  if (w >= r.slop && authenticity <= r.slopAuth) return 'slop_emperor';
  if (s.gpuProfit >= r.gpuProfit && s.gpusSold >= r.gpuSold) return 'gpu_smuggler';
  if (s.route === 'offline' && s.stats.aiSkill < r.naturalSkill) return 'last_natural';
  if (authenticity >= r.craftAuth && (s.route === 'human' || (hasFlag(s, 'human_craft_pivot') && w < r.silicon))) return 'certified_human';
  if (s.classId === 'white_collar' && !hasFlag(s, 'laid_off') && authenticity >= r.dinoAuth) return 'last_dinosaur';
  if (w >= r.silicon && (hasFlag(s, 'bought_deepseek_dip') || hasFlag(s, 'clean_exit'))) return 'silicon_ghost';
  return 'agi_pet';
}
