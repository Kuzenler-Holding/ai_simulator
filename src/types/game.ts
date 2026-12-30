import type { CastId } from '../data/cast';
import type { LifeStep } from '../data/path';

export type CharacterClassId = 'white_collar' | 'student' | 'neet' | 'bro' | 'artist' | 'retiree';
export type StatKey = 'cash' | 'sanity' | 'authenticity' | 'aiSkill' | 'hype';

export type GamePhase =
  | 'CLASS_SELECT'
  | 'QUARTER_INTRO'
  | 'EVENT_DECK'
  | 'ACTION_MARKET'
  | 'MINIGAME'
  | 'QUARTER_SUMMARY'
  | 'GAME_OVER'
  | 'ENDING';

export type EraTheme = 'classic_2022' | 'hype_2023' | 'purple_2024' | 'agent_2025' | 'slop_ad_2026';
export type MiniGameId = 'detector' | 'real_or_slop' | 'vibe_fix' | 'ram_haggle' | 'scam_call' | 'prompt_rush';
export type GameMode = 'classic' | 'whatif' | 'daily';
export type MarketTwistId = 'historic' | 'bubble_2024' | 'chip_famine' | 'no_deepseek' | 'rollercoaster';
export type Platform = 'X' | 'LinkedIn' | 'Reddit';
export type SubTier = 0 | 20 | 200;
/** The five timelines a run can bend towards. */
export type RouteId = 'builder' | 'hustler' | 'human' | 'trader' | 'offline';

export interface StatDelta {
  cash?: number;
  sanity?: number;
  authenticity?: number;
  aiSkill?: number;
  hype?: number;
}

/** Pictures that can hang under a post. Drawn in components/FeedArt.tsx. */
export const ART_IDS = [
  'seven_fingers', 'puffer', 'spaghetti', 'levitating_pot', 'empty_chair', 'warehouse', 'glue_pizza', 'strawberry', 'shrimp', 'bottle_copter',
  'truck', 'receipt', 'watercolor', 'chart_down', 'chart_up', 'figurine_box', 'ram_cushion', 'lobster', 'mattress_ad', 'water_app', 'banana_court',
  'yearbook', 'agent_wedding', 'handwriting', 'whale', 'soup', 'gpu_box', 'cat',
] as const;
export type ArtId = (typeof ART_IDS)[number];

export interface SocialPost {
  platform: Platform;
  /** Handle: "@name", "u/name", or a LinkedIn "Name | Title | Title" */
  author: string;
  content: string;
  likes: string;
  /** Hints at next quarter's market */
  rumor?: boolean;
  /** Triggered by a player decision */
  mine?: boolean;
  /** The answer of yours it is about, and who was there */
  about?: { who: CastId; label: string };
  qi?: number;
  art?: ArtId;
  /** The top one or two replies, [handle, text] */
  replies?: [string, string][];
  /** Written by a bot. The player may call one post per quarter; `tell` is what gave it away */
  bot?: boolean;
  tell?: string;
}

/** What comes back right after you answered: a stranger's post, a message, a notification, or somebody who says it to your face. */
export interface Buzz {
  kind: 'post' | 'dm' | 'push' | 'say'; from: string; text: string; likes?: string;
  /** say: where they catch you */
  at?: string;
  /** say: their portrait, if it is one of the regulars */
  who?: CastId;
  /** say: the post they hold up */
  shown?: { from: string; text: string; likes?: string };
}

/** Effects beyond stats, applied in store/engine.ts */
export type SpecialEffect =
  | 'PANIC_SELL'
  | 'LOAN_DIP'
  | 'VIBE_MINIGAME'
  | 'GET_JUNIOR_JOB'
  | 'QUIT_JOB'
  | 'GRADUATE'
  | 'GAIN_GPU';

export interface EventChoice {
  id: string;
  label: string;
  subtext?: string;
  requirements?: Partial<Record<StatKey, number>> & { requiredFlag?: string };
  effects: StatDelta;
  addFlags?: string[];
  removeFlags?: string[];
  outcomeText: string;
  socialPostTrigger?: { platform: Platform; author: string; content: string; likes: string };
  /** White-collar only: effect on the Optimization Radar */
  radar?: number;
  /** Which timeline this decision pulls you towards */
  route?: RouteId;
  special?: SpecialEffect;
  /** How the person on the card takes it, -2 to 2. Left out: worked out from what they value (data/people.ts) */
  bond?: number;
  buzz?: Buzz;
}

export interface GameEvent {
  id: string;
  /** 0 = not tied to the calendar: echoes of earlier decisions and everyday life */
  year: number;
  quarter: 1 | 2 | 3 | 4;
  classes?: CharacterClassId[];
  requiredFlag?: string;
  excludedFlag?: string;
  /** For undated cards: first quarter index in which they may appear */
  from?: number;
  /** Only drawn while the player is on this timeline */
  route?: RouteId;
  /** Always dealt */
  must?: boolean;
  /** Who is on the card. Older cards are listed in data/cast.ts instead */
  speaker?: CastId;
  /** Needs a history with somebody: ['raj', 2] is trust of 2 or more, ['raj', -2] is -2 or worse */
  bond?: [CastId, number];
  title: string;
  tag: string;
  description: string;
  choices: EventChoice[];
}

export interface Hustle {
  id: string;
  name: string;
  description: string;
  unlockYear: number;
  unlockQuarter: number;
  peakQuarters: number;
  setupCost: number;
  monthlyUpkeep: number;
  /** Gross income per quarter at saturation 1.0 */
  baseIncome: number;
  slopPenaltyRate: number;
  sanityDrainPerQuarter: number;
  /** Percent chance per quarter of being exposed */
  authenticityRisk: number;
  requirements?: Partial<Record<StatKey, number>>;
  /** content and tech get different storyline perks; human work never saturates and grows with authenticity */
  kind: 'content' | 'tech' | 'human';
}

export interface QuarterMarket {
  year: number;
  quarter: number;
  headline: string;
  subheadline: string;
  nvdaPrice: number;
  gpuPrice: number;
  aiSubCost: number;
  eraTheme: EraTheme;
  /** Real events for the "Oh right, that happened" box */
  facts: string[];
  /** Black-market resale multiplier during chip shortages */
  gpuPremium?: number;
}

export interface CharacterClass {
  id: CharacterClassId;
  name: string;
  nick: string;
  pitch: string;
  strengths: string[];
  risks: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  start: Record<StatKey, number>;
  salary: number;
  expenses: number;
  time: number;
}

export interface ActiveHustle {
  id: string;
  startQi: number;
  earned: number;
  lastNet: number;
  /** Unbanked Press Your Luck pot for this hustle */
  pot?: number;
  /** Consecutive Push Luck wins on this hustle */
  streak?: number;
  /** Bust probability % on the next Push Luck roll */
  bustRisk?: number;
}

export interface SummaryLine {
  label: string;
  amount?: number;
  note?: string;
  tone: 'good' | 'bad' | 'neutral';
}

export interface QuarterSummary {
  lines: SummaryLine[];
  alerts: { title: string; text: string; tone: 'good' | 'bad' }[];
  before: Record<StatKey, number>;
  after: Record<StatKey, number>;
}

export interface EndingDef {
  id: string;
  title: string;
  stamp: string;
  cast: CastId;
  text: string;
  epilogue: string;
}

export interface Resolved {
  choiceId: string;
  applied: StatDelta;
  notes: string[];
  who: CastId;
  /** Change in trust with `who` */
  bond: number;
  /** Another card is waiting for this decision */
  remembered: boolean;
  /** Worth the full film treatment */
  big: boolean;
  buzz: Buzz[];
  /** What it did to your work, your name for yourself and your room. Missing in older saves */
  life?: LifeStep;
}

export interface GameState {
  phase: GamePhase;
  classId: CharacterClassId | null;
  qi: number;
  stats: Record<StatKey, number>;
  flags: string[];
  /** Where each flag came from, so later cards can say which decision caused them */
  origins: Record<string, { qi: number; label: string; eventId?: string }>;
  routePoints: Record<RouteId, number>;
  /** What bends the line: like routePoints, but old answers fade and deeds count too */
  pull: Record<RouteId, number>;
  /** Side income since January, taxed the next January */
  yearEarned: number;
  route: RouteId | null;
  /** Dominant route of every finished quarter, drawn as the timeline */
  trail: (RouteId | null)[];
  deck: string[];
  deckPos: number;
  resolved: Resolved | null;
  /** Trust, -5 to 5, with everybody who has been on a card */
  bonds: Partial<Record<CastId, number>>;
  /** What you did with this quarter's feed. Indices into FEED[qi] */
  feedUse: { repost?: number; bot?: { i: number; right: boolean }; tip?: number };
  /** The one time somebody comes and gets you */
  rescue: { who: CastId; kind: 'cash' | 'sanity'; qi: number; amount: number; shown: boolean } | null;
  seen: string[];
  /** Cards from earlier lives on this computer */
  known?: string[];
  nvdaShares: number;
  nvdaBasis: number;
  gpus: number;
  gpuBasis: number;
  gpusSold: number;
  gpuProfit: number;
  stockProfit: number;
  sub: SubTier;
  hustles: ActiveHustle[];
  exits: number;
  debt: number;
  time: number;
  /** Taken off next quarter's time, when this one was too much */
  timeOwed?: number;
  /** The last quarter a bar at one of its ends came knocking */
  barAt?: number;
  salary: number;
  radar: number;
  familyPressure: number;
  ultimatums: number;
  earnedThisQuarter: number;
  actions: Record<string, number>;
  /** What you did with your time a quarter ago */
  lastPlan?: Record<string, number>;
  pendingMinigame: MiniGameId | null;
  minigameResults: Partial<Record<MiniGameId, string>>;
  summary: QuarterSummary | null;
  feed: SocialPost[];
  history: { qi: number; netWorth: number; stats: Record<StatKey, number> }[];
  /** weight: how hard the decision hit, for the report card */
  decisions: { qi: number; title: string; label: string; weight?: number; who?: CastId; tone?: 'good' | 'bad'; /** How it sat with you: below zero is regret */ feel?: number; /** Somebody else behind the portrait */ guest?: boolean }[];
  scandals: number;
  endingId: string | null;
  rng: number;
  mode?: GameMode;
  marketTwist?: MarketTwistId;
  marketSeed?: number;
  dailyKey?: string;
  botsCaught?: number;
  botStreak?: number;
  threat?: QuarterThreat | null;
  threatsPassed?: number;
}

export interface QuarterThreat {
  id: string;
  title: string;
  telegraph: string;
  checkLabel: string;
  kind: 'cash' | 'sanity' | 'authenticity' | 'aiSkill' | 'hype' | 'radar' | 'worth';
  target: number;
  altKind?: 'authenticity' | 'aiSkill' | 'sanity';
  altTarget?: number;
  reward: StatDelta;
  penalty: StatDelta;
  radarPenalty?: number;
  rewardText: string;
  penaltyText: string;
}

export interface ChoiceHint {
  key: StatKey | 'radar';
  dir: -2 | -1 | 1 | 2;
}

export interface ChoiceProfile {
  tier: 'safe' | 'risky' | 'neutral';
  hints: ChoiceHint[];
}

export type ScoreGrade = 'S+' | 'S' | 'A' | 'B' | 'C' | 'D';

export interface RunRecord {
  id: string;
  date: string;
  classId: CharacterClassId;
  endingId: string;
  endingTitle: string;
  lifeName: string;
  survived: boolean;
  quarters: number;
  score: number;
  grade: ScoreGrade;
  worth: number;
  sanity: number;
  authenticity: number;
  guests: number;
  botsCaught: number;
  route: RouteId | null;
  playerName?: string;
  submitted?: boolean;
}

export interface Codex {
  endings: string[];
  titles: string[];
  classes: CharacterClassId[];
  seenCards: string[];
  bestWorth: number;
  runs: number;
  bestBotStreak: number;
  bestScore?: number;
  bestQuarter?: number;
  history?: RunRecord[];
}
