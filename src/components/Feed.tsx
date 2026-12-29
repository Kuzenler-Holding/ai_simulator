import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { MARKET } from '../data/market';
import { sfx } from '../lib/audio';
import { foley } from '../lib/foley';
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
  return { name: first.replace(/^@|^u\//, '').replace(/_+/g, ' ').trim(), sub: first.replace(/^u\//, '@') };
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
  const [liked, setLiked] = useState(false), { name, sub } = nameOf(post.author), size = post.content.length < 70 ? `${post.art ? 'text-[21px]' : 'text-[24px]'} leading-[1.25]` : post.content.length < 130 ? 'text-[20px] leading-[1.32]' : 'text-[18px] leading-[1.38]';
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
      {post.art && <div className="mt-3 aspect-[2/1] w-full overflow-hidden rounded-[10px]"><FeedArt id={post.art} /></div>}
      {post.about && <div className="mt-3 flex items-center gap-3 rounded-[10px] border border-(--field-2) p-2.5"><span className="size-[52px] shrink-0 overflow-hidden rounded-[8px]"><Portrait id={post.about.who} mood="worried" /></span><p className="text-[16px] leading-snug text-(--soft)">Because you said: <b className="font-bold text-(--ink)">{post.about.label}</b></p></div>}
      {children}
      {post.replies?.length ? (
        <ul className="mt-3 grid gap-2 border-t border-(--field-2) pt-3">
          {post.replies.map(([who, text]) => <li key={who + text} className="flex gap-2 text-[16px] leading-snug"><Avatar of={who} size={26} /><p><b className="font-bold">{nameOf(who).name}</b> {text}</p></li>)}
        </ul>
      ) : null}
      <div className="-ml-2 mt-1.5 flex justify-between">
        <button className="act" aria-pressed={liked} aria-label={`Like, ${post.likes}`} style={{ '--c': '#ff5d7a' } as React.CSSProperties} onClick={() => { setLiked(!liked); if (!liked) sfx.like(); }}><G d={HEART} on={liked} /><Likes post={post} on={liked} live={live} /></button>
        {actions}
      </div>
    </>
  );
}

// ------------------------------------------------------------------ the computer on the desk
/** No real site is named or drawn here. Every post is made up, and so is everybody who writes one. */
const PAPER = 'M4 4h13v16H4zM17 9h3v9a2 2 0 0 1-3 2M7 8h7M7 12h7M7 16h4', TALK = 'M3 5h18v12H11l-5 4v-4H3z', LOCK = 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3';
type Tab = 'news' | 'social';
/** Enough to know what people think. The rest is for whoever wants it */
const SOME = 4;

interface Props { s: GameState; paused: boolean; act(fn: (g: GameState) => void): void; onNext(): void }
/** A browser with two tabs: the news, and everybody talking about it. One page at a time. */
export function Feed({ s, paused, act, onNext }: Props) {
  const m = MARKET[s.qi], use = s.feedUse;
  // The list is fixed when the quarter opens: acting on a post must not shuffle the others
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const posts = useMemo(() => E.timeline(s).sort((a, b) => +!!b.post.mine - +!!a.post.mine), [s.qi]);
  const hasBot = posts.some((x) => x.i >= 0 && x.post.bot), mine = posts.filter((x) => x.post.mine).length;
  const page = useRef<HTMLDivElement>(null), [tab, setTab] = useState<Tab>('news'), [been, setBeen] = useState(false), [all, setAll] = useState(false);
  const open = useCallback((id: Tab) => { setTab(id); if (id === 'social') setBeen(true); foley.tab(); page.current?.scrollTo(0, 0); }, []);
  // Left and right change tabs, up and down read on
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (document.querySelector('[aria-modal="true"]') || paused) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); open(e.key === 'ArrowLeft' ? 'news' : 'social'); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); page.current?.scrollBy({ top: (e.key === 'ArrowDown' ? 1 : -1) * page.current.clientHeight * 0.6, behavior: calm() ? 'auto' : 'smooth' }); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open, paused]);

  useOnward(onNext, !paused);

  const actions = (post: SocialPost, i: number) => i < 0 ? null : (
    <>
      <button className="act" aria-pressed={use.repost === i} aria-disabled={(use.repost !== undefined && use.repost !== i) || undefined} style={{ '--c': '#6fe08a' } as React.CSSProperties} onClick={() => { if (use.repost === undefined) { act((g) => E.repost(g, i)); (post.bot ? sfx.down : sfx.up)(); } }}><G d={LOOP} />Repost</button>
      {hasBot && <button className="act" aria-pressed={use.bot?.i === i} aria-disabled={(!!use.bot && use.bot.i !== i) || undefined} onClick={() => { if (!use.bot) { act((g) => E.callBot(g, i)); (post.bot ? sfx.good : sfx.error)(); } }}><G d={BOT} />Bot?</button>}
      <button className="act" aria-pressed={use.tip === i} aria-label="Save this tip" onClick={() => { act((g) => E.saveTip(g, i)); sfx.tap(); }}><G d={MARK} on={use.tip === i} />Save</button>
    </>
  );
  const tip = s.qi === 0 && tab === 'news' ? <><b>This is your computer.</b> Every three months there is news, and people talking about it. Read as much as you like, then close it and live your life.</>
    : s.qi === 1 && hasBot && tab === 'social' ? <><b>One of these posts was written by a bot.</b> If you think you've found it, tap Bot? on it. You get one guess.</> : null;
  const status = tab === 'news' ? '' : use.bot ? (use.bot.right ? 'You caught the bot' : 'The bot got away') : hasBot ? 'One of them is a bot' : '';
  const TABS = [['news', 'News', PAPER], ['social', 'Social media', TALK]] as const;
  return (
    <section className="browser" aria-label={`Your computer, ${m.year} quarter ${m.quarter}`}>
      <div className="tabs" role="tablist" aria-label="Browser tabs">
        {TABS.map(([id, label, icon]) => (
          <button key={id} role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls="page" onClick={() => open(id)}>
            <G d={icon} />{label}{id === 'social' && !been && <span className="badge num" aria-label={`${Math.min(SOME, posts.length)} new`}>{Math.min(SOME, posts.length)}</span>}
          </button>
        ))}
      </div>
      <p className="address" aria-hidden="true"><G d={LOCK} /><span>{tab === 'news' ? `the-news.example/${m.year}/quarter-${m.quarter}` : 'everybody.example/home'}</span></p>
      <div ref={page} id="page" key={tab} className="page" role="tabpanel" aria-labelledby={`tab-${tab}`} data-tab={tab} tabIndex={-1}>
        {tip && <p className="tip">{tip}</p>}
        {tab === 'news' ? (
          <article className="paper">
            <p className="flex justify-between gap-3 border-b-2 border-current pb-2 text-[16px] font-bold"><span>The news</span><span className="num">{m.year}, quarter {m.quarter}</span></p>
            <div className="md:grid md:grid-cols-[1.25fr_1fr] md:gap-x-12">
              <div>
                <h1 className={`mt-3 text-balance !leading-[.95] md:mt-6 ${m.headline.length > 40 ? 'text-[36px] md:text-[clamp(44px,5.4vw,96px)]' : 'text-[42px] md:text-[clamp(50px,6.6vw,118px)]'}`}>{m.headline}</h1>
                <p className="mt-2.5 text-pretty text-[17px] leading-[1.38] md:mt-6 md:text-[clamp(20px,1.7vw,28px)]">{m.subheadline}</p>
              </div>
              <div>
                <h2 className="mt-5 text-[22px] md:mt-7">{m.year > 2026 ? 'This has not happened yet' : 'This really happened'}</h2>
                <ul className="mt-2 text-[16px] leading-[1.36] md:text-[clamp(17px,1.35vw,22px)]">{m.facts.map((f) => <li key={f} className="border-t border-[#12181b55] py-2 md:py-3">{f}</li>)}</ul>
                <p className="num border-t-2 border-current pt-2.5 text-[16px] font-bold">Nvidia ${m.nvdaPrice.toFixed(2)}. A used RTX 4090 {money(m.gpuPrice)}.</p>
              </div>
            </div>
            <button className="goto" onClick={() => open('social')}><G d={TALK} /><span>{mine ? 'People are talking about this, and about you' : 'See what people are saying'}</span></button>
          </article>
        ) : (
          <><div className="posts">
              {posts.slice(0, all ? undefined : SOME).map(({ post, i }) => (
                <article key={post.author + post.content} className={`post ${post.mine ? 'about-you' : ''}`}>
                  <PostCard post={post} live actions={actions(post, i)}>
                    {use.bot?.i === i && i >= 0 && <p className="mt-3 rounded-[6px] p-3 text-[16px] font-semibold leading-snug" style={{ background: use.bot.right ? 'var(--s-authenticity)' : 'var(--spot)', color: '#14100a' }}>{use.bot.right ? `Yes, a bot. ${post.tell ?? ''} Authenticity +${E.TUNING.feed.rightAuth}.` : `"I am a person," they reply. 400 people agree. Hype \u2212${-E.TUNING.feed.wrongHype}.`}</p>}
                    {use.repost === i && i >= 0 && post.bot && <p className="mt-3 rounded-[6px] bg-(--spot) p-3 text-[16px] font-semibold leading-snug text-[#14100a]">You just reposted a bot. Your aunt has thanked you for it. Authenticity {'\u2212'}{-E.TUNING.feed.repostBot}.</p>}
                    {use.tip === i && i >= 0 && <p className="mt-3 text-[16px] font-semibold text-(--glow)">Saved. You'll find it next to your money.</p>}
                  </PostCard>
                </article>
              ))}
          </div>
          {!all && posts.length > SOME && <button className="goto" onClick={() => setAll(true)}><span>Keep scrolling</span></button>}</>
        )}
      </div>
      <div className="foot">
        <p className="text-[15px] font-semibold leading-tight md:text-[18px]" aria-live="polite">{status}</p>
        <button onClick={onNext} className="btn btn-main shrink-0 px-5 text-[18px] md:px-10 md:text-[20px]">Close the computer</button>
      </div>
    </section>
  );
}
