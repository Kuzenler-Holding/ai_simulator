import { Brain, Flame, Heart, UserCheck, Wallet, type LucideIcon } from 'lucide-react';
import type { StatKey } from '../types/game';

export const STATS: { key: StatKey; label: string; icon: LucideIcon }[] = [
  { key: 'cash', label: 'Nakit', icon: Wallet },
  { key: 'sanity', label: 'Akıl sağlığı', icon: Heart },
  { key: 'authenticity', label: 'İnandırıcılık', icon: UserCheck },
  { key: 'aiSkill', label: 'AI yetkinliği', icon: Brain },
  { key: 'hype', label: 'Hype', icon: Flame },
];

export const money = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString('tr-TR')}`;

/** 2025'te panelleri pencereye çeviren başlık çubuğu; diğer dönemlerde görünmez. */
export const WinBar = ({ name }: { name: string }) => (
  <div className="win-bar" aria-hidden="true"><i /><i /><i /><span className="ml-2 truncate">{name}</span></div>
);
