import type { CastId } from '../data/cast';
import { faceUrl, type Mood } from './art';
import type { CharacterClassId, RouteId } from '../types/game';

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
  /** Optional ending metadata for end-of-run share cards */
  endingTitle?: string;
  worth?: string;
  score?: number;
  grade?: string;
  mode?: string;
  trail?: (RouteId | null)[];
}

const ROUTE_HEX: Record<RouteId | 'none', string> = {
  builder: '#6fb7d6', hustler: '#ec7fa1', trader: '#93cc6c', human: '#f0b84e', offline: '#c3cacc', none: '#38464d',
};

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
  const bold = (px: number) => `800 ${px}px Archivo, sans-serif`, top = fit(c, d.lead, bold, W - P * 2 - 210, 140, 56, 36, 1.12), nh = Math.max(150, 62 + 44 + top.lines.length * top.size * 1.12);
  c.fillStyle = '#f2f3f0'; c.beginPath(); c.roundRect(P, P, W - P * 2, nh, 34); c.fill();
  c.save(); c.beginPath(); c.arc(P + 88, P + nh / 2, 58, 0, 7); c.fillStyle = '#b9c4bd'; c.fill(); c.clip();
  c.drawImage(mine, P + 88 - 82, P + nh / 2 - 72, 164, 174); c.restore();
  c.fillStyle = '#4f5a5f'; c.font = '600 32px Archivo, sans-serif'; c.fillText(d.small, P + 172, P + 56, W - P * 2 - 200);
  c.fillStyle = INK; c.font = bold(top.size); top.lines.forEach((l, i) => c.fillText(l, P + 172, P + 60 + (i + .92) * top.size * 1.12));

  // Optional mode badge on left under the note
  if (d.mode) {
    c.font = '700 24px Archivo, sans-serif';
    const mw = c.measureText(d.mode.toUpperCase()).width + 44;
    c.fillStyle = '#0d1418d9';
    c.beginPath(); c.roundRect(P, P + nh + 24, mw, 50, 25); c.fill();
    c.fillStyle = '#ffd68f';
    c.fillText(d.mode.toUpperCase(), P + 22, P + nh + 57);
  }

  // Optional score medal on right under the note
  if (d.score !== undefined && d.grade) {
    const label = `SCORE ${d.score} · ${d.grade}`;
    c.font = '800 26px Archivo, sans-serif';
    const sw = c.measureText(label).width + 46;
    c.fillStyle = '#ffd447';
    c.beginPath(); c.roundRect(W - P - sw, P + nh + 24, sw, 52, 26); c.fill();
    c.fillStyle = '#17110a';
    c.fillText(label, W - P - sw + 23, P + nh + 58);
  }

  // The bottom dark band: Ending title + Worth + quote + route trail + footer
  const g = c.createLinearGradient(0, 640, 0, 1020); g.addColorStop(0, '#0a0f1200'); g.addColorStop(1, '#0a0f12fa'); c.fillStyle = g; c.fillRect(0, 640, W, H - 640);
  const trailH = d.trail && d.trail.length ? 30 : 0;
  const footY = H - 50;
  const sayMaxH = d.endingTitle ? 210 : 300;
  const sayFrom = d.endingTitle ? 74 : 104;
  const say = fit(c, d.text, (px) => `700 ${px}px Saira, Archivo, sans-serif`, W - P * 2, sayMaxH, sayFrom, 40, 1.06);
  const y0 = footY - 68 - trailH - say.lines.length * say.size * 1.06;

  if (d.endingTitle || d.worth) {
    const chipY = y0 - 66;
    c.font = '800 32px Saira, Archivo, sans-serif';
    const titleStr = d.endingTitle ?? '';
    const worthStr = d.worth ?? '';
    if (titleStr) {
      c.fillStyle = '#ffd68f';
      c.fillText(titleStr, P, chipY + 34, W - P * 2 - (worthStr ? 260 : 0));
    }
    if (worthStr) {
      c.textAlign = 'right';
      const isNeg = worthStr.startsWith('-');
      c.fillStyle = isNeg ? '#ff856d' : '#a8e684';
      c.font = '800 36px Archivo, sans-serif';
      c.fillText(worthStr, W - P, chipY + 34);
      c.textAlign = 'left';
    }
  }

  c.fillStyle = '#f4f5f1'; c.font = `700 ${say.size}px Saira, Archivo, sans-serif`;
  say.lines.forEach((l, i) => c.fillText(l, P, y0 + (i + .84) * say.size * 1.06));

  if (d.trail && d.trail.length) {
    const segs = d.trail.slice(0, 18), gap = 6, sw = (W - P * 2 - gap * (segs.length - 1)) / segs.length;
    const ty = footY - 62;
    segs.forEach((r, i) => {
      c.fillStyle = ROUTE_HEX[r ?? 'none'];
      c.beginPath(); c.roundRect(P + i * (sw + gap), ty, sw, 14, 7); c.fill();
    });
  }

  c.font = '700 32px Archivo, sans-serif'; c.fillStyle = '#ffd68f'; c.fillText('Survive the AI Age', P, footY);
  const where = gameAddress(); c.textAlign = 'right'; c.fillStyle = '#c6cec9'; c.font = '600 30px Archivo, sans-serif'; c.fillText(where ?? 'How long would you last?', W - P, footY, 560); c.textAlign = 'left';
  crew.forEach((img, i) => { const x = W - P - 52 - i * 92, y = P + nh + 72; c.save(); c.beginPath(); c.arc(x, y, 52, 0, 7); c.fillStyle = '#b9c4bd'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#f2f3f0'; c.stroke(); c.clip(); c.drawImage(img, x - 72, y - 62, 144, 153); c.restore(); });
  return new Promise((ok, no) => cv.toBlob((x) => (x ? ok(x) : no(new Error('no picture'))), 'image/png'));
}
