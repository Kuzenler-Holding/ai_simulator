import type { GameEvent } from '../types/game';
import { ECHO_EVENTS } from './eventsEcho';
import { ROUTE_EVENTS } from './eventsRoutes';
import { OFFLINE_EVENTS } from './eventsOffline';
import { EVENTS_22_23 } from './events2223';
import { EVENTS_24_25 } from './events2425';
import { EVENTS_26_27 } from './events2627';

export const EVENTS: GameEvent[] = [...EVENTS_22_23, ...EVENTS_24_25, ...EVENTS_26_27, ...ROUTE_EVENTS, ...OFFLINE_EVENTS, ...ECHO_EVENTS];

const BY_ID = new Map(EVENTS.map((e) => [e.id, e]));
export const eventById = (id: string) => BY_ID.get(id)!;
