import { Heart, Megaphone } from 'lucide-react';
import type { SocialPost } from '../types/game';
import { WinBar } from './ui';

const LOOK = {
  X: { name: 'X', bg: '#0f1419', fg: '#ffffff' },
  LinkedIn: { name: 'in', bg: '#0a66c2', fg: '#ffffff' },
  Eksi: { name: 'ek', bg: '#81c14b', fg: '#16240a' },
} as const;

export function SocialFeedSidebar({ posts }: { posts: SocialPost[] }) {
  return (
    <aside className="panel overflow-hidden" aria-label="Sosyal medya akışı">
      <WinBar name="akis.exe" />
      <h2 className="border-b px-4 py-3 text-lg" style={{ borderColor: 'var(--line)' }}>Akış</h2>
      <ul className="m-0 list-none p-0 lg:max-h-[calc(100vh-230px)] lg:overflow-y-auto">
        {posts.map((p, i) => {
          const l = LOOK[p.platform];
          return (
            <li key={`${p.author}-${p.qi}-${i}`} className="border-b px-4 py-3" style={{ borderColor: 'var(--line)', background: p.rumor ? 'color-mix(in srgb, var(--hot) 14%, transparent)' : undefined }}>
              <div className="flex items-center gap-2 text-[13px]">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded font-extrabold" style={{ background: l.bg, color: l.fg }}>{l.name}</span>
                <b className="truncate">{p.author}</b>
                {p.rumor && <span className="ml-auto flex shrink-0 items-center gap-1 font-bold" style={{ color: 'var(--hot)' }}><Megaphone size={14} aria-hidden="true" />Dedikodu</span>}
                {p.mine && <span className="tag ml-auto shrink-0">Senin yüzünden</span>}
              </div>
              <p className="mt-1.5 whitespace-pre-line text-[15px] leading-snug">{p.content}</p>
              <div className="dim num mt-1.5 flex items-center gap-1 text-[13px]"><Heart size={13} aria-hidden="true" />{p.likes}</div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
