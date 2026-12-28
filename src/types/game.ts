import type { CastId } from '../data/cast';

export type CharacterClassId = 'white_collar' | 'neet' | 'student';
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
export type MiniGameId = 'detector' | 'real_or_slop' | 'vibe_fix';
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

export interface SocialPost {
  platform: Platform;
  author: string;
  content: string;
  likes: string;
  /** Hints at next quarter's market */
  rumor?: boolean;
  /** Triggered by a player decision */
  mine?: boolean;
  qi?: number;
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

export interface GameState {
  phase: GamePhase;
  classId: CharacterClassId | null;
  qi: number;
  stats: Record<StatKey, number>;
  flags: string[];
  /** Where each flag came from, so later cards can say which decision caused them */
  origins: Record<string, { qi: number; label: string }>;
  routePoints: Record<RouteId, number>;
  route: RouteId | null;
  /** Dominant route of every finished quarter, drawn as the timeline */
  trail: (RouteId | null)[];
  deck: string[];
  deckPos: number;
  resolved: { choiceId: string; applied: StatDelta; notes: string[] } | null;
  seen: string[];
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
  salary: number;
  radar: number;
  familyPressure: number;
  ultimatums: number;
  earnedThisQuarter: number;
  actions: Record<string, number>;
  pendingMinigame: MiniGameId | null;
  minigameResults: Partial<Record<MiniGameId, string>>;
  summary: QuarterSummary | null;
  feed: SocialPost[];
  history: { qi: number; netWorth: number; stats: Record<StatKey, number> }[];
  /** weight: how hard the decision hit, for the report card */
  decisions: { qi: number; title: string; label: string; weight?: number }[];
  scandals: number;
  endingId: string | null;
  rng: number;
}
