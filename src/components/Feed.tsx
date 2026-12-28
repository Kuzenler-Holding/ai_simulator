import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { MARKET } from '../data/market';
import { sfx } from '../lib/audio';
import * as E from '../store/engine';
import type { GameState, SocialPost } from '../types/game';
import { Portrait } from './Cast';
import { FeedArt } from './FeedArt';
import { calm, money, useOnward } from './ui';

// ------------------------------------------------------------------ who posts
const hash = (t: string) => { let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const GROUNDS = ['#e8574a', '#f0b440', '#3f9d8f', '#4c7fd0', '#b25fb0', '#6fa644', '#d97b3a', '#5a6a86', '#d4527f', '#2f97b7'];
const SKINS = [['#e4cab5', '#cba78d'], ['#dfbd96', '#c2996f'], ['#c08d64', '#9c6c4a'], ['#8f5f42', '#6d4530'], ['#6b4433', '#4d2f24']];
const HAIR = ['#25201e', '#5a3a28', '#c8963f', '#8f9694', '#a8452c', '#e9e4d8'];
/** Everybody gets a face, always the same one. Same knife as the portraits, forty pixels wide. */
export function Avatar({ of, size = 46 }: { of: string; size?: number }) {
  const h = hash(of.split(' | ')[0]), skin = SKINS[(h >>> 3) % 5], hair = HAIR[(h >>> 7) % 6], cut = (h >>> 11) % 6;
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className="shrink-0 rounded-full" aria-hidden="true">
      <path fill={GROUNDS[h % 10]} d="M0 0h48v48H0z" />
      <path fill={HAIR[(h >>> 15) % 6]} opacity=".85" d="M6 48l6-9 12-3 12 3 6 9z" />
      <path fill={skin[1]} d="M20 30h9v9l-4 3-5-3z" />
      <path fill={skin[0]} d="M14 15l9-4v24l-6-4z" /><path fill={skin[1]} d="M23 11l10 4 1 9-4 8-7 3z" />
      {[<path key="a" fill={hair} d="M12 18l2-9 10-4 11 4 1 9-4-5-9-2-8 3z" />, <path key="b" fill={hair} d="M10 30l2-19 12-6 12 6 2 19-5 3 1-17-10-5-10 5 1 17z" />, <path key="c" fill={hair} d="M13 14l4-7 14-1 4 8-11-3zM15 28l9 3 8-3-2 6-6 3-6-3z" />,
        <path key="d" fill={hair} d="M11 16l3-8 10-3 11 3 2 8H11zM37 16h7l-1 3H12z" />, <path key="e" fill={hair} d="M21 11l2-8 4 3 1 6z" />, <path key="f" fill={hair} d="M12 17l-3-6 6-1 2-5 6 3 6-4 3 6 6 1-3 7-4-5-8-2-7 3z" />][cut]}
      <path fill="#15181a" d="M17 21h3.500v2.500H17zM26 21h3.500v2.500H26z" />
      {(h >>> 19) % 3 === 0 && <path fill="none" stroke="#15181a" strokeWidth="1.500" d="M15 19.500h7v5.500h-7zM24.500 19.500h7v5.500h-7zM22 22h2.500" />}
      <path fill="#15181a" d={(h >>> 21) % 2 ? 'M20 29h7v1.500h-7z' : 'M19 28l4 2 5-2-1 3h-7z'} />
    </svg>
  );
}
const nameOf = (author: string) => {
  const [first, ...rest] = author.split(' | ');
  if (rest.length) return { name: first, sub: rest.join(' | ') };
  return { name: first.replace(/^@|^u\//, '').replace(/_+/g, ' ').trim(), sub: first };
};
const count = (likes: string) => { const n = parseFloat(likes.replace(/,/g, '')), k = likes.slice(-1); return n * (k === 'K' ? 1e3 : k === 'M' ? 1e6 : 1); };
const short = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(/\.0$/, '')}M` : n >= 1e4 ? `${Math.round(n / 1e3)}K` : n >= 1e3 ? `${(n / 1e3).toFixed(1).replace(/\.0$/, '')}K` : `${Math.round(n)}`);

const G = ({ d, on }: { d: string; on?: boolean }) => <svg viewBox="0 0 24 24" width="20" height="20" fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>;
const HEART = 'M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z', LOOP = 'M6 4L2 8h4v9h8M18 20l4-4h-4V7h-8', MARK = 'M5 2h14v20l-7-6-7 6z', BOT = 'M4 8h16v12H4zM12 8V3M9 13v2M15 13v2';

/** The number climbs while you look at it, like it does. */
function Likes({ post, on, live }: { post: SocialPost; on: boolean; live: boolean }) {
  const goal = count(post.likes), [n, setN] = useState(goal * 0.93);
  useEffect(() => {
    if (!live) return;
    if (calm()) { setN(goal); return; }
    const t0 = performance.now(), id = setInterval(() => { const u = Math.min(1, (performance.now() - t0) / 2600); setN(goal * (0.93 + 0.07 * u)); if (u === 1) clearInterval(id); }, 90);
    return () => clearInterval(id);
  }, [goal, live]);
  return <span className="num">{short(n + (on ? 1 : 0))}</span>;
}

interface CardProps { post: SocialPost; live?: boolean; on?: boolean; actions?: ReactNode; children?: ReactNode }
export function PostCard({ post, live = false, actions, children }: CardProps) {
  const [liked, setLiked] = useState(false), { name, sub } = nameOf(post.author), size = post.content.length < 70 ? `${post.art ? 'text-[23px]' : 'text-[31px] font-bold'} leading-[1.22]` : post.content.length < 130 ? `${post.art ? 'text-[20px]' : 'text-[25px]'} leading-[1.3]` : 'text-[18px] leading-[1.38]';
  return (
    <>
      <div className="flex items-center gap-3">
        <Avatar of={post.author} />
        <div className="flex-1">
          <p className="truncate text-[17px] font-extrabold leading-tight">{name}</p>
          <p className="truncate text-[15px] leading-tight text-(--soft)">{sub}</p>
        </div>
        {post.mine && <span className="rounded-[3px] bg-(--glow) px-2 py-1 text-[14px] font-bold leading-none text-(--on-glow)">About you</span>}
      </div>
      <p className={`mt-3 whitespace-pre-line text-pretty font-[480] ${size}`}>{post.content}</p>
      {post.art && <div className="mt-3 aspect-video min-h-[96px] w-full shrink overflow-hidden rounded-[10px]"><FeedArt id={post.art} /></div>}
      {post.about && <div className="mt-3 flex items-center gap-3 rounded-[10px] border border-(--field-2) p-2.5"><span className="size-[52px] shrink-0 overflow-hidden rounded-[8px]"><Portrait id={post.about.who} mood="worried" /></span><p className="text-[16px] leading-snug text-(--soft)">Because you said: <b className="font-bold text-(--ink)">{post.about.label}</b></p></div>}
      {children}
      {post.replies?.length ? (
        <ul className="mt-3 grid gap-2 border-t border-(--field-2) pt-3">
          {post.replies.map(([who, text]) => <li key={who + text} className="flex gap-2 text-[16px] leading-snug"><Avatar of={who} size={26} /><p><b className="font-bold">{nameOf(who).name}</b> {text}</p></li>)}
        </ul>
      ) : null}
      <div className="min-h-2 flex-1" />
      <div className="-ml-2 mt-1 flex justify-between">
        <button className="act" aria-pressed={liked} aria-label={`Like, ${post.likes}`} style={{ '--c': '#ff5d7a' } as React.CSSProperties} onClick={() => { setLiked(!liked); if (!liked) sfx.like(); }}><G d={HEART} on={liked} /><Likes post={post} on={liked} live={live} /></button>
        {actions}
      </div>
    </>
  );
}

// ------------------------------------------------------------------ the carousel that opens a quarter
interface Props { s: GameState; paused: boolean; act(fn: (g: GameState) => void): void; onNext(): void }
export function Feed({ s, paused, act, onNext }: Props) {
  const m = MARKET[s.qi], use = s.feedUse;
  // The list is fixed when the quarter opens: acting on a post must not shuffle the others
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const items = useMemo(() => { const list: ({ post: SocialPost; i: number } | 'news')[] = E.timeline(s); list.splice(Math.min(3, list.length), 0, 'news'); return list; }, [s.qi]);
  const reel = useRef<HTMLDivElement>(null), [at, setAt] = useState(0), [auto, setAuto] = useState(() => !calm());
  const go = useCallback((i: number) => { const el = reel.current?.children[i] as HTMLElement | undefined; if (el) reel.current!.scrollTo({ left: el.offsetLeft - parseFloat(getComputedStyle(reel.current!).scrollPaddingLeft || '0'), behavior: calm() ? 'auto' : 'smooth' }); }, []);
  const seen = useRef(0), from = useRef([0, 0]);
  const onScroll = () => {
    const el = reel.current!, pad = parseFloat(getComputedStyle(el).scrollPaddingLeft || '0');
    let best = 0, d = 1e9;
    [...el.children].forEach((c, i) => { const x = Math.abs((c as HTMLElement).offsetLeft - pad - el.scrollLeft); if (x < d) { d = x; best = i; } });
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = items.length - 1;
    if (best !== seen.current) { seen.current = best; setAt(best); sfx.swipe(); }
  };
  // It scrolls by itself, the way a thumb does, until you touch it
  const item = items[at], words = item === 'news' ? 34 : item.post.content.split(/\s+/).length + (item.post.replies ?? []).reduce((n, r) => n + r[1].split(' ').length, 0) + (item.post.art ? 5 : 0);
  const dwell = 1100 + words * 130;
  useEffect(() => {
    if (!auto || paused || at >= items.length - 1) return;
    const t = setTimeout(() => go(at + 1), dwell);
    return () => clearTimeout(t);
  }, [at, auto, paused, dwell, go, items.length]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (document.querySelector('[aria-modal="true"]') || paused) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setAuto(false); go(Math.max(0, Math.min(items.length - 1, seen.current + (e.key === 'ArrowRight' ? 1 : -1)))); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [go, items.length, paused]);

  useOnward(onNext, !paused);

  const actions = (post: SocialPost, i: number) => i < 0 ? null : (
    <>
      <button className="act" aria-pressed={use.repost === i} aria-disabled={(use.repost !== undefined && use.repost !== i) || undefined} style={{ '--c': '#6fe08a' } as React.CSSProperties} onClick={() => { if (use.repost === undefined) { act((g) => E.repost(g, i)); (post.bot ? sfx.down : sfx.up)(); } }}><G d={LOOP} />Repost</button>
      <button className="act" aria-pressed={use.bot?.i === i} aria-disabled={(!!use.bot && use.bot.i !== i) || undefined} onClick={() => { if (!use.bot) { act((g) => E.callBot(g, i)); (post.bot ? sfx.good : sfx.error)(); } }}><G d={BOT} />Bot?</button>
      <button className="act" aria-pressed={use.tip === i} aria-label="Save this tip" onClick={() => { act((g) => E.saveTip(g, i)); sfx.tap(); }}><G d={MARK} on={use.tip === i} />Save</button>
    </>
  );
  return (
    <section className="flex h-dvh flex-col justify-end bg-[linear-gradient(180deg,var(--sky1)_18%,color-mix(in_srgb,var(--sky1)_45%,transparent)_60%,transparent)] pb-4 md:pb-6" aria-label={`The feed, ${m.year} quarter ${m.quarter}`} onTouchStart={(e) => { const t = e.touches[0]; from.current = [t.clientX, t.clientY]; }}
      onTouchEnd={(e) => { // The reflex: up is the next one
        const t = e.changedTouches[0], dx = t.clientX - from.current[0], dy = t.clientY - from.current[1], card = (e.target as HTMLElement).closest('.post');
        if (Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx) * 1.5 && !(card && card.scrollHeight > card.clientHeight + 4)) go(Math.max(0, Math.min(items.length - 1, seen.current + (dy < 0 ? 1 : -1))));
      }} onPointerDown={() => setAuto(false)} onWheel={() => setAuto(false)}>
      <div className="px-[max(5vw,16px)] pt-[84px] short:max-md:pt-[62px] [text-shadow:0_2px_18px_var(--sky1)] md:max-w-[62%] md:pt-6">
        <h1 className={`!leading-[.92] ${m.headline.length > 40 ? 'text-[34px] md:text-[min(clamp(44px,5vw,76px),8dvh)]' : 'text-[42px] md:text-[min(clamp(52px,6vw,92px),9dvh)]'}`}>{m.headline}</h1>
        <p className="mt-2 max-w-[34em] text-pretty text-[17px] leading-[1.35] max-md:line-clamp-2 short:max-md:hidden md:mt-3 md:text-[21px]">{m.subheadline}</p>
      </div>
      <div ref={reel} className="reel mt-4 md:mt-6" onScroll={onScroll} role="group" aria-label="Posts">
        {items.map((it, k) => it === 'news' ? (
          <article key="news" className="post" data-on={k === at} style={{ background: 'var(--ink)', color: '#12181b' }}>
            <h2 className="text-[30px]">This really happened</h2>
            <ul className="mt-3 grid gap-2.5 text-[17px] leading-[1.35]">{m.facts.map((f) => <li key={f} className="border-t-2 border-[#12181b] pt-2">{f}</li>)}</ul>
            <div className="min-h-2 flex-1" />
            <p className="num mt-3 border-t-2 border-[#12181b] py-2 text-[16px] font-bold">Nvidia ${m.nvdaPrice.toFixed(2)}. A used RTX 4090 {money(m.gpuPrice)}.</p>
          </article>
        ) : (
          <article key={it.post.author + it.post.content} className={`post ${it.post.mine ? 'about-you' : ''}`} data-on={k === at}>
            <PostCard post={it.post} live={k === at} actions={actions(it.post, it.i)}>
              {use.bot?.i === it.i && it.i >= 0 && <p className="mt-3 rounded-[6px] p-3 text-[16px] font-semibold leading-snug" style={{ background: use.bot.right ? 'var(--s-authenticity)' : 'var(--spot)', color: '#14100a' }}>{use.bot.right ? `Yes, a bot. ${it.post.tell ?? ''} Authenticity +${E.TUNING.feed.rightAuth}.` : `"I am a person," they reply. 400 people agree. Hype \u2212${-E.TUNING.feed.wrongHype}.`}</p>}
              {use.repost === it.i && it.i >= 0 && it.post.bot && <p className="mt-3 rounded-[6px] bg-(--spot) p-3 text-[16px] font-semibold leading-snug text-[#14100a]">You just reposted a bot. Your aunt has thanked you for it. Authenticity {'\u2212'}{-E.TUNING.feed.repostBot}.</p>}
              {use.tip === it.i && it.i >= 0 && <p className="mt-3 text-[16px] font-semibold text-(--glow)">Saved. You'll find it next to your money.</p>}
            </PostCard>
          </article>
        ))}
      </div>
      <div className="mt-2 flex shrink-0 items-center gap-3 px-[max(5vw,16px)] md:mt-3">
        <button className="btn grid size-12 shrink-0 place-items-center !p-0 max-md:hidden" aria-label="Previous post" aria-disabled={at === 0 || undefined} onClick={() => go(Math.max(0, at - 1))}><G d="M15 4l-8 8 8 8" /></button>
        <button className="btn grid size-12 shrink-0 place-items-center !p-0 max-md:hidden" aria-label="Next post" aria-disabled={at === items.length - 1 || undefined} onClick={() => go(Math.min(items.length - 1, at + 1))}><G d="M9 4l8 8-8 8" /></button>
        <div className="flex flex-1 gap-1" aria-hidden="true">
          {items.map((_, i) => <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#fff3]"><span key={`${i === at}${auto}`} className="block h-full origin-left bg-(--glow)" style={i < at ? undefined : i > at ? { transform: 'scaleX(0)' } : auto && !paused && at < items.length - 1 ? { animation: `fillbar ${dwell}ms linear` } : undefined} /></span>)}
        </div>
        {auto && <button className="act !px-3" onClick={() => setAuto(false)}>Pause</button>}
        <button onClick={onNext} className="btn btn-main shrink-0 px-5 text-[18px] md:px-10 md:text-[20px]">Put the phone down</button>
      </div>
    </section>
  );
}
