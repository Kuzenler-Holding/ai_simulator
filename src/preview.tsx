import { useEffect } from 'react';
import { ClassSelect } from './components/ClassSelect';
import { EraNewspaper } from './components/EraNewspaper';
import { EventCard } from './components/EventCard';
import { Scene } from './components/Scene';
import { SocialFeedSidebar } from './components/SocialFeedSidebar';
import { TopHud } from './components/TopHud';
import { EVENTS_22_23 } from './data/events2223';
import { EVENTS_24_25 } from './data/events2425';
import { MARKET } from './data/market';
import { FEED } from './data/socialFeed';
import type { CharacterClassId } from './types/game';

/** Sadece geliştirme: ?preview=select | news-<qi> | card-<qi>-<eventId> */
const all = [...EVENTS_22_23, ...EVENTS_24_25];
const SETUP: Record<number, [CharacterClassId, number, number]> = { 0: ['student', 78, 0], 2: ['white_collar', 70, 0], 6: ['neet', 52, 1], 9: ['white_collar', 48, 2], 13: ['neet', 24, 5] };

export function Preview({ spec }: { spec: string }) {
  const [kind, q, id] = spec.split('-');
  const qi = Number(q ?? 0);
  const [cls, sanity, gpus] = SETUP[qi] ?? ['neet', 60, 1];
  useEffect(() => { document.documentElement.dataset.era = MARKET[qi].eraTheme; }, [qi]);
  if (kind === 'select') return <ClassSelect onPick={() => {}} />;
  const event = all.find((e) => e.id === id);
  return (
    <>
      <TopHud qi={qi} totalQuarters={18} className="Önizleme" netWorth={1840 + qi * 900} muted={false} onToggleSound={() => {}}
        stats={{ cash: 640 + qi * 210, sanity, authenticity: 61, aiSkill: 38, hype: 44 }}
        threat={cls === 'white_collar' ? { label: 'Optimizasyon Radarı', value: 58, max: 100 } : undefined} />
      <main className="mx-auto grid max-w-[1240px] gap-5 px-4 py-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        {kind === 'news' ? <EraNewspaper qi={qi} classId={cls} sanity={sanity} gpus={gpus} onNext={() => {}} />
          : <div className="grid content-start gap-5"><Scene classId={cls} era={MARKET[qi].eraTheme} sanity={sanity} gpus={gpus} strip className="panel block h-[clamp(200px,24vw,270px)] w-full" />
              {event && <EventCard event={event} index={0} total={3} resolved={null} lockReason={() => null} onChoose={() => {}} onNext={() => {}} />}</div>}
        <SocialFeedSidebar posts={FEED[qi]} />
      </main>
    </>
  );
}
