import { useState } from 'react';
import { ClassSelect } from './components/ClassSelect';
import { DecisionCard, type Resolved } from './components/DecisionCard';
import { EraNewspaper } from './components/EraNewspaper';
import { hintsFor, Meters } from './components/Meters';
import { Stage } from './components/Stage';
import { Timeline } from './components/Timeline';
import type { CastId } from './data/cast';
import { CAST } from './data/cast';
import { EVENTS, eventById } from './data/events';
import { MARKET } from './data/market';
import { FEED } from './data/socialFeed';
import type { RouteId } from './types/game';

/* Look at single screens: ?preview=select | news-<qi> | card-<qi>-<index or id>[-lean][-done] | line-<qi> */
const T: (RouteId | null)[] = [null, 'hustler', 'hustler', 'human', 'builder', 'builder', 'hustler', 'builder', 'trader', 'trader', 'trader', 'builder', 'human', 'human', 'human', 'builder', 'builder', 'human'];
const FACES = Object.keys(CAST) as CastId[];

export function Preview({ spec }: { spec: string }) {
  const [kind, q = '0', id = '0', ...mods] = spec.split('-');
  const qi = Math.min(17, Number(q) || 0);
  if (kind === 'news') return <Stage qi={qi} look={-0.7} footer={<Foot qi={qi} />}><EraNewspaper qi={qi} posts={FEED[qi] ?? []} onNext={() => {}} /></Stage>;
  if (kind === 'line') return <Stage qi={qi}><div className="p-4 md:p-10"><Timeline qi={qi} trail={T.slice(0, qi)} route={T[qi]} variant="full" /></div></Stage>;
  if (kind === 'card') return <CardPreview qi={qi} id={id} lean={mods.includes('lean')} done={mods.includes('done')} />;
  return <Stage qi={2}><ClassSelect onPick={() => {}} /></Stage>;
}

const Foot = ({ qi }: { qi: number }) => <div className="mx-auto max-w-[1500px] px-3 py-1 md:px-6"><Timeline qi={qi} trail={T.slice(0, qi)} route={T[qi]} /></div>;

function CardPreview({ qi, id, lean: startLean, done }: { qi: number; id: string; lean: boolean; done: boolean }) {
  const pool = EVENTS.filter((e) => e.year === MARKET[qi].year && e.quarter === MARKET[qi].quarter);
  const [n, setN] = useState(0);
  const event = eventById(id) ? (n ? pool[n % pool.length] : eventById(id)) : pool[(Number(id) + n) % pool.length];
  const [lean, setLean] = useState<string | null>(startLean ? 'a' : null);
  const settle = (choiceId: string): Resolved => ({ choiceId, applied: event.choices.find((c) => c.id === choiceId)!.effects, notes: n ? [] : ['Your boss noticed. The Optimization Radar went up.'] });
  const [resolved, setResolved] = useState<Resolved | null>(done ? settle('b') : null);
  const face = FACES[(EVENTS.indexOf(event) * 7) % FACES.length];
  const locks = Object.fromEntries(event.choices.map((c) => [c.id, c.requirements?.aiSkill ? `Needs AI skill ${c.requirements.aiSkill}` : null]));
  const i = event.choices.findIndex((c) => c.id === lean);
  return (
    <Stage qi={qi} look={i === 0 ? -1 : i === 1 ? 1 : 0} footer={<Foot qi={qi} />}>
      <Meters qi={qi} stats={{ cash: 640 + qi * 210, sanity: qi === 13 ? 18 : 62, authenticity: 61, aiSkill: 38, hype: 44 }} hints={hintsFor(event.choices[i])} muted={false} onToggleSound={() => {}} onFeed={() => {}} onMenu={() => {}} />
      <DecisionCard event={event} speaker={face} speakerName={CAST[face]} because={event.requiredFlag ? 'Because in 2023 Q2 you put "Prompt Engineer" in your bio' : undefined}
        locks={locks} resolved={resolved} onLean={setLean} onChoose={(c) => { setLean(null); setResolved(settle(c)); }} onNext={() => { setResolved(null); setN(n + 1); }} />
    </Stage>
  );
}
