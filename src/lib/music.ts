/**
 * The score: somebody awake at four in the morning in front of a screen. A dirty analog sequence runs in
 * sixteenths and never resolves, its filter opening and closing over eight bars, and everything breathes
 * around the kick. It builds for a minute and a quarter, falls away, and builds again. Every year is faster
 * and rougher. How you live bends it: by hand brings strings in, trading makes it tick, losing your
 * mind makes the tape warp. It steps back when somebody talks or a scene plays, and stops when you decide.
 *
 * Everything is synthesized. The class only needs a BaseAudioContext, so scripts/listen.mjs can
 * render it offline and measure it.
 */
export type Shot = 'menu' | 'title' | 'feed' | 'talk' | 'hold' | 'good' | 'bad' | 'work' | 'end';
export interface Mood {
  /** 0 = 2022 ... 5 = 2027 */
  era: number;
  shot: Shot;
  /** 0 machine .. 1 by hand, from the player's own answers */
  calm: number;
  /** 0..100 */
  sanity: number;
  route: string | null;
  /** Somebody is thinking about an answer */
  lean?: boolean;
  /** Up on the roof, by the fire */
  roof?: boolean;
}

type Layer = 'keys' | 'pad' | 'bass' | 'drums' | 'arp' | 'lead' | 'air';
const LAYERS: Layer[] = ['keys', 'pad', 'bass', 'drums', 'arp', 'lead', 'air'];

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** Home, home, a floor lower, and a half step above home, which is where the itch is. Two bars each. */
const CHORDS = [[38, 57, 62, 65, 69], [38, 57, 62, 64, 69], [34, 58, 62, 65, 69], [39, 58, 63, 67, 70]];
/** The sequence, in half steps over the bass note; null is a breath. One for each year. */
const SEQ: (number | null)[][] = [
  [0, null, 0, 12, null, 0, 0, null, 0, null, 0, 12, null, 0, 3, null],
  [0, 0, 12, 0, null, 0, 10, 0, 0, 0, 12, 0, null, 3, 0, null],
  [0, 0, 12, 0, 0, 15, 0, 0, 12, 0, 0, 10, 0, 0, 3, 0],
  [0, 12, 0, 0, 15, 0, 0, 12, 0, 0, 13, 0, 0, 12, 0, 3],
  [0, 12, 0, 13, 0, 0, 12, 0, 15, 0, 0, 12, 0, 13, 0, 1],
];
/** How the minute is built, four bars a step: what the drums, the glass and the siren are allowed to do */
const BUILD = [
  { seq: 0.4, drums: 0.35, arp: 0.3, lead: 0, open: 0 }, { seq: 0.55, drums: 0.6, arp: 0.55, lead: 0, open: 0.2 },
  { seq: 0.75, drums: 0.9, arp: 0.7, lead: 0.3, open: 0.45 }, { seq: 0.85, drums: 1, arp: 0.9, lead: 0.6, open: 0.65 },
  { seq: 1, drums: 1, arp: 1, lead: 1, open: 0.9 }, { seq: 1, drums: 1, arp: 1, lead: 0.8, open: 1 },
  { seq: 0.28, drums: 0.12, arp: 0.35, lead: 0.5, open: 0.25 }, { seq: 0.55, drums: 0.55, arp: 0.8, lead: 0, open: 0.6 },
];
/** On a warm answer the harmony opens, on a cold one it sinks */
const OPEN = [34, 58, 62, 65, 69], SINK = [31, 55, 58, 62, 69];
/** What the piano plays on the last night: [step of 64, midi, length in steps] */
const THEME: [number, number, number][] = [[0, 69, 8], [8, 74, 4], [12, 76, 4], [16, 77, 12], [28, 76, 4], [32, 72, 8], [40, 74, 4], [44, 72, 4], [48, 67, 14]];
/** Two notes a half step apart, calling from far away */
const SIREN: [number, number, number][] = [[0, 69, 14], [16, 70, 10], [32, 69, 6], [40, 65, 14]];

interface Year { bpm: number; swing: number; mix: Record<Layer, number>; cut: number }
const YEARS: Year[] = [
  { bpm: 104, swing: 0, cut: 5200, mix: { keys: 0.35, pad: 0.6, bass: 0.85, drums: 0.6, arp: 0.45, lead: 0.4, air: 0.35 } },
  { bpm: 108, swing: 0, cut: 6200, mix: { keys: 0.3, pad: 0.6, bass: 0.9, drums: 0.7, arp: 0.5, lead: 0.5, air: 0.25 } },
  { bpm: 112, swing: 0, cut: 7400, mix: { keys: 0.2, pad: 0.6, bass: 0.95, drums: 0.8, arp: 0.55, lead: 0.55, air: 0.2 } },
  { bpm: 118, swing: 0, cut: 9000, mix: { keys: 0.12, pad: 0.55, bass: 1, drums: 0.88, arp: 0.6, lead: 0.55, air: 0.12 } },
  { bpm: 124, swing: 0, cut: 11000, mix: { keys: 0, pad: 0.55, bass: 1, drums: 0.92, arp: 0.65, lead: 0.6, air: 0.1 } },
  { bpm: 66, swing: 0, cut: 6000, mix: { keys: 1, pad: 0.8, bass: 0.3, drums: 0, arp: 0.12, lead: 0, air: 0.7 } },
];
/** What each moment leaves in: full while you read the feed, half when somebody talks, almost nothing under a scene, silence when you decide. */
const SHOTS: Record<Shot, Partial<Record<Layer, number>> & { all: number }> = {
  menu: { all: 0.85 },
  title: { all: 0.42, drums: 0.15, arp: 0.3, lead: 0 },
  feed: { all: 1 },
  talk: { all: 0.6, drums: 0.45, lead: 0, arp: 0.35 },
  hold: { all: 0.05, drums: 0, bass: 0, arp: 0, lead: 0, keys: 0 },
  good: { all: 0.5, drums: 0.15, arp: 0.6, lead: 0, pad: 1.8 },
  bad: { all: 0.5, drums: 0, arp: 0, lead: 0.4, pad: 1.8 },
  work: { all: 0.85, lead: 0.4 },
  end: { all: 0.95, drums: 0, arp: 0, lead: 0 },
};

export class Music {
  private bus: Record<Layer, GainNode>;
  private veil: BiquadFilterNode;
  private crackle!: GainNode;
  private hum!: GainNode;
  private quietUntil = 0;
  private room: ConvolverNode;
  private echo: DelayNode;
  private noise: AudioBuffer;
  private piano: AudioBuffer;
  private string: AudioBuffer;
  private wow: ConstantSourceNode;
  private wowDepth: GainNode;
  private pump: GainNode;
  private step = 0;
  private next = 0;
  private mood: Mood = { era: 0, shot: 'menu', calm: 0.5, sanity: 70, route: null };
  private color: 'open' | 'sink' | null = null;

  constructor(private ctx: BaseAudioContext, out: AudioNode) {
    const c = ctx;
    this.veil = c.createBiquadFilter();
    this.veil.type = 'lowpass';
    this.veil.frequency.value = 900;
    this.veil.Q.value = 0.4;
    this.veil.connect(out);
    this.pump = c.createGain();
    this.pump.connect(this.veil);
    this.noise = this.fill(2, () => Math.random() * 2 - 1);
    // Room: three seconds of soft decay
    this.room = c.createConvolver();
    const ir = c.createBuffer(2, c.sampleRate * 2.8, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < d.length; i++) { const t = i / d.length; lp += ((Math.random() * 2 - 1) - lp) * (0.55 - t * 0.45); d[i] = lp * (1 - t) ** 3.2; } }
    this.room.buffer = ir;
    const wet = c.createGain(); wet.gain.value = 0.5;
    this.room.connect(wet).connect(this.veil);
    this.echo = c.createDelay(1.5);
    const back = c.createGain(), dark = c.createBiquadFilter();
    back.gain.value = 0.38; dark.type = 'lowpass'; dark.frequency.value = 2600;
    this.echo.connect(dark).connect(back).connect(this.echo);
    back.connect(this.veil); back.connect(this.room);
    // The desk is overdriven a little: warmth when quiet, dirt when loud
    const grit = c.createWaveShaper();
    grit.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 4) / 2.6);
    grit.oversample = '2x';
    this.bus = Object.fromEntries(LAYERS.map((l) => {
      const g = c.createGain(); g.gain.value = 0;
      if (l === 'bass') g.connect(grit).connect(this.pump);
      else g.connect(l === 'drums' || l === 'keys' ? this.veil : this.pump);
      const send = c.createGain(); send.gain.value = { keys: 0.5, pad: 0.55, bass: 0.04, drums: 0.07, arp: 0.25, lead: 0.5, air: 0.1 }[l];
      g.connect(send).connect(this.room);
      if (l === 'arp' || l === 'lead' || l === 'keys') { const e = c.createGain(); e.gain.value = l === 'arp' ? 0.42 : 0.28; g.connect(e).connect(this.echo); }
      return [l, g];
    })) as Record<Layer, GainNode>;
    this.piano = this.strike();
    this.string = this.pluckBuffer();
    // Tape wow: a slow wobble on every pitch, deeper when sanity runs out
    this.wow = c.createConstantSource(); this.wow.offset.value = 0;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.45;
    this.wowDepth = c.createGain(); this.wowDepth.gain.value = 0;
    lfo.connect(this.wowDepth); this.wowDepth.connect(this.wow.offset);
    lfo.start(); this.wow.start();
    this.airLoop();
    this.next = c.currentTime + 0.05;
    this.set(this.mood, c.currentTime);
  }

  /** Changes land smoothly, except the hold: that one is a cut. */
  set(m: Mood, at = this.ctx.currentTime) {
    const was = this.mood;
    this.mood = m;
    // During the news everything that changes waits for it to end, unless you have already answered
    if (at < this.quietUntil) { if (m.shot === 'talk') return; this.quietUntil = 0; }
    const year = YEARS[m.era], shot = SHOTS[m.shot];
    this.color = m.shot === 'good' ? 'open' : m.shot === 'bad' ? 'sink' : null;
    const hand = m.calm;
    for (const l of LAYERS) {
      let v = year.mix[l] * (shot[l] ?? 1) * shot.all;
      if (m.era > 0 && m.era < 5) {
        if (l === 'drums') v *= 1.1 - hand * 0.5;
        if (l === 'arp') v *= 1.1 - hand * 0.65 + (m.route === 'builder' ? 0.25 : 0);
        if (l === 'lead') v *= 1.1 - hand * 0.7;
        if (l === 'keys') v = Math.max(v, hand * 0.75 * (shot.keys ?? 1) * shot.all);
        if (l === 'air') v = Math.max(v, hand * 0.5 * shot.all);
      }
      if (l === 'air' && m.shot === 'hold') v = 0.9; // only the room is left
      const g = this.bus[l].gain;
      g.cancelScheduledValues(at);
      g.setTargetAtTime(v, at, m.shot === 'hold' ? 0.03 : was.shot === 'hold' ? 0.35 : 0.6);
    }
    const cut = m.shot === 'hold' ? 300 : (m.lean ? 0.38 : 1) * year.cut * (m.sanity < 30 ? 0.35 + m.sanity / 46 : 1) * (m.shot === 'talk' ? 0.62 : 1);
    this.veil.frequency.cancelScheduledValues(at);
    this.veil.frequency.setTargetAtTime(Math.max(260, cut), at, m.shot === 'hold' ? 0.04 : m.lean ? 0.18 : 0.5);
    this.crackle.gain.setTargetAtTime(m.roof ? 0.3 : 0, at, 0.4);
    this.hum.gain.setTargetAtTime(m.roof ? 0 : 0.05, at, 0.4);
    this.wowDepth.gain.setTargetAtTime(m.sanity < 35 ? (35 - m.sanity) * 1.5 : 3, at, 1);
    this.echo.delayTime.setTargetAtTime((60 / year.bpm) * 0.75, at, 0.2);
    if (was.era !== m.era) this.step = Math.ceil(this.step / 16) * 16;
  }

  /** Schedules everything that starts before `until`. Call it often with a small lookahead. */
  run(until: number) {
    // After a sleeping tab, do not play the missed bars at once
    if (this.next < this.ctx.currentTime - 0.5) this.next = this.ctx.currentTime + 0.05;
    while (this.next < until) {
      const y = YEARS[this.mood.era], s16 = 60 / y.bpm / 4;
      this.tick(this.step, this.next + (this.step % 2 ? s16 * y.swing : 0), s16);
      this.step++;
      this.next += s16;
    }
  }

  // ------------------------------------------------------------------ the band
  private tick(n: number, t: number, s: number) {
    const { era, shot, calm, sanity, route } = this.mood;
    const inBar = n % 16, at = n % 64, phrase = Math.floor(n / 64), chordAt = Math.floor(n / 32) % 4;
    const chord = this.color === 'open' ? OPEN : this.color === 'sink' ? SINK : CHORDS[chordAt];
    if (shot === 'hold') { if (inBar === 0 || inBar === 3) this.thump(t, inBar ? 0.35 : 0.5); return; }
    if (t < this.quietUntil) return; // the news is on
    const chance = (p: number) => Math.random() < p;
    if (era === 5) return this.lastNight(n, t, s, CHORDS[chordAt]);
    const b = BUILD[phrase % BUILD.length], talking = shot === 'talk', scene = shot === 'title' || shot === 'good' || shot === 'bad';

    // The sequence. Its filter opens over eight bars, and further the longer the build goes on
    const step = SEQ[era][inBar];
    if (step !== null) {
      const breath = 0.5 - 0.5 * Math.cos((2 * Math.PI * (n % 128)) / 128);
      const open = scene ? 0.05 : talking ? 0.12 + breath * 0.15 : b.open * 0.6 + breath * 0.4;
      this.acid(hz(chord[0] + step), t, s * (step >= 12 ? 0.6 : 0.9), 300 + era * 40 + open * (2300 + era * 550), inBar % 4 === 0 ? 1 : 0.66 + 0.16 * ((n * 7) % 3 / 2), 5 + era, scene || talking ? 0.7 : b.seq);
    }
    // Under it one long low note
    if (n % 32 === 0) this.floor(hz(chord[0] < 36 ? chord[0] : chord[0] - 12), t, s * 32);
    // A chord that only fades in behind the kick
    if (n % 32 === 0) chord.slice(1).forEach((m, i) => this.pad(hz(m), t + i * 0.03, s * 30, era));
    if (at === 0 && phrase % 4 === 0 && !talking && !scene) this.braam(t, s * 14, era);
    if (at === 32 && phrase % 8 === 7) this.swell(t, s * 32);

    // Four to the floor, and everything else gets out of its way
    if (inBar % 4 === 0) { this.kick(t, (era < 2 ? 0.42 : 0.5) * b.drums, 130 + era * 15); if (!scene) this.duck(t, s * 3.2, 1 - 0.5 * Math.max(b.drums, 0.4)); }
    if (phrase % 8 === 7 && at >= 48 && !talking) this.snare(t, 0.05 + (at - 48) * 0.014, 1500 + (at - 48) * 110); // the roll before the drop
    if (b.drums > 0.8) {
      if (inBar === 4 || inBar === 12) this.snare(t, 0.3 + era * 0.04, 1700 + era * 350);
      if (era >= 3 && inBar === 15 && chance(0.5)) this.snare(t, 0.1, 3200);
    }
    if (b.drums > 0.3) this.hat(t, b.drums * (inBar % 4 === 2 ? 0.42 : inBar % 2 ? 0.12 : 0.2) + era * 0.008, inBar % 4 === 2 && b.drums > 0.8 ? 0.07 : 0.025);
    if (era === 4 && inBar === 14 && chance(0.3)) for (let i = 0; i < 6; i++) this.hat(t + (i * s) / 3, 0.12 - i * 0.015, 0.015); // the machine stutters
    // Somebody waits for an answer. It ticks, and faster once you lean towards one
    if (talking && inBar % (this.mood.lean ? 2 : 4) === 0) this.hit(t, inBar % 8 ? 0.06 : 0.095, 0.014, 'bandpass', inBar % 8 ? 3600 : 2700, this.veil, 10);
    if (route === 'trader') this.tickTock(t, inBar);
    if (route === 'hustler' && inBar === 12) { this.snare(t, 0.12, 1100); this.snare(t + 0.02, 0.1, 1300); }

    // Glass, counted in threes and fives against the four, so it never lands where you expect
    const every = era < 2 ? 3 : 5;
    if (n % every === 0 || (era >= 3 && n % 3 === 0)) this.blip(hz(chord[1 + Math.floor(n / every) % 4] + 12), t, s * (era < 2 ? 2.4 : 1.5), era);
    // The siren two streets away
    if (b.lead) for (const [w, m, len] of SIREN) if (w === at) this.lead(hz(m + (chordAt === 3 ? 1 : 0)), t, len * s, b.lead);
    // One hand on a piano, or on a guitar when you still do things yourself
    if (at === 0 || at === 22) this.key(hz(at ? chord[3] : chord[2]), t, 0.4, 10 * s);
    if (calm > 0.5 && inBar % 4 === 2) this.guitar(hz(chord[1 + ((n >> 2) % 4)]), t, 0.18);
    if (era === 4 && at === 62 && phrase % 2 && chance(0.4)) this.jingle(t);
    // The body
    if (sanity < 30 && (inBar === 0 || inBar === 3)) this.thump(t, inBar ? 0.16 : 0.26);
  }
  /** 2027: the machines are off and there is a piano */
  private lastNight(n: number, t: number, s: number, chord: number[]) {
    const at = n % 64;
    if (n % 32 === 0) chord.slice(1).forEach((m, i) => this.pad(hz(m), t + i * 0.02, s * 30, 5));
    for (const [w, m, len] of THEME) if (w === at) this.key(hz(m), t + Math.random() * 0.018, 0.5, len * s);
    if (n % 16 === 0) this.key(hz(chord[0] + 12), t, 0.26, 16 * s);
    if (n % 16 === 0 || n % 16 === 3) this.kick(t, n % 16 ? 0.22 : 0.36, 90);
  }

  // ------------------------------------------------------------------ instruments
  private osc(type: OscillatorType, f: number, t: number, end: number, to: AudioNode, detune = 0) {
    const o = this.ctx.createOscillator();
    o.type = type; o.frequency.value = f; o.detune.value = detune;
    this.wow.connect(o.detune);
    o.connect(to); o.start(t); o.stop(end);
    o.onended = () => { try { this.wow.disconnect(o.detune); } catch { /* already gone */ } o.disconnect(); };
    return o;
  }
  private env(t: number, peak: number, attack: number, hold: number, release: number, to: AudioNode) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.setValueAtTime(peak, t + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + hold + release);
    g.connect(to);
    return g;
  }
  private pad(f: number, t: number, len: number, era: number) {
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.Q.value = 0.6;
    const bright = [1500, 1700, 2400, 3000, 4200, 1700][era];
    lp.frequency.setValueAtTime(bright * 0.5, t);
    lp.frequency.linearRampToValueAtTime(bright, t + len * 0.5);
    lp.connect(this.env(t, era === 5 ? 0.075 : era < 2 ? 0.035 : 0.05, len * 0.25, len * 0.35, len * 0.7, this.bus.pad));
    const type: OscillatorType = era < 2 ? 'triangle' : 'sawtooth', end = t + len * 1.35;
    this.osc(type, f, t, end, lp, -7);
    this.osc(type, f, t, end, lp, 7);
    if (era === 5) this.osc('sine', f * 2, t, end, lp, 3);
  }
  private sample(buf: AudioBuffer, base: number, f: number, t: number, gain: number, to: AudioNode, len: number, lp = 0) {
    const src = this.ctx.createBufferSource(), g = this.ctx.createGain();
    src.buffer = buf; src.playbackRate.value = f / base;
    this.wow.connect(src.detune);
    g.gain.setValueAtTime(gain, t);
    g.gain.setTargetAtTime(0.0001, t + len, 0.25);
    if (lp) { const fl = this.ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp; src.connect(fl).connect(g); } else src.connect(g);
    g.connect(to);
    src.start(t); src.stop(t + len + 1.6);
    src.onended = () => { try { this.wow.disconnect(src.detune); } catch { /* already gone */ } g.disconnect(); };
  }
  private key(f: number, t: number, v: number, len: number) { this.sample(this.piano, 220, f, t, v * (0.85 + Math.random() * 0.3), this.bus.keys, len, 1500 + v * 5000); }
  private guitar(f: number, t: number, v: number) { this.sample(this.string, 220, f, t, v, this.bus.keys, 0.9); }
  /** The voice of the whole thing: a saw and a square through a filter that whistles, into the overdriven desk */
  private acid(f: number, t: number, len: number, cut: number, v: number, q: number, push: number) {
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.Q.value = q;
    lp.frequency.setValueAtTime(cut * 1.9, t); lp.frequency.exponentialRampToValueAtTime(Math.max(90, cut * 0.45), t + len);
    lp.connect(this.env(t, 0.13 * v * push, 0.004, len * 0.35, len * 0.6, this.bus.bass));
    this.osc('sawtooth', f, t, t + len * 1.05, lp, -5); this.osc('square', f * 2, t, t + len * 1.05, lp, 6);
  }
  private floor(f: number, t: number, len: number) {
    const g = this.env(t, 0.032, 0.4, len * 0.75, len * 0.2, this.bus.bass);
    this.osc('sine', f, t, t + len, g); this.osc('sine', f * 2, t, t + len, g, 4);
  }
  private blip(f: number, t: number, len: number, era: number) {
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.Q.value = era * 1.6;
    lp.frequency.setValueAtTime(1300 + era * 1300, t);
    lp.frequency.exponentialRampToValueAtTime(900, t + len);
    lp.connect(this.env(t, 0.2, 0.004, len * 0.2, len * 0.8, this.bus.arp));
    this.osc(era === 4 ? 'square' : 'sawtooth', f, t, t + len * 1.1, lp);
  }
  private lead(f: number, t: number, len: number, v: number) {
    const lp = this.ctx.createBiquadFilter(), end = t + len * 1.8;
    lp.type = 'bandpass'; lp.frequency.value = f * 2.2; lp.Q.value = 0.9;
    lp.connect(this.env(t, 0.085 * v, len * 0.35, len * 0.3, len, this.bus.lead));
    const shake = this.ctx.createOscillator(), deep = this.ctx.createGain();
    shake.frequency.value = 4.7; deep.gain.setValueAtTime(0, t); deep.gain.linearRampToValueAtTime(14, t + len);
    shake.connect(deep); shake.start(t); shake.stop(end);
    for (const d of [-13, 11]) { const o = this.osc('sawtooth', f, t, end, lp, d); o.frequency.setValueAtTime(f * 0.985, t); o.frequency.linearRampToValueAtTime(f, t + len * 0.4); deep.connect(o.detune); }
  }
  /** The trailer horn, kept two rooms away */
  private braam(t: number, len: number, era: number) {
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.Q.value = 1.5;
    lp.frequency.setValueAtTime(140, t); lp.frequency.exponentialRampToValueAtTime(700 + era * 260, t + len * 0.18); lp.frequency.exponentialRampToValueAtTime(130, t + len);
    lp.connect(this.env(t, 0.055, 0.04, len * 0.3, len * 0.7, this.bus.pad));
    for (const [m, d] of [[38, -14], [38, 12], [45, 5], [50, -8]]) this.osc('sawtooth', hz(m), t, t + len * 1.05, lp, d);
    this.drop(t, 0.3, 74, 34, 0.9, this.bus.drums);
  }
  private swell(t: number, len: number) {
    const src = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    src.buffer = this.noise; src.loop = true; f.type = 'bandpass'; f.Q.value = 1.4;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(4200, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + len * 0.96); g.gain.linearRampToValueAtTime(0.0001, t + len);
    src.connect(f).connect(g).connect(this.bus.pad); src.start(t); src.stop(t + len + 0.02);
  }
  /**
   * We interrupt this program. Brass in short steps over a telex and kettle drums, about three and a half
   * seconds, and the score steps aside for it.
   */
  news(at = this.ctx.currentTime + 0.03, out: AudioNode = this.veil) {
    const s = 60 / 138 / 4;
    this.quietUntil = at + s * 30;
    for (const l of LAYERS) if (l !== 'air') { const g = this.bus[l].gain; g.cancelScheduledValues(at); g.setTargetAtTime(0.0001, at, 0.05); }
    const bus = this.ctx.createGain(), send = this.ctx.createGain();
    bus.gain.value = 1; send.gain.value = 0.4; bus.connect(out); bus.connect(send); send.connect(this.room);
    const brass = (step: number, len: number, ...ms: number[]) => ms.forEach((m) => {
      const t = at + step * s, lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.Q.value = 1;
      lp.frequency.setValueAtTime(700, t); lp.frequency.exponentialRampToValueAtTime(3800, t + 0.05); lp.frequency.exponentialRampToValueAtTime(1500, t + len * s);
      lp.connect(this.env(t, 0.055, 0.012, len * s * 0.55, len * s * 0.5, bus));
      this.osc('sawtooth', hz(m), t, t + len * s * 1.2, lp, -8); this.osc('sawtooth', hz(m), t, t + len * s * 1.2, lp, 8);
    });
    brass(0, 2, 50, 62, 69); brass(3, 1, 50, 62, 69); brass(4, 2, 50, 62, 69); brass(6, 2, 53, 65, 72);
    brass(8, 3, 46, 62, 70); brass(12, 1, 46, 62, 70); brass(13, 1, 48, 64, 72); brass(14, 2, 48, 64, 72);
    brass(16, 13, 50, 57, 62, 69, 74);
    for (const [step, v] of [[0, 0.5], [4, 0.34], [8, 0.5], [13, 0.26], [14, 0.3], [15, 0.34], [16, 0.62]]) this.drop(at + step * s, v, 118, 58, 0.42, bus);
    for (let i = 0; i < 28; i++) this.hit(at + i * s, (i % 4 ? 0.05 : 0.1) * (i > 16 ? 1 - (i - 16) / 13 : 1), 0.02, 'bandpass', i % 3 ? 4200 : 3300, bus, 7);
    this.hit(at + 16 * s, 0.2, 1.1, 'highpass', 5200, bus);
    return this.quietUntil;
  }
  /** After the news the band comes back in */
  resume(at = this.ctx.currentTime) { this.set(this.mood, at); }
  private hit(t: number, gain: number, len: number, type: BiquadFilterType, f: number, to: AudioNode, q = 0.8) {
    const src = this.ctx.createBufferSource(), fl = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    src.buffer = this.noise; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    src.connect(fl).connect(g).connect(to);
    src.start(t, Math.random() * 1.5, len + 0.02);
  }
  private hat(t: number, v: number, len: number) { this.hit(t, v, len, 'highpass', 7800, this.bus.drums); }
  private snare(t: number, v: number, f: number) { this.hit(t, v, 0.16, 'bandpass', f, this.bus.drums); this.drop(t, v * 0.5, 210, 150, 0.09, this.bus.drums); }
  private kick(t: number, v: number, from: number) { this.drop(t, v, from, 44, 0.24, this.bus.drums); }
  private thump(t: number, v: number) { this.drop(t, v, 70, 38, 0.2, this.veil); }
  private drop(t: number, v: number, from: number, to: number, len: number, out: AudioNode) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len * 0.4);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.02);
  }
  private tickTock(t: number, inBar: number) { if (inBar % 2 === 0) this.hit(t, inBar % 4 ? 0.12 : 0.2, 0.012, 'bandpass', inBar % 4 ? 3300 : 2500, this.bus.drums, 9); }
  /** 2026: even the music has ads */
  private jingle(t: number) { [84, 88, 91].forEach((m, i) => { const g = this.env(t + i * 0.085, 0.05, 0.004, 0.04, 0.22, this.bus.lead); this.osc('sine', hz(m), t + i * 0.085, t + i * 0.085 + 0.3, g); }); }
  private duck(t: number, len: number, to: number) { const g = this.pump.gain; g.setValueAtTime(to, t); g.linearRampToValueAtTime(1, t + len); }

  /** The wind, and in front of it the hum of a room at night or, on the roof, the fire. There when everything else stops. */
  private airLoop() {
    const wind = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    wind.buffer = this.noise; wind.loop = true; wind.playbackRate.value = 0.5;
    f.type = 'lowpass'; f.frequency.value = 320; g.gain.value = 0.045;
    wind.connect(f).connect(g).connect(this.bus.air); wind.start();
    let pop = 0;
    const crackle = this.ctx.createBufferSource();
    crackle.buffer = this.fill(7, () => { if (Math.random() < 0.00022) pop = 0.35 + Math.random() * 0.65; pop *= 0.93; return pop > 0.004 ? pop * (Math.random() * 2 - 1) : 0; });
    crackle.loop = true;
    const cf = this.ctx.createBiquadFilter(), cg = (this.crackle = this.ctx.createGain());
    cf.type = 'bandpass'; cf.frequency.value = 2100; cf.Q.value = 0.5; cg.gain.value = 0;
    this.hum = this.ctx.createGain(); this.hum.gain.value = 0; this.hum.connect(this.bus.air);
    for (const [f0, v] of [[73.4, 1], [146.8, 0.35], [220.6, 0.12]]) { const o = this.ctx.createOscillator(), og = this.ctx.createGain(); o.frequency.value = f0; og.gain.value = v; o.connect(og).connect(this.hum); o.start(); }
    crackle.connect(cf).connect(cg).connect(this.bus.air); crackle.start();
  }

  // ------------------------------------------------------------------ made once, in memory
  private fill(seconds: number, at: (i: number) => number) {
    const b = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * seconds), this.ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = at(i);
    return b;
  }
  /** A3 on a felted upright: slightly stretched partials, the high ones gone first, and the hammer */
  private strike() {
    const sr = this.ctx.sampleRate;
    const parts = [1, 2, 3, 4, 5, 6, 7].map((k) => ({ w: 2 * Math.PI * 220 * k * Math.sqrt(1 + 0.0004 * k * k), a: [1, 0.55, 0.28, 0.16, 0.08, 0.05, 0.03][k - 1], d: 0.75 + k * 0.85 }));
    return this.fill(4, (i) => { const t = i / sr; let v = 0; for (const p of parts) v += p.a * Math.sin(p.w * t) * Math.exp(-p.d * t); return (v * 0.42 + (Math.random() * 2 - 1) * 0.05 * Math.exp(-90 * t)) * Math.min(1, t * 260); });
  }
  /** Karplus and Strong's plucked string */
  private pluckBuffer() {
    const n = Math.round(this.ctx.sampleRate / 220), line = Float32Array.from({ length: n }, () => Math.random() * 2 - 1);
    return this.fill(2.5, (i) => { const k = i % n, v = line[k]; line[k] = 0.4975 * (v + line[(k + 1) % n]); return v * 0.7; });
  }
}
