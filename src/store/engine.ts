import { type CastId, isGuest, speakerOf } from '../data/cast';
import { classById } from '../data/classes';
import { inPerson } from '../data/inPerson';
import { AWAITED, buzzOf, eventById, EVENTS, suits } from '../data/events';
import { repliesTo } from '../data/replies';
import { barCard } from '../data/eventsBars';
import { HUSTLES, hustleById } from '../data/hustles';
import { dailyDateKey, LAST_QI, marketAt, quarterIndex, seedFromString, WHATIF_TWISTS } from '../data/market';
import { LIKES } from '../data/people';
import { lifeNow, lifeStep, SAME_PERSON } from '../data/path';
import { fxText, ownedBy, roomFx } from '../data/things';
import { ROUTE_IDS, ROUTES } from '../data/routes';
import { FEED } from '../data/socialFeed';
import { isThreatPassing, threatForQuarter } from '../data/threats';
import type {
  ActiveHustle, CharacterClassId, ChoiceHint, ChoiceProfile, EventChoice, GameEvent, GameMode, GameState, Hustle, MarketTwistId, MiniGameId, QuarterSummary, RouteId, SocialPost, StatDelta, StatKey, SubTier,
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
  loanMax: 2000,
  loanInterest: 0.15,
  fireSale: 0.85,
  baseSanityDrain: [3, 4, 4, 5, 5, 4], // 2022 .. 2027
  exposedAt: 20,
  /** What a new account may put into one stock per quarter, and how many cards fit in the room */
  nvdaPerQuarter: 1000,
  maxGpus: 6,
  /** Life gets more expensive once there is money: share of everything above the threshold, per quarter */
  lifestyle: { above: 5000, rate: 0.1 },
  /** Every January the rent goes up for good, and last year's side income is taxed */
  rentStep: { white_collar: 420, student: 380, neet: 340, bro: 380, artist: 380, retiree: 360 },
  taxRate: 0.2,
  hustleIncome: 0.72,
  hustleDrain: 0.5,
  /** Card effects are written as jokes first; these keep big paydays and bad moods in proportion */
  cardCash: { above: 300, share: 0.55 },
  cardStress: 0.95,
  /** The last points are the hardest: above this, gains in a stat shrink towards zero at 100 */
  softTop: 50,
  /**
   * Neither end of a bar is a place to live. Fame drifts back to `rest`, the others slide off the top and crawl
   * out of the bottom. Whoever gets close to an end is visited by a card, `gap` quarters apart at least.
   */
  ends: { rest: 20, restPull: 0.15, high: 80, highPull: 0.25, low: 20, lowPull: 0.08, top: 88, zero: 3, tired: 20, tiredBack: 0, from: 2, gap: 2,
    call: { sanity: [22, 84], authenticity: [14, 88], aiSkill: [12, 88], hype: [8, 78] } },
  cardsPerQuarter: 3,
  /** Everything the run owes you gets paid out in the last one */
  cardsInFinale: 5,
  /** 2023 Q4: from here the leading storyline deals its own cards and perk */
  routeStart: 4,
  /** Working on a hustle pulls the line like a quarter of an answer. All pull fades by a tenth every quarter */
  routeWork: 0.25,
  routeMemory: 0.9,
  /** Trust: who counts as a friend, who gets up at night for you, and what they can do */
  bond: { guest: 2, rescue: 3, max: 5, /** No free zero-trust rescues: only earned friends come up */ mercyUntil: 0, sanityBack: 18, guestSanity: 1, guestMax: 3 },
  /** Having somebody over, once a quarter */
  visit: { trust: 1, sanity: 6 },
  /** The feed: one repost, one accusation, one saved tip per quarter */
  feed: { repostHype: 3, repostBot: -4, rightAuth: 4, rightHype: 2, wrongHype: -4 },
};

export function initialState(): GameState {
  return {
    phase: 'CLASS_SELECT', classId: null, qi: 0,
    mode: 'classic', marketTwist: 'historic', marketSeed: 1, botsCaught: 0, botStreak: 0,
    threat: null, threatsPassed: 0,
    stats: { cash: 0, sanity: 70, authenticity: 60, aiSkill: 20, hype: 20 },
    flags: [], origins: {}, routePoints: { builder: 0, hustler: 0, human: 0, trader: 0, offline: 0 }, pull: { builder: 0, hustler: 0, human: 0, trader: 0, offline: 0 }, yearEarned: 0, route: null, trail: [], deck: [], deckPos: 0, resolved: null, seen: [],
    nvdaShares: 0, nvdaBasis: 0, gpus: 0, gpuBasis: 0, gpusSold: 0, gpuProfit: 0, stockProfit: 0,
    sub: 0, hustles: [], exits: 0, debt: 0, time: 0, salary: 0, radar: 0, familyPressure: 0, ultimatums: 0,
    earnedThisQuarter: 0, actions: {}, pendingMinigame: null, minigameResults: {}, summary: null,
    bonds: {}, feedUse: {}, rescue: null,
    feed: [], history: [], decisions: [], scandals: 0, endingId: null, rng: 1,
  };
}

/** Pure deterministic RNG helper for mini-games and seeded previews. */
export function makeRng(seed: number): () => number {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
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

export const market = (s: GameState) => marketAt(s.qi, s.marketTwist ?? 'historic', s.marketSeed ?? 1);
export const hasFlag = (s: GameState, f: string) => s.flags.includes(f);
const addFlag = (s: GameState, f: string) => { if (!hasFlag(s, f)) s.flags.push(f); };
/** Systems arrive one at a time so the first quarters stay simple. */
export const unlocked = { nvda: (qi: number) => qi >= 1, loan: (qi: number) => qi >= 1, gpu: (qi: number) => qi >= 3 };
export const gpuBuyPrice = (s: GameState) => Math.round(market(s).gpuPrice * (market(s).gpuPremium ?? 1));
export const gpuSellPrice = (s: GameState) => Math.round(gpuBuyPrice(s) * (1 - TUNING.gpuSpread));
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
    const ease = v > 0 ? Math.min(1, (100 - s.stats[k]) / (100 - TUNING.softTop)) : 1;
    s.stats[k] = k === 'cash' ? s.stats.cash + v : clamp(s.stats[k] + v * ease);
  });
}

/** What the bars will really do: the last points come slower, and nothing goes past the end. */
export function shown(s: GameState, d: StatDelta): StatDelta {
  const t = { ...s, stats: { ...s.stats } }, out: StatDelta = {};
  applyDelta(t, d);
  (Object.keys(d) as StatKey[]).forEach((k) => { const v = Math.round(t.stats[k]) - Math.round(s.stats[k]); if (v) out[k] = v; });
  return out;
}

// ------------------------------------------------------------------ setup
/** known: cards from earlier lives. They wait until everything new has had its turn. A daily run is the same for everybody, so it ignores them. */
export function startGame(classId: CharacterClassId, seed: number, opts?: { mode?: GameMode; twist?: MarketTwistId; dailyKey?: string; known?: string[] }): GameState {
  const c = classById(classId);
  const s = initialState();
  const mode: GameMode = opts?.mode ?? 'classic';
  s.mode = mode;
  if (mode === 'daily') {
    const dk = opts?.dailyKey ?? dailyDateKey();
    s.dailyKey = dk;
    s.marketSeed = seedFromString(dk);
    s.marketTwist = WHATIF_TWISTS[seedFromString(`${dk}:twist`) % WHATIF_TWISTS.length];
    s.rng = seedFromString(`${dk}:${classId}`);
  } else if (mode === 'whatif') {
    s.marketSeed = seed | 0;
    s.marketTwist = opts?.twist ?? WHATIF_TWISTS[Math.abs(seed | 0) % WHATIF_TWISTS.length];
    s.rng = seed | 0;
  } else {
    s.marketSeed = 1;
    s.marketTwist = 'historic';
    s.rng = seed | 0;
  }
  s.classId = classId;
  s.stats = { ...c.start };
  s.salary = c.salary;
  if (classId === 'bro') s.debt = 1500;
  s.radar = classId === 'white_collar' ? 15 : 0;
  if (mode !== 'daily') s.known = opts?.known;
  beginQuarter(s);
  return s;
}

function beginQuarter(s: GameState) {
  const m = market(s);
  s.phase = 'QUARTER_INTRO';
  s.resolved = null;
  s.summary = null;
  if (Object.keys(s.actions).length) s.lastPlan = s.actions;
  s.actions = {};
  s.earnedThisQuarter = 0;
  s.pendingMinigame = null;
  s.feedUse = {};
  s.time = classById(s.classId!).time + (hasFlag(s, 'laid_off') ? 2 : 0) + (s.classId === 'student' && hasFlag(s, 'graduated') && !hasFlag(s, 'junior_job') ? 1 : 0);
  s.time = Math.max(2, s.time - (s.timeOwed ?? 0));
  s.timeOwed = 0;
  ROUTE_IDS.forEach((r) => { s.pull[r] *= TUNING.routeMemory; });
  if (s.qi >= TUNING.routeStart) s.route = leadingRoute(s);
  if (m.quarter === 1 && s.qi > 0) s.stats.aiSkill = Math.round(s.stats.aiSkill * TUNING.skillDecay);
  s.feed = [...FEED[s.qi].map((p) => ({ ...p, qi: s.qi })), ...s.feed].slice(0, 40);
  s.deck = buildDeck(s);
  const knock = barKnock(s);
  if (knock) { s.deck.unshift(knock); s.barAt = s.qi; }
  s.deckPos = 0;
  s.threat = threatForQuarter(s, expensesNow(s));
}

/** Somebody comes to the door because one of your bars has run empty, or over. The worst one first. */
export function barKnock(s: GameState): string | null {
  const t = TUNING.ends;
  if (s.qi < t.from || s.qi >= LAST_QI || s.qi - (s.barAt ?? -99) < t.gap || s.rescue?.qi === s.qi - 1) return null;
  const KEYS = ['sanity', 'authenticity', 'hype', 'aiSkill'] as const;
  const calls = [...KEYS.filter((k) => s.stats[k] <= t.call[k][0]).map((k) => barCard(k, 'low', s.classId!)), ...KEYS.filter((k) => s.stats[k] >= t.call[k][1]).map((k) => barCard(k, 'high', s.classId!))];
  return calls.find((id) => !s.seen.includes(id) && suits(id, s.classId!)) ?? null;
}

/** Recent decisions weigh more, and the current route wins ties, so the line bends but does not flicker. */
export function leadingRoute(s: GameState): RouteId | null {
  const best = ROUTE_IDS.reduce((a, b) => (s.pull[b] > s.pull[a] ? b : a));
  if (s.pull[best] === 0) return null;
  return s.route && s.pull[s.route] >= s.pull[best] - 1 ? s.route : best;
}

export function buildDeck(s: GameState): string[] {
  const m = market(s);
  const open = EVENTS.filter((e) =>
    !s.seen.includes(e.id)
    && suits(e.id, s.classId!)
    && (!e.classes || e.classes.includes(s.classId!))
    && (!e.requiredFlag || hasFlag(s, e.requiredFlag))
    && (!e.excludedFlag || !hasFlag(s, e.excludedFlag))
    && (!e.route || e.route === s.route)
    && (!e.bond || (e.bond[1] > 0 ? trust(s, e.bond[0]) >= e.bond[1] : trust(s, e.bond[0]) <= e.bond[1]))
    && s.qi >= (e.from ?? 0));
  const now = open.filter((e) => e.year === m.year && e.quarter === m.quarter);
  const undated = open.filter((e) => e.year === 0);
  const known = new Set(s.known);
  const shuffled = (a: typeof open) => a.map((v) => [rand(s) + (known.has(v.id) ? 1 : 0), v] as const).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const echoes = shuffled(undated.filter((e) => e.requiredFlag || e.bond));
  const life = shuffled(undated.filter((e) => !e.requiredFlag && !e.bond));
  const news = shuffled(now.filter((e) => !e.must && !e.classes && !e.route));
  // Your storyline and your past come first, then the class, then the news everybody gets
  const ranked = [
    ...now.filter((e) => e.must && e.requiredFlag),
    ...now.filter((e) => e.must && !e.requiredFlag),
    ...now.filter((e) => e.route && !e.must).slice(0, 1),
    ...echoes.slice(0, 2),
    ...shuffled(now.filter((e) => !e.must && e.classes && !e.route)).slice(0, 2),
    ...(rand(s) < 0.25 ? life.slice(0, 1) : []),
    ...news, ...echoes.slice(2), ...life,
  ];
  const deck = [...new Set(ranked)].slice(0, s.qi >= LAST_QI ? TUNING.cardsInFinale : TUNING.cardsPerQuarter);
  // A must card opens the quarter, the storyline card closes it
  const weight = (e: (typeof deck)[number]) => (s.qi >= LAST_QI && e.id.startsWith('pr_') ? 3 : e.route ? 2 : e.must ? 0 : 1);
  return deck.sort((a, b) => weight(a) - weight(b)).map((e) => e.id);
}

/** The earlier decision that put this card in the deck, if there was one. */
export function becauseOf(s: GameState, eventId: string): { qi: number; label: string; who: CastId } | null {
  const f = eventById(eventId).requiredFlag;
  const o = f ? s.origins[f] : undefined;
  return o?.eventId ? { qi: o.qi, label: o.label, who: speakerOf(eventById(o.eventId)) } : null;
}

/** The last thing you did when this same person stood here. */
export function lastWith(s: GameState, eventId: string): { qi: number; label: string; tone: 'good' | 'bad' } | null {
  const who = speakerOf(eventById(eventId));
  if (!SAME_PERSON.has(who) || isGuest(eventById(eventId))) return null;
  const d = [...s.decisions].reverse().find((x) => x.who === who && x.qi < s.qi && !x.guest);
  return d ? { qi: d.qi, label: d.label, tone: d.tone ?? 'good' } : null;
}
/** One of these answers will come back. Says so, but not which one. */
export const atStake = (s: GameState, eventId: string) => eventById(eventId).choices.some((c) => !lockReason(s, c) && c.addFlags?.some((f) => AWAITED.has(f) && !hasFlag(s, f)));

// ------------------------------------------------------------------ people
export const trust = (s: GameState, who: CastId) => s.bonds[who] ?? 0;
function shiftTrust(s: GameState, who: CastId, by: number): number {
  const was = trust(s, who), now = clamp(was + by, -TUNING.bond.max, TUNING.bond.max);
  s.bonds[who] = now;
  return now - was;
}
/** An answer lands well with somebody who would have done the same. */
export function bondOf(e: GameEvent, c: EventChoice): number {
  if (c.bond !== undefined) return c.bond;
  const { likes, dislikes } = LIKES[speakerOf(e)];
  return !c.route ? 0 : likes.includes(c.route) ? 1 : dislikes.includes(c.route) ? -1 : 0;
}
/** Whoever sits at your fire. The Model does not sit. */
export const guests = (s: GameState): CastId[] =>
  (Object.entries(s.bonds) as [CastId, number][]).filter(([id, n]) => n >= TUNING.bond.guest && id !== 'model').sort((a, b) => b[1] - a[1]).map(([id]) => id);

/** Once per run, the person who trusts you most comes up the stairs. */
function tryRescue(s: GameState, kind: 'cash' | 'sanity'): boolean {
  const amount = kind === 'cash' ? Math.ceil((-s.stats.cash + 120) / 10) * 10 : TUNING.bond.sanityBack;
  // A child's savings only go so far
  const who = guests(s).find((id) => trust(s, id) >= TUNING.bond.rescue && id !== 'cat' && (id !== 'kid' || kind === 'sanity' || amount <= 300));
  if (s.rescue || !who) return false;
  s.stats[kind] = kind === 'cash' ? s.stats.cash + amount : amount;
  // Whoever pays the rent also makes you lie down
  if (kind === 'cash') s.stats.sanity = Math.max(s.stats.sanity, 15);
  s.rescue = { who, kind, qi: s.qi, amount, shown: false };
  return true;
}
export function seenRescue(s: GameState) { if (s.rescue) s.rescue.shown = true; }

// ------------------------------------------------------------------ the feed
/** What you scroll through when a quarter opens: the world, with your own mess in between. */
export function timeline(s: GameState): { post: SocialPost; i: number }[] {
  const world = FEED[s.qi].map((post, i) => ({ post, i }));
  const mine = s.feed.filter((p) => p.mine && p.qi === s.qi - 1).slice(0, 2).map((post) => ({ post, i: -1 }));
  if (mine[0]) world.splice(1, 0, mine[0]);
  if (mine[1]) world.splice(5, 0, mine[1]);
  return world;
}
export function repost(s: GameState, i: number) {
  if (s.feedUse.repost !== undefined) return;
  s.feedUse.repost = i;
  const f = TUNING.feed;
  applyDelta(s, FEED[s.qi][i]?.bot ? { hype: f.repostHype, authenticity: f.repostBot } : { hype: f.repostHype });
}
export function callBot(s: GameState, i: number) {
  if (s.feedUse.bot) return;
  const right = !!FEED[s.qi][i]?.bot, f = TUNING.feed;
  s.feedUse.bot = { i, right };
  if (right) {
    s.botsCaught = (s.botsCaught ?? 0) + 1;
    s.botStreak = (s.botStreak ?? 0) + 1;
  } else {
    s.botStreak = 0;
  }
  applyDelta(s, right ? { authenticity: f.rightAuth, hype: f.rightHype } : { hype: f.wrongHype });
}
export function saveTip(s: GameState, i: number) { s.feedUse.tip = s.feedUse.tip === i ? undefined : i; }

// ------------------------------------------------------------------ decision cards
export const STAT_NAME: Record<StatKey, string> = { cash: 'Cash', sanity: 'Sanity', authenticity: 'Authenticity', aiSkill: 'AI skill', hype: 'Hype' };

/** A card must always have a way out: when you can afford none of the answers, the cheapest one is open. */
function lastResort(s: GameState, c: EventChoice): boolean {
  const all = EVENTS.find((e) => e.choices.includes(c))?.choices ?? [];
  const cheapest = [...all].filter((x) => !x.requirements).sort((a, b) => (b.effects.cash ?? 0) - (a.effects.cash ?? 0))[0];
  return cheapest === c && all.every((x) => x.requirements || s.stats.cash + (x.effects.cash ?? 0) < 0);
}
export function lockReason(s: GameState, c: EventChoice): string | null {
  const { requiredFlag, ...req } = c.requirements ?? {};
  if (c.special === 'PANIC_SELL' && s.nvdaShares <= 0) return 'You own no shares to panic about';
  if (requiredFlag && !hasFlag(s, requiredFlag)) return 'You would have needed to do something about this earlier';
  for (const k of Object.keys(req) as StatKey[]) if (s.stats[k] < req[k]!) return `Needs ${STAT_NAME[k]} ${req[k]}`;
  const cost = c.effects.cash ?? 0;
  if (cost < 0 && s.stats.cash + cost < 0 && !lastResort(s, c)) return `Costs $${-cost}, more than you have`;
  return null;
}

/** Some routes have far fewer answers in the deck, so each of theirs pulls harder. Follows the deck by itself. */
const answersOf = (r: RouteId) => EVENTS.flatMap((e) => e.choices).filter((c) => c.route === r).length;
const PULL = Object.fromEntries(ROUTE_IDS.map((r) => [r, ROUTE_IDS.reduce((n, x) => n + answersOf(x), 0) / ROUTE_IDS.length / answersOf(r)])) as Record<RouteId, number>;

/** Classifies a choice as safe/risky/neutral and generates concise directional hints without spoiling exact numbers. */
export function choiceProfile(_s: GameState, c: EventChoice): ChoiceProfile {
  const eff = landed(c.effects);
  const hints: (ChoiceHint & { mag: number })[] = [];
  const push = (key: StatKey | 'radar', v: number | undefined, small: number, big: number) => {
    if (!v) return;
    const abs = Math.abs(v);
    if (abs < small) return;
    const dir = (abs >= big ? 2 : 1) * (v > 0 ? 1 : -1) as -2 | -1 | 1 | 2;
    hints.push({ key, dir, mag: abs / small });
  };
  push('cash', eff.cash, 80, 400);
  push('sanity', eff.sanity, 3, 10);
  push('authenticity', eff.authenticity, 3, 10);
  push('aiSkill', eff.aiSkill, 3, 10);
  push('hype', eff.hype, 3, 10);
  if (c.radar) push('radar', c.radar, 1, 12);
  hints.sort((a, b) => b.mag - a.mag);

  const risky =
    (eff.sanity ?? 0) <= -9
    || (eff.authenticity ?? 0) <= -9
    || (eff.cash ?? 0) <= -380
    || (c.radar ?? 0) >= 12
    || c.special === 'LOAN_DIP'
    || c.special === 'PANIC_SELL'
    || c.special === 'QUIT_JOB';
  const safe =
    !risky
    && (eff.sanity ?? 0) > -4
    && (eff.authenticity ?? 0) > -4
    && (eff.aiSkill ?? 0) > -4
    && (eff.hype ?? 0) > -4
    && (eff.cash ?? 0) >= -150
    && (c.radar ?? 0) <= 0;

  return {
    tier: risky ? 'risky' : safe ? 'safe' : 'neutral',
    hints: hints.slice(0, 3).map(({ key, dir }) => ({ key, dir })),
  };
}

export function choose(s: GameState, choiceId: string) {
  const event = eventById(s.deck[s.deckPos]);
  const c = event.choices.find((x) => x.id === choiceId)!;
  const before = { ...s.stats }, lived = lifeNow(s);
  const notes: string[] = [];
  const effects = landed(c.effects);
  if (choiceProfile(s, c).tier === 'risky' && (effects.cash ?? 0) > 0) {
    effects.cash = Math.round((effects.cash! * 1.25) / 10) * 10;
    notes.push('Risk bonus: +25% cash upside.');
  }
  applyDelta(s, effects);
  c.addFlags?.forEach((f) => { addFlag(s, f); s.origins[f] = { qi: s.qi, label: c.label, eventId: event.id }; });
  if (c.route) { s.routePoints[c.route] += 1; s.pull[c.route] += PULL[c.route]; }
  if (c.removeFlags) s.flags = s.flags.filter((f) => !c.removeFlags!.includes(f));
  if (c.radar && s.classId === 'white_collar' && !hasFlag(s, 'laid_off')) {
    s.radar = clamp(s.radar + c.radar);
    notes.push(c.radar > 0 ? 'The Optimization Radar moves closer.' : 'The Optimization Radar looks elsewhere.');
  }
  runSpecial(s, c, notes);
  if ((effects.cash ?? 0) > 0) s.earnedThisQuarter += effects.cash!;
  const who = speakerOf(event), bond = isGuest(event) ? bondOf(event, c) : shiftTrust(s, who, bondOf(event, c)), raw = buzzOf(event, choiceId);
  const applied: StatDelta = {};
  (Object.keys(before) as StatKey[]).forEach((k) => { const d = Math.round(s.stats[k]) - Math.round(before[k]); if (d) applied[k] = d; });
  for (const b of raw) if (b.kind === 'post') s.feed.unshift({ platform: 'X', author: b.from, content: b.text, likes: b.likes ?? '0', mine: true, qi: s.qi, about: { who, label: c.label }, replies: repliesTo(s.seen.length, bond < 0 || (applied.sanity ?? 0) + (applied.authenticity ?? 0) < -3) });
  s.seen.push(event.id);
  const weight = Math.round((Object.keys(applied) as StatKey[]).reduce((n, k) => n + Math.abs(applied[k]!) / (k === 'cash' ? 60 : 1), 0));
  const remembered = !!c.addFlags?.some((f) => AWAITED.has(f)), tone = bond < 0 || (bond === 0 && (applied.sanity ?? 0) + (applied.authenticity ?? 0) < -3) ? 'bad' : 'good';
  s.decisions.push({ qi: s.qi, title: event.title, label: c.label, weight: weight + (remembered ? 4 : 0), who, tone, feel: Math.round((applied.sanity ?? 0) + (applied.cash ?? 0) / 150 + bond * 4), ...(isGuest(event) ? { guest: true } : {}) });
  s.resolved = { choiceId, applied, notes, who, bond, remembered, big: weight >= 28 || !!(event.must && event.requiredFlag) || !!event.bond || !!c.special || Math.abs(bond) >= 2, buzz: inPerson(s, event, choiceId, raw, s.decisions.length), life: lifeStep(lived, s, c.route) };
  checkSanity(s);
  checkAuthenticity(s);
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
  const perk = s.route === 'builder' && h.kind === 'tech' ? 1.2 : s.route === 'hustler' && h.kind === 'content' ? 1.5 : 1;
  return TUNING.hustleIncome * perk * h.baseIncome * saturation(h, s.qi) * (0.55 + aiSkill / 130) * (0.75 + hype / 150) * sub * guru * vibe;
}

export const hustleNet = (s: GameState, h: Hustle, startQi: number) => Math.round(hustleGross(s, h, startQi) - h.monthlyUpkeep * 3);
/** What a buyer pays. Only worth something while the market is still fresh. */
export const exitValue = (s: GameState, a: ActiveHustle) => {
  const h = hustleById(a.id, s.classId);
  const sat = h.kind === 'human' ? 1 : saturation(h, s.qi);
  if (s.qi === a.startQi) return 0;
  return sat >= 0.6 ? Math.round(Math.max(0, hustleNet(s, h, a.startQi)) * 1.6) : 0;
};
export const availableHustles = (s: GameState) => HUSTLES.filter((h) => hustleAge(h, s.qi) >= 0 && !(h.id === 'homework_bureau' && s.qi > 8)).map((h) => hustleById(h.id, s.classId));

export function hustleBlock(s: GameState, h: Hustle): string | null {
  if (s.hustles.some((a) => a.id === h.id)) return 'Already running';
  if (h.requirements) for (const k of Object.keys(h.requirements) as StatKey[]) if (s.stats[k] < h.requirements[k]!) return `Needs ${STAT_NAME[k]} ${h.requirements[k]}`;
  if (s.stats.cash < h.setupCost) return 'Not enough cash to start';
  if (s.time < 2) return 'Needs two free evenings';
  return null;
}

export function openHustle(s: GameState, id: string) {
  const h = hustleById(id, s.classId);
  if (hustleBlock(s, h)) return;
  s.stats.cash -= h.setupCost;
  s.time -= 2;
  s.hustles.push({ id, startQi: s.qi, earned: 0, lastNet: 0 });
  // Setting it up already counts as working on it this quarter
  s.actions[`run:${id}`] = 1;
}

export const hustleBustRisk = (a: ActiveHustle): number => Math.min(82, 14 + (a.streak ?? 0) * 14);

export function runHustle(s: GameState, id: string) {
  if (s.actions[`run:${id}`]) {
    delete s.actions[`run:${id}`];
    delete s.actions[`push:${id}`];
    s.time += 1;
    return;
  }
  if (s.time < 1) return;
  s.time -= 1;
  s.actions[`run:${id}`] = 1;
}

export function togglePushHustle(s: GameState, id: string) {
  const a = s.hustles.find((x) => x.id === id);
  if (!a) return;
  const h = hustleById(id, s.classId);
  if (h.kind === 'human') return;
  if (s.actions[`push:${id}`]) {
    delete s.actions[`push:${id}`];
    return;
  }
  if (!s.actions[`run:${id}`]) {
    if (s.time < 1) return;
    s.time -= 1;
    s.actions[`run:${id}`] = 1;
  }
  s.actions[`push:${id}`] = 1;
}

export function bankHustle(s: GameState, id: string) {
  const a = s.hustles.find((x) => x.id === id);
  if (!a || !a.pot || a.pot <= 0) return;
  const cash = Math.round(a.pot);
  s.stats.cash += cash;
  s.earnedThisQuarter += cash;
  a.earned += cash;
  a.pot = 0;
  a.streak = 0;
  a.bustRisk = 0;
}

export function closeHustle(s: GameState, id: string) {
  const a = s.hustles.find((x) => x.id === id);
  if (!a) return;
  const pot = Math.round(a.pot ?? 0);
  const v = exitValue(s, a) + pot;
  s.stats.cash += v;
  s.earnedThisQuarter += v;
  if (exitValue(s, a) > 0) { s.exits += 1; if (exitValue(s, a) >= 1500) addFlag(s, 'clean_exit'); }
  s.hustles = s.hustles.filter((x) => x.id !== id);
  delete s.actions[`run:${id}`];
  delete s.actions[`push:${id}`];
}

// ------------------------------------------------------------------ actions that cost time
export interface QuickAction { id: string; label: string; hint: string; max: number; effect: (s: GameState) => StatDelta }
export const QUICK_ACTIONS: QuickAction[] = [
  { id: 'learn', label: 'Learn the new model', hint: 'More AI skill, slightly less you', max: 2, effect: (s) => ({ aiSkill: s.classId === 'student' ? 11 : s.classId === 'retiree' ? 5 : 8, sanity: -3 }) },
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
  checkAuthenticity(s);
}

/** Spend the evenings the way you did last time, as far as that still works. */
export function repeatPlan(s: GameState) {
  for (const [id, n] of Object.entries(s.lastPlan ?? {})) for (let i = 0; i < n && !s.endingId; i++) {
    if (id.startsWith('run:')) { if (s.hustles.some((a) => `run:${a.id}` === id) && !s.actions[id]) runHustle(s, id.slice(4) as ActiveHustle['id']); }
    else if (QUICK_ACTIONS.some((a) => a.id === id)) quickAction(s, id);
  }
}
export const canRepeat = (s: GameState) => Object.keys(s.lastPlan ?? {}).some((id) => (id.startsWith('run:') ? s.hustles.some((a) => `run:${a.id}` === id) : QUICK_ACTIONS.some((a) => a.id === id)));

/** Everybody you have dealt with so far and could ring. Best friends first. */
export const callable = (s: GameState): CastId[] =>
  (Object.entries(s.bonds) as [CastId, number][]).filter(([id]) => id !== 'model' && id !== 'agent' && id !== 'cat').sort((a, b) => b[1] - a[1]).map(([id]) => id);
export function haveOver(s: GameState, who: CastId) {
  if (s.time < 1 || s.actions.visit || s.bonds[who] === undefined) return;
  s.time -= 1;
  s.actions.visit = 1;
  shiftTrust(s, who, TUNING.visit.trust);
  applyDelta(s, { sanity: TUNING.visit.sanity });
}

// ------------------------------------------------------------------ stocks, cards, loans, subscriptions
const tradeFee = (s: GameState) => (s.route === 'trader' ? 0 : TUNING.tradeFee);
export const nvdaRoom = (s: GameState) => TUNING.nvdaPerQuarter - (s.actions.nvda ?? 0);
export function buyNvda(s: GameState, dollars: number) {
  const spend = Math.min(dollars, s.stats.cash, nvdaRoom(s));
  if (spend < 1) return;
  s.stats.cash -= spend;
  if (!s.actions.nvda) s.pull.trader += 1; // counts like an answer, once a quarter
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
  s.pull.trader += 1;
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
  e += s.ultimatums * 200 + Math.floor((s.qi + 3) / 4) * TUNING.rentStep[s.classId!];
  return Math.round(s.route === 'offline' ? e * 0.85 : e);
};
export const lifestyle = (s: GameState) => Math.round(Math.max(0, netWorth(s) - TUNING.lifestyle.above) * TUNING.lifestyle.rate);
/** What January will take, so far. The salary is taxed before you see it. */
export const taxNextJanuary = (s: GameState) => Math.round(s.yearEarned * TUNING.taxRate);
export const loanInterestNow = (s: GameState) => s.debt > 0 ? Math.round(s.debt * TUNING.loanInterest * (s.route === 'trader' ? 0.5 : 1)) : 0;
export const projectedBills = (s: GameState) =>
  expensesNow(s) + lifestyle(s) + s.sub * 3 + loanInterestNow(s) + (market(s).quarter === 1 && s.yearEarned > 0 ? taxNextJanuary(s) : 0);
/** The bro lives off being looked at, the artist off work that a machine does a little more of every quarter. */
export const salaryNow = (s: GameState) => {
  if (!s.salary || hasFlag(s, 'junior_job')) return Math.round(s.salary * 1.02 ** s.qi);
  if (s.classId === 'bro') return Math.round((90 + s.stats.hype * 12) * 1.02 ** s.qi);
  if (s.classId === 'artist') return Math.round(920 * 0.92 ** s.qi * (0.4 + s.stats.authenticity / 130));
  return Math.round(s.salary * 1.02 ** s.qi);
};
const SALARY_NAME: Partial<Record<CharacterClassId, string>> = { student: 'Family money', bro: 'Followers who pay', artist: 'Commissions', retiree: 'Your pension' };
export const salaryLabel = (s: GameState) => (!hasFlag(s, 'junior_job') && SALARY_NAME[s.classId!]) || 'Salary';
export const gpuRent = (s: GameState) => Math.round(s.gpus * (hasFlag(s, 'local_llm_nerd') ? 150 : 115));
export const gpuPower = (s: GameState) => s.gpus * (s.classId === 'neet' ? 65 : 55);

// ------------------------------------------------------------------ end of quarter
export function endActions(s: GameState) {
  if (s.qi === 1) s.pendingMinigame = 'scam_call';
  if (s.qi === 3) s.pendingMinigame = 'detector';
  if (s.qi === 7) s.pendingMinigame = 'prompt_rush';
  if (s.qi === 11) s.pendingMinigame = 'real_or_slop';
  if (s.qi === 12) s.pendingMinigame = 'ram_haggle';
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

  if (s.salary > 0) {
    const pay = salaryNow(s);
    line(salaryLabel(s), pay, s.classId === 'bro' && s.stats.hype < 25 ? 'Hardly anybody is looking' : s.classId === 'artist' && s.qi >= 6 ? 'They have found something faster' : undefined);
  }
  if (hasFlag(s, 'exposed') && s.stats.authenticity < TUNING.exposedAt && s.route !== 'hustler') sum.lines.push({ label: 'Your reputation', note: 'Side hustles earn 35% less until authenticity is back above 20', tone: 'bad' });

  // Side hustles
  let slopDrain = 0;
  for (const a of s.hustles) {
    const h = hustleById(a.id, s.classId);
    const ran = !!s.actions[`run:${a.id}`];
    const pushed = h.kind !== 'human' && !!s.actions[`push:${a.id}`];
    const sat = saturation(h, s.qi);
    let gross = hustleGross(s, h, a.startQi) * (ran ? 1 : 0.35);
    if (hasFlag(s, 'exposed') && s.stats.authenticity < TUNING.exposedAt && h.kind !== 'human' && s.route !== 'hustler') gross *= 0.65;
    // Too honest to sell something you didn't make
    if (before.authenticity >= TUNING.ends.top && h.kind !== 'human') gross *= 0.85;
    const net = Math.round(gross - h.monthlyUpkeep * 3);
    if (pushed) {
      const risk = hustleBustRisk(a);
      if (rand(s) * 100 < risk) {
        const lost = Math.round((a.pot ?? 0) + Math.max(0, net));
        a.pot = 0;
        a.streak = 0;
        a.bustRisk = 0;
        a.lastNet = 0;
        applyDelta(s, { sanity: -14, authenticity: -10 });
        sum.lines.push({ label: `${h.name} (Trend crash)`, amount: 0, note: `Lost $${lost.toLocaleString()} pot · Sanity −14, Auth −10`, tone: 'bad' });
        sum.alerts.push({ title: 'Trend crashed!', text: `${h.name} imploded overnight. You lost the $${lost.toLocaleString()} Trend Pot, Sanity −14, Auth −10.`, tone: 'bad' });
      } else {
        const mult = 1.45 + (a.streak ?? 0) * 0.35;
        const gain = Math.round(Math.max(120, net) * mult);
        a.pot = (a.pot ?? 0) + gain;
        a.streak = (a.streak ?? 0) + 1;
        a.bustRisk = hustleBustRisk(a);
        a.lastNet = gain;
        applyDelta(s, { hype: 4 });
        sum.lines.push({ label: `${h.name} (Trend Pot)`, note: `Unbanked pot: $${a.pot.toLocaleString()} — bank next quarter or risk ${a.bustRisk}% bust`, tone: 'good' });
      }
    } else {
      line(h.name, net, !ran ? 'You left it alone' : sat < 0.6 ? 'Market full of slop' : sat > 1 ? 'Early bird bonus' : undefined);
      a.earned += net;
      a.lastNet = net;
      s.earnedThisQuarter += Math.max(0, net);
    }
    const drainMult = s.route === 'builder' && h.kind === 'tech' ? 0.55 : s.route === 'hustler' && h.kind === 'content' ? 0.65 : 1;
    slopDrain += h.sanityDrainPerQuarter * TUNING.hustleDrain * drainMult * (ran ? 1 : 0.4);
    if (ran) s.pull[h.kind === 'tech' ? 'builder' : h.kind === 'content' ? 'hustler' : 'human'] += TUNING.routeWork;
    if (h.kind !== 'human' && sat < 0.6) {
      s.stats.hype = clamp(s.stats.hype - 5);
      if (sat + h.slopPenaltyRate >= 0.6) sum.alerts.push({ title: 'The market is full of slop', text: `Everybody does ${h.name} now. Income is falling fast and hype is following it down.`, tone: 'bad' });
    }
    if (h.kind === 'human') applyDelta(s, { authenticity: 5 });
    if (h.authenticityRisk && rand(s) * 100 < h.authenticityRisk * (ran ? 1 : 0.5) * (s.route === 'hustler' ? 1.3 : 1)) {
      s.stats.authenticity = clamp(s.stats.authenticity - 10);
      s.stats.hype = clamp(s.stats.hype - 5);
      sum.alerts.push({ title: '"This is AI"', text: `Someone called out ${h.name}. The comment got more likes than you ever have. Authenticity −10.`, tone: 'bad' });
    }
  }
  if (s.gpus > 0) line(`Renting out ${s.gpus} graphics card${s.gpus > 1 ? 's' : ''}`, gpuRent(s) - gpuPower(s), 'After electricity');
  line(s.classId === 'neet' ? 'House money, internet, energy drinks' : 'Rent, bills, groceries', -expensesNow(s));
  if (m.quarter === 1) {
    if (s.yearEarned > 0) line('Tax', -taxNextJanuary(s), `${TUNING.taxRate * 100}% of what you made on the side last year`);
    s.yearEarned = 0;
  }
  s.yearEarned += s.earnedThisQuarter;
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
  const room = roomFx(s), here = ownedBy(s).length;
  if (here) {
    const { cash = 0, ...rest } = room, note = fxText(rest);
    s.stats.cash += cash;
    applyDelta(s, rest);
    if (cash || note) sum.lines.push({ label: here > 1 ? `The ${here} things in your room` : 'The thing in your room', note: note || undefined, ...(cash ? { amount: cash } : {}), tone: 'good' });
  }
  const near = Math.min(TUNING.bond.guestMax, guests(s).length) * TUNING.bond.guestSanity;
  if (near) { drain -= near; sum.lines.push({ label: 'People close to you', note: `They trust you: sanity +${near}`, tone: 'good' }); }
  if (s.route === 'human') { drain -= 2; applyDelta(s, { authenticity: 2 }); }
  s.stats.sanity = clamp(s.stats.sanity - drain);
  applyDelta(s, { aiSkill: s.sub === 200 ? 6 : s.sub === 20 ? 3 : 0 });
  settleEnds(s, sum);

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

  // Telegraphed quarter crisis check (before bankruptcy/sanity/authenticity endings)
  if (s.threat) {
    const t = s.threat;
    if (isThreatPassing(s, t, netWorth(s))) {
      s.threatsPassed = (s.threatsPassed ?? 0) + 1;
      applyDelta(s, t.reward);
      if ((t.reward.cash ?? 0) > 0) s.earnedThisQuarter += t.reward.cash!;
      sum.lines.push({ label: `Crisis cleared: ${t.title}`, amount: t.reward.cash ? Math.round(t.reward.cash) : undefined, note: t.rewardText, tone: 'good' });
      sum.alerts.push({ title: `Crisis cleared: ${t.title}`, text: `You beat ${t.checkLabel}. Reward: ${t.rewardText}.`, tone: 'good' });
    } else {
      applyDelta(s, t.penalty);
      if (t.radarPenalty && s.classId === 'white_collar' && !hasFlag(s, 'laid_off')) {
        s.radar = clamp(s.radar + t.radarPenalty);
      }
      sum.lines.push({ label: `Crisis hit: ${t.title}`, amount: t.penalty.cash ? Math.round(t.penalty.cash) : undefined, note: t.penaltyText, tone: 'bad' });
      sum.alerts.push({ title: `Crisis hit: ${t.title}`, text: `Missed ${t.checkLabel}. Penalty: ${t.penaltyText}.`, tone: 'bad' });
    }
  }

  // Before bankruptcy, everything you own is sold in a hurry
  if (s.stats.cash < 0 && (s.nvdaShares > 0 || s.gpus > 0)) {
    let got = 0;
    if (s.nvdaShares > 0) { got += portfolioValue(s) * TUNING.fireSale; s.nvdaShares = 0; s.nvdaBasis = 0; }
    while (s.gpus > 0 && s.stats.cash + got < 0) { got += gpuSellPrice(s) * TUNING.fireSale; s.gpuBasis -= s.gpuBasis / s.gpus; s.gpus -= 1; }
    line('Fire sale', got, 'You ran out of cash and sold what you had, cheap');
  }
  // Said on the bill, because it happens over New Year when nobody is looking
  if (m.quarter === 4 && s.qi < LAST_QI) {
    const now = Math.round(s.stats.aiSkill), then = Math.round(s.stats.aiSkill * TUNING.skillDecay);
    if (then < now) sum.lines.push({ label: 'New models come out in January', note: `Part of what you know is about the old ones: AI skill \u2212${now - then}`, tone: 'bad' });
  }
  sum.after = { ...s.stats };
  s.summary = sum;
  s.history.push({ qi: s.qi, netWorth: Math.round(netWorth(s)), stats: { ...s.stats } });
  s.phase = 'QUARTER_SUMMARY';
  if (s.ultimatums >= 2) lose(s, 'family_eviction');
  else if (s.stats.cash < 0 && !tryRescue(s, 'cash')) lose(s, `bankrupt_${s.classId}`);
  else {
    checkSanity(s);
    checkAuthenticity(s);
  }
}

/** The bars pull back from both ends, and sitting at one costs something. */
function settleEnds(s: GameState, sum: QuarterSummary) {
  const t = TUNING.ends, v = s.stats, was = { ...v }, note = (label: string, text: string, tone: 'good' | 'bad' = 'bad') => sum.lines.push({ label, note: text, tone });
  const rest = hasFlag(s, 'vanished') ? 10 : t.rest;
  let owed = 0;
  if (was.sanity >= t.top) { v.aiSkill = clamp(v.aiSkill - 4); note('You stopped reading the news', 'It went on without you: AI skill −4'); }
  if (was.aiSkill >= t.top) { v.sanity = clamp(v.sanity - 3); note('You know what is coming', 'Roughly when, too: sanity −3'); }
  if (was.hype >= t.top) { v.sanity = clamp(v.sanity - 4); note('Strangers have opinions about your kitchen', 'Sanity −4'); }
  v.hype = clamp(v.hype + (rest - v.hype) * t.restPull);
  for (const k of ['sanity', 'authenticity', 'aiSkill'] as const) {
    if (v[k] > t.high) v[k] -= (v[k] - t.high) * t.highPull;
    else if (k !== 'sanity' && v[k] < t.low) v[k] += (t.low - v[k]) * t.lowPull;
  }
  if (was.authenticity <= t.zero) { owed = 1; note('You failed the captcha. Twice', 'You had to go there in person: 1 time less next quarter'); }
  if (was.hype <= t.zero) note('Your profile is now a memorial page', 'Somebody has left a candle');
  if (was.aiSkill <= t.zero) { const fee = Math.min(200, Math.max(0, v.cash)); v.cash -= fee; sum.lines.push({ label: 'You paid a man to open a PDF', amount: -Math.round(fee), tone: 'bad' }); }
  if (v.sanity > 0 && v.sanity < t.tired) { owed = 1; note('Running on fumes', '1 time less next quarter'); }
  s.timeOwed = owed;
}

function bendTimeline(s: GameState, sum: QuarterSummary) {
  const lead = leadingRoute(s);
  s.trail.push(s.qi + 1 >= TUNING.routeStart ? lead : null);
  if (s.qi + 1 >= TUNING.routeStart && lead && lead !== s.route) {
    const r = ROUTES[lead];
    sum.alerts.push({ title: s.route ? `Now you're the one who ${r.name.toLowerCase()}` : `People know you as the one who ${r.name.toLowerCase()}`, text: `${r.line} ${r.perk}. Other cards will find you now.`, tone: 'good' });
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
    if (s.earnedThisQuarter >= expensesNow(s)) s.familyPressure = 0;
    else s.familyPressure += 1;
    if (s.familyPressure >= 3) {
      s.familyPressure = 0;
      s.ultimatums += 1;
      s.stats.sanity = clamp(s.stats.sanity - 18);
      if (s.ultimatums < 2) sum.alerts.push({ title: 'Dad turned the TV off', text: 'Three quarters without real income. Your share of the house money goes up by $200 a quarter. There will not be a third talk.', tone: 'bad' });
      else sum.alerts.push({ title: 'The third talk', text: 'It was short. Your things were already in boxes, and your mother had labeled them. One says "cables, important." You have until Sunday.', tone: 'bad' });
    } else if (s.familyPressure > 0) sum.alerts.push({ title: 'A sigh from the living room', text: `You earned less than you cost this quarter. ${3 - s.familyPressure} more like it and there will be a talk.`, tone: 'bad' });
  }
}

function lose(s: GameState, id: string) { s.endingId = id; }
function checkSanity(s: GameState) {
  if (s.stats.sanity > 0 || tryRescue(s, 'sanity')) return;
  s.endingId = 'aegean_tomato';
  // In your own time there is no bill to read first
  if (s.phase === 'ACTION_MARKET') s.phase = 'ENDING';
}
function checkAuthenticity(s: GameState) {
  if (s.stats.authenticity > 0 || s.endingId) return;
  lose(s, 'canceled_ai');
  if (s.phase === 'ACTION_MARKET') s.phase = 'GAME_OVER';
}

/** Moves on once the player has read the current screen, or ends the run. */
export function advance(s: GameState) {
  if (s.endingId) {
    s.phase = s.endingId.startsWith('bankrupt') || s.endingId === 'family_eviction' || s.endingId === 'canceled_ai' ? 'GAME_OVER' : 'ENDING';
    return;
  }
  if (s.phase === 'QUARTER_INTRO') s.phase = 'EVENT_DECK';
  else if (s.phase === 'EVENT_DECK') nextCard(s);
  else if (s.phase === 'QUARTER_SUMMARY') {
    if (s.qi >= LAST_QI) { s.endingId = pickEnding(s); s.phase = 'ENDING'; }
    else { s.qi += 1; beginQuarter(s); }
  }
}

export const ENDING_RULES = { gpuProfit: 1500, gpuSold: 3, slop: 3000, slopAuth: 30, craftAuth: 70, naturalSkill: 60, silicon: 8000, dinoAuth: 35 };

/** The line you followed decides which life you were heading for, the numbers whether you got there. */
export function pickEnding(s: GameState): string {
  const w = netWorth(s);
  const r = ENDING_RULES;
  const { authenticity, aiSkill } = s.stats;
  if (s.gpuProfit >= r.gpuProfit && s.gpusSold >= r.gpuSold) return 'gpu_smuggler';
  if (w >= r.slop && authenticity <= r.slopAuth) return 'slop_emperor';
  if (s.route === 'human' && authenticity >= r.craftAuth) return 'certified_human';
  if (s.route === 'offline' && aiSkill < r.naturalSkill) return 'last_natural';
  if (s.route === 'trader' && w >= r.silicon) return 'silicon_ghost';
  if (s.classId === 'white_collar' && !hasFlag(s, 'laid_off') && authenticity >= r.dinoAuth) return 'last_dinosaur';
  return 'agi_pet';
}
