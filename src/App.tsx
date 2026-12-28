import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { AdBanner } from './components/AdBanner';
import { ClassSelect } from './components/ClassSelect';
import { DecisionCard } from './components/DecisionCard';
import { Drawer } from './components/Drawer';
import { EndingScreen } from './components/EndingScreen';
import { EraNewspaper } from './components/EraNewspaper';
import { HustleMarket, type Act } from './components/HustleMarket';
import { hintsFor, Meters } from './components/Meters';
import { MiniGameModal } from './components/MiniGameModal';
import { QuarterSummary } from './components/QuarterSummary';
import { Stage } from './components/Stage';
import { Timeline } from './components/Timeline';
import { CAST, speakerOf } from './data/cast';
import { eventById } from './data/events';
import { quarterLabel } from './data/market';
import { setMuted, sfx } from './lib/audio';
import * as E from './store/engine';
import { useGame } from './store/gameStore';

export function App() {
  const { game: s, muted, start, act: run, restart, toggleSound } = useGame();
  const [lean, setLean] = useState<string | null>(null);
  const [panel, setPanel] = useState<'feed' | 'menu' | null>(null);
  const close = useCallback(() => setPanel(null), []);
  useEffect(() => setMuted(muted), [muted]);
  useEffect(() => { window.scrollTo(0, 0); }, [s.phase, s.qi, s.deckPos]);

  const act: Act = (fn, sound = 'tap') => { sfx[sound](); run(fn); };
  const next = () => { sfx.paper(); run(E.advance); };
  const onLean = useCallback((id: string | null) => { setLean(id); if (id) sfx.lean(); }, []);

  if (s.phase === 'CLASS_SELECT') return <Stage s={s} layout="full"><ClassSelect onPick={(id) => { sfx.commit(); start(id); }} /></Stage>;
  if (s.phase === 'ENDING' || s.phase === 'GAME_OVER') return <Stage s={s} layout="full"><EndingScreen s={s} onAgain={restart} /></Stage>;

  const event = s.phase === 'EVENT_DECK' ? eventById(s.deck[s.deckPos]) : null;
  const choice = event?.choices.find((c) => c.id === lean);
  const leanAt = event && choice ? event.choices.indexOf(choice) : -1;
  const meters = <Meters qi={s.qi} stats={s.stats} hints={choice && !s.resolved ? hintsFor(choice) : {}} muted={muted} onToggleSound={toggleSound} onFeed={() => setPanel('feed')} onMenu={() => setPanel('menu')} />;
  const ads = E.market(s).year === 2026 && s.sub !== 200;
  const wide = s.phase === 'ACTION_MARKET' || s.phase === 'QUARTER_SUMMARY' || s.phase === 'MINIGAME';

  return (
    <MotionConfig reducedMotion="user">
      <Stage s={s} look={leanAt < 0 ? 0 : leanAt / 3 - 0.5} layout={wide ? 'full' : 'split'}
        hud={<>{meters}<div className="line max-md:order-last max-md:bg-(--panel) max-md:px-4 max-md:pb-2 md:absolute md:inset-x-8 md:bottom-4"><Timeline qi={s.qi} trail={s.trail} route={s.route} /></div></>}>
        {s.phase === 'QUARTER_INTRO' && <EraNewspaper qi={s.qi} posts={s.feed.filter((p) => p.qi === s.qi)} onNext={next} />}
        {event && (
          <DecisionCard event={event} speaker={speakerOf(event.id)} speakerName={CAST[speakerOf(event.id)]}
            because={E.becauseOf(s, event.id) ?? (s.qi === 0 && s.deckPos === 0 ? 'Pick an answer, or press 1 to 4. There is no right one.' : undefined)}
            locks={Object.fromEntries(event.choices.map((c) => [c.id, E.lockReason(s, c)]))} resolved={s.resolved} onLean={onLean}
            onChoose={(id) => { setLean(null); sfx.commit(); run((g) => E.choose(g, id)); }} onNext={next} />
        )}
        {s.phase === 'ACTION_MARKET' && <HustleMarket s={s} act={act} onDone={() => act(E.endActions, 'commit')} />}
        {s.phase === 'MINIGAME' && <MiniGameModal id={s.pendingMinigame!} cash={s.stats.cash} onFinish={(reward, result) => run((g) => E.finishMinigame(g, g.pendingMinigame!, reward, result))} />}
        {s.phase === 'QUARTER_SUMMARY' && <QuarterSummary s={s} onNext={next} />}
      </Stage>
      {ads && s.phase !== 'MINIGAME' && s.phase !== 'QUARTER_SUMMARY' && <AdBanner key={`${s.qi}${s.phase}`} seed={s.qi + (s.phase === 'EVENT_DECK' ? 1 : 0)} />}
      {panel === 'feed' && (
        <Drawer title="The feed" onClose={close}>
          <ul className="grid gap-5">
            {s.feed.map((p, i) => (
              <li key={i} className="border-t-[1.5px] border-(--ink) pt-3">
                <p className="text-pretty">{p.content}</p>
                <p className="num mt-1 text-[16px]"><b className="font-bold">{p.mine ? `${p.author} (because of you)` : p.author}</b>, {p.platform}, {p.likes} likes{p.qi !== undefined ? `, ${quarterLabel(p.qi)}` : ''}</p>
              </li>
            ))}
          </ul>
        </Drawer>
      )}
      {panel === 'menu' && (
        <Drawer title="Menu" onClose={close}>
          <div className="grid gap-4">
            <p>Four cards a quarter, then your own time and money. If cash goes below zero or sanity reaches zero, it is over. Orange dots beside your vitals show what an answer will touch, never in which direction.</p>
            <p>Your answers bend the line at the bottom. Whichever way it leans decides which people and problems come looking for you.</p>
            <p>The game saves itself in this browser.</p>
            <button className="btn btn-main" onClick={() => { close(); restart(); }}>Give up this life and start over</button>
          </div>
        </Drawer>
      )}
    </MotionConfig>
  );
}
