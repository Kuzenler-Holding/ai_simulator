import type { Mood } from './art';
import { faceUrl } from './art';
import type { CharacterClassId, RouteId } from '../types/game';

/** Where the game lives, once it lives somewhere. In a preview there is nothing worth printing. */
export function gameAddress(): string | null {
  const { protocol, hostname, host, pathname } = location;
  if (protocol !== 'https:' || /(^|\.)(claude\.ai|claudeusercontent\.com|claude\.site|localhost)$/.test(hostname)) return null;
  return `${host}${pathname.replace(/index\.html$/, '').replace(/\/$/, '')}`;
}

const COLOR: Record<RouteId | 'none', string> = { builder: '#3f7fd6', hustler: '#e2679c', trader: '#3f9d5a', human: '#e0a63a', offline: '#9aa39c', none: '#12181b' };
export interface ShareCard { me: CharacterClassId; mood: Mood; stamp: string; name: string; result: string; line: string; trail: (RouteId | null)[]; quarters: number }

const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

function wrap(c: CanvasRenderingContext2D, text: string, width: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const w of text.split(' ')) {
    const next = line ? `${line} ${w}` : w;
    if (line && c.measureText(next).width > width) { out.push(line); line = w; } else line = next;
  }
  return [...out, line];
}

/** The report card as a picture, 1080 by 1350. */
export async function drawCard(d: ShareCard): Promise<Blob> {
  const cv = document.createElement('canvas'), c = cv.getContext('2d')!, W = 1080, H = 1350, P = 64;
  cv.width = W; cv.height = H;
  await Promise.all(['700 80px Saira', '600 34px Archivo', '800 34px Archivo'].map((f) => document.fonts.load(f).catch(() => []))); 
  const face = await load(faceUrl(d.me, d.mood));
  c.fillStyle = '#f0f1ec'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#12181b'; c.textBaseline = 'top';
  c.font = '600 32px Archivo, sans-serif';
  c.fillText('Survive the AI Age', P, 52);
  c.textAlign = 'right'; c.fillText(d.stamp, W - P, 52); c.textAlign = 'left';
  // The name takes two lines, as large as they allow
  let size = 150, title: string[] = [];
  for (; size > 70; size -= 4) { c.font = `700 ${size}px Saira, Archivo, sans-serif`; title = wrap(c, d.name, W - P * 2); if (title.length <= 2 && title.every((l) => c.measureText(l).width <= W - P * 2)) break; }
  title.forEach((l, i) => c.fillText(l, P, 112 + i * size * .94));
  const top = Math.round(112 + title.length * size * .94 + 34), foot = 1350 - 300;
  // You, in the light of a screen
  const g = c.createRadialGradient(W * .3, foot, 40, W * .5, foot - 100, W * .8);
  g.addColorStop(0, '#35525f'); g.addColorStop(.55, '#1a2a34'); g.addColorStop(1, '#0c1319');
  c.fillStyle = g; c.fillRect(0, top, W, foot - top);
  c.save(); c.beginPath(); c.rect(0, top, W, foot - top); c.clip();
  const h = (foot - top) * 1.16, w = h * face.width / face.height;
  c.drawImage(face, (W - w) / 2, top - h * .02, w, h); c.restore();
  c.fillStyle = '#12181b'; c.font = '800 36px Archivo, sans-serif';
  c.fillText(d.result, P, foot + 30, W - P * 2);
  c.font = '500 32px Archivo, sans-serif';
  wrap(c, d.line, W - P * 2).slice(0, 2).forEach((l, i) => c.fillText(l, P, foot + 82 + i * 41, W - P * 2));
  const step = (W - P * 2 + 7) / d.quarters;
  for (let i = 0; i < d.quarters; i++) { c.fillStyle = i < d.trail.length ? COLOR[d.trail[i] ?? 'none'] : '#c9cdc8'; c.fillRect(P + i * step, foot + 184, step - 7, 24); }
  const where = gameAddress();
  c.fillStyle = '#12181b'; c.font = '700 32px Archivo, sans-serif';
  c.fillText(where ? `How long would you last? ${where}` : 'How long would you last?', P, foot + 232, W - P * 2);
  return new Promise((ok, no) => cv.toBlob((x) => (x ? ok(x) : no(new Error('no picture'))), 'image/png'));
}
