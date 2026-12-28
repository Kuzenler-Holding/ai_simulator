import { useEffect } from 'react';
import { ClassSelect } from './components/ClassSelect';
import { EraNewspaper } from './components/EraNewspaper';
import { EventCard } from './components/EventCard';
import { SocialFeedSidebar } from './components/SocialFeedSidebar';
import { Survivor } from './components/Survivor';
import { Timeline } from './components/Timeline';
import { TopHud } from './components/TopHud';
import { World } from './components/World';
import { ch, ev, fx } from './data/eventKit';
import { MARKET } from './data/market';
import { FEED } from './data/socialFeed';
import type { CharacterClassId, RouteId } from './types/game';

const T: (RouteId | null)[] = [null, 'hustler', 'hustler', 'human', 'builder', 'builder', 'hustler', 'builder', 'trader', 'trader', 'trader', 'builder', 'human', 'human'];
const CARDS = {
  spaghetti: ev('x', 2023, 2, 'Video', 'Will Smith and the inevitable spaghetti', 'Something like Will Smith is putting something like spaghetti into something like a mouth. The fork becomes a hand. Nobody can look away.', [
    ch('H', 'Say "in 5 years we won\'t be able to tell"', fx(0, -4, 0, 5, 10), ''), ch('G', 'Make the same video of your uncle and a kebab', fx(0, 8, -2, 8, 8), ''), ch('H', 'Put the phone down and cook pasta', fx(-5, 10, 4, 0, 0), '')]),
  refund: ev('y', 2024, 4, 'Echo', 'Your students want refunds', 'The people who bought your "50 Secret Prompts" PDF have formed a group called Victims of the Deep Breath. 212 members. They hired a lawyer. The lawyer is ChatGPT.', [
    ch('H', 'Refund everyone and apologize', fx(-350, -3, 18, 0, -5), ''), ch('G', 'Sell them version 2', fx(500, -6, -18, 0, 4), '')]),
};
const SETUP: Record<number, [CharacterClassId, number, number]> = { 0: ['student', 78, 0], 2: ['white_collar', 70, 0], 8: ['neet', 50, 1], 9: ['white_collar', 45, 2], 13: ['neet', 24, 5] };

export function Preview({ spec }: { spec: string }) {
  const [kind, q, id] = spec.split('-');
  const qi = Number(q ?? 0);
  const [cls, sanity, gpus] = SETUP[qi] ?? ['neet', 60, 1];
  document.documentElement.dataset.era = MARKET[qi].eraTheme;
  useEffect(() => {}, []);
  if (kind === 'select') return <><World qi={3} route={null} pulse={0} menu /><ClassSelect onPick={() => {}} /></>;
  const e = CARDS[id as keyof typeof CARDS];
  return (
    <>
      <World qi={qi} route={T[qi]} pulse={0} />
      <TopHud qi={qi} netWorth={1840 + qi * 900} muted={false} onToggleSound={() => {}} onToggleFeed={() => {}} stats={{ cash: 640 + qi * 210, sanity, authenticity: 61, aiSkill: 38, hype: 44 }}
        threat={cls === 'white_collar' ? { label: 'Optimization Radar', value: 58, max: 100 } : undefined} />
      <main className="mx-auto grid max-w-[1500px] gap-5 px-3 py-4 sm:px-5 lg:grid-cols-[minmax(280px,.8fr)_minmax(0,1.5fr)] xl:grid-cols-[minmax(300px,.8fr)_minmax(0,1.4fr)_330px]">
        <Survivor classId={cls} sanity={sanity} gpus={gpus} className="mx-auto block max-h-[250px] w-full self-end lg:max-h-none" screen={['> am I ok?', 'Great question!']} />
        <div className="self-center">{kind === 'news' ? <EraNewspaper qi={qi} onNext={() => {}} /> : <EventCard event={e} index={0} total={3} resolved={null} because={id === 'refund' ? 'Because in 2023 Q2 you put "Prompt Engineer" in your bio' : undefined} lockReason={() => null} onChoose={() => {}} onNext={() => {}} />}</div>
        <div className="hidden xl:block"><SocialFeedSidebar posts={FEED[qi]} /></div>
        <Timeline className="lg:col-span-full" qi={qi} trail={T} route={T[qi]} points={{ builder: 5, hustler: 4, human: 3, trader: 4 }} />
      </main>
    </>
  );
}
