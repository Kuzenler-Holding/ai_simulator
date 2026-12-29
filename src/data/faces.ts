import type { Mood } from '../lib/art';
import type { GameEvent } from '../types/game';

/** What the words on a card do to the face that brings them. First match wins; it never says anything about the answers. */
const FACES: [Mood, RegExp][] = [
  ['shock', /\b(suddenly|exploded|screams?|screaming|on fire|crashed|vanished|disappeared|deleted (?:everything|the)|leaked|overnight|gone\b.{0,12}[.!]|what have you|can't believe|by mistake|by accident)/i],
  ['worried', /\b(fired|laid off|layoffs?|crying|cries|cried|hospital|lost (?:his|her|their|the)|funeral|afraid|scared|sorry|debt|rent|sick|alone|lonely|panic|begs?|whispers?|hasn't slept|shaking|closing down|last day|replaced)\b/i],
  ['doubt', /\b(suspicious|suspects?|are you sure|is it (?:real|true|you)|prove|proof|fake|really\?|supposedly|swears|claims?|insists?|squints?|raises an eyebrow|did you write|who wrote|or a (?:bot|human|robot))\b/i],
  ['pleased', /\b(birthday|party|wedding|proud|promoted|won\b|wins\b|celebrat\w+|great news|good news|smiles?|smiling|grin(?:s|ning)?|beaming|hugs?|thank you|offers? you)\b/i],
];
export function faceOf(e: Pick<GameEvent, 'title' | 'description'>, trust: number): Mood {
  const text = `${e.title} ${e.description}`;
  return FACES.find(([, words]) => words.test(text))?.[0] ?? (trust >= 3 ? 'pleased' : trust < 0 ? 'doubt' : 'neutral');
}
