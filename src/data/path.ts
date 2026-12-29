import type { CastId } from './cast';
import type { GameState, RouteId } from '../types/game';

/**
 * What your answers turn you into. Every answer leans on one of five ways to live; at each rung the
 * name for you changes and something new stands in your room. Shown after an answer, never before.
 */
export type ThingId =
  | 'screen' | 'server' | 'arm' | 'printer' | 'ringlight' | 'mic' | 'neon' | 'plaque' | 'plant' | 'mug' | 'letters' | 'guitar'
  | 'chart' | 'dollar' | 'wall' | 'safe' | 'books' | 'radio' | 'bike' | 'telescope';
interface Rung { at: number; you: string; id: ThingId; thing: string }
const rungs = (...r: [string, ThingId, string][]): Rung[] => r.map(([you, id, thing], i) => ({ at: [1, 5, 11, 20][i], you, id, thing }));
export const PATHS: Record<RouteId, Rung[]> = {
  builder: rungs(['Tinkerer', 'screen', 'a second screen'], ['Tool builder', 'server', 'a server that hums at night'], ['Indie developer', 'arm', 'a robot arm that waves'], ['Inventor', 'printer', 'a 3D printer, mid-dragon']),
  hustler: rungs(['Occasional poster', 'ringlight', 'a ring light'], ['Growing account', 'mic', 'a microphone on a spring'], ['Content creator', 'neon', 'a neon sign that says LIVE'], ['Personal brand', 'plaque', 'a gold plaque from a platform']),
  human: rungs(['Good neighbor', 'plant', 'a plant on the windowsill'], ['Maker of things', 'mug', 'a mug that leans to the left'], ['Craftsperson', 'letters', 'letters pinned to the wall'], ['Go-to person', 'guitar', 'a guitar somebody left for you']),
  trader: rungs(['Small investor', 'chart', 'a chart you check at night'], ['Stock picker', 'dollar', 'your first dollar, framed'], ['Day trader', 'wall', 'a ticker over the window'], ['Professional gambler', 'safe', 'a safe']),
  offline: rungs(['Bystander', 'books', 'a stack of paper books'], ['Hard to reach', 'radio', 'a radio with a dial'], ['Off the grid', 'bike', 'a bicycle'], ['Free person', 'telescope', 'a telescope']),
};
/** The small print of a life, when nothing big changed. Cycled per path. */
const DRIFT: Record<RouteId, string[]> = {
  builder: ['You close the laptop a little later than last week.', 'You have started to think in small programs.', 'Dinner was at the keyboard again.', 'You fixed something nobody had asked about.', 'You explain things with arrows now.'],
  hustler: ['You check the numbers before you brush your teeth.', 'You caught yourself framing breakfast.', 'You talk a little like a caption now.', 'Strangers know your face slightly better than your neighbors do.', 'You have a good side. You know which one.'],
  human: ['Your handwriting is getting better.', 'Somebody held the door for you today, by name.', 'Your phone rang, and it was a person.', 'You were late, because you stopped to talk.', 'People have started to bring you things that need fixing.'],
  trader: ['You read the price before the headline now.', 'You know what time it is in Tokyo.', 'You did the math on your lunch.', 'You slept with the phone face up.', 'You call it a position. Even the sofa.'],
  offline: ['The evening was longer than usual. You liked it.', 'You missed a trend completely.', 'You know the names of three birds now.', 'Nobody could reach you for an hour, and nothing happened.', 'You looked out of the window for a while.'],
};

export const rungOf = (points: number, r: RouteId): Rung | undefined => PATHS[r].filter((x) => points >= x.at).pop();
export const thingsOf = (s: GameState): ThingId[] =>
  (Object.keys(PATHS) as RouteId[]).flatMap((r) => PATHS[r].filter((x) => s.routePoints[r] >= x.at).map((x) => x.id));

/** The path you have answered for most often. Null before the first answer. */
export function selfOf(s: GameState): string | null {
  const lead = (Object.keys(PATHS) as RouteId[]).reduce((a, b) => (s.routePoints[b] > s.routePoints[a] || (s.routePoints[b] === s.routePoints[a] && b === s.route) ? b : a));
  return rungOf(s.routePoints[lead], lead)?.you ?? null;
}
export function jobOf(s: GameState): string {
  const has = (f: string) => s.flags.includes(f), own = s.hustles.length > 0;
  if (s.classId === 'white_collar' && !has('laid_off')) return s.radar >= 70 ? 'Office job, on the list' : s.radar >= 40 ? 'Office job, being watched' : 'Office job, safe for now';
  if (has('junior_job')) return 'Junior developer';
  if (s.classId === 'student' && !has('graduated')) return 'Student';
  if (s.classId === 'bro') return own ? 'Founder, allegedly' : s.stats.hype >= 25 ? 'Paid opinions' : 'Off the air';
  if (s.classId === 'retiree') return own ? 'Retired, but busy' : 'Retired';
  if (s.classId === 'artist') return own ? 'Artist with a side job' : s.qi < 8 ? 'Illustrator' : 'Illustrator, rarely paid';
  if (own) return 'Self-employed';
  return s.classId === 'white_collar' ? 'Laid off' : s.classId === 'student' ? 'Graduate, no job' : 'No job';
}

/** How one answer moved your life. */
export interface LifeStep { job?: [string, string]; self?: [string | null, string]; thing?: { id: ThingId; name: string }; drift?: string }
export function lifeStep(was: { job: string; self: string | null; things: ThingId[] }, s: GameState, route?: RouteId): LifeStep {
  const job = jobOf(s), self = selfOf(s), out: LifeStep = {};
  if (job !== was.job) out.job = [was.job, job];
  if (self && self !== was.self) out.self = [was.self, self];
  const id = thingsOf(s).find((t) => !was.things.includes(t));
  if (id) out.thing = { id, name: Object.values(PATHS).flat().find((x) => x.id === id)!.thing };
  if (!id && !out.job && !out.self && route) out.drift = DRIFT[route][Math.floor(s.routePoints[route]) % DRIFT[route].length];
  return out;
}
export const lifeNow = (s: GameState) => ({ job: jobOf(s), self: selfOf(s), things: thingsOf(s) });

/** Portraits that stand for one and the same person every time. The others are a different face behind the same mask. */
export const SAME_PERSON = new Set<CastId>(['boss', 'trent', 'director', 'raj', 'dad', 'mom', 'granny', 'uncle', 'kid', 'professor', 'friend', 'rosa', 'barber']);
