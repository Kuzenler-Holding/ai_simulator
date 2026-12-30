/**
 * The sounds of the room: keys, a mouse, who is at the door, and the jokes the room makes at your
 * expense. Recordings of real things, played at slightly different speeds. None may last long enough
 * to be in the way of the next line.
 */
import type { CastId } from '../data/cast';
import type { CharacterClassId } from '../types/game';
import { calmNow, clip, pluck, type Clip, type Sound } from './audio';

const r = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(xs: readonly T[]) => xs[Math.floor(Math.random() * xs.length)];
/** The same thing several times over */
const times = (what: Sound, ats: number[], c: Clip = {}) => ats.forEach((at) => clip(what, { ...c, at, gain: (c.gain ?? .4) * r(.85, 1.1) }));
const walk = (what: Sound, n: number, gap: number, c: Clip = {}) => times(what, Array.from({ length: n }, (_, i) => i * gap), c);

/** Every computer has its own keys. The student's are loud on purpose, the retiree's are from 1994. */
const KEYS: Record<CharacterClassId, [Sound, rate: number, gain: number]> = { white_collar: ['brown', 1.1, .26], student: ['blue', 1, .24], neet: ['blue', .85, .24], bro: ['red', .85, .34], artist: ['brown', 1.25, .22], retiree: ['typewriter', .9, .2] };
export function type(me: CharacterClassId, n: number) {
  const [on, rate, gain] = KEYS[me];
  let t = 0;
  for (let i = 0; i < n; i++) { clip(on, { at: t, rate: rate * r(.95, 1.05), gain: gain * r(.6, 1) }); t += r(.06, .13) * (me === 'retiree' ? 1.8 : 1) + (Math.random() < .15 ? .1 : 0); }
  clip('enter', { at: t + .08, rate: rate * .9, gain: gain * 1.2 });
}

/** You hear people before you see them. */
const COMES_IN: Partial<Record<CastId | CharacterClassId, () => void>> = {
  // three knocks, and the door opens anyway
  mom: () => { walk('wood', 3, .15, { gain: .42, room: .25 }); clip('open', { at: .55, gain: .3 }); },
  dad: () => walk('slipper', 4, .36, { gain: .5, rate: .85 }),
  uncle: () => times('horn', [0, .26], { gain: .22, dull: 1800, room: .5 }),
  kid: () => walk('step', 7, .11, { gain: .26, rate: 1.3 }),
  granny: () => { times('wood', [0, .75], { gain: .32, rate: .9 }); times('slipper', [.3, 1.05], { gain: .4 }); },
  boss: () => walk('shoe', 4, .34, { gain: .42, rate: .8, room: .5 }),
  trent: () => { clip('latch', { gain: .35, rate: 1.3 }); clip('can', { at: .05, gain: .26 }); },
  raj: () => clip('keys', { gain: .4 }),
  director: () => clip('clap', { gain: .5, room: .6 }),
  professor: () => { clip('page', { gain: .32 }); clip('put', { at: .5, gain: .5, rate: .8 }); },
  rosa: () => clip('shopBell', { gain: .28, room: .25 }),
  barber: () => { times('snip', [0, .2, .4], { gain: .34 }); clip('shopBell', { at: .1, gain: .22, room: .2 }); },
  suit: () => { times('latch', [0, .16], { gain: .38 }); clip('paper', { at: .35, gain: .24 }); },
  stranger: () => clip('creak', { gain: .36, rate: .7, dull: 2200, room: .8 }),
  guru: () => clip('bell', { gain: .3, rate: .6, room: .6 }),
  client: () => times('glass', [0, .15, .3], { gain: .24, room: .3 }),
  friend: () => times('wood', [0, .13, .36, .49], { gain: .36, rate: 1.1, room: .2 }),
  cat: () => clip('cat', { gain: .4 }),
  model: () => [67, 71, 74, 79].forEach((m, i) => pluck('xylophone', m, { at: i * .1, gain: .2, room: .4 })),
  agent: () => { clip('powerUp', { gain: .2 }); walk('red', 4, .06, { gain: .24, rate: 1.5 }); clip('ping', { at: .3, gain: .2 }); },
  student: () => walk('step', 4, .2, { gain: .24, rate: 1.1 }), artist: () => walk('step', 4, .24, { gain: .2 }), retiree: () => walk('slipper', 3, .44, { gain: .45, rate: .8 }), white_collar: () => walk('shoe', 4, .25, { gain: .3 }), bro: () => walk('step', 4, .27, { gain: .34, rate: .85 }),
};

export const foley = {
  down: () => clip('click', { gain: .24 }),
  up: () => clip('unclick', { gain: .15 }),
  key: (me: CharacterClassId) => { const [on, rate, gain] = KEYS[me]; clip(on, { rate, gain }); },
  type,
  scratch: () => clip('pencil', { gain: .28, dur: .6 }),
  whoosh: () => clip('whoosh', { gain: .28 }),
  hangup: () => { clip('latch', { gain: .35 }); clip('put', { at: .07, gain: .3, rate: 1.2 }); },
  comesIn: (who: CastId | CharacterClassId) => COMES_IN[who]?.(),

  /** The computer wakes up. One of them still dials in with a real modem. */
  boot: (me: CharacterClassId) => {
    clip('switch', { gain: .4, rate: me === 'retiree' ? .75 : 1 });
    if (me === 'retiree') clip('modem', { at: .22, gain: .32, dur: 2.0, fade: .35 });
    else { clip('powerUp', { at: .08, gain: .22 }); type(me, 2); }
  },
  /** The lid comes down */
  shut: () => { clip('book', { gain: .48, rate: .9 }); clip('powerDown', { at: .05, gain: .18 }); },
  tab: () => clip('tick', { gain: .26 }),

  /** Something here will come back. */
  heartbeat: (n = 2) => walk('heart', n, 1, { gain: .5, dull: 900 }),
  gasp: () => clip('gasp', { gain: .3, room: .4 }),
  /** The verdict nobody wanted: a gavel, and a string that agrees */
  gavel: () => { times('thud', [0, .22], { gain: .5, room: .5 }); pluck('contrabass', 31, { at: .4, gain: .4, room: .5, fade: .6 }); },
  oops: () => { clip('put', { gain: .4 }); clip('glass', { at: .12, gain: .34 }); times('glass', [.3, .37], { gain: .14, rate: 1.3 }); },
  rimshot: () => { times('drum', [0, .14], { gain: .42 }); clip('jingle', { at: .34, gain: .3 }); },
  /** Nobody laughed */
  crickets: () => clip('crickets', { gain: .2, dur: 1.7, fade: .5 }),
  laugh: () => clip('laugh', { gain: .16, dull: 3500, room: .4 }),
  applause: () => clip('applause', { gain: .2, dull: 4500, room: .3, fade: .7 }),

  /** What an answer feels like from outside. Often nothing: a joke needs silence before the next one. */
  verdict: (feel: number, big: boolean, cash: number, nth: number) => {
    if (big) { if (feel < 0) foley.gavel(); return; }
    const turn = (nth * 7 + 3) % 6;
    if (feel < 0) { if (turn === 0) foley.oops(); else if (turn === 2) clip('crow', { gain: .2, room: .5 }); }
    else if (feel > 0) { if (turn === 0) foley.applause(); else if (turn === 3) foley.rimshot(); }
    else if (cash > 400) clip('pour', { gain: .34 });
    else if (turn === 1) foley.crickets(); else if (turn === 4) foley.laugh(); else if (turn === 5) clip('vhmm', { gain: .24 });
  },
  /** How you spend an evening, heard through the wall */
  spend: (id: string, me: CharacterClassId) => {
    if (/grass|walk|rest|sleep/.test(id)) return clip('bird', { gain: .26, dur: 1.4, fade: .5 });
    if (/post|feed/.test(id)) return foley.whoosh();
    if (/write|craft|hand/.test(id)) return foley.scratch();
    if (/visit/.test(id)) return clip('doorbell', { gain: .32, dull: 3500, room: .3 });
    type(me, /gig|work/.test(id) ? 7 : 5);
  },
  shutter: () => clip('camera', { gain: .4 }),
  stamp: () => clip('thud', { gain: .6, rate: .8, dull: 2200, room: .3 }),
  clock: () => clip('clock', { gain: .34, rate: 1.2, room: .3 }),

  /** The world outside goes on. Quiet, rare, and never twice the same way. */
  outside: () => { if (calmNow()) pick([
    () => clip('siren', { gain: .07, dull: 900, room: .5, dur: 3.3, fade: 1.6 }), // streets away
    () => times('dog', [0, .4, 1.3], { gain: .1, dull: 1200, room: .6 }), // with opinions
    () => clip('traffic', { gain: .1, dull: 700, dur: 2.8, fade: 1.3 }),
    () => clip('creak', { gain: .1, rate: .9, dull: 2500 }), // your chair
    () => clip('crow', { gain: .08, dull: 2200, room: .6 }),
    () => times('soft', [0, .2, 1.1], { gain: .12, dull: 500 }), // upstairs drops something
  ])(); },};
