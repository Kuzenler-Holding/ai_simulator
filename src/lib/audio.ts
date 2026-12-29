/**
 * Sound effects, how people talk, and the plumbing for the score, silent until the first click.
 * The effects are recordings of real things (art/sound/README.md). Only the score is synthesized.
 */
import type { CastId } from '../data/cast';
import type { CharacterClassId } from '../types/game';
import TAPE from '../assets/sound/recorded.json';
import tapeUrl from '../assets/sound/recorded.mp3?inline';
import { Music, type Mood } from './music';

let ctx: AudioContext | null = null;
let master: GainNode, fxBus: GainNode, musicBus: GainNode, hall: ConvolverNode, hiss: AudioBuffer;
let music: Music | null = null, tape: AudioBuffer | null = null, speech: GainNode | null = null;
let mood: Mood = { era: 0, shot: 'menu', calm: 0.5, sanity: 70, route: null };
const level = { muted: false, music: 0.8, fx: 0.9 };

export function setLevels(l: Partial<typeof level>) {
  Object.assign(level, l);
  if (!ctx) return;
  const t = ctx.currentTime;
  master.gain.setTargetAtTime(level.muted ? 0 : 0.95, t, 0.05);
  musicBus.gain.setTargetAtTime(level.music, t, 0.08);
  fxBus.gain.setTargetAtTime(level.fx, t, 0.05);
}

/** Tells the score where the story is. Safe to call before there is any sound. */
export function setMood(m: Mood) { mood = m; music?.set(m); }

let comeback: ReturnType<typeof setTimeout> | undefined;
/** Breaking news: the jingle, then the score picks up again. Returns the way to call it off. */
export function newsflash() {
  if (level.muted) return;
  wake();
  if (!music || !ctx) return;
  const end = music.news();
  clearTimeout(comeback);
  comeback = setTimeout(() => music!.resume(), (end - ctx.currentTime) * 1000 + 40);
}

/** Browsers only allow sound after a click, so the first click builds the studio. */
export function wake() {
  try {
    if (!ctx) {
      ctx = new AudioContext();
      const squeeze = ctx.createDynamicsCompressor();
      squeeze.threshold.value = -14; squeeze.ratio.value = 5; squeeze.attack.value = 0.004; squeeze.release.value = 0.2;
      master = ctx.createGain(); fxBus = ctx.createGain(); musicBus = ctx.createGain();
      musicBus.gain.value = level.music; fxBus.gain.value = level.fx; master.gain.value = level.muted ? 0 : 0.95;
      musicBus.connect(squeeze); fxBus.connect(squeeze); squeeze.connect(master); master.connect(ctx.destination);
      hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = hiss.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      hall = ctx.createConvolver();
      const ir = ctx.createBuffer(2, ctx.sampleRate * 1.6, ctx.sampleRate);
      for (let c = 0; c < 2; c++) { const x = ir.getChannelData(c); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length) ** 3; }
      hall.buffer = ir;
      const wet = ctx.createGain(); wet.gain.value = 0.35;
      hall.connect(wet).connect(fxBus);
      const bytes = Uint8Array.from(atob(tapeUrl.slice(tapeUrl.indexOf(',') + 1)), (c) => c.charCodeAt(0));
      ctx.decodeAudioData(bytes.buffer).then((b) => { tape = b; }, () => { /* then only the score plays */ });
      music = new Music(ctx, musicBus);
      music.set(mood);
      setInterval(() => { if (ctx!.state === 'running') music!.run(ctx!.currentTime + 0.3); }, 70);
      document.addEventListener('visibilitychange', () => { if (document.hidden) void ctx!.suspend(); else void ctx!.resume(); });
    }
    if (ctx.state === 'suspended' && !document.hidden) void ctx.resume();
  } catch { ctx = null; /* no audio here, the game plays on in silence */ }
}

export type Note = [freq: number, at: number, dur: number, gain: number, type?: OscillatorType, to?: number];
export interface Burst { at?: number; dur: number; gain: number; from: number; to?: number; type?: BiquadFilterType; q?: number; swell?: boolean }
export function play(notes: Note[], bursts: Burst[] = [], room = 0) {
  if (level.muted) return;
  wake();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.005, out = ctx.createGain();
  out.connect(fxBus);
  if (room) { const s = ctx.createGain(); s.gain.value = room; out.connect(s).connect(hall); }
  for (const [freq, at, dur, gain, type = 'triangle', to] of notes) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + at;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + Math.min(0.006, dur / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.01);
  }
  for (const b of bursts) {
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = t0 + (b.at ?? 0);
    src.buffer = hiss; f.type = b.type ?? 'lowpass'; f.Q.value = b.q ?? 0.7;
    f.frequency.setValueAtTime(b.from, t);
    if (b.to) f.frequency.exponentialRampToValueAtTime(b.to, t + b.dur);
    if (b.swell) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(b.gain, t + b.dur * 0.94); g.gain.linearRampToValueAtTime(0.0001, t + b.dur); }
    else { g.gain.setValueAtTime(b.gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + b.dur); }
    src.connect(f).connect(g).connect(out); src.start(t, Math.random(), b.dur + 0.02);
  }
}

export type Sound = keyof typeof TAPE.room;
export type Strings = keyof typeof TAPE.tune;
export interface Clip { at?: number; gain?: number; rate?: number; dur?: number; from?: number; /** Muffled above this many hertz */ dull?: number; room?: number; fade?: number }
const took: Partial<Record<Sound, number>> = {};

function put([start, long]: number[], c: Clip, out: AudioNode, t0: number) {
  const src = ctx!.createBufferSource(), g = ctx!.createGain(), rate = c.rate ?? 1, from = c.from ?? 0, dur = Math.min(c.dur ?? 99, (long - from) / rate), t = t0 + (c.at ?? 0), fade = Math.min(c.fade ?? .04, dur / 2);
  src.buffer = tape; src.playbackRate.value = rate;
  g.gain.setValueAtTime(from ? 0 : c.gain ?? .5, t);
  if (from) g.gain.linearRampToValueAtTime(c.gain ?? .5, t + .03);
  g.gain.setValueAtTime(c.gain ?? .5, t + Math.max(.03, dur - fade)); g.gain.linearRampToValueAtTime(0, t + Math.max(.03, dur - fade) + fade);
  let end: AudioNode = src.connect(g);
  if (c.dull) { const f = ctx!.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = c.dull; end = end.connect(f); }
  end.connect(out);
  if (c.room) { const s = ctx!.createGain(); s.gain.value = c.room; end.connect(s).connect(hall); }
  src.start(t, start + from, dur * rate + .05);
}
/** Plays a recording. Several of the same thing take turns, and none is ever quite the same twice. */
export function clip(what: Sound, c: Clip = {}) {
  if (level.muted) return;
  wake();
  if (!ctx || !tape) return;
  const all = TAPE.room[what], n = took[what] = ((took[what] ?? Math.floor(Math.random() * all.length)) + 1) % all.length;
  put(all[n], { ...c, rate: (c.rate ?? 1) * (.97 + Math.random() * .06) }, fxBus, ctx.currentTime + .005);
}
/** Plucks a note, as a midi number */
export function pluck(on: Strings, midi: number, c: Clip = {}) {
  if (level.muted) return;
  wake();
  if (!ctx || !tape) return;
  const [was, at, dur] = TAPE.tune[on].reduce((a, b) => (Math.abs(b[0] - midi) < Math.abs(a[0] - midi) ? b : a));
  put([at, dur], { ...c, rate: 2 ** ((midi - was) / 12), fade: c.fade ?? .2 }, fxBus, ctx.currentTime + .005);
}

type Who = CastId | CharacterClassId;
type Hand = [on: 'brown' | 'blue' | 'red' | 'typewriter', rate: number, pace: number, gain: number, dull: number];
/** Nobody has a voice. Their words are typed, and everybody types like themselves: the boss heavily, Granny one key at a time. */
const HANDS: Record<Who, Hand> = {
  boss: ['typewriter', .62, 6, .3, 2600], trent: ['blue', 1.3, 15, .2, 9000], director: ['typewriter', .85, 7, .26, 5000], raj: ['blue', 1, 14, .22, 8000], dad: ['brown', .62, 5.5, .34, 3000], mom: ['brown', 1.05, 9.5, .3, 4500], granny: ['typewriter', 1.15, 4.2, .2, 4000], uncle: ['blue', .75, 10, .28, 4500],
  neet: ['blue', .82, 13, .22, 4500], kid: ['red', 1.5, 13, .3, 8000], professor: ['typewriter', 1, 7, .22, 4500], friend: ['red', 1.12, 11, .3, 6000], rosa: ['brown', .95, 8.5, .3, 4500], barber: ['red', 1.25, 12, .28, 7000], suit: ['typewriter', .78, 8, .22, 3200], stranger: ['blue', .6, 9, .26, 2200], guru: ['brown', .7, 4.6, .3, 2600],
  client: ['red', 1.3, 13, .28, 7000], cat: ['brown', 1, 3, .3, 4000], model: ['red', 1.7, 18, .2, 9000], agent: ['red', 1.55, 22, .18, 9000], student: ['red', 1.15, 13, .3, 7000], retiree: ['typewriter', .92, 4.6, .24, 3600], white_collar: ['brown', 1, 10, .3, 5000], bro: ['red', .85, 11, .32, 5000], artist: ['brown', 1.25, 9, .26, 6000],
};

/** Whoever was talking stops talking. */
export function hush() { if (speech && ctx) { speech.gain.setTargetAtTime(0, ctx.currentTime, .03); speech = null; } }

/** A line being typed: a burst for every word, a gap after it, a breath now and then, and one last key that means it. */
function typed(who: Who, words: number, o: { feeling?: 'cross'; asks?: boolean; phone?: boolean } = {}) {
  if (level.muted) return;
  wake();
  if (!ctx || !tape) return;
  hush();
  if (who === 'cat') { clip('cat', { gain: .4 }); return; }
  const [on, rate, pace, gain, dull] = HANDS[who], enough = Math.min(1.7, .3 + words * .11), out = ctx.createGain(), all = TAPE.room[on], mood = o.feeling === 'cross' ? 1.25 : 1, machine = who === 'model' || who === 'agent';
  out.connect(fxBus); speech = out;
  const strike = (at: number, k: number[], loud: number, r = 1) => put(k, { at, gain: gain * loud * mood, rate: rate * r, dull: o.phone ? 1900 : dull, room: .05 }, out, ctx!.currentTime + .02);
  let t = 0, was = -1;
  for (let w = 0, n = Math.min(9, Math.max(1, Math.round(words))); w < n && t < enough; w++) {
    const keys = machine ? 4 : 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < keys; i++) {
      let k = Math.floor(Math.random() * all.length);
      if (k === was) k = (k + 1) % all.length;
      was = k;
      strike(t, all[k], i ? .55 + Math.random() * .25 : .95, .95 + Math.random() * .1);
      t += (machine ? 1 : .75 + Math.random() * .5) / pace;
    }
    t += (machine ? .5 : .7 + Math.random() * .8) / pace;
    if (w % 4 === 3 && !machine) t += .14;
  }
  if (o.asks) { strike(t, all[0], .7, 1.12); strike(t + .09, all[1], .8, 1.2); } else strike(t + .05, TAPE.room[on === 'typewriter' ? 'typewriter' : 'enter'][0], 1.15, .86);
}

const strum = (on: Strings, notes: number[], gap: number, c: Clip = {}) => notes.forEach((m, i) => pluck(on, m, { ...c, at: (c.at ?? 0) + i * gap }));

export const sfx = {
  lean: () => clip('tick', { gain: .06, dull: 2500 }),
  tap: () => clip('switch', { gain: .22 }),
  /** The moment of deciding: a door closing in a large room */
  commit: () => { clip('close', { gain: .55, rate: .72, dull: 2200, room: .7 }); clip('soft', { gain: .4, rate: .6, dull: 500 }); },
  /** Something heavy lands: a new year, an alert */
  slam: () => { clip('boom', { gain: .75, rate: .7, room: .8 }); clip('thud', { gain: .5, rate: .6, dull: 1500, room: .8 }); },
  /** Air being pulled backwards, then nothing. Plays before a flashback. */
  rewind: () => { clip('air', { gain: .32, rate: .8, room: .5 }); clip('page', { gain: .2, at: .5, rate: .85 }); },
  paper: () => clip('page', { gain: .32 }),
  swipe: () => clip('slide', { gain: .24 }),
  like: () => clip('pop', { gain: .28 }),
  /** A phone on a wooden table */
  buzz: () => clip('buzz', { gain: .4 }),
  ping: () => clip('ping', { gain: .24 }),
  cash: () => clip('cash', { gain: .38 }),
  /** Banknotes slide off the stack */
  drop: () => { clip('notes', { gain: .32 }); clip('put', { at: .3, gain: .3, rate: .8, dull: 1800 }); },
  up: (i = 0) => pluck('harp', 69 + [0, 4, 7, 11, 14][i % 5], { gain: .26, dur: .8 }),
  down: (i = 0) => pluck('guitar-nylon', 47 - [0, 2, 3, 5, 7][i % 5], { gain: .36, dur: .8, dull: 2200 }),
  /** Somebody trusts you a little more, or stops */
  trust: () => { clip('soft', { gain: .3, rate: .7, dull: 700 }); strum('guitar-nylon', [45, 52, 57, 61, 64], .055, { gain: .3, room: .3 }); },
  snap: () => { clip('metal', { gain: .5, rate: .7, room: .8 }); clip('boom', { at: .05, gain: .6, rate: .6, dull: 900 }); pluck('contrabass', 31, { at: .05, gain: .4 }); },
  /** Something new stands in your room, or somebody calls you something new */
  arrive: () => { clip('put', { gain: .5, rate: .85 }); strum('harp', [64, 71, 76], .08, { at: .14, gain: .22, room: .3 }); },
  /** An old answer walks in with somebody */
  remember: () => { clip('creak', { gain: .2, rate: .85, dull: 2500, room: .6 }); pluck('cello', 45, { at: .35, gain: .26, room: .6, dur: 1.2, fade: .5 }); },
  error: () => { clip('thud', { gain: .3, rate: 1.2, dull: 1600 }); clip('thud', { at: .12, gain: .34, rate: 1, dull: 1600 }); },
  good: () => strum('harp', [69, 73, 76], .09, { gain: .24, room: .25 }),
  print: () => clip('typewriter', { gain: .22 }),
  fire: () => clip('fire', { gain: .4 }),
  end: () => { pluck('cello', 50, { gain: .36, room: .6, fade: .5 }); pluck('cello', 45, { at: .7, gain: .36, room: .6, fade: .5 }); pluck('contrabass', 38, { at: 1.4, gain: .45, room: .8, fade: .7 }); },
  /** Types out a line of roughly this many words */
  voice: typed,
};
export type SfxName = Exclude<keyof typeof sfx, 'voice'>;
