import type { CastId } from '../data/cast';
import { faceUrl, type Mood } from './art';
import type { CharacterClassId } from '../types/game';

/** Where the game lives, once it lives somewhere. In a preview there is nothing worth printing. */
export function gameAddress(): string | null {
  const { protocol, hostname, host, pathname } = location;
  if (protocol !== 'https:' || /(^|\.)(claude\.ai|claudeusercontent\.com|claude\.site|localhost)$/.test(hostname)) return null;
  return `${host}${pathname.replace(/index\.html$/, '').replace(/\/$/, '')}`;
}

export interface Shot {
  /** The white note at the top: who did it, and what */
  me: CharacterClassId; lead: string; small: string;
  /** Whose face, in front of which room */
  face: CastId | CharacterClassId; mood: Mood; room: string;
  /** The joke, as large as it fits */
  text: string;
  /** Faces of whoever stayed */
  crew?: CastId[];
}

const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const W = 1080, H = 1350, P = 60, INK = '#12181b';

function wrap(c: CanvasRenderingContext2D, text: string, width: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const w of text.split(' ')) {
    const next = line ? `${line} ${w}` : w;
    if (line && c.measureText(next).width > width) { out.push(line); line = w; } else line = next;
  }
  return [...out, line];
}
/** The largest size at which it fits */
function fit(c: CanvasRenderingContext2D, text: string, font: (px: number) => string, width: number, height: number, from: number, to: number, lead: number): { lines: string[]; size: number } {
  for (let size = from; ; size -= 2) {
    c.font = font(size);
    const lines = wrap(c, text, width);
    if (size <= to || (lines.length * size * lead <= height && lines.every((l) => c.measureText(l).width <= width))) return { lines, size };
  }
}

/** 1080 by 1350: your answer, the face it got, and what came of it. */
export async function drawPicture(d: Shot): Promise<Blob> {
  const cv = document.createElement('canvas'), c = cv.getContext('2d')!;
  cv.width = W; cv.height = H;
  await Promise.all(['700 80px Saira', '600 34px Archivo', '800 34px Archivo'].map((f) => document.fonts.load(f).catch(() => [])));
  const [face, room, mine, ...crew] = await Promise.all([faceUrl(d.face, d.mood), d.room, faceUrl(d.me, 'neutral'), ...(d.crew ?? []).slice(0, 4).map((id) => faceUrl(id, 'pleased'))].map(load));
  // The room, out of focus and a little dark
  const k = Math.max(W / room.width, H / room.height) * 1.12;
  c.filter = 'blur(7px) brightness(.72)'; c.drawImage(room, (W - room.width * k) * .55, (H - room.height * k) / 2, room.width * k, room.height * k); c.filter = 'none';
  const h = 1130, w = h * face.width / face.height;
  c.drawImage(face, (W - w) / 2, 168, w, h);
  c.textBaseline = 'alphabetic'; c.fillStyle = INK;
  // The note
  const bold = (px: number) => `800 ${px}px Archivo, sans-serif`, top = fit(c, d.lead, bold, W - P * 2 - 210, 150, 58, 38, 1.12), nh = Math.max(150, 62 + 44 + top.lines.length * top.size * 1.12);
  c.fillStyle = '#f2f3f0'; c.beginPath(); c.roundRect(P, P, W - P * 2, nh, 34); c.fill();
  c.save(); c.beginPath(); c.arc(P + 88, P + nh / 2, 58, 0, 7); c.fillStyle = '#b9c4bd'; c.fill(); c.clip();
  c.drawImage(mine, P + 88 - 82, P + nh / 2 - 72, 164, 174); c.restore();
  c.fillStyle = '#4f5a5f'; c.font = '600 34px Archivo, sans-serif'; c.fillText(d.small, P + 172, P + 58, W - P * 2 - 200);
  c.fillStyle = INK; c.font = bold(top.size); top.lines.forEach((l, i) => c.fillText(l, P + 172, P + 62 + (i + .92) * top.size * 1.12));
  // The joke, on the dark at the bottom
  const g = c.createLinearGradient(0, 720, 0, 1010); g.addColorStop(0, '#0a0f1200'); g.addColorStop(1, '#0a0f12f5'); c.fillStyle = g; c.fillRect(0, 720, W, H - 720);
  const say = fit(c, d.text, (px) => `700 ${px}px Saira, Archivo, sans-serif`, W - P * 2, 300, 104, 46, 1.06), y0 = H - 118 - say.lines.length * say.size * 1.06;
  c.fillStyle = '#f4f5f1'; c.font = `700 ${say.size}px Saira, Archivo, sans-serif`; say.lines.forEach((l, i) => c.fillText(l, P, y0 + (i + .84) * say.size * 1.06));
  c.font = '700 34px Archivo, sans-serif'; c.fillStyle = '#ffd68f'; c.fillText('Survive the AI Age', P, H - 56);
  const where = gameAddress(); c.textAlign = 'right'; c.fillStyle = '#c6cec9'; c.font = '600 34px Archivo, sans-serif'; c.fillText(where ?? 'How long would you last?', W - P, H - 56, 560); c.textAlign = 'left';
  crew.forEach((img, i) => { const x = W - P - 52 - i * 92, y = P + nh + 72; c.save(); c.beginPath(); c.arc(x, y, 52, 0, 7); c.fillStyle = '#b9c4bd'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#f2f3f0'; c.stroke(); c.clip(); c.drawImage(img, x - 72, y - 62, 144, 153); c.restore(); });
  return new Promise((ok, no) => cv.toBlob((x) => (x ? ok(x) : no(new Error('no picture'))), 'image/png'));
}
