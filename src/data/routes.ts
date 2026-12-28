import type { RouteId } from '../types/game';

export interface RouteDef { id: RouteId; name: string; color: string; line: string; perk: string }

/** Decisions pull the run towards one of these. From 2023 Q4 the leading one deals its own cards and perk. */
export const ROUTES: Record<RouteId, RouteDef> = {
  builder: { id: 'builder', name: 'Builder', color: '#5ee0ff', line: 'You make things. Some of them work.', perk: 'Technical hustles earn 20% more' },
  hustler: { id: 'hustler', name: 'Grifter', color: '#ff5fb0', line: 'You sell shovels, maps, and photos of shovels.', perk: 'Content hustles earn 25% more, exposure risk is higher' },
  human: { id: 'human', name: 'Human', color: '#ffd76a', line: 'You keep doing it by hand, on purpose.', perk: '+2 sanity and +2 authenticity every quarter' },
  trader: { id: 'trader', name: 'Speculator', color: '#9dff6e', line: 'You do not use the future. You own shares in it.', perk: 'No trading fees, half loan interest' },
};
export const ROUTE_IDS = Object.keys(ROUTES) as RouteId[];
