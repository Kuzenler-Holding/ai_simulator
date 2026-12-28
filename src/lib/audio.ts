/** Sound effects and the plumbing for the score. No files: everything is synthesized, and silent until the first click. */
import type { CastId } from '../data/cast';
import { Music, type Mood } from './music';

let ctx: AudioContext | null = null;
let master: GainNode, fxBus: GainNode, musicBus: GainNode, hall: ConvolverNode, hiss: AudioBuffer;
let music: Music | null = null;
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
      music = new Music(ctx, musicBus);
      music.set(mood);
      setInterval(() => { if (ctx!.state === 'running') music!.run(ctx!.currentTime + 0.3); }, 70);
      document.addEventListener('visibilitychange', () => { if (document.hidden) void ctx!.suspend(); else void ctx!.resume(); });
    }
    if (ctx.state === 'suspended' && !document.hidden) void ctx.resume();
  } catch { ctx = null; /* no audio here, the game plays on in silence */ }
}

type Note = [freq: number, at: number, dur: number, gain: number, type?: OscillatorType, to?: number];
interface Burst { at?: number; dur: number; gain: number; from: number; to?: number; type?: BiquadFilterType; q?: number; swell?: boolean }
function play(notes: Note[], bursts: Burst[] = [], room = 0) {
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

/** Pitch, wave and pace of everybody's voice. Nobody says words; you still know who it is. */
const VOICE: Record<CastId, [hz: number, wave: OscillatorType, gap: number, wander: number]> = {
  boss: [128, 'sawtooth', 0.075, 0.12], trent: [172, 'square', 0.048, 0.25], director: [142, 'triangle', 0.095, 0.08], raj: [158, 'triangle', 0.07, 0.18],
  dad: [98, 'triangle', 0.1, 0.12], mom: [214, 'triangle', 0.072, 0.28], granny: [246, 'sine', 0.115, 0.3], uncle: [110, 'sawtooth', 0.066, 0.22],
  kid: [330, 'triangle', 0.05, 0.35], professor: [134, 'triangle', 0.09, 0.2], friend: [188, 'triangle', 0.064, 0.24], rosa: [205, 'triangle', 0.08, 0.22],
  barber: [118, 'triangle', 0.062, 0.3], suit: [122, 'sine', 0.085, 0.04], stranger: [165, 'square', 0.06, 0.2], guru: [176, 'sawtooth', 0.082, 0.35],
  client: [198, 'triangle', 0.058, 0.26], cat: [420, 'sine', 0.16, 0.5], model: [262, 'sine', 0.055, 0.0], agent: [233, 'square', 0.05, 0.0],
};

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
  /** Speaks a line of roughly this many words */
  voice: (who: CastId, words: number) => {
    const [f, wave, gap, wander] = VOICE[who], n = Math.min(20, Math.max(3, Math.round(words * 0.9)));
    const loud = wave === 'square' || wave === 'sawtooth' ? 0.02 : 0.06;
    play(Array.from({ length: n }, (_, i): Note => {
      const lift = who === 'model' ? [0, 4, 7, 11][i % 4] / 12 : (Math.random() - 0.4) * wander + (i === n - 1 ? -wander * 0.6 : 0);
      return [f * 2 ** lift, i * gap + Math.random() * gap * 0.3, gap * 1.5, loud * (0.7 + Math.random() * 0.5), wave];
    }), [], 0.15);
  },
};
export type SfxName = Exclude<keyof typeof sfx, 'voice'>;
