/**
 * Everything that is rendered in 3D: the faces, the rooms and your own desk. The pictures live in
 * src/assets and travel inside the page, so the game stays one file. art/README.md says how they are made.
 */
import type { CastId } from '../data/cast';
import type { PlaceId } from '../data/places';
import type { CharacterClassId as ClassId } from '../types/game';

export type Mood = 'neutral' | 'pleased' | 'worried' | 'shock' | 'doubt';
const byName = (files: Record<string, string>) => Object.fromEntries(Object.entries(files).map(([path, url]) => [path.replace(/^.*\/|\.webp$/g, ''), url]));
const CAST = byName(import.meta.glob<string>('../assets/cast/*.webp', { eager: true, query: '?inline', import: 'default' }));
const ROOMS = byName(import.meta.glob<string>('../assets/rooms/*.webp', { eager: true, query: '?inline', import: 'default' }));
const DESK = byName(import.meta.glob<string>('../assets/desk/*.webp', { eager: true, query: '?inline', import: 'default' }));

export const faceUrl = (id: CastId | ClassId, mood: Mood): string => CAST[`${id}-${mood}`] ?? CAST[`${id}-neutral`];
export const roomUrl = (id: ClassId | Exclude<PlaceId, 'home'>): string => ROOMS[id];
export const deskUrl = (id: ClassId, part: 'keys' | 'arm' | 'beside' | 'back'): string | undefined => DESK[`${id}-${part}`];
