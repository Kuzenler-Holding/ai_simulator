import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import { eventById } from '../data/events';
import { describeLife } from '../data/lives';
import type { CharacterClassId, Codex, GameMode, GameState, MarketTwistId } from '../types/game';
import * as E from './engine';

export interface StartOpts { mode?: GameMode; twist?: MarketTwistId; dailyKey?: string }
interface Settings {
  muted: boolean;
  music: number;
  fx: number;
  /** Play real-recorded character blabla dialogue voices */
  voices: boolean;
  /** Has read how it works */
  briefed: boolean;
  /** Bigger keycap hints, poll copy button, optional chat timer */
  streamerMode: boolean;
  /** Optional 30s visual poll timer while streamer mode is enabled */
  pollTimer: boolean;
}
export const emptyCodex = (): Codex => ({
  endings: [], titles: [], classes: [], seenCards: [], bestWorth: 0, runs: 0, bestBotStreak: 0,
});
interface Store extends Settings {
  game: GameState;
  codex: Codex;
  lastRunNew?: { ending: boolean; title: boolean };
  start(id: CharacterClassId, opts?: StartOpts): void;
  /** Runs one engine rule on a copy of the state */
  act(fn: (s: GameState) => void): void;
  restart(): void;
  set(p: Partial<Settings>): void;
}

/** localStorage can be blocked (private windows, embedded pages). The game then simply does not save. */
const memory = new Map<string, string>();
const storage: StateStorage = {
  getItem: (k) => { try { return localStorage.getItem(k); } catch { return memory.get(k) ?? null; } },
  setItem: (k, v) => { try { localStorage.setItem(k, v); } catch { memory.set(k, v); } },
  removeItem: (k) => { try { localStorage.removeItem(k); } catch { memory.delete(k); } },
};

/** A save can hold cards that have been taken out since. Skip them, and go straight to the market if none are left. */
function dropGoneCards(g: GameState): GameState {
  if (g.deck.every((id) => eventById(id))) return g;
  const here = eventById(g.deck[g.deckPos]), deck = g.deck.filter((id) => eventById(id));
  const deckPos = g.deck.slice(0, g.deckPos).filter((id) => eventById(id)).length;
  return { ...g, deck, deckPos, resolved: here ? g.resolved : null, phase: g.phase === 'EVENT_DECK' && deckPos >= deck.length ? 'ACTION_MARKET' : g.phase };
}

function addUnique<T>(list: T[], items: T[]): T[] {
  const s = new Set(list);
  let changed = false;
  for (const x of items) if (x && !s.has(x)) { s.add(x); changed = true; }
  return changed ? [...s] : list;
}

export const useGame = create<Store>()(persist((set) => ({
  game: E.initialState(),
  codex: emptyCodex(),
  muted: false, music: 0.8, fx: 0.9, voices: true, briefed: false, streamerMode: false, pollTimer: true,
  lastRunNew: undefined,
  start: (id, opts) => set(({ codex }) => ({ game: E.startGame(id, (Math.random() * 2 ** 31) | 0, { ...opts, known: codex.seenCards }), lastRunNew: undefined })),
  act: (fn) => set((state) => {
    const next = structuredClone(state.game);
    fn(next);
    let codex = state.codex;
    let lastRunNew = state.lastRunNew;
    const seenCards = addUnique(codex.seenCards, next.seen);
    const bestBotStreak = Math.max(codex.bestBotStreak, next.botStreak ?? 0);
    if (seenCards !== codex.seenCards || bestBotStreak !== codex.bestBotStreak) {
      codex = { ...codex, seenCards, bestBotStreak };
    }
    const endedNow = state.game.phase !== next.phase && (next.phase === 'ENDING' || next.phase === 'GAME_OVER') && !!next.endingId && !!next.classId;
    if (endedNow) {
      const worth = Math.round(E.netWorth(next));
      const life = describeLife(next, worth);
      const isNewEnding = !codex.endings.includes(next.endingId!);
      const isNewTitle = !codex.titles.includes(life.name);
      const survived = next.phase === 'ENDING' && next.endingId !== 'aegean_tomato';
      codex = {
        ...codex,
        endings: addUnique(codex.endings, [next.endingId!]),
        titles: addUnique(codex.titles, [life.name]),
        classes: survived ? addUnique(codex.classes, [next.classId!]) : codex.classes,
        bestWorth: codex.runs === 0 ? worth : Math.max(codex.bestWorth, worth),
        runs: codex.runs + 1,
      };
      lastRunNew = { ending: isNewEnding, title: isNewTitle };
    }
    return { game: next, codex, lastRunNew };
  }),
  restart: () => set({ game: E.initialState(), lastRunNew: undefined }),
  set: (p) => set(p),
}), {
  name: 'survive-the-ai-age',
  version: 3,
  storage: createJSONStorage(() => storage),
  partialize: ({ game, codex, muted, music, fx, voices, briefed, streamerMode, pollTimer }) => ({ game, codex, muted, music, fx, voices, briefed, streamerMode, pollTimer }),
  merge: (saved, now) => {
    const p = (saved ?? {}) as Partial<Store>;
    const codex = { ...emptyCodex(), ...(p.codex ?? {}) };
    return {
      ...now,
      ...p,
      codex,
      voices: p.voices ?? true,
      streamerMode: !!p.streamerMode,
      pollTimer: p.pollTimer ?? true,
      game: !p.game || (p.game.phase as string) === 'PROMISE' ? E.initialState() : dropGoneCards(p.game),
    };
  },
  // A save from an older version of the rules resets active run while preserving settings & Codex
  migrate: (old) => {
    const o = (old ?? {}) as Partial<Store>;
    return {
      game: E.initialState(),
      codex: { ...emptyCodex(), ...(o.codex ?? {}) },
      muted: !!o.muted,
      music: o.music ?? 0.8,
      fx: o.fx ?? 0.9,
      voices: o.voices ?? true,
      briefed: !!o.briefed,
      streamerMode: !!o.streamerMode,
      pollTimer: o.pollTimer ?? true,
    };
  },
}));
