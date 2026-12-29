/**
 * Sound effects, voices and the plumbing for the score, silent until the first click. Only the voices
 * are recordings (art/sound/README.md), everything else is synthesized.
 */
import type { CastId } from '../data/cast';
import type { CharacterClassId } from '../types/game';
import SPOKEN from '../assets/sound/voices.json';
import spokenUrl from '../assets/sound/voices.mp3?inline';
import { Music, type Mood } from './music';

let ctx: AudioContext | null = null;
let master: GainNode, fxBus: GainNode, musicBus: GainNode, hall: ConvolverNode, hiss: AudioBuffer;
let music: Music | null = null, spoken: AudioBuffer | null = null, phoneLine: AudioNode, speech: GainNode | null = null;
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
      const bytes = Uint8Array.from(atob(spokenUrl.slice(spokenUrl.indexOf(',') + 1)), (c) => c.charCodeAt(0));
      ctx.decodeAudioData(bytes.buffer).then((b) => { spoken = b; }, () => { /* then everybody hums instead */ });
      // What a telephone does to a person
      const low = ctx.createBiquadFilter(), high = ctx.createBiquadFilter(), dirt = ctx.createWaveShaper(), loud = ctx.createGain();
      low.type = 'highpass'; low.frequency.value = 520; high.type = 'lowpass'; high.frequency.value = 2500; loud.gain.value = 1.5;
      dirt.curve = Float32Array.from({ length: 257 }, (_, i) => Math.tanh((i / 128 - 1) * 5));
      low.connect(dirt).connect(high).connect(loud).connect(fxBus); phoneLine = low;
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

type Who = CastId | CharacterClassId;
/** How somebody mumbles: pitch, syllables a second, how far the melody wanders. Nobody says a word, you still know who it is. */
const MUMBLE: Record<Who, [pitch: number, pace: number, wander: number]> = {
  boss: [1.02, 6.2, .1], trent: [1.22, 10, .16], director: [1.0, 5.2, .22], raj: [1.18, 7.6, .14], dad: [.98, 5.4, .1], mom: [1.24, 8, .24], granny: [1.3, 5.4, .26], uncle: [.96, 7.8, .2],
  neet: [.9, 5.2, .06], kid: [1.52, 9, .3], professor: [1.1, 6, .2], friend: [1.2, 7.8, .2], rosa: [1.12, 7, .18], barber: [1.08, 8.4, .24], suit: [1.04, 6.4, .04], stranger: [.92, 6, .08], guru: [.94, 4.2, .3],
  client: [1.28, 8.6, .26], cat: [1.35, 2.6, .3], model: [1.16, 8, 0], agent: [1.05, 10, 0], student: [1.22, 8.4, .22], retiree: [.96, 5, .16], white_collar: [1.06, 6.6, .08], bro: [.96, 8.2, .16], artist: [1.16, 6.6, .22],
};
type Spoken = { syl: number[][]; happy?: number[]; cross?: number[]; huh?: number[] };
type Feeling = 'happy' | 'cross' | 'huh';

/** Whoever was talking stops talking. */
export function hush() { if (speech && ctx) { speech.gain.setTargetAtTime(0, ctx.currentTime, .03); speech = null; musicBus.gain.setTargetAtTime(level.music, ctx.currentTime, .4); } }

/**
 * Real syllables of one person, in an order that means nothing: up and down like a sentence, a breath
 * every few of them, and down at the end, or up if it was a question.
 */
function mumble(who: Who, words: number, o: { feeling?: Feeling; asks?: boolean; phone?: boolean } = {}) {
  if (level.muted) return;
  wake();
  if (!ctx) return;
  hush();
  const [pitch, pace, wander] = MUMBLE[who], me = (SPOKEN as Record<string, Spoken>)[who], n = Math.min(who === 'cat' ? 2 : 16, Math.max(2, Math.round(words * .85)));
  if (!spoken) { play(Array.from({ length: n }, (_, i): Note => [170 * pitch * 2 ** ((Math.random() - .5) * wander), i / pace, 1.3 / pace, .05]), [], .15); return; }
  const out = ctx.createGain(), room = ctx.createGain();
  out.gain.value = .62; room.gain.value = .12;
  if (o.phone) out.connect(phoneLine); else { out.connect(fxBus); out.connect(room).connect(hall); }
  speech = out;
  let t = ctx.currentTime + .02, was = -1, breath = 0;
  const say = ([at, dur]: number[], rate: number, gain: number) => {
    const src = ctx!.createBufferSource(), g = ctx!.createGain();
    src.buffer = spoken; src.playbackRate.value = rate; g.gain.value = gain;
    src.connect(g).connect(out); src.start(t, at - .012, dur + .03);
    return dur / rate;
  };
  if (o.feeling && me[o.feeling]) t += say(me[o.feeling]!, pitch * (.97 + Math.random() * .06), 1.05) * .92;
  for (let i = 0; i < n; i++) {
    let k = Math.floor(Math.random() * me.syl.length);
    if (k === was) k = (k + 1) % me.syl.length;
    was = k;
    const end = n - 1 - i, arc = Math.sin((i / Math.max(1, n - 1)) * Math.PI) * wander * .6, tail = end === 0 ? (o.asks ? .3 : -.16) : end === 1 && o.asks ? .1 : 0;
    // The machines sing the same four notes at everybody
    const melody = who === 'model' ? [0, 4, 7, 11][i % 4] / 12 * .8 : who === 'agent' ? (i % 3 === 2 ? 5 / 12 : 0) : arc + tail + (Math.random() - .5) * wander;
    say(me.syl[k], pitch * 2 ** melody, .75 + Math.random() * .35);
    t += (1 / pace) * (.82 + Math.random() * .36) * (end === 1 ? 1.2 : 1);
    if (++breath > 3 && Math.random() < .3 && end > 1) { t += .16 + Math.random() * .12; breath = 0; }
  }
  const now = ctx.currentTime;
  musicBus.gain.setTargetAtTime(level.music * .72, now, .08); musicBus.gain.setTargetAtTime(level.music, t, .5);
}

export const sfx = {
  lean: () => play([[300, 0, 0.035, 0.035, 'triangle']]),
  tap: () => play([[430, 0, 0.05, 0.07], [860, 0, 0.03, 0.03]]),
  /** The moment of deciding: a door closing in a large room */
  commit: () => play([[92, 0, 0.9, 0.62, 'sine', 34], [184, 0, 0.12, 0.16, 'triangle', 60]], [{ dur: 0.09, gain: 0.4, from: 1600 }, { dur: 0.6, gain: 0.08, from: 500, to: 90 }], 0.5),
  /** Something heavy lands: a new year, an alert */
  slam: () => play([[62, 0, 1.3, 0.7, 'sine', 30], [31, 0, 1.4, 0.4, 'triangle'], [233, 0.01, 0.5, 0.05, 'sawtooth', 220]], [{ dur: 0.16, gain: 0.5, from: 2400, to: 200 }], 0.9),
  /** Air being pulled backwards, then nothing. Plays before a flashback. */
  rewind: () => play([[880, 0, 0.75, 0.03, 'sine', 180], [440, 0.05, 0.7, 0.04, 'triangle', 92]], [{ dur: 0.85, gain: 0.3, from: 300, to: 5200, type: 'bandpass', swell: true }, { at: 0.86, dur: 0.05, gain: 0.35, from: 900 }], 0.8),
  paper: () => play([], [{ dur: 0.2, gain: 0.16, from: 900, to: 4200, type: 'bandpass' }]),
  swipe: () => play([[520, 0, 0.03, 0.025, 'sine']], [{ dur: 0.11, gain: 0.09, from: 1400, to: 3800, type: 'bandpass' }]),
  like: () => play([[620, 0, 0.07, 0.12, 'sine', 1240], [1560, 0.06, 0.12, 0.05, 'sine']]),
  /** A phone on a wooden table */
  buzz: () => play([[152, 0, 0.13, 0.13, 'square'], [76, 0, 0.13, 0.2, 'sawtooth'], [152, 0.19, 0.13, 0.13, 'square'], [76, 0.19, 0.13, 0.2, 'sawtooth']], [{ dur: 0.03, gain: 0.1, from: 900 }]),
  ping: () => play([[1318, 0, 0.16, 0.07, 'sine'], [1975, 0.07, 0.26, 0.05, 'sine']], [], 0.4),
  cash: () => play([[1046, 0, 0.07, 0.07, 'square'], [1568, 0.06, 0.2, 0.07, 'square'], [2093, 0.1, 0.3, 0.03, 'sine']], [{ dur: 0.05, gain: 0.1, from: 5000, type: 'highpass' }]),
  /** Banknotes slide off the stack */
  drop: () => play([[180, 0, 0.12, 0.2, 'triangle', 70], [140, 0.13, 0.2, 0.22, 'triangle', 48]], [{ dur: 0.06, gain: 0.2, from: 900 }, { at: 0.13, dur: 0.1, gain: 0.24, from: 700 }]),
  up: (i = 0) => play([[523 * 1.122 ** i, 0, 0.1, 0.07], [784 * 1.122 ** i, 0.06, 0.16, 0.06]]),
  down: (i = 0) => play([[330 / 1.122 ** i, 0, 0.12, 0.09], [233 / 1.122 ** i, 0.07, 0.22, 0.09]]),
  /** Somebody trusts you a little more, or stops */
  trust: () => play([[73, 0, 0.9, 0.3, 'sine', 55], [294, 0, 1.1, 0.07], [440, 0.07, 1.1, 0.06], [587, 0.14, 1.4, 0.05], [880, 0.24, 1.2, 0.025, 'sine']], [{ dur: 0.5, gain: 0.05, from: 900, to: 5000, type: 'bandpass' }], 0.9),
  /** Metal, and a floor that gives way */
  snap: () => play([[82, 0, 1.2, 0.55, 'sine', 31], [660, 0, 0.05, 0.1, 'sawtooth', 200], [147, 0.02, 1.1, 0.06, 'sawtooth', 139], [156, 0.02, 1.1, 0.05, 'sawtooth', 147], [1244, 0.01, 0.9, 0.018, 'sine', 1180]], [{ dur: 0.05, gain: 0.35, from: 3000, type: 'highpass' }, { dur: 0.5, gain: 0.14, from: 700, to: 80 }], 0.8),
  /** Something new stands in your room, or somebody calls you something new */
  arrive: () => play([[110, 0, 0.28, 0.32, 'sine', 62], [587, 0.1, 0.5, 0.045], [880, 0.18, 0.6, 0.04], [1175, 0.26, 0.9, 0.03, 'sine']], [{ dur: 0.05, gain: 0.2, from: 1100 }], 0.8),
  /** An old answer walks in with somebody */
  remember: () => play([[220, 0.32, 1, 0.035, 'sine', 208], [330, 0.36, 1.1, 0.03, 'sine', 311]], [{ dur: 0.36, gain: 0.07, from: 400, to: 2600, type: 'bandpass', swell: true }], 1),
  error: () => play([[170, 0, 0.09, 0.09, 'square'], [130, 0.1, 0.16, 0.09, 'square']]),
  good: () => play([[523, 0, 0.12, 0.07], [659, 0.09, 0.12, 0.07], [784, 0.18, 0.24, 0.07]], [], 0.4),
  print: () => play([[240, 0, 0.02, 0.05, 'square']], [{ dur: 0.045, gain: 0.12, from: 2600, type: 'bandpass' }]),
  fire: () => play([], [{ dur: 0.7, gain: 0.3, from: 300, to: 1400 }]),
  end: () => play([[392, 0, 0.9, 0.08], [311, 0.45, 0.9, 0.08], [196, 0.9, 2, 0.1, 'sine']], [], 1),
  /** Mumbles a line of roughly this many words */
  voice: mumble,
};
export type SfxName = Exclude<keyof typeof sfx, 'voice'>;
