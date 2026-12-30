/**
 * Real-recorded sound effects, character "blabla" dialogue voices, and the plumbing for the score,
 * silent until the first click. Every effect and voice syllable comes from open-licensed recordings
 * (art/sound/README.md). Only the adaptive score (src/lib/music.ts) is synthesized.
 */
import type { CastId } from '../data/cast';
import type { CharacterClassId } from '../types/game';
import TAPE from '../assets/sound/recorded.json';
import tapeUrl from '../assets/sound/recorded.mp3';
import { Music, type Mood } from './music';

let ctx: AudioContext | null = null;
let master: GainNode, fxBus: GainNode, musicBus: GainNode, dipBus: GainNode, hall: ConvolverNode;
let music: Music | null = null, tape: AudioBuffer | null = null, speech: GainNode | null = null;
let tapeBytes: Promise<ArrayBuffer> | null = null;
const loadTape = () => (tapeBytes ??= fetch(tapeUrl).then((r) => {
  if (!r.ok) throw new Error(String(r.status));
  return r.arrayBuffer();
}));
let mood: Mood = { era: 0, shot: 'menu', calm: 0.5, sanity: 70, route: null };
const level = { muted: false, music: 0.8, fx: 0.9, voices: true };

export function setLevels(l: Partial<typeof level>) {
  Object.assign(level, l);
  if (!l.voices && l.voices !== undefined) hush();
  if (!ctx) return;
  const t = ctx.currentTime;
  master.gain.setTargetAtTime(level.muted ? 0 : 0.95, t, 0.05);
  musicBus.gain.setTargetAtTime(level.music, t, 0.08);
  fxBus.gain.setTargetAtTime(level.fx, t, 0.05);
}

/** Tells the score where the story is. Safe to call before there is any sound. */
export function setMood(m: Mood) { mood = m; music?.set(m); }

let comeback: ReturnType<typeof setTimeout> | undefined;
/** Breaking news: the jingle, then the score picks up again. */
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
      master = ctx.createGain(); fxBus = ctx.createGain(); musicBus = ctx.createGain(); dipBus = ctx.createGain();
      musicBus.gain.value = level.music; fxBus.gain.value = level.fx; master.gain.value = level.muted ? 0 : 0.95;
      musicBus.connect(dipBus).connect(squeeze); fxBus.connect(squeeze); squeeze.connect(master); master.connect(ctx.destination);
      hall = ctx.createConvolver();
      const ir = ctx.createBuffer(2, ctx.sampleRate * 1.6, ctx.sampleRate);
      for (let c = 0; c < 2; c++) { const x = ir.getChannelData(c); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length) ** 3; }
      hall.buffer = ir;
      const wet = ctx.createGain(); wet.gain.value = 0.35;
      hall.connect(wet).connect(fxBus);
      loadTape()
        .then((buf) => ctx!.decodeAudioData(buf.slice(0)))
        .then((b) => { tape = b; }, () => { /* then only the score plays */ });
      music = new Music(ctx, musicBus);
      music.set(mood);
      setInterval(() => { if (ctx!.state === 'running') music!.run(ctx!.currentTime + 0.3); }, 70);
      document.addEventListener('visibilitychange', () => { if (document.hidden) void ctx!.suspend(); else void ctx!.resume(); });
    }
    if (ctx.state === 'suspended' && !document.hidden) void ctx.resume();
  } catch { ctx = null; /* no audio here, the game plays on in silence */ }
}

export type Sound = keyof typeof TAPE.room;
export type Strings = keyof typeof TAPE.tune;
export type VoiceBank = keyof typeof TAPE.voice;
export interface Clip { at?: number; gain?: number; rate?: number; dur?: number; from?: number; /** Muffled above this many hertz */ dull?: number; room?: number; fade?: number }
const took: Partial<Record<Sound, number>> = {};
let cashTurn = 0;

/**
 * The person at the mixing desk. Sounds that belong together are played in one go (one take) and stay
 * together; between takes only one long sound is heard at a time, the same thing never lands on itself, a crowd is
 * thinned out, and all of it, the score included, makes way for whoever is talking.
 */
interface Live { take: number; what: string; from: number; to: number; long: boolean; gain: number; g: GainNode }
let live: Live[] = [], talkUntil = 0;
const LONG = .7, CROWD = 3;
const dips = new Map<string, { to: number; until: number }>();
let dipTimer: ReturnType<typeof setTimeout> | undefined;
function mix() {
  if (!ctx) return;
  clearTimeout(dipTimer);
  const now = ctx.currentTime;
  for (const [k, d] of dips) if (d.until <= now + .01) dips.delete(k);
  const all = [...dips.values()], to = Math.min(1, ...all.map((d) => d.to));
  dipBus.gain.cancelScheduledValues(now);
  dipBus.gain.setTargetAtTime(to, now, to < 1 ? .07 : .45);
  if (all.length) dipTimer = setTimeout(mix, Math.max(30, (Math.min(...all.map((d) => d.until)) - now) * 1000 + 20));
}
/** The score drops to `to` for a while. The deepest dip wins. */
function dip(why: string, to: number, until: number) {
  const d = dips.get(why);
  dips.set(why, { to: Math.min(to, d?.to ?? 1), until: Math.max(until, d?.until ?? 0) });
  mix();
}
const pull = (l: Live, to: number, now: number) => { l.g.gain.cancelScheduledValues(now); l.g.gain.setTargetAtTime(to, now, .06); if (to) l.g.gain.setTargetAtTime(0, Math.max(now + .1, l.to - .1), .03); else l.to = now + .2; };
/** Nobody is talking and nothing is sounding */
export const calmNow = () => !!ctx && ctx.currentTime > talkUntil && !live.some((l) => l.to > ctx!.currentTime);

function cue(what: string, spot: number[], c: Clip) {
  const now = ctx!.currentTime, from = now + .005 + (c.at ?? 0), dur = Math.min(c.dur ?? 99, (spot[1] - (c.from ?? 0)) / (c.rate ?? 1)), to = from + dur, long = dur >= LONG;
  live = live.filter((l) => l.to > now);
  const others = live.filter((l) => l.take !== now && l.from < to && l.to > from);
  if (others.some((l) => l.what === what && Math.abs(l.from - from) < .06)) return;
  if (long) others.filter((l) => l.long).forEach((l) => pull(l, 0, now));
  else if (others.length >= CROWD) return;
  const gain = (c.gain ?? .5) * (from < talkUntil ? .5 : 1);
  live.push({ take: now, what, from, to, long, gain, g: put(spot, { ...c, gain }, fxBus, now + .005) });
  if (long && gain >= .25) dip('clip', .6, to - .15);
}

function put([start, long]: number[], c: Clip, out: AudioNode, t0: number) {
  const src = ctx!.createBufferSource(), g = ctx!.createGain(), rate = c.rate ?? 1, from = c.from ?? 0, dur = Math.min(c.dur ?? 99, (long - from) / rate), t = t0 + (c.at ?? 0), fade = Math.min(c.fade ?? .04, dur / 2);
  src.buffer = tape; src.playbackRate.value = rate;
  g.gain.setValueAtTime(from ? 0 : c.gain ?? .5, t);
  if (from) g.gain.linearRampToValueAtTime(c.gain ?? .5, t + .03);
  g.gain.setValueAtTime(c.gain ?? .5, t + Math.max(.02, dur - fade)); g.gain.linearRampToValueAtTime(0, t + Math.max(.02, dur - fade) + fade);
  let end: AudioNode = src.connect(g);
  if (c.dull) { const f = ctx!.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = c.dull; end = end.connect(f); }
  end.connect(out);
  if (c.room) { const s = ctx!.createGain(); s.gain.value = c.room; end.connect(s).connect(hall); }
  src.start(t, start + from, dur * rate + .05);
  return g;
}

/** Plays a recording. Several of the same thing take turns, and none is ever quite the same twice. */
export function clip(what: Sound, c: Clip = {}) {
  if (level.muted) return;
  wake();
  if (!ctx || !tape) return;
  const all = TAPE.room[what], n = took[what] = ((took[what] ?? Math.floor(Math.random() * all.length)) + 1) % all.length;
  cue(what, all[n], { ...c, rate: (c.rate ?? 1) * (.97 + Math.random() * .06) });
}

/** Plucks a note, as a midi number */
export function pluck(on: Strings, midi: number, c: Clip = {}) {
  if (level.muted) return;
  wake();
  if (!ctx || !tape) return;
  const [was, at, dur] = TAPE.tune[on].reduce((a, b) => (Math.abs(b[0] - midi) < Math.abs(a[0] - midi) ? b : a));
  cue(on + midi, [at, dur], { ...c, rate: 2 ** ((midi - was) / 12), fade: c.fade ?? .2 });
}

type Who = CastId | CharacterClassId;
type VoiceSpec = [bank: VoiceBank, rate: number, pace: number, wander: number, gain: number, dull: number];

/** Every character speaks real-recorded "blabla" syllables from open-licensed banks, pitched and paced for their personality. */
const VOICES: Record<Who, VoiceSpec> = {
  // Older / deeper male (sickfin CC0)
  boss: ['oldman', .88, 6.2, .12, .42, 4600],
  dad: ['oldman', .84, 5.4, .10, .44, 4200],
  retiree: ['oldman', .92, 4.9, .11, .40, 4400],
  professor: ['oldman', 1.02, 6.4, .13, .38, 5200],
  suit: ['oldman', .96, 7.2, .08, .38, 4800],
  guru: ['oldman', .86, 4.8, .16, .42, 4100],
  // Female voices (lua_lua CC0)
  mom: ['fem', .98, 7.6, .16, .40, 5600],
  granny: ['fem', .87, 5.2, .12, .40, 4800],
  rosa: ['fem', .94, 7.0, .14, .42, 5400],
  director: ['fem', .91, 6.6, .11, .40, 5200],
  artist: ['fem', 1.06, 7.4, .15, .38, 5800],
  student: ['fem', 1.12, 8.6, .16, .38, 6200],
  // Casual human mumble (dodrio CC0)
  white_collar: ['mumble', .98, 7.6, .14, .40, 5600],
  raj: ['mumble', 1.04, 8.8, .13, .38, 6000],
  friend: ['mumble', 1.08, 8.4, .16, .40, 5800],
  barber: ['mumble', .92, 7.8, .15, .42, 5200],
  neet: ['mumble', .88, 7.2, .11, .38, 4800],
  // Energetic comic chatter (urupin + Netpunk CC0)
  bro: ['babble', .92, 8.6, .18, .40, 5600],
  trent: ['babble', 1.08, 9.6, .16, .36, 6200],
  kid: ['babble', 1.24, 9.4, .20, .38, 6600],
  uncle: ['babble', .85, 7.8, .16, .42, 5000],
  // Warm Animalese chatter (Acedio/animalese.js CC BY 4.0)
  client: ['animalese', 1.06, 8.5, .14, .36, 4800],
  stranger: ['animalese', .90, 7.8, .12, .36, 4400],
  // AI machines only (Qvantor robot gibberish CC0)
  model: ['bot', 1.02, 10.5, .10, .30, 5800],
  agent: ['bot', 1.16, 12.0, .09, .28, 6200],
  // Render the cat
  cat: ['mumble', 1, 3, 0, .42, 4200],
};

/** Whoever was talking stops talking, and the score comes back up immediately. */
export function hush() {
  if (speech && ctx) {
    speech.gain.setTargetAtTime(0, ctx.currentTime, .03);
    speech = null;
  }
  talkUntil = 0;
  if (dips.delete('voice')) mix();
}

function hashWord(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

interface SylPlan { idx: number; pauseAfter: number; punch: number; isEnd: boolean }

function planLine(line: number | string, bankLen: number, pace: number, short: boolean): { syls: SylPlan[]; asks: boolean; excites: boolean } {
  const cap = short ? 4 : 13;
  const syls: SylPlan[] = [];
  let was = -1;
  const pickNext = (seed: number) => {
    let idx = Math.abs(seed) % bankLen;
    if (bankLen > 1 && idx === was) idx = (idx + 1) % bankLen;
    was = idx;
    return idx;
  };
  if (typeof line === 'number') {
    const n = Math.min(cap, Math.max(1, Math.round(line)));
    for (let i = 0; i < n; i++) {
      syls.push({
        idx: pickNext(Math.floor(Math.random() * bankLen)),
        pauseAfter: i % 4 === 3 ? 0.08 : 0.015 / Math.max(0.6, pace / 8),
        punch: i === 0 ? 1.05 : 0.85 + Math.random() * 0.2,
        isEnd: i === n - 1,
      });
    }
    return { syls, asks: false, excites: false };
  }
  const trimmed = line.trim();
  const asks = /\?["'\u201d\u2019)]*$/.test(trimmed);
  const excites = /!["'\u201d\u2019)]*$/.test(trimmed);
  const tokens = trimmed.split(/\s+/).filter(Boolean);
  for (let wi = 0; wi < tokens.length && syls.length < cap; wi++) {
    const tok = tokens[wi];
    const clean = tok.replace(/[^a-zA-Z0-9]/g, '');
    if (!clean) continue;
    const h = hashWord(clean.toLowerCase());
    const count = clean.length >= 7 ? 2 : 1;
    const hasComma = /[,;:]$/.test(tok);
    const hasStop = /[.?!]["'\u201d\u2019)]*$/.test(tok);
    for (let j = 0; j < count && syls.length < cap; j++) {
      const lastOfWord = j === count - 1;
      syls.push({
        idx: pickNext(h + j * 31 + wi * 7),
        pauseAfter: lastOfWord ? (hasStop ? 0.11 : hasComma ? 0.075 : 0.025) : 0.0,
        punch: j === 0 ? 1.0 : 0.84,
        isEnd: false,
      });
    }
  }
  if (!syls.length) {
    syls.push({ idx: pickNext(1), pauseAfter: 0, punch: 0.95, isEnd: true });
  } else {
    syls[syls.length - 1].isEnd = true;
  }
  return { syls, asks, excites };
}

/** Real-recorded "blabla" dialogue speech with phrase arch, word cadence, phone bandpass, and subtle music ducking. */
function speak(who: Who, line: number | string, o: { feeling?: 'cross' | 'curious'; asks?: boolean; phone?: boolean; short?: boolean } = {}) {
  if (level.muted || !level.voices) return;
  wake();
  if (!ctx || !tape) return;
  hush();
  if (who === 'cat') { clip('cat', { gain: .42 }); return; }

  const [bank, baseRate, basePace, wander, gain, dull] = VOICES[who];
  const all = TAPE.voice[bank];
  if (!all?.length) return;

  const { syls, asks: textAsks, excites } = planLine(line, all.length, basePace, !!o.short);
  const asks = o.asks ?? textAsks;
  const cross = o.feeling === 'cross';
  const pace = basePace * (cross || excites ? 1.12 : 1);
  const moodGain = cross ? 1.18 : excites ? 1.08 : 1;
  const maxDur = o.short ? 0.75 : 1.8;

  const out = ctx.createGain();
  out.gain.value = 1;
  let bus: AudioNode = out;
  if (o.phone) {
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 380;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
    bus = out.connect(hp).connect(lp);
  }
  bus.connect(fxBus);
  const send = ctx.createGain();
  send.gain.value = 0.06;
  bus.connect(send).connect(hall);
  speech = out;

  const t0 = ctx.currentTime + 0.02;
  let t = 0;
  const totalN = syls.length;
  for (let i = 0; i < totalN && t < maxDur; i++) {
    const sp = syls[i];
    const fromEnd = totalN - 1 - i;
    const arch = Math.sin((i / Math.max(1, totalN - 1)) * Math.PI) * wander * 0.5;
    const qRise = asks ? (fromEnd === 0 ? 0.19 : fromEnd === 1 ? 0.10 : 0) : fromEnd === 0 && !excites ? -0.07 : 0;
    const jitter = (Math.random() - 0.5) * 0.08;
    const rate = Math.max(0.65, Math.min(1.6, baseRate * (2 ** (arch + qRise + jitter))));
    put(all[sp.idx], {
      at: t,
      gain: gain * sp.punch * moodGain,
      rate,
      dull: o.phone ? 2600 : dull,
      dur: 0.175,
      fade: 0.024,
    }, out, t0);
    t += (0.86 + Math.random() * 0.24) / pace + sp.pauseAfter;
  }

  // Everything else leaves room for the line, and comes back when it is over
  talkUntil = t0 + t;
  const now = ctx.currentTime;
  live.filter((l) => l.long && l.take !== now && l.to > now).forEach((l) => pull(l, l.gain * .3, now));
  dip('voice', .5, talkUntil + .15);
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
  swipe: () => clip('whoosh', { gain: .28 }),
  like: () => clip('bubble', { gain: .3 }),
  bubble: () => clip('bubble', { gain: .26 }),
  /** A phone on a wooden table */
  buzz: () => clip('buzz', { gain: .4 }),
  ring: (old = false) => clip(old ? 'ringOld' : 'ringNew', { gain: .32 }),
  ping: () => clip('ping', { gain: .24 }),
  sent: () => clip('sent', { gain: .28 }),
  cash: () => { cashTurn = (cashTurn + 1) % 2; clip(cashTurn ? 'register' : 'cash', { gain: cashTurn ? .34 : .38 }); },
  pour: () => clip('pour', { gain: .38 }),
  shopBell: () => clip('shopBell', { gain: .28 }),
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
  error: () => clip('err', { gain: .34 }),
  buzzer: () => clip('buzzer', { gain: .3 }),
  win: () => clip('win', { gain: .32 }),
  fanfare: () => clip('fanfare', { gain: .38 }),
  fail: () => clip('fail', { gain: .36 }),
  popper: () => clip('popper', { gain: .34 }),
  count: () => clip('count', { gain: .24 }),
  hmm: () => clip('vhmm', { gain: .34 }),
  huh: () => clip('vhuh', { gain: .32 }),
  good: () => strum('harp', [69, 73, 76], .09, { gain: .24, room: .25 }),
  print: () => clip('typewriter', { gain: .22 }),
  fire: () => clip('fire', { gain: .4 }),
  end: () => { pluck('cello', 50, { gain: .36, room: .6, fade: .5 }); pluck('cello', 45, { at: .7, gain: .36, room: .6, fade: .5 }); pluck('contrabass', 38, { at: 1.4, gain: .45, room: .8, fade: .7 }); },
  /** Speaks a line (or approximate syllable count) in real-recorded character blabla */
  voice: speak,
};
export type SfxName = Exclude<keyof typeof sfx, 'voice' | 'ring'>;
