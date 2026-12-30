import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import { eventById } from '../data/events';
import type { CharacterClassId, GameState } from '../types/game';
import * as E from './engine';

interface Settings { muted: boolean; music: number; fx: number; /** Has read how it works */ briefed: boolean; /** Every card met in any life so far */ met: string[] }
interface Store extends Settings {
  game: GameState;
  start(id: CharacterClassId): void;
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

const also = ({ met, game }: { met: string[]; game: GameState }) => [...new Set([...met, ...game.seen])];

export const useGame = create<Store>()(persist((set) => ({
  game: E.initialState(),
  muted: false, music: 0.8, fx: 0.9, briefed: false, met: [],
  start: (id) => set((s) => { const met = also(s); return { met, game: E.startGame(id, (Math.random() * 2 ** 31) | 0, met) }; }),
  act: (fn) => set(({ game }) => { const next = structuredClone(game); fn(next); return { game: next }; }),
  restart: () => set((s) => ({ met: also(s), game: E.initialState() })),
  set: (p) => set(p),
}), {
  name: 'survive-the-ai-age',
  version: 2,
  storage: createJSONStorage(() => storage),
  partialize: ({ game, muted, music, fx, briefed, met }) => ({ game, muted, music, fx, briefed, met }),
  // The roof scene that opened a run is gone. Whoever was still standing there starts at the front door
  merge: (saved, now) => { const p = (saved ?? {}) as Partial<Store>; return { ...now, ...p, game: !p.game || (p.game.phase as string) === 'PROMISE' ? E.initialState() : dropGoneCards(p.game) }; },
  // A save from an older version of the rules cannot be continued safely
  migrate: (old) => ({ game: E.initialState(), muted: !!(old as Partial<Settings> | null)?.muted, music: 0.8, fx: 0.9, briefed: false, met: [] }),
}));
