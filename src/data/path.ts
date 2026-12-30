export { SAME_PERSON } from './cast';
import type { GameState, RouteId } from '../types/game';
import { fxText, ownedBy, RUNGS, type ThingId } from './things';
export type { ThingId } from './things';

/**
 * What your answers turn you into. Every answer leans on one of five ways to live; at each rung the
 * name for you changes and something new stands in your room. Shown after an answer, never before.
 */
interface Rung { at: number; you: string }
const rungs = (...you: string[]): Rung[] => you.map((y, i) => ({ at: RUNGS[i], you: y }));
export const PATHS: Record<RouteId, Rung[]> = {
  builder: rungs('Tinkerer', 'Tool builder', 'Indie developer', 'Inventor'),
  hustler: rungs('Occasional poster', 'Growing account', 'Content creator', 'Personal brand'),
  human: rungs('Good neighbor', 'Maker of things', 'Craftsperson', 'Go-to person'),
  trader: rungs('Small investor', 'Stock picker', 'Day trader', 'Professional gambler'),
  offline: rungs('Bystander', 'Hard to reach', 'Off the grid', 'Free person'),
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
export const thingsOf = (s: GameState): ThingId[] => ownedBy(s).map((x) => x.id);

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
export interface LifeStep { job?: [string, string]; self?: [string | null, string]; thing?: { id: ThingId; name: string; does?: string }; drift?: string }
export function lifeStep(was: { job: string; self: string | null; things: ThingId[] }, s: GameState, route?: RouteId): LifeStep {
  const job = jobOf(s), self = selfOf(s), out: LifeStep = {};
  if (job !== was.job) out.job = [was.job, job];
  if (self && self !== was.self) out.self = [was.self, self];
  const got = ownedBy(s).find((t) => !was.things.includes(t.id));
  if (got) out.thing = { id: got.id, name: got.name, does: fxText(got.fx) };
  if (!got && !out.job && !out.self && route) out.drift = DRIFT[route][Math.floor(s.routePoints[route]) % DRIFT[route].length];
  return out;
}
export const lifeNow = (s: GameState) => ({ job: jobOf(s), self: selfOf(s), things: thingsOf(s) });

/** Portraits that stand for one and the same person every time. The others are a different face behind the same mask. */
