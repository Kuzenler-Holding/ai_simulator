import type { CharacterClassId, GameState, RouteId, StatDelta, StatKey } from '../types/game';
import { fx } from './eventKit';

/**
 * What your answers put in your room, and what it does for you there. Every life has its own twenty:
 * four for each way to live, after 1, 5, 11 and 20 answers in that direction. Each one works a little
 * every quarter, and most of them want something back. Shown after an answer, never before.
 */
export type ThingId =
  | 'screen' | 'server' | 'arm' | 'printer' | 'ringlight' | 'mic' | 'neon' | 'plaque' | 'plant' | 'mug' | 'letters' | 'guitar'
  | 'chart' | 'dollar' | 'wall' | 'safe' | 'books' | 'radio' | 'bike' | 'telescope'
  | 'labeler' | 'whiteboard' | 'webcam' | 'certificate' | 'coffee' | 'rod' | 'hammock' | 'laptop' | 'fridge' | 'cactus' | 'polaroids' | 'piggy'
  | 'record' | 'skate' | 'noodles' | 'tent' | 'plate' | 'minis' | 'chair' | 'card' | 'key' | 'shoes' | 'treadmill' | 'grind' | 'foosball' | 'rocket'
  | 'bowl' | 'tub' | 'surf' | 'phonebox' | 'tablet' | 'plotter' | 'poster' | 'jar' | 'easel' | 'kiln' | 'weather' | 'solder' | 'cookies' | 'train';

export interface RoomThing { id: ThingId; name: string; fx: StatDelta }
/** cash, sanity, authenticity, AI skill, hype: every quarter */
const t = (id: ThingId, name: string, ...f: [number, number, number, number, number]): RoomThing => ({ id, name, fx: fx(...f) });
type Room = Record<RouteId, [RoomThing, RoomThing, RoomThing, RoomThing]>;

export const ROOMS: Record<CharacterClassId, Room> = {
  white_collar: {
    builder: [t('screen', 'a second monitor, for the first one', 0, 0, 0, 1, 0), t('labeler', 'a label maker. It is labeled', 20, 0, 0, 1, 0), t('whiteboard', 'a whiteboard that says DO NOT ERASE', 0, -1, 0, 3, 0), t('arm', 'a robot arm that signs for you', 120, 0, -1, 2, 0)],
    hustler: [t('ringlight', 'a ring light, for the 9 a.m. call', 0, 0, 0, 0, 1), t('webcam', 'a webcam that makes you look rested', 0, 0, -1, 0, 2), t('certificate', 'a certificate in thought leadership', 40, 0, -1, 0, 3), t('plaque', 'a gold plaque: "Top Voice"', 120, -1, 0, 0, 3)],
    human: [t('plant', 'the office plant. You got it out', 0, 1, 0, 0, 0), t('mug', 'a mug from somebody they let go', 0, 0, 1, 0, 0), t('letters', 'farewell cards, all signed', 0, 1, 2, 0, 0), t('coffee', 'a coffee machine people line up for', 30, 2, 2, 0, 0)],
    trader: [t('chart', 'a chart behind the spreadsheet', 20, 0, 0, 0, 0), t('dollar', 'your first dividend, framed', 40, 0, 0, 0, 0), t('wall', 'a ticker over the window', 90, -1, 0, 0, 0), t('safe', 'a safe, for the other pension', 170, -1, 0, 0, 0)],
    offline: [t('books', 'paper books. None about management', 0, 1, 0, 0, 0), t('rod', 'a fishing rod, still in the wrapper', 0, 1, 1, 0, 0), t('bike', 'a folding bicycle', 40, 1, 0, 0, -1), t('hammock', 'a hammock where the desk chair was', 0, 3, 1, -1, 0)],
  },
  student: {
    builder: [t('laptop', 'a used laptop, held together by stickers', 0, 0, 0, 1, 0), t('fridge', 'a mini fridge with a server in it', 20, 0, 0, 1, 0), t('arm', 'a robot arm that takes notes', 0, 0, -1, 3, 0), t('printer', 'a 3D printer, mid-dragon', 110, 0, 0, 2, 0)],
    hustler: [t('ringlight', 'a ring light, taped to a broom', 0, 0, 0, 0, 1), t('mic', 'a microphone under a duvet', 20, 0, 0, 0, 1), t('neon', 'a neon sign that keeps the hall awake', 40, -1, 0, 0, 3), t('plaque', 'a gold plaque. Your diploma is in a drawer', 120, 0, -1, 0, 3)],
    human: [t('cactus', 'a cactus that survived finals', 0, 1, 0, 0, 0), t('mug', 'a mug from the cafeteria. It followed you', 0, 0, 1, 0, 0), t('polaroids', 'the study group, on the wall', 0, 2, 1, 0, 0), t('guitar', 'a guitar and four chords', 20, 2, 2, 0, 0)],
    trader: [t('chart', 'a chart, open during lectures', 20, 0, 0, 0, 0), t('piggy', 'a piggy bank with a password', 40, 0, 0, 0, 0), t('wall', 'a ticker over the window', 90, -1, 0, 0, 0), t('noodles', 'four hundred noodles, bought at the low', 160, -1, 0, 0, 0)],
    offline: [t('books', 'library books, very overdue', 0, 0, 0, 1, 0), t('record', 'a record player, and one record', 0, 1, 1, 0, 0), t('skate', 'a skateboard you can almost ride', 0, 2, 0, 0, 0), t('tent', 'a tent. Cheaper than the dorm', 80, 2, 0, 0, -1)],
  },
  neet: {
    builder: [t('screen', 'a third monitor', 0, 0, 0, 1, 0), t('server', 'a server. It dries the laundry', 30, 0, 0, 1, 0), t('arm', 'a robot arm that passes the chips', 0, 1, 0, 2, 0), t('printer', 'a 3D printer that only makes goblins', 120, 0, 0, 2, 0)],
    hustler: [t('ringlight', 'a streaming light. Your room has corners', 0, 0, 0, 0, 1), t('mic', 'a microphone Mom can hear through', 20, 0, 0, 0, 1), t('neon', 'a neon sign, so nobody walks in', 40, 0, -1, 0, 3), t('plaque', 'a gold plaque. Mom dusts it', 130, 0, 0, 0, 2)],
    human: [t('plant', 'a plant Mom put there', 0, 1, 0, 0, 0), t('plate', 'a plate with a note on it', 20, 1, 0, 0, 0), t('minis', 'the whole party, hand-painted', 0, 1, 2, 0, 0), t('chair', 'a second chair', 0, 3, 2, 0, 0)],
    trader: [t('chart', 'a chart, between two games', 20, 0, 0, 0, 0), t('card', 'a rare card nobody may touch', 40, 0, 0, 0, 0), t('wall', 'a ticker where the poster was', 90, -1, 0, 0, 0), t('safe', 'a safe for the cards', 170, -1, 0, 0, 0)],
    offline: [t('books', 'manga, in the right order', 0, 1, 0, 0, 0), t('shoes', 'running shoes with dirt on them', 0, 1, 1, 0, 0), t('bike', 'the bicycle from the garage', 0, 2, 0, 0, 0), t('key', 'a key to a place of your own', 90, 2, 1, 0, 0)],
  },
  bro: {
    builder: [t('screen', 'a monitor just for the pitch deck', 0, 0, 0, 1, 0), t('certificate', 'a patent, pending', 30, 0, 0, 1, 0), t('arm', 'a robot arm that shakes your shake', 0, 0, 0, 2, 1), t('treadmill', 'a treadmill under the desk', 130, -1, 0, 3, 0)],
    hustler: [t('ringlight', 'a ring light, for the 5 a.m. routine', 0, 0, 0, 0, 1), t('mic', 'a podcast microphone. There is a podcast', 30, 0, -1, 0, 2), t('grind', 'a neon sign that says GRIND', 40, -1, 0, 0, 3), t('plaque', 'a gold plaque, next to the empty one', 150, 0, -1, 0, 3)],
    human: [t('plant', 'a plant your co-founder waters', 0, 1, 0, 0, 0), t('mug', 'a mug with nothing written on it', 0, 0, 1, 0, 0), t('polaroids', 'the people who stayed', 0, 1, 2, 0, 0), t('foosball', 'a foosball table people really use', 30, 2, 2, 0, 0)],
    trader: [t('chart', 'a chart you call "the family"', 20, 0, 0, 0, 0), t('rocket', 'a small rocket. It is going up', 30, 0, 0, 0, 1), t('wall', 'a ticker over the window', 90, -1, 0, 0, 0), t('safe', 'a safe with twelve words in it', 180, -2, 0, 0, 0)],
    offline: [t('bowl', 'a singing bowl', 0, 1, 0, 0, 0), t('phonebox', 'a locked box with your phone in it', 0, 2, 0, 0, -1), t('tub', 'a cold plunge you no longer film', 0, 1, 2, 0, 0), t('surf', 'a surfboard with sand on it', 0, 3, 2, 0, -1)],
  },
  artist: {
    builder: [t('tablet', 'a drawing tablet', 0, 0, 0, 1, 0), t('plotter', 'a plotter that draws like you, but straight', 30, 0, 0, 1, 0), t('arm', 'a robot arm holding your good brush', 60, 0, -1, 2, 0), t('printer', 'a 3D printer, making small statues of you', 120, 0, 0, 2, 0)],
    hustler: [t('ringlight', 'a ring light over the canvas', 0, 0, 0, 0, 1), t('webcam', 'a camera that only films your hands', 20, 0, 0, 0, 1), t('poster', 'a poster for your own show', 40, -1, 0, 0, 3), t('plaque', 'a gold plaque. You used it as a palette', 120, 0, 0, 0, 2)],
    human: [t('jar', 'a jar of brushes and one fork', 0, 1, 0, 0, 0), t('mug', 'a mug you made. It leans to the left', 0, 0, 1, 0, 0), t('letters', 'drawings that children sent you', 0, 2, 1, 0, 0), t('easel', 'an easel with something wet on it', 60, 1, 3, 0, 0)],
    trader: [t('chart', 'a chart, in your own colors', 20, 0, 0, 0, 0), t('dollar', 'the first dollar anybody paid you', 30, 0, 1, 0, 0), t('wall', 'a ticker with auction prices', 90, -1, 0, 0, 0), t('safe', 'a safe for the signed ones', 170, -1, 0, 0, 0)],
    offline: [t('books', 'sketchbooks, all full', 0, 1, 0, 0, 0), t('radio', 'a radio with paint on the dial', 0, 1, 1, 0, 0), t('bike', 'a bicycle with a basket', 0, 2, 0, 0, 0), t('kiln', 'a kiln the landlord does not know about', 90, 1, 2, 0, 0)],
  },
  retiree: {
    builder: [t('tablet', 'a tablet from June, with instructions', 0, 0, 0, 1, 0), t('solder', 'your soldering iron, out of the cellar', 20, 0, 0, 1, 0), t('weather', 'a weather station. You disagree with it', 0, 1, 0, 2, 0), t('train', 'a model train that drives itself', 60, 2, 0, 2, 0)],
    hustler: [t('ringlight', 'a lamp June ordered, so she can see you', 0, 0, 0, 0, 1), t('mic', 'the microphone from the church choir', 20, 0, 0, 0, 1), t('neon', 'a neon sign, in a crocheted frame', 40, 0, 0, 0, 2), t('plaque', 'a gold plaque, behind the bowling cup', 120, 0, 0, 0, 2)],
    human: [t('plant', 'a geranium', 0, 1, 0, 0, 0), t('cookies', 'a cookie tin. It has cookies in it', 0, 1, 1, 0, 0), t('letters', 'letters. People write back', 0, 1, 2, 0, 0), t('chair', 'a chair for whoever comes by', 20, 3, 1, 0, 0)],
    trader: [t('chart', 'a chart, next to the pills', 20, 0, 0, 0, 0), t('dollar', 'the first dollar you ever earned', 40, 0, 0, 0, 0), t('wall', 'a ticker, in large letters', 80, -1, 0, 0, 0), t('safe', 'a safe. It used to be a mattress', 150, 0, 0, 0, 0)],
    offline: [t('books', 'crossword books, in pen', 0, 1, 0, 0, 0), t('radio', 'the radio with the dial', 0, 1, 0, 0, 0), t('rod', 'a fishing rod, and a stool', 20, 2, 0, 0, 0), t('telescope', 'a telescope', 0, 2, 2, 0, 0)],
  },
};

/** Answers in one direction before each of its four things turns up */
export const RUNGS = [1, 5, 11, 20];
const ROUTES = ['builder', 'hustler', 'human', 'trader', 'offline'] as const;
export const roomOf = (id: CharacterClassId): RoomThing[] => ROUTES.flatMap((r) => ROOMS[id][r]);
export const ownedBy = (s: GameState): RoomThing[] => (s.classId ? ROUTES.flatMap((r) => ROOMS[s.classId!][r].filter((_, i) => s.routePoints[r] >= RUNGS[i])) : []);
/** What the whole room does in a quarter */
export function roomFx(s: GameState): StatDelta {
  const sum: StatDelta = {};
  for (const { fx: f } of ownedBy(s)) for (const k of Object.keys(f) as StatKey[]) sum[k] = (sum[k] ?? 0) + f[k]!;
  return sum;
}
const NAMES: [StatKey, string][] = [['cash', 'cash'], ['sanity', 'sanity'], ['authenticity', 'authenticity'], ['aiSkill', 'AI skill'], ['hype', 'hype']];
/** "Sanity +2, hype −1" */
export function fxText(d: StatDelta, money = true): string {
  const out = NAMES.filter(([k]) => d[k] && (money || k !== 'cash')).map(([k, n]) => `${n} ${d[k]! > 0 ? '+' : '\u2212'}${k === 'cash' ? '$' : ''}${Math.abs(d[k]!)}`).join(', ');
  return out && out[0].toUpperCase() + out.slice(1);
}
