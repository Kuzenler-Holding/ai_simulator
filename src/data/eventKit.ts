import type { Buzz, CharacterClassId, EventChoice, GameEvent, Platform, RouteId, StatDelta } from '../types/game';

/** Shorthand for writing cards. The output is the GameEvent model from types/game.ts. */
export const fx = (cash: number, sanity: number, authenticity: number, aiSkill: number, hype: number): StatDelta => {
  const d: StatDelta = { cash, sanity, authenticity, aiSkill, hype };
  (Object.keys(d) as (keyof StatDelta)[]).forEach((k) => d[k] === 0 && delete d[k]);
  return d;
};

const ROUTE: Record<'B' | 'G' | 'H' | 'T' | 'O', RouteId> = { O: 'offline', B: 'builder', G: 'hustler', H: 'human', T: 'trader' };
type Extra = Partial<Omit<EventChoice, 'id' | 'label' | 'effects' | 'outcomeText' | 'route'>>;
type RawChoice = Omit<EventChoice, 'id'>;

/** route: B builder, G grifter, H human, T speculator, O stays out of it, '' neutral */
export const ch = (route: 'B' | 'G' | 'H' | 'T' | 'O' | '', label: string, effects: StatDelta, outcomeText: string, extra: Extra = {}): RawChoice => ({
  label, effects, outcomeText, ...(route ? { route: ROUTE[route] } : {}), ...extra,
});

export const post = (platform: Platform, author: string, content: string, likes: string) => ({
  socialPostTrigger: { platform, author, content, likes },
});

export const W: CharacterClassId[] = ['white_collar'];
export const N: CharacterClassId[] = ['neet'];
export const S: CharacterClassId[] = ['student'];

type Opts = Partial<Pick<GameEvent, 'classes' | 'requiredFlag' | 'excludedFlag' | 'must' | 'route' | 'from' | 'speaker' | 'bond'>>;

export const ev = (
  id: string, year: number, quarter: 1 | 2 | 3 | 4, tag: string, title: string, description: string,
  choices: RawChoice[], opts: Opts = {},
): GameEvent => ({
  id, year, quarter, tag, title, description, ...opts,
  choices: choices.map((c, i) => ({ id: 'abcd'[i], ...c })),
});

/** One buzz per answer, in the order of the answers. */
export type BuzzMap = Record<string, [Buzz, Buzz, Buzz, Buzz] | [Buzz, Buzz, Buzz]>;
/** A stranger posts about it */
export const x = (from: string, text: string, likes: string): Buzz => ({ kind: 'post', from, text, likes });
/** Somebody you know writes to you */
export const dm = (from: string, text: string): Buzz => ({ kind: 'dm', from, text });
/** An app, a bank or an institution notifies you */
export const push = (from: string, text: string): Buzz => ({ kind: 'push', from, text });
