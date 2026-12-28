import { Brain, Flame, Heart, UserCheck, Wallet, type LucideIcon } from 'lucide-react';
import type { StatKey } from '../types/game';

export const STATS: { key: StatKey; label: string; icon: LucideIcon }[] = [
  { key: 'cash', label: 'Cash', icon: Wallet },
  { key: 'sanity', label: 'Sanity', icon: Heart },
  { key: 'authenticity', label: 'Authenticity', icon: UserCheck },
  { key: 'aiSkill', label: 'AI skill', icon: Brain },
  { key: 'hype', label: 'Hype', icon: Flame },
];

export const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;
