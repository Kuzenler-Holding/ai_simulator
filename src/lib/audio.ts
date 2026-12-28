/** A few dry synthesized sounds. No files, silent until the first click. */
let ctx: AudioContext | null = null;
let muted = false;
export const setMuted = (m: boolean) => { muted = m; };

type Note = [freq: number, at: number, dur: number, gain: number, type?: OscillatorType, to?: number];
function play(notes: Note[], noise?: { dur: number; gain: number; cut: number }) {
  if (muted) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const t0 = ctx.currentTime;
    for (const [freq, at, dur, gain, type = 'triangle', to] of notes) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t0 + at);
      if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + at + dur);
      g.gain.setValueAtTime(gain, t0 + at);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t0 + at);
      o.stop(t0 + at + dur);
    }
    if (noise) {
      const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * noise.dur), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = buf;
      f.type = 'lowpass';
      f.frequency.value = noise.cut;
      g.gain.value = noise.gain;
      src.connect(f).connect(g).connect(ctx.destination);
      src.start();
    }
  } catch { /* no audio here, the game plays on in silence */ }
}

export const sfx = {
  lean: () => play([[320, 0, 0.03, 0.03, 'square']]),
  commit: () => play([[120, 0, 0.12, 0.25, 'sine', 55]], { dur: 0.07, gain: 0.25, cut: 1400 }),
  paper: () => play([], { dur: 0.16, gain: 0.12, cut: 3200 }),
  tap: () => play([[420, 0, 0.05, 0.06]]),
  cash: () => play([[880, 0, 0.07, 0.06], [1320, 0.06, 0.14, 0.06]]),
  drop: () => play([[420, 0, 0.35, 0.09, 'sawtooth', 90]]),
  error: () => play([[170, 0, 0.09, 0.09, 'square'], [130, 0.1, 0.16, 0.09, 'square']]),
  good: () => play([[523, 0, 0.12, 0.07], [659, 0.09, 0.12, 0.07], [784, 0.18, 0.24, 0.07]]),
  end: () => play([[392, 0, 0.5, 0.08], [311, 0.35, 0.5, 0.08], [196, 0.7, 1.2, 0.1, 'sine']]),
};
