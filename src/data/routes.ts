import type { RouteId } from '../types/game';

export interface RouteDef { id: RouteId; name: string; line: string; perk: string }

/** Decisions pull the run towards one of these. From 2023 Q4 the leading one deals its own cards and perk. Colours are --route-* in index.css. */
export const ROUTES: Record<RouteId, RouteDef> = {
  builder: { id: 'builder', name: 'Builder', line: 'You make things. Some of them work.', perk: 'Technical hustles earn 20% more' },
  hustler: { id: 'hustler', name: 'Grifter', line: 'You sell shovels, maps, and photos of shovels.', perk: 'Content hustles earn 50% more and being exposed costs no income, but it happens more often' },
  trader: { id: 'trader', name: 'Speculator', line: 'You do not use the future. You own shares in it.', perk: 'No trading fees, half the loan interest' },
  human: { id: 'human', name: 'Human', line: 'You keep doing it by hand, on purpose.', perk: 'A little sanity and authenticity every quarter' },
  offline: { id: 'offline', name: 'Bystander', line: 'Something is happening. You are having soup.', perk: 'Gigs pay by authenticity instead of AI skill, and your bills are 15% lower' },
};
export const ROUTE_IDS = Object.keys(ROUTES) as RouteId[];
