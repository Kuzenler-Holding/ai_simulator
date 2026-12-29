/**
 * The sounds of the room: keys, a mouse, who is at the door, and the jokes the room makes at your
 * expense. All synthesized. None may last long enough to be in the way of the next line.
 */
import type { CastId } from '../data/cast';
import type { CharacterClassId } from '../types/game';
import { play as raw, type Burst, type Note } from './audio';

let loud = 1;
const play = (notes: Note[], bursts: Burst[] = [], room = 0) => raw(notes.map((n) => { const m = [...n] as Note; m[3] *= loud; return m; }), bursts.map((b) => ({ ...b, gain: b.gain * loud })), room);
/** Measured, so that everybody knocks about equally hard */
const LOUD: Partial<Record<CastId | CharacterClassId, number>> = { dad: 3, raj: 2.6, uncle: 1.8, cat: 2.4, model: 2.2, agent: 2.4, barber: .35, friend: 1.8, client: 1.8, rosa: 1.6, trent: 1.3, suit: 1.4, guru: .7 };

const r = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(xs: readonly T[]) => xs[Math.floor(Math.random() * xs.length)];
const hit = (at: number, from: number, gain: number, dur = .02, type: BiquadFilterType = 'bandpass', q = 1.2): Burst => ({ at, dur, gain, from, type, q });

/** Every computer has its own keys. The student's are loud on purpose, the retiree's are from 1994. */
const KEYS: Record<CharacterClassId, [snap: number, body: number, gain: number]> = { white_collar: [3400, 210, .11], student: [2300, 150, .2], neet: [2600, 170, .17], bro: [2000, 120, .16], artist: [3800, 260, .09], retiree: [1500, 95, .26] };
function key(me: CharacterClassId, at: number): [Note[], Burst[]] {
  const [snap, body, g] = KEYS[me], f = r(.9, 1.12);
  return [[[body * f, at, .045, g * .55, 'sine', body * .6]], [hit(at, snap * f, g, .014), hit(at + r(.05, .075), snap * f * 1.35, g * .4, .012)]];
}
export function type(me: CharacterClassId, n: number) {
  const ns: Note[] = [], bs: Burst[] = [];
  let t = 0;
  for (let i = 0; i < n; i++) { const [a, b] = key(me, t); ns.push(...a); bs.push(...b); t += Math.random() < .14 ? r(.13, .2) : r(.045, .095); }
  // And the big one at the end
  ns.push([KEYS[me][1] * .6, t + .05, .08, .13, 'sine', 50]); bs.push(hit(t + .05, KEYS[me][0] * .6, KEYS[me][2] * 1.5, .03), hit(t + .14, KEYS[me][0], KEYS[me][2] * .5, .015));
  play(ns, bs, .06);
}

const heart = (at: number, g = .5): Note[] => [[58, at, .16, g, 'sine', 40], [50, at + .2, .2, g * .75, 'sine', 34]];
const step = (at: number, f: number, g: number): [Note, Burst] => [[f, at, .09, g, 'sine', f * .5], { at, dur: .05, gain: g * .35, from: 700 }];
const steps = (n: number, gap: number, f: number, g: number, swell = 1.18) => { const x = Array.from({ length: n }, (_, i) => step(i * gap + r(0, .02), f * r(.94, 1.06), g * swell ** (i - n + 1))); play(x.map((a) => a[0]), x.map((a) => a[1]), .3); };
const bell = (f: number, at: number, dur: number, g: number): Note[] => [[f, at, dur, g, 'sine'], [f * 2.76, at, dur * .5, g * .45, 'sine'], [f * 5.4, at, dur * .22, g * .25, 'sine']];

/** You hear people before you see them. */
const COMES_IN: Partial<Record<CastId | CharacterClassId, () => void>> = {
  // three knocks, and the door opens anyway
  mom: () => play([[190, 0, .07, .3, 'sine', 120], [190, .13, .07, .3, 'sine', 120], [210, .26, .07, .34, 'sine', 130], [310, .42, .5, .018, 'sawtooth', 620]], [hit(0, 900, .2, .03), hit(.13, 900, .2, .03), hit(.26, 1000, .24, .03)], .3),
  dad: () => { for (const at of [0, .34, .68]) play([], [{ at, dur: .16, gain: .13, from: 700, to: 1500, type: 'bandpass' }, hit(at + .17, 400, .24, .04, 'lowpass')], .2); },
  uncle: () => play([[349, 0, .13, .06, 'sawtooth'], [440, 0, .13, .06, 'sawtooth'], [349, .19, .42, .07, 'sawtooth'], [440, .19, .42, .07, 'sawtooth']], [], .7),
  kid: () => steps(9, .085, 150, .2),
  granny: () => play([[520, .02, .04, .1, 'triangle'], [520, .72, .04, .13, 'triangle']], [hit(0, 1800, .22, .025), { at: .3, dur: .2, gain: .07, from: 700, to: 1100, type: 'bandpass' }, hit(.7, 1800, .26, .025)], .3),
  boss: () => steps(4, .3, 72, .5),
  trent: () => play([[1200, .03, .04, .04, 'square', 500]], [hit(0, 3600, .3, .02), { at: .05, dur: .55, gain: .17, from: 7000, to: 3000, type: 'highpass' }, hit(.5, 700, .1, .05)]),
  raj: () => play([[1175, 0, .07, .05, 'square'], [1175, .12, .07, .05, 'square'], [880, .24, .16, .05, 'square']], [{ dur: .5, gain: .05, from: 500, to: 900, type: 'bandpass' }]),
  director: () => play([[420, 0, .05, .24, 'triangle', 220]], [hit(0, 1700, .5, .035), hit(.045, 2400, .4, .03)], .8),
  professor: () => play([[180, .5, .1, .3, 'sine', 90]], [{ dur: .26, gain: .13, from: 1200, to: 4600, type: 'bandpass' }, hit(.5, 600, .4, .06, 'lowpass')], .3),
  rosa: () => play([...bell(1760, 0, .7, .06), ...bell(2093, .11, .9, .06)], [], .4),
  barber: () => play([[3400, .03, .09, .02, 'sine'], [3700, .2, .09, .02, 'sine'], [3400, .37, .12, .02, 'sine']], [0, .17, .34].flatMap((at) => [hit(at, 5200, .2, .035, 'highpass'), hit(at + .05, 3400, .24, .012)])),
  suit: () => play([[900, 0, .03, .1, 'square'], [900, .15, .03, .1, 'square']], [hit(0, 2900, .4, .015), hit(.15, 2900, .4, .015), { at: .3, dur: .22, gain: .08, from: 400, to: 1000, type: 'bandpass' }], .2),
  stranger: () => play([[55, 0, 1.4, .3, 'sine', 48], [311, .1, 1.1, .02, 'sine', 294]], [{ dur: 1.1, gain: .09, from: 300, to: 1500, type: 'bandpass', swell: true }], 1),
  guru: () => play([...bell(196, 0, 2.4, .16), ...bell(197.6, 0, 2.4, .13)], [], .8),
  client: () => play([[2100, 0, .02, .06, 'triangle'], [2100, .14, .02, .06, 'triangle'], [2100, .28, .02, .07, 'triangle']], [0, .14, .28].map((at) => hit(at, 2600, .22, .018)), .4),
  friend: () => play([[784, 0, .05, .1, 'sine', 660], [784, .1, .05, .1, 'sine', 660], [784, .28, .05, .12, 'sine', 660]], [hit(0, 1300, .2, .03), hit(.1, 1300, .2, .03), hit(.28, 1300, .25, .03)], .3),
  cat: () => play([[3100, 0, .22, .03, 'sine'], [3300, .09, .2, .03, 'sine'], [3050, .24, .3, .03, 'sine'], [440, .55, .16, .07, 'triangle', 780], [780, .7, .3, .06, 'triangle', 400]]),
  model: () => play([[523, 0, .5, .05, 'sine'], [784, .09, .5, .05, 'sine'], [988, .18, .6, .045, 'sine'], [1480, .27, .9, .03, 'sine']], [], .8),
  agent: () => play([[988, 0, .06, .05, 'square'], [988, .09, .06, .05, 'square'], [1318, .18, .06, .05, 'square'], [659, .3, .2, .05, 'square', 640]]),
  student: () => steps(5, .15, 170, .16), artist: () => steps(4, .2, 200, .13), retiree: () => steps(3, .42, 120, .2), white_collar: () => steps(4, .22, 140, .18), bro: () => steps(4, .26, 90, .32),
};

export const foley = {
  /** Real mice make two sounds, and the second one is higher */
  down: () => play([[1300, 0, .012, .03, 'square']], [hit(0, 2700 * r(.95, 1.05), .24, .012)]),
  up: () => play([], [hit(0, 4100 * r(.95, 1.05), .11, .01)]),
  key: (me: CharacterClassId) => { const [n, b] = key(me, 0); play(n, b); },
  type,
  scratch: () => play([], [0, .09, .16].map((at, i) => ({ at, dur: .075, gain: .12, from: i % 2 ? 4200 : 2800, to: i % 2 ? 2600 : 4400, type: 'bandpass' as const, q: 1.6 }))),
  whoosh: () => play([], [{ dur: .3, gain: .15, from: 500, to: 3800, type: 'bandpass', swell: true }, { at: .29, dur: .22, gain: .1, from: 3600, to: 900, type: 'bandpass' }], .3),
  hangup: () => play([[480, .05, .1, .06, 'sine'], [620, .05, .1, .05, 'sine'], [480, .24, .14, .06, 'sine'], [620, .24, .14, .05, 'sine']], [hit(0, 900, .3, .03)]),
  comesIn: (who: CastId | CharacterClassId) => { loud = LOUD[who] ?? 1; COMES_IN[who]?.(); loud = 1; },

  /** The computer wakes up. One of them still has to phone somebody first. */
  boot: (me: CharacterClassId) => {
    if (me === 'retiree') return play([[1100, 0, .1, .1, 'sine'], [1300, .11, .1, .05, 'sine'], [980, .22, .1, .05, 'sine'], [2100, .4, .34, .035, 'sine'], [1200, .76, .12, .03, 'square', 2400], [1650, .88, .12, .03, 'square', 900], [1800, 1.02, .3, .025, 'sawtooth', 1400]], [{ at: .76, dur: .7, gain: .1, from: 1500, to: 2600, type: 'bandpass', q: 3 }, hit(1.5, 500, .2, .05)]);
    if (me === 'neet') return play([[1000, 0, .09, .05, 'square'], [48, .1, 1.3, .2, 'triangle', 66]], [{ at: .1, dur: 1.4, gain: .08, from: 200, to: 800, type: 'bandpass', swell: true }]);
    if (me === 'bro') return play([[41, 0, 1.2, .5, 'sine', 82], [165, .1, .9, .05, 'sawtooth', 330], [660, .7, .7, .04, 'sine']], [], .6);
    return play([[349, 0, .8, .06, 'sine'], [523, .05, .9, .05, 'sine'], [698, .1, 1.1, .04, 'sine']], [hit(0, 1500, .12, .03), { dur: .7, gain: .035, from: 200, to: 900, type: 'bandpass', swell: true }], .5);
  },
  /** The lid comes down */
  shut: () => play([[120, .11, .16, .4, 'sine', 55]], [{ dur: .11, gain: .1, from: 1400, to: 500, type: 'bandpass' }, hit(.11, 900, .4, .04), hit(.13, 2600, .14, .012)], .2),
  tab: () => play([[660, .01, .04, .035, 'triangle']], [hit(0, 3000, .2, .012), { at: .015, dur: .08, gain: .06, from: 1200, to: 3000, type: 'bandpass' }]),

  /** Something here will come back. Two beats, and a floor that hums. */
  heartbeat: (n = 2) => play([...Array.from({ length: n }, (_, i) => heart(i * .78, .42 + i * .06)).flat(), [36, 0, n * .8, .16, 'triangle', 34]], [], .3),
  /** Everybody in the room breathes in */
  gasp: () => play([[36, .3, 1, .4, 'sine', 30]], [{ dur: .3, gain: .15, from: 900, to: 3000, type: 'bandpass', swell: true, q: 1.5 }], .7),
  scratchOff: () => play([[700, 0, .1, .05, 'sawtooth', 180], [260, .1, .14, .05, 'sawtooth', 900]], [{ dur: .1, gain: .3, from: 3200, to: 700, type: 'bandpass', q: 2.5 }, { at: .1, dur: .17, gain: .32, from: 600, to: 4200, type: 'bandpass', q: 2.5 }]),
  /** Wah, wah, wah, waaah */
  trombone: () => play([[233, 0, .24, .09, 'sawtooth', 226], [220, .27, .24, .07, 'sawtooth', 213], [208, .54, .24, .07, 'sawtooth', 201], [196, .81, .8, .075, 'sawtooth', 165], [117, .81, .8, .07, 'triangle', 82]], [], .4),
  /** Ba dum tss */
  rimshot: () => play([[196, 0, .11, .3, 'sine', 120], [131, .13, .16, .36, 'sine', 80]], [hit(0, 1900, .3, .03), hit(.13, 1200, .3, .04), { at: .33, dur: .75, gain: .13, from: 7200, type: 'highpass' }], .3),
  /** Nobody laughed */
  crickets: () => play([0, .5, 1.05].flatMap((at) => [0, .045, .09, .135].map((d): Note => [4300 + r(-60, 60), at + d, .032, .032, 'sine'])), [], .5),
  slideWhistle: (up: boolean) => play([up ? [420, 0, .42, .07, 'sine', 1500] : [1500, 0, .5, .07, 'sine', 330]], up ? [] : [hit(.52, 500, .35, .07, 'lowpass')], .2),
  crowd: () => play([], Array.from({ length: 26 }, () => ({ at: r(0, .85), dur: r(.02, .045), gain: r(.05, .14), from: r(900, 2300), type: 'bandpass' as const })), .5),

  /** What an answer feels like from outside. Often nothing: a joke needs silence before the next one. */
  verdict: (feel: number, big: boolean, cash: number, nth: number) => {
    if (big) { if (feel < 0) foley.scratchOff(); return; }
    const turn = (nth * 7 + 3) % 5;
    if (feel < 0) { if (turn < 2) foley.trombone(); else if (turn === 2) foley.slideWhistle(false); }
    else if (feel > 0) { if (turn === 0) foley.crowd(); else if (turn === 3) foley.rimshot(); }
    else if (cash > 400) foley.slideWhistle(true);
    else if (turn < 2) foley.crickets(); else if (turn === 4) foley.rimshot();
  },
  /** How you spend an evening, heard through the wall */
  spend: (id: string, me: CharacterClassId) => {
    if (/grass|walk|rest|sleep/.test(id)) return play([[2600, 0, .07, .035, 'sine', 3300], [3100, .1, .06, .035, 'sine', 2500], [2700, .3, .06, .03, 'sine', 3500], [3300, .39, .1, .03, 'sine', 2600]], [{ dur: .7, gain: .035, from: 500, to: 900, type: 'bandpass', swell: true }], .5);
    if (/post|feed/.test(id)) return foley.whoosh();
    if (/write|craft|hand/.test(id)) return foley.scratch();
    if (/gig|work/.test(id)) { type(me, 7); return; }
    if (/visit/.test(id)) return play([...bell(659, 0, .8, .09), ...bell(523, .3, 1.1, .09)], [], .4);
    type(me, 5);
  },
  /** A camera */
  shutter: () => play([], [hit(0, 3200, .4, .02), hit(.07, 1900, .32, .035), { at: .12, dur: .3, gain: .05, from: 1500, to: 700, type: 'bandpass' }], .2),
  stamp: () => play([[88, 0, .2, .5, 'sine', 42]], [hit(0, 700, .5, .05, 'lowpass'), hit(.01, 2400, .15, .02)], .4),
  /** A year in three quarters of a second */
  clock: () => play([], Array.from({ length: 9 }, (_, i) => hit(.62 * (1 - (1 - i / 9) ** 1.7), i % 2 ? 2300 : 3100, .12 + i * .022, .014, 'bandpass', 5)), .4),

  /** The world outside goes on. Quiet, rare, and never twice the same way. */
  outside: () => pick([
    () => play([[620, 0, .7, .012, 'sine', 880], [880, .7, .7, .012, 'sine', 620], [620, 1.4, .7, .009, 'sine', 880], [880, 2.1, .8, .006, 'sine', 640]], [], 1), // a siren, streets away
    () => play([[310, 0, .1, .045, 'sawtooth', 210], [330, .26, .1, .05, 'sawtooth', 200], [300, 1.1, .11, .035, 'sawtooth', 190]], [hit(0, 900, .03, .08), hit(.26, 900, .03, .08)], 1), // a dog with opinions
    () => play([0, .5, 1, 1.5, 2, 2.5].map((at): Note => [55, at, .2, .13, 'sine', 42])), // the neighbor's music
    () => play([[240, 0, .22, .015, 'sawtooth', 320], [300, .3, .3, .012, 'sawtooth', 210]], [], .2), // your chair
    () => play([[52, 0, 2.2, .1, 'triangle', 50], [104, 0, 2.2, .025, 'sine']], [hit(0, 400, .1, .04)]), // the fridge begins
    () => play([], [0, .05, .11, .9, .97].map((at) => hit(at, 1100, .05, .03)), .6), // upstairs drops something
  ])(),
};
