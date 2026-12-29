import type { Buzz, CharacterClassId, GameEvent } from '../types/game';
import { BUZZ_A } from './buzz/buzzA';
import { BUZZ_B } from './buzz/buzzB';
import { BUZZ_C } from './buzz/buzzC';
import type { BuzzMap } from './eventKit';
import { EVENTS_22_23 } from './events2223';
import { EVENTS_24_25 } from './events2425';
import { EVENTS_26_27 } from './events2627';
import { BAR_EVENTS, BUZZ_BARS } from './eventsBars';
import { BUZZ_CAST, CAST_EVENTS } from './eventsCast';
import { ECHO_EVENTS } from './eventsEcho';
import { fits } from './fits';
import { LIFE_EVENTS } from './eventsLives';
import { BUZZ_NEWS, NEWS_EVENTS } from './eventsNews';
import { OFFLINE_EVENTS } from './eventsOffline';
import { BUZZ_PEOPLE, PEOPLE_EVENTS } from './eventsPeople';
import { BUZZ_RETIREE, RETIREE_EVENTS, tooYoung } from './eventsRetiree';
import { ROUTE_EVENTS } from './eventsRoutes';
import { BUZZ_TIES, TIE_EVENTS } from './eventsTies';

export const EVENTS: GameEvent[] = [
  ...EVENTS_22_23, ...EVENTS_24_25, ...EVENTS_26_27, ...NEWS_EVENTS, ...ROUTE_EVENTS, ...OFFLINE_EVENTS, ...ECHO_EVENTS, ...PEOPLE_EVENTS, ...TIE_EVENTS, ...CAST_EVENTS, ...RETIREE_EVENTS, ...LIFE_EVENTS, ...BAR_EVENTS,
];

/** Does this card belong in this person's life? */
const YOUNG_ONLY = new Set(EVENTS.filter(tooYoung).map((e) => e.id));
export const suits = (id: string, who: CharacterClassId): boolean => fits(id, who) && !(who === 'retiree' && YOUNG_ONLY.has(id));

const BY_ID = new Map(EVENTS.map((e) => [e.id, e]));
export const eventById = (id: string) => BY_ID.get(id)!;

const BUZZ: BuzzMap = { ...BUZZ_A, ...BUZZ_B, ...BUZZ_C, ...BUZZ_NEWS, ...BUZZ_PEOPLE, ...BUZZ_TIES, ...BUZZ_CAST, ...BUZZ_RETIREE, ...BUZZ_BARS };
/** Everything your phone has to say about one answer. */
export function buzzOf(e: GameEvent, choiceId: string): Buzz[] {
  const i = e.choices.findIndex((c) => c.id === choiceId), c = e.choices[i], own = c.socialPostTrigger;
  return [
    ...(own ? [{ kind: 'post' as const, from: own.author, text: own.content, likes: own.likes }] : []),
    ...[c.buzz ?? BUZZ[e.id]?.[i]].filter((b) => !!b),
  ];
}

/** Flags that a later card is waiting for. Setting one of these is a decision that will come back. */
export const AWAITED = new Set(EVENTS.flatMap((e) => (e.requiredFlag ? [e.requiredFlag] : [])));

/** The dated headlines everybody gets. They come with a jingle. */
export const isNews = (e: GameEvent) => !!e.must && !e.classes && !e.requiredFlag && !e.route && e.year > 0 && e.year < 2027;
