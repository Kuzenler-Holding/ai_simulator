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
export type Platform = 'X' | 'LinkedIn' | 'Eksi';
export type SubTier = 0 | 20 | 200;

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
  /** Gelecek çeyreğe dair ipucu taşıyan "dedikodu" gönderisi */
  rumor?: boolean;
  /** Oyuncunun kararıyla tetiklendi */
  mine?: boolean;
  qi?: number;
}

/** Stat dışı etkiler: motor bunları store/engine.ts içinde uygular. */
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
  /** Beyaz yakanın optimizasyon radarına etkisi */
  radar?: number;
  special?: SpecialEffect;
}

export interface GameEvent {
  id: string;
  /** 0 ise takvime bağlı değildir, boşluk doldurur */
  year: number;
  quarter: 1 | 2 | 3 | 4;
  classes?: CharacterClassId[];
  requiredFlag?: string;
  excludedFlag?: string;
  /** Destede mutlaka yer alır */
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
  /** Doygunluk 1.0 iken çeyreklik brüt gelir */
  baseIncome: number;
  slopPenaltyRate: number;
  sanityDrainPerQuarter: number;
  /** Çeyrek başına ifşa olma yüzdesi */
  authenticityRisk: number;
  requirements?: Partial<Record<StatKey, number>>;
  /** İnsan işi: doygunluğa uğramaz, inandırıcılıkla büyür */
  human?: boolean;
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
  usdTry: number;
  /** "Aaa bu da olmuştu" kutusu: gerçek olaylar */
  facts: string[];
  /** Çip krizinde karaborsa satış çarpanı */
  gpuPremium?: number;
}

export interface CharacterClass {
  id: CharacterClassId;
  name: string;
  nick: string;
  pitch: string;
  strengths: string[];
  risks: string[];
  difficulty: 'Kolay' | 'Orta' | 'Zor';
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
  text: string;
  epilogue: string;
}

export interface GameState {
  phase: GamePhase;
  classId: CharacterClassId | null;
  qi: number;
  stats: Record<StatKey, number>;
  flags: string[];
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
  decisions: { qi: number; title: string; label: string }[];
  scandals: number;
  endingId: string | null;
  rng: number;
}
