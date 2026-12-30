import type { CharacterClassId, GameState, RouteId, RunRecord, ScoreGrade } from '../types/game';

export interface ScoreBreakdown {
  survival: number;
  mind: number;
  humanity: number;
  wealth: number;
  bonds: number;
}

export interface SurvivalScore {
  total: number;
  grade: ScoreGrade;
  breakdown: ScoreBreakdown;
}

/**
 * Balanced 0–1000 AI Survival Score.
 * Wealth is capped logarithmically (max 120) so pure stock grinding cannot dominate.
 */
export function computeSurvivalScore(s: GameState, worth: number, guestsCount: number): SurvivalScore {
  const survived = s.phase === 'ENDING' && s.endingId !== 'aegean_tomato';
  const survival = Math.min(
    500,
    Math.min(18, s.qi + 1) * 20 + (survived ? 120 : 0) + (survived && !s.rescue ? 20 : 0) + Math.min(40, (s.threatsPassed ?? 0) * 5),
  );
  const mind = Math.round(Math.max(0, Math.min(100, s.stats.sanity)) * 1.5);
  const humanity = Math.min(
    150,
    Math.round(Math.max(0, Math.min(100, s.stats.authenticity)) * 1.1) + Math.min(40, (s.botsCaught ?? 0) * 8),
  );
  const wealth = worth <= 0 ? 0 : Math.min(120, Math.round(Math.log10(1 + worth / 800) * 58));
  const bonds = Math.min(80, guestsCount * 20);
  const total = Math.min(1000, survival + mind + humanity + wealth + bonds);
  const grade: ScoreGrade =
    total >= 900 ? 'S+' : total >= 820 ? 'S' : total >= 720 ? 'A' : total >= 580 ? 'B' : total >= 420 ? 'C' : 'D';
  return { total, grade, breakdown: { survival, mind, humanity, wealth, bonds } };
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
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
  date: string;
  rank?: number;
  isYou?: boolean;
}

export interface LeaderboardFilter {
  classId?: CharacterClassId | 'all';
  sort?: 'score' | 'worth';
  limit?: number;
}

export interface LeaderboardProvider {
  readonly mode: 'preview' | 'live';
  fetch(filter?: LeaderboardFilter): Promise<LeaderboardEntry[]>;
  submit(entry: LeaderboardEntry): Promise<{ entry: LeaderboardEntry; rank: number; total: number }>;
}

const STORAGE_KEY = 'survive-the-ai-age:leaderboard';
const memoryFallback = new Map<string, string>();

function readRaw(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return memoryFallback.get(STORAGE_KEY) ?? null;
  }
}

function writeRaw(val: string) {
  try {
    localStorage.setItem(STORAGE_KEY, val);
  } catch {
    memoryFallback.set(STORAGE_KEY, val);
  }
}

function sanitizeHandle(name: string): string {
  const cleaned = name.trim().replace(/\s+/g, ' ').slice(0, 20);
  return cleaned || 'Anonymous';
}

function loadUserEntries(): LeaderboardEntry[] {
  const raw = readRaw();
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((e) => ({ ...e, isYou: true }));
  } catch {
    return [];
  }
}

function saveUserEntries(entries: LeaderboardEntry[]) {
  writeRaw(JSON.stringify(entries.slice(0, 100)));
}

/** Realistic preview entries across all 6 characters using real endings from src/data/endings.ts. */
const PREVIEW_ENTRIES: LeaderboardEntry[] = [
  {
    id: 'seed_01', playerName: 'maya_irl', classId: 'white_collar', endingId: 'certified_human',
    endingTitle: 'Certified Actual Human', lifeName: 'The Calmest Desk on Earth', survived: true, quarters: 18,
    score: 938, grade: 'S+', worth: 48200, sanity: 88, authenticity: 92, guests: 4, botsCaught: 5, route: 'human', date: '2026-12-29T18:10:00Z',
  },
  {
    id: 'seed_02', playerName: 'kadir.dev', classId: 'student', endingId: 'last_dinosaur',
    endingTitle: 'The Last Dinosaur in the Office', lifeName: 'Senior Prompt Witness', survived: true, quarters: 18,
    score: 904, grade: 'S+', worth: 31500, sanity: 81, authenticity: 85, guests: 4, botsCaught: 4, route: 'builder', date: '2026-12-28T21:40:00Z',
  },
  {
    id: 'seed_03', playerName: 'post_office_leo', classId: 'retiree', endingId: 'last_natural',
    endingTitle: 'The One Who Missed It', lifeName: 'Unscammable Legend', survived: true, quarters: 18,
    score: 882, grade: 'S', worth: 19400, sanity: 86, authenticity: 96, guests: 4, botsCaught: 2, route: 'offline', date: '2026-12-28T16:22:00Z',
  },
  {
    id: 'seed_04', playerName: 'nina_draws', classId: 'artist', endingId: 'certified_human',
    endingTitle: 'Certified Actual Human', lifeName: 'Thumbprint Merchant', survived: true, quarters: 18,
    score: 869, grade: 'S', worth: 24800, sanity: 76, authenticity: 98, guests: 3, botsCaught: 5, route: 'human', date: '2026-12-27T19:05:00Z',
  },
  {
    id: 'seed_05', playerName: 'quant_deniz', classId: 'white_collar', endingId: 'silicon_ghost',
    endingTitle: 'Silicon Valley Ghost', lifeName: 'Quiet Exit Specialist', survived: true, quarters: 18,
    score: 846, grade: 'S', worth: 142000, sanity: 69, authenticity: 61, guests: 3, botsCaught: 3, route: 'trader', date: '2026-12-27T11:30:00Z',
  },
  {
    id: 'seed_06', playerName: 'vest_theory', classId: 'bro', endingId: 'gpu_smuggler',
    endingTitle: 'The Graphics Card Smuggler', lifeName: 'Lord of the Thermal Paste', survived: true, quarters: 18,
    score: 821, grade: 'S', worth: 118500, sanity: 64, authenticity: 52, guests: 3, botsCaught: 3, route: 'trader', date: '2026-12-26T22:15:00Z',
  },
  {
    id: 'seed_07', playerName: 'basement_fox', classId: 'neet', endingId: 'slop_emperor',
    endingTitle: 'Emperor of Slop', lifeName: 'Night-Shift Trend Oracle', survived: true, quarters: 18,
    score: 794, grade: 'A', worth: 62900, sanity: 61, authenticity: 44, guests: 3, botsCaught: 4, route: 'hustler', date: '2026-12-26T04:12:00Z',
  },
  {
    id: 'seed_08', playerName: 'june_fan_club', classId: 'retiree', endingId: 'certified_human',
    endingTitle: 'Certified Actual Human', lifeName: 'Cake & CRT Diplomat', survived: true, quarters: 18,
    score: 778, grade: 'A', worth: 14300, sanity: 74, authenticity: 89, guests: 2, botsCaught: 1, route: 'human', date: '2026-12-25T15:40:00Z',
  },
  {
    id: 'seed_09', playerName: 'final_year_sam', classId: 'student', endingId: 'agi_pet',
    endingTitle: 'House Pet of the AGI', lifeName: 'Polite Intern of 2027', survived: true, quarters: 18,
    score: 752, grade: 'A', worth: 12100, sanity: 68, authenticity: 72, guests: 2, botsCaught: 2, route: 'builder', date: '2026-12-25T09:18:00Z',
  },
  {
    id: 'seed_10', playerName: 'ink_over_slop', classId: 'artist', endingId: 'last_natural',
    endingTitle: 'The One Who Missed It', lifeName: 'Oil Paint Holdout', survived: true, quarters: 18,
    score: 734, grade: 'A', worth: 8900, sanity: 66, authenticity: 91, guests: 1, botsCaught: 2, route: 'offline', date: '2026-12-24T17:50:00Z',
  },
  {
    id: 'seed_11', playerName: 'router_survivor', classId: 'neet', endingId: 'gpu_smuggler',
    endingTitle: 'The Graphics Card Smuggler', lifeName: 'Bedroom Data Center', survived: true, quarters: 18,
    score: 702, grade: 'B', worth: 74200, sanity: 48, authenticity: 41, guests: 1, botsCaught: 3, route: 'trader', date: '2026-12-23T23:05:00Z',
  },
  {
    id: 'seed_12', playerName: 'early_to_rent', classId: 'bro', endingId: 'slop_emperor',
    endingTitle: 'Emperor of Slop', lifeName: 'Engagement Farmer Pro', survived: true, quarters: 18,
    score: 668, grade: 'B', worth: 38400, sanity: 42, authenticity: 29, guests: 2, botsCaught: 1, route: 'hustler', date: '2026-12-23T14:22:00Z',
  },
  {
    id: 'seed_13', playerName: 'aegean_escape', classId: 'white_collar', endingId: 'aegean_tomato',
    endingTitle: 'Organic Tomatoes by the Sea', lifeName: 'Two Goats & No Slack', survived: false, quarters: 18,
    score: 612, grade: 'B', worth: 16200, sanity: 54, authenticity: 84, guests: 2, botsCaught: 1, route: 'offline', date: '2026-12-22T18:00:00Z',
  },
  {
    id: 'seed_14', playerName: 'leverage_enjoyer', classId: 'bro', endingId: 'bankrupt_bro',
    endingTitle: 'Rugged by the Rent', lifeName: 'Conviction Without Rent', survived: false, quarters: 11,
    score: 540, grade: 'C', worth: -620, sanity: 36, authenticity: 45, guests: 1, botsCaught: 1, route: 'trader', date: '2026-12-21T20:11:00Z',
  },
];

function mergeAndSort(filter?: LeaderboardFilter): LeaderboardEntry[] {
  const byId = new Map<string, LeaderboardEntry>();
  for (const e of PREVIEW_ENTRIES) byId.set(e.id, { ...e, isYou: false });
  for (const u of loadUserEntries()) byId.set(u.id, { ...u, isYou: true });

  let list = [...byId.values()];
  if (filter?.classId && filter.classId !== 'all') {
    list = list.filter((e) => e.classId === filter.classId);
  }
  const sort = filter?.sort ?? 'score';
  list.sort((a, b) => {
    const diff = sort === 'worth' ? b.worth - a.worth : b.score - a.score;
    if (diff !== 0) return diff;
    return b.date.localeCompare(a.date);
  });
  const ranked = list.map((e, i) => ({ ...e, rank: i + 1 }));
  return filter?.limit ? ranked.slice(0, filter.limit) : ranked;
}

const localPreviewProvider: LeaderboardProvider = {
  mode: 'preview',
  async fetch(filter) {
    return mergeAndSort(filter);
  },
  async submit(entry) {
    const clean: LeaderboardEntry = {
      ...entry,
      playerName: sanitizeHandle(entry.playerName),
      isYou: true,
    };
    const existing = loadUserEntries().filter((e) => e.id !== clean.id);
    saveUserEntries([clean, ...existing]);
    const all = mergeAndSort({ sort: 'score' });
    const found = all.find((e) => e.id === clean.id);
    return { entry: found ?? clean, rank: found?.rank ?? all.length, total: all.length };
  },
};

/**
 * Swap this single export with a Firestore or REST adapter once a backend is connected.
 * Every UI surface reads and submits strictly through `LeaderboardProvider`.
 */
export const leaderboard: LeaderboardProvider = localPreviewProvider;

export function runToLeaderboardEntry(run: RunRecord, playerName: string): LeaderboardEntry {
  return {
    id: run.id,
    playerName: sanitizeHandle(playerName),
    classId: run.classId,
    endingId: run.endingId,
    endingTitle: run.endingTitle,
    lifeName: run.lifeName,
    survived: run.survived,
    quarters: run.quarters,
    score: run.score,
    grade: run.grade,
    worth: run.worth,
    sanity: run.sanity,
    authenticity: run.authenticity,
    guests: run.guests,
    botsCaught: run.botsCaught,
    route: run.route,
    date: run.date,
    isYou: true,
  };
}
