import type { RouteId } from '../types/game';

/** `name` is how somebody would describe you at a party: "the one who builds it." */
export interface RouteDef { id: RouteId; name: string; line: string; perk: string }

/** Decisions pull the run towards one of these. From 2023 Q4 the leading one deals its own cards and perk. Colours are --route-* in index.css. */
export const ROUTES: Record<RouteId, RouteDef> = {
  builder: { id: 'builder', name: 'Builds it', line: 'You make things. Some of them work.', perk: 'Technical hustles earn 20% more and drain 45% less sanity' },
  hustler: { id: 'hustler', name: 'Sells it', line: 'You sell shovels, maps, and photos of shovels.', perk: 'Content hustles earn 50% more, drain 35% less sanity, and exposure costs no income' },
  trader: { id: 'trader', name: 'Bets on it', line: 'You do not use the future. You own shares in it.', perk: 'No trading fees, half the loan interest' },
  human: { id: 'human', name: 'Does it by hand', line: 'You keep doing it by hand, on purpose.', perk: 'A little sanity and authenticity every quarter' },
  offline: { id: 'offline', name: 'Missed it', line: 'Something is happening. You are having soup.', perk: 'Gigs pay by authenticity instead of AI skill, and your bills are 15% lower' },
};
export const ROUTE_IDS = Object.keys(ROUTES) as RouteId[];
