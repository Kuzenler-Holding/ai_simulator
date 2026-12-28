/**
 * Renders the score offline and measures it, because CI has no ears:
 * node scripts/listen.mjs <out-dir>   writes one wav per year and moment, and prints level, peak, balance and how busy it is.
 */
import { build } from 'vite';
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
const out = process.argv[2] ?? 'listen';
mkdirSync(out, { recursive: true });
const { output } = (await build({ configFile: false, logLevel: 'error', build: { write: false, minify: false, lib: { entry: 'src/lib/music.ts', formats: ['iife'], name: 'M' } } }))[0];
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome' });
const page = await browser.newPage();
await page.addScriptTag({ content: output[0].code });
const base = { calm: 0.3, sanity: 70, route: null };
const takes = [
  ...[0, 1, 2, 3, 4, 5].map((era) => [`year${2022 + era}`, { ...base, era, shot: era === 5 ? 'end' : 'feed' }]),
  ['menu', { ...base, era: 0, shot: 'menu' }], ['talk2024', { ...base, era: 2, shot: 'talk' }], ['lean2024', { ...base, era: 2, shot: 'talk', lean: true }], ['hold2025', { ...base, era: 3, shot: 'hold' }],
  ['good2025', { ...base, era: 3, shot: 'good' }], ['bad2025', { ...base, era: 3, shot: 'bad' }], ['calm2026', { ...base, era: 4, shot: 'feed', calm: 0.95, route: 'human' }],
  ['trader2026', { ...base, era: 4, shot: 'feed', calm: 0.1, route: 'trader' }], ['losing_it2025', { ...base, era: 3, shot: 'feed', sanity: 8 }],
  ['news2024', { ...base, era: 2, shot: 'talk', news: true }], ['roof2022', { ...base, era: 0, shot: 'menu', roof: true }],
];
const rows = await Promise.all(takes.map(async ([name, mood]) => {
  const { pcm, ...m } = await page.evaluate(async (mood) => {
    const sr = 32000, secs = 16, c = new OfflineAudioContext(2, sr * secs, sr), g = c.createGain();
    g.gain.value = 0.8; g.connect(c.destination);
    const m = new globalThis.M.Music(c, g);
    m.set(mood, 0); if (mood.news) { m.run(4); m.resume(m.news(4.1)); } m.run(secs);
    const buf = await c.startRendering(), l = buf.getChannelData(0), r = buf.getChannelData(1), from = sr * 4;
    let sum = 0, peak = 0, low = 0, high = 0, a = 0, b2 = 0, on = 0; const ka = 1 - Math.exp(-2 * Math.PI * 200 / sr), kb = 1 - Math.exp(-2 * Math.PI * 2000 / sr);
    for (let i = from; i < l.length; i++) { const v = (l[i] + r[i]) / 2; sum += v * v; peak = Math.max(peak, Math.abs(l[i]), Math.abs(r[i])); a += (v - a) * ka; b2 += (v - b2) * kb; low += a * a; high += (v - b2) ** 2; }
    const rms = Math.sqrt(sum / (l.length - from));
    // onsets: how busy it is
    let e0 = 0; const w = 640; for (let i = from; i + w < l.length; i += w) { let e = 0; for (let k = 0; k < w; k++) e += l[i + k] ** 2; if (e > e0 * 2.2 && e / w > 1e-6) on++; e0 = e * 0.6 + e0 * 0.4; }
    const pcm = new Int16Array(l.length * 2);
    for (let i = 0; i < l.length; i++) { pcm[i * 2] = Math.max(-1, Math.min(1, l[i])) * 32767; pcm[i * 2 + 1] = Math.max(-1, Math.min(1, r[i])) * 32767; }
    let s = ''; const b = new Uint8Array(pcm.buffer); for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
    return { db: 20 * Math.log10(rms), peak, low: low / sum, high: high / sum, onsets: on / (secs - 4), pcm: btoa(s) };
  }, mood);
  const data = Buffer.from(pcm, 'base64'), h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(32000, 24); h.writeUInt32LE(128000, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40);
  writeFileSync(`${out}/${name}.wav`, Buffer.concat([h, data]));
  return `${name.padEnd(16)} level ${m.db.toFixed(1).padStart(6)} dB   peak ${m.peak.toFixed(2)}   below 200 Hz ${Math.round(m.low * 100).toString().padStart(3)}%   above 2 kHz ${Math.round(m.high * 100).toString().padStart(3)}%   onsets/s ${m.onsets.toFixed(1)}`;
}));
console.log(rows.join('\n'));
await browser.close();
