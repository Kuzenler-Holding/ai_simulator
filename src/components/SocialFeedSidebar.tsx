import { Heart, Megaphone } from 'lucide-react';
import type { SocialPost } from '../types/game';

const LOOK = {
  X: { name: 'X', bg: '#ffffff', fg: '#0f1419' },
  LinkedIn: { name: 'in', bg: '#2f8fe8', fg: '#ffffff' },
  Reddit: { name: 'r/', bg: '#ff5a1f', fg: '#ffffff' },
} as const;

export function SocialFeedSidebar({ posts }: { posts: SocialPost[] }) {
  return (
    <aside className="plate" aria-label="Social feed">
      <h2 className="px-5 pb-2 pt-4 text-xl">The Feed</h2>
      <ul className="m-0 list-none overflow-y-auto p-0 xl:max-h-[calc(100vh-330px)]">
        {posts.map((p, i) => {
          const l = LOOK[p.platform];
          return (
            <li key={`${p.author}-${p.qi}-${i}`} className="border-t px-5 py-3" style={{ borderColor: 'color-mix(in srgb, var(--line) 60%, transparent)', background: p.rumor ? 'color-mix(in srgb, var(--hot) 15%, transparent)' : undefined }}>
              <div className="flex items-center gap-2 text-[14px]">
                <span className="grid h-6 w-6 shrink-0 place-items-center font-extrabold" style={{ background: l.bg, color: l.fg }}>{l.name}</span>
                <b className="truncate">{p.author}</b>
                {p.rumor && <span className="ml-auto flex shrink-0 items-center gap-1 font-bold" style={{ color: 'var(--hot)' }}><Megaphone size={14} aria-hidden="true" />Rumor</span>}
                {p.mine && <span className="tag ml-auto shrink-0">Your fault</span>}
              </div>
              <p className="mt-1.5 whitespace-pre-line text-[16px] leading-snug">{p.content}</p>
              <div className="dim num mt-1 flex items-center gap-1 text-[14px]"><Heart size={13} aria-hidden="true" />{p.likes}</div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
