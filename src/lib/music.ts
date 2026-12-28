/**
 * The score: a slow machine thriller. A low pulse on one note runs under all four years and tightens with
 * each of them, glass notes count in threes against it, and a clock ticks whenever somebody waits for an
 * answer. The theme starts on a lonely piano and is taken over by synths; the piano gets it back on the
 * last night. How you live bends it: working by hand keeps the wood and strings in, trading makes it
 * tick faster, losing your mind makes the tape warp. Headlines interrupt it with a news jingle.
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

/** Dm, Bb, Gm and an A7 that wants to go home and never quite does */
const CHORDS = [[50, 57, 62, 64, 65], [46, 53, 58, 62, 65], [43, 55, 58, 62, 65], [45, 52, 57, 61, 67]];
/** On a warm answer the harmony opens, on a cold one it sinks */
const OPEN = [46, 58, 62, 65, 69], SINK = [43, 55, 58, 62, 69];
/** The theme: [step of 64, midi, length in steps] */
const THEME: [number, number, number][] = [[0, 69, 8], [8, 74, 4], [12, 76, 4], [16, 77, 12], [28, 76, 4], [32, 72, 8], [40, 74, 4], [44, 72, 4], [48, 67, 14]];
const REPLY: [number, number, number][] = [[4, 65, 4], [10, 69, 6], [20, 70, 6], [28, 69, 4], [36, 64, 6], [44, 65, 4], [52, 62, 10]];

interface Year { bpm: number; swing: number; mix: Record<Layer, number>; cut: number }
const YEARS: Year[] = [
  { bpm: 84, swing: 0, cut: 5200, mix: { keys: 0.6, pad: 0.75, bass: 0.7, drums: 0.45, arp: 0.42, lead: 0, air: 0.6 } },
  { bpm: 92, swing: 0, cut: 6000, mix: { keys: 0.5, pad: 0.7, bass: 0.8, drums: 0.6, arp: 0.5, lead: 0.2, air: 0.4 } },
  { bpm: 100, swing: 0, cut: 7200, mix: { keys: 0.3, pad: 0.75, bass: 0.85, drums: 0.72, arp: 0.55, lead: 0.55, air: 0.25 } },
  { bpm: 112, swing: 0, cut: 9000, mix: { keys: 0.15, pad: 0.6, bass: 0.9, drums: 0.82, arp: 0.7, lead: 0.55, air: 0.15 } },
  { bpm: 124, swing: 0, cut: 11000, mix: { keys: 0, pad: 0.6, bass: 0.95, drums: 0.88, arp: 0.75, lead: 0.7, air: 0.1 } },
  { bpm: 66, swing: 0, cut: 6000, mix: { keys: 1, pad: 0.8, bass: 0.3, drums: 0, arp: 0.12, lead: 0, air: 0.7 } },
];
/** What each moment leaves in: the band plays for the feed, drops back when somebody talks, stops when you decide. */
const SHOTS: Record<Shot, Partial<Record<Layer, number>> & { all: number }> = {
  menu: { all: 0.9, drums: 0.4, bass: 0.8, arp: 0.6 },
  title: { all: 0.7, drums: 0.3, arp: 0.3, lead: 0 },
  feed: { all: 1 },
  talk: { all: 0.8, drums: 0.4, lead: 0.1, arp: 0.45, bass: 0.9 },
  hold: { all: 0.05, drums: 0, bass: 0, arp: 0, lead: 0, keys: 0 },
  good: { all: 1.35, drums: 0.12, arp: 0.25, lead: 0.3, bass: 0.5 },
  bad: { all: 1.4, drums: 0, arp: 0.05, lead: 0, bass: 0.8, keys: 0.45 },
  work: { all: 0.78, lead: 0.3, keys: 0.8 },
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
    this.bus = Object.fromEntries(LAYERS.map((l) => {
      const g = c.createGain(); g.gain.value = 0;
      g.connect(l === 'drums' || l === 'keys' ? this.veil : this.pump);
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
    const inBar = n % 16, bar = Math.floor(n / 16) % 4, at = n % 64, phrase = Math.floor(n / 64);
    const chord = this.color === 'open' ? OPEN : this.color === 'sink' ? SINK : CHORDS[bar];
    if (shot === 'hold') { if (inBar === 0 || inBar === 3) this.thump(t, inBar ? 0.35 : 0.5); return; }
    if (t < this.quietUntil) return; // the news is on
    const chance = (p: number) => Math.random() < p;

    // The pulse: one low note under everything, its filter breathing over eight bars
    if (era < 5 && inBar % 2 === 0) {
      const breath = 0.5 - 0.5 * Math.cos((2 * Math.PI * (n % 128)) / 128), soft = [0, 6, 12].includes(inBar) ? 1 : 0.62;
      this.pulse(hz(bar === 3 ? 33 : 38), t, s * 1.5, 190 + era * 60 + breath * (420 + era * 170), soft);
    }
    // Somebody waits for an answer. It ticks, and faster once you lean towards one
    if (shot === 'talk' && inBar % (this.mood.lean ? 2 : 4) === 0) this.hit(t, inBar % 8 ? 0.07 : 0.11, 0.014, 'bandpass', inBar % 8 ? 3600 : 2700, this.veil, 10);
    // Every eight bars the floor drops, and the air is pulled in just before it does
    if (at === 0 && phrase % 2 === 0 && era < 5 && shot !== 'talk') this.braam(t, s * 14, era);
    if (at === 48 && phrase % 2 === 1 && era < 5) this.swell(t, s * 16);

    // Pad: a chord a bar
    if (inBar === 0) chord.slice(era < 2 || era === 5 ? 1 : 0).forEach((m, i) => this.pad(hz(m), t + i * 0.02, s * 17, era));

    // Keys carry the theme whenever hands are involved
    const themeKeys = era <= 1 || era === 5 || calm > 0.55;
    if (themeKeys) {
      const tune = phrase % 2 === 0 || era === 5 ? THEME : REPLY;
      for (const [w, m, len] of tune) if (w === at) this.key(hz(m), t + Math.random() * 0.018, 0.5, len * s);
      if (inBar === 0) this.key(hz(chord[0]), t, 0.26, 16 * s);
      if (calm > 0.5 && era > 1 && era < 5 && inBar % 4 === 2) this.guitar(hz(chord[1 + ((n >> 2) % 4)] + 12), t, 0.2);
    }

    // Bass
    if (era === 2 && [0, 3, 6, 11].includes(inBar)) this.bass(hz(chord[0] - 12), t, s * 1.7, 620, 'sawtooth');
    if (era === 3 && inBar % 4 !== 0) this.bass(hz(chord[0] - 12 + (inBar === 14 ? 12 : 0)), t, s * 0.9, 500 + inBar * 60, 'sawtooth');
    if (era === 4 && [0, 3, 6, 8, 11, 14, 15].includes(inBar)) this.bass(hz(chord[0] - 12 + (inBar === 11 ? 1 : 0)), t, s * 1.1, 900, 'square');

    // Drums
    if (era < 2) { // a heart, then a heart with a machine next to it
      if (inBar === 0 || inBar === 3) this.kick(t, inBar ? 0.22 : 0.36, 90);
      if (era === 1 && inBar === 12) this.snare(t, 0.22, 1300);
      if (inBar % 4 === 2) this.hat(t, 0.06 + era * 0.05, 0.03);
    } else if (era === 2) {
      if (inBar % 8 === 0) this.kick(t, 0.42, 140);
      if (inBar % 8 === 4) this.snare(t, 0.4, 1900);
      if (inBar % 4 === 2) this.hat(t, 0.2, 0.07);
    } else if (era === 3) {
      if (inBar % 4 === 0) { this.kick(t, 0.46, 160); this.duck(t, s * 3); }
      if (inBar % 8 === 4) this.snare(t, 0.26, 2600);
      this.hat(t, inBar % 4 === 2 ? 0.24 : 0.09, 0.03);
    } else if (era === 4) {
      if ([0, 4, 7, 8, 12].includes(inBar)) { this.kick(t, inBar === 7 ? 0.24 : 0.5, 190); this.duck(t, s * 2.5); }
      if (inBar === 4 || inBar === 12) this.snare(t, 0.34, 3400);
      if (chance(0.7)) this.hat(t, 0.1 * Math.random() + 0.03, 0.02);
      if (inBar === 14 && chance(0.4)) for (let i = 0; i < 6; i++) this.hat(t + (i * s) / 3, 0.14 - i * 0.015, 0.015); // the machine stutters
      if (at === 62 && chance(0.5)) this.jingle(t);
    }
    if (route === 'trader' && era > 0 && era < 5) this.tickTock(t, inBar);
    if (route === 'hustler' && era > 0 && era < 5 && inBar === 12) { this.snare(t, 0.14, 1100); this.snare(t + 0.02, 0.12, 1300); }

    // Arpeggio: the thing in the sky, getting better at it
    if (era < 2 && n % 3 === 0) this.blip(hz(chord[1 + ((n / 3) % 4)] + 12), t, s * 2.4, 1);
    if (era >= 2 && era <= 4) {
      const every = era === 2 ? 2 : 1;
      if (n % every === 0 && !(era === 4 && chance(0.12))) {
        const order = era === 2 ? [1, 2, 3, 4, 3, 2] : era === 3 ? [1, 3, 2, 4, 1, 4, 3, 2] : [4, 1, 3, 1, 2, 4, 1, 3];
        const m = chord[order[(n / every) % order.length]] + 12 + (era === 4 && inBar % 8 > 5 ? 12 : 0);
        this.blip(hz(m), t, s * (era === 4 ? 0.7 : 1.4), era);
      }
      if (!themeKeys || calm < 0.4) for (const [w, m, len] of phrase % 2 ? REPLY : THEME) if (w === at) this.lead(hz(m + 12), t, len * s, era);
    }

    // The body
    if (sanity < 30 && (inBar === 0 || inBar === 3)) this.thump(t, inBar ? 0.16 : 0.26);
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
    const bright = [1100, 1200, 2400, 3000, 4200, 1700][era];
    lp.frequency.setValueAtTime(bright * 0.5, t);
    lp.frequency.linearRampToValueAtTime(bright, t + len * 0.5);
    lp.connect(this.env(t, era === 5 ? 0.075 : era < 2 ? 0.07 : 0.05, len * 0.25, len * 0.35, len * 0.7, this.bus.pad));
    const type: OscillatorType = era < 2 ? 'triangle' : 'sawtooth', end = t + len * 1.35;
    this.osc(type, f, t, end, lp, -7);
    this.osc(type, f, t, end, lp, 7);
    if (era === 5 || era === 0) this.osc('sine', f * 2, t, end, lp, 3);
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
  private bass(f: number, t: number, len: number, cut: number, type: OscillatorType) {
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.Q.value = 3;
    lp.frequency.setValueAtTime(cut, t);
    lp.frequency.exponentialRampToValueAtTime(110, t + len);
    lp.connect(this.env(t, type === 'triangle' ? 0.15 : 0.085, 0.008, len * 0.5, len * 0.6, this.bus.bass));
    this.osc(type, f, t, t + len * 1.2, lp);
    // An octave up, so a phone speaker has something to play
    this.osc('triangle', f * 2, t, t + len * 1.2, lp);
  }
  private blip(f: number, t: number, len: number, era: number) {
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.Q.value = era * 1.6;
    lp.frequency.setValueAtTime(1300 + era * 1300, t);
    lp.frequency.exponentialRampToValueAtTime(900, t + len);
    lp.connect(this.env(t, 0.13, 0.004, len * 0.2, len * 0.8, this.bus.arp));
    this.osc(era === 4 ? 'square' : 'sawtooth', f, t, t + len * 1.1, lp);
  }
  private lead(f: number, t: number, len: number, era: number) {
    if (era === 3) { // a bell with no metal in it
      const g = this.env(t, 0.16, 0.004, 0.02, len + 0.5, this.bus.lead), o = this.osc('sine', f, t, t + len + 0.6, g);
      const mod = this.ctx.createOscillator(), depth = this.ctx.createGain();
      mod.frequency.value = f * 3.01; depth.gain.setValueAtTime(f * 1.6, t); depth.gain.exponentialRampToValueAtTime(1, t + len);
      mod.connect(depth).connect(o.frequency); mod.start(t); mod.stop(t + len + 0.6);
      return;
    }
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = era === 4 ? 4200 : 2300; lp.Q.value = 1;
    lp.connect(this.env(t, era === 4 ? 0.075 : 0.1, era === 4 ? 0.005 : 0.05, len * 0.6, len * 0.5 + 0.15, this.bus.lead));
    const w: OscillatorType = era === 4 ? 'square' : 'sawtooth';
    this.osc(w, f, t, t + len * 1.2 + 0.2, lp, -9);
    this.osc(w, f, t, t + len * 1.2 + 0.2, lp, era === 4 ? 26 : 9);
  }
  /** Two detuned saws an octave apart, never loud, always there */
  private pulse(f: number, t: number, len: number, cut: number, v: number) {
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.Q.value = 5;
    lp.frequency.setValueAtTime(cut, t); lp.frequency.exponentialRampToValueAtTime(120, t + len);
    lp.connect(this.env(t, 0.06 * v, 0.006, len * 0.3, len * 0.7, this.bus.bass));
    this.osc('sawtooth', f, t, t + len * 1.1, lp, -6); this.osc('sawtooth', f * 2, t, t + len * 1.1, lp, 7);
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
  private duck(t: number, len: number) { const g = this.pump.gain; g.setValueAtTime(0.42, t); g.linearRampToValueAtTime(1, t + len); }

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
