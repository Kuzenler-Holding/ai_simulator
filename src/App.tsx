import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState, useRef } from 'react';
import { AdBanner } from './components/AdBanner';
import { Aftermath } from './components/Aftermath';
import { Brief, LEGAL } from './components/Brief';
import { ClassSelect } from './components/ClassSelect';
import { DecisionCard } from './components/DecisionCard';
import { Drawer } from './components/Drawer';
import { EndingScreen } from './components/EndingScreen';
import { Feed, PostCard } from './components/Feed';
import { HustleMarket, type Act } from './components/HustleMarket';
import { HELP, Corner, Meters } from './components/Meters';
import { MiniGameModal } from './components/MiniGameModal';
import { QuarterSummary } from './components/QuarterSummary';
import { Flashback, QuarterSlate, Rescue } from './components/Slates';
import { MOMENTS } from './components/Moments';
import { Stage } from './components/Stage';
import { Actor, eraIndex, StatIcon, STATS } from './components/ui';
import { isGuest, nameOn, speakerOf, type CastId } from './data/cast';
import { eventById, isNews } from './data/events';
import { jobOf, selfOf } from './data/path';
import { MOMENT, sceneOf } from './data/places';
import { incoming } from './data/screen';
import { setLevels, setMood, sfx, wake } from './lib/audio';
import type { Shot as Score } from './lib/music';
import * as E from './store/engine';
import { useGame } from './store/gameStore';
import type { CharacterClassId, StatKey } from './types/game';

/** Nobody advertises over your mother */
const NO_ADS = new Set<CastId>(['dad', 'mom', 'granny', 'friend', 'kid', 'rosa', 'uncle', 'professor', 'cat', 'barber']);

export function App() {
  const { game: s, muted, music, fx, briefed, start, act: run, restart, set } = useGame();
  const [lean, setLean] = useState<string | null>(null);
  const [brief, setBrief] = useState<CharacterClassId | 'again' | null>(null);
  const [panel, setPanel] = useState<'feed' | 'menu' | 'bars' | null>(null);
  // What this visit has already been shown. A reload simply plays the last title card again.
  const [slated, setSlated] = useState(-1), [flashed, setFlashed] = useState(''), [told, setTold] = useState(false), [billed, setBilled] = useState(-1);
  const [beat, setBeat] = useState<'hold' | 'good' | 'bad'>('hold');
  const close = useCallback(() => setPanel(null), []);

  const slate = s.phase === 'QUARTER_INTRO' && slated !== s.qi;
  const event = s.phase === 'EVENT_DECK' ? eventById(s.deck[s.deckPos]) : null;
  const last = event ? E.lastWith(s, event.id) : null, news = !!event && isNews(event);
  const because = event ? E.becauseOf(s, event.id) : null;
  const flash = !!because && !s.resolved && flashed !== event!.id;
  const after = !!s.resolved && !told;
  const rescue = !!s.rescue && !s.rescue.shown && !after && (s.phase !== 'QUARTER_SUMMARY' || billed === s.qi);

  const score: Score = s.phase === 'CLASS_SELECT' ? 'menu' : slate || flash ? 'title' : rescue ? 'hold' : s.phase === 'QUARTER_INTRO' ? 'feed'
    : after ? beat : s.phase === 'EVENT_DECK' ? 'talk' : s.phase === 'ENDING' || s.phase === 'GAME_OVER' ? 'end' : 'work';
  const rp = s.routePoints, all = Object.values(rp).reduce((a, b) => a + b, 0), calm = (rp.human + rp.offline + 1.5) / (all + 3), leaning = !!lean, roof = s.phase === 'ENDING';
  useEffect(() => { setMood({ era: eraIndex(s.qi), shot: score, calm, sanity: s.stats.sanity, route: s.route, lean: leaning, roof }); }, [s.qi, score, calm, s.stats.sanity, s.route, leaning, roof]);
  useEffect(() => setLevels({ muted, music, fx }), [muted, music, fx]);
  useEffect(() => {
    const on = () => wake();
    window.addEventListener('pointerup', on); window.addEventListener('keydown', on);
    return () => { window.removeEventListener('pointerup', on); window.removeEventListener('keydown', on); };
  }, []);
  useEffect(() => { window.scrollTo(0, 0); document.querySelector('.side')?.scrollTo(0, 0); }, [s.phase, s.qi, s.deckPos]);

  // One low thud when a bar runs dry, once per way down
  const dry = STATS.filter(({ key }) => key !== 'cash' && s.stats[key] <= 15).length, wasDry = useRef(dry);
  useEffect(() => { if (dry > wasDry.current && s.qi > 0) sfx.drop(); wasDry.current = dry; }, [dry, s.qi]);

  const act: Act = useCallback((fn, sound = 'tap') => { (sfx[sound] as () => void)(); run(fn); }, [run]);
  const next = useCallback(() => { setTold(false); setLean(null); sfx.paper(); run(E.advance); }, [run]);
  const onLean = useCallback((id: string | null) => { setLean(id); if (id) sfx.lean(); }, []);
  const again = () => { setSlated(-1); setFlashed(''); setTold(false); setBilled(-1); setPanel(null); restart(); };

  const corner = <Corner bare={s.phase === 'CLASS_SELECT'} muted={muted} onToggleSound={() => set({ muted: !muted })} onMenu={() => setPanel('menu')} />;
  const drawers = (
    <>
      {panel === 'feed' && (
        <Drawer title="The feed" onClose={close}>
          <ul className="grid gap-3">{s.feed.map((p, i) => <li key={i} className={`post !w-full ${p.mine ? 'about-you' : ''}`} style={{ background: 'var(--field)' }}><PostCard post={p} /></li>)}</ul>
        </Drawer>
      )}
      {panel === 'bars' && (
        <Drawer title="What keeps you going" onClose={close}>
          <ul className="grid gap-5">{STATS.map(({ key, label }) => <li key={key} className="grid grid-cols-[34px_1fr] items-start"><StatIcon k={key} size={24} /><div><h3 className="text-[23px]">{label}</h3><p className="mt-0.5 text-[17px] leading-snug">{HELP[key]}</p></div></li>)}</ul>
          <p className="mt-6 font-semibold">Too much of one thing is trouble too.</p>
        </Drawer>
      )}
      {panel === 'menu' && (
        <Drawer title="Menu" onClose={close}>
          <div className="grid gap-4">
            <label className="font-bold">Music<input type="range" min="0" max="1" step="0.05" value={music} onChange={(e) => set({ music: +e.target.value, muted: false })} /></label>
            <label className="font-bold">Sound effects<input type="range" min="0" max="1" step="0.05" value={fx} onChange={(e) => set({ fx: +e.target.value, muted: false })} onPointerUp={() => sfx.good()} /></label>
            <p>Four people come up every quarter, then your own time and money. If cash goes below zero or sanity reaches zero, it is over, unless somebody trusts you enough to climb the stairs. That happens once.</p>
            <p>The room is yours. What stands in it, who hangs on the wall and how well the lamp burns all come from your answers.</p>
            <p>Your answers add up. Do people know you as the one who builds it, sells it, bets on it, does it by hand or missed it? That decides who comes looking for you.</p>
            <button className="btn" onClick={() => { setPanel(null); setBrief(s.classId ?? 'again'); }}>How to play</button>
            <p>The game saves itself in this browser.</p>
            <p className="text-[15px] text-(--soft)">{LEGAL}</p>
            {s.phase !== 'CLASS_SELECT' && <button className="btn btn-main" onClick={again}>Give up this life and start over</button>}
          </div>
        </Drawer>
      )}
    </>
  );
  const outside = s.phase === 'CLASS_SELECT' ? brief ? <Brief onDone={() => { sfx.slam(); if (brief !== 'again') start(brief); set({ briefed: true }); setBrief(null); }} /> : <ClassSelect onPick={(id) => { sfx.slam(); if (briefed) start(id); else setBrief(id); }} />
    : s.phase === 'ENDING' || s.phase === 'GAME_OVER' ? <EndingScreen s={s} onAgain={again} /> : null;
  if (outside) return <><Stage s={s} shot={s.phase === 'ENDING' || s.phase === 'GAME_OVER' ? 'end' : 'wide'} layout="over">{outside}</Stage>{corner}{drawers}</>;

  const choice = event?.choices.find((c) => c.id === lean), leanAt = event && choice ? event.choices.indexOf(choice) : -1;
  const who = event && speakerOf(event), via = event ? incoming(event.id) : undefined;
  // Out of the house there is no computer to sit at, so you see yourself there instead
  const spot = sceneOf(s), away = !!event && !via && ((spot.place !== 'home' && spot.place !== 'office') || (!!spot.moment && MOMENTS[spot.moment].desk === false));
  // Until the footsteps, the counter does not know about the money either
  const shown = s.rescue?.kind === 'cash' && !s.rescue.shown ? { ...s.stats, cash: s.stats.cash - s.rescue.amount } : s.stats;
  const meters = <Meters qi={s.qi} life={[jobOf(s), selfOf(s)].filter(Boolean).join(' · ')} stats={shown} muted={muted} onToggleSound={() => set({ muted: !muted })} onFeed={() => setPanel('feed')} onMenu={() => setPanel('menu')} onBars={() => setPanel('bars')} />;
  const over = s.phase === 'QUARTER_INTRO' || s.phase === 'MINIGAME';
  const before = s.resolved && Object.fromEntries(STATS.map(({ key }) => [key, s.stats[key] - (s.resolved!.applied[key] ?? 0)])) as Record<StatKey, number>;
  const rescued = () => { run((g) => { E.seenRescue(g); if (g.resolved) E.advance(g); }); setTold(false); };

  return (
    <MotionConfig reducedMotion="user">
      <Stage s={s} screen={`${s.phase}${s.qi}.${s.deckPos}${slate}${after}${flash}${rescue}`} look={leanAt < 0 ? 0 : leanAt / 3 - 0.5} layout={over ? 'over' : 'split'} pov={away ? undefined : event && !via ? 'far' : 'near'} typing={!!choice || s.phase === 'ACTION_MARKET'} shot={s.phase === 'QUARTER_INTRO' ? 'feed' : after ? 'close' : event ? (choice ? 'lean' : 'talk') : 'work'}
        hud={over ? undefined : meters}
        visitor={event && who && !flash && !via && <div key={event.id} className="visitor" data-moment={event.id in MOMENT} style={{ animation: `enter .55s cubic-bezier(.2,.9,.2,1) ${MOMENT[event.id] ? '1.9s' : '0s'} backwards` }}><Actor who={who} mood={isGuest(event.id) ? 'neutral' : E.trust(s, who) >= 3 ? 'pleased' : E.trust(s, who) < 0 ? 'worried' : 'neutral'} lean={!!choice} look={-0.5} className="h-full" /></div>}>
        {s.phase === 'QUARTER_INTRO' && !slate && <Feed key={s.qi} s={s} paused={!!panel} act={run} onNext={next} />}
        {event && who && !s.resolved && (
          <DecisionCard key={event.id} sat={!away} via={via} event={event} speaker={who} speakerName={nameOn(event)} trust={isGuest(event.id) ? 0 : E.trust(s, who)} because={because} last={last} stake={!s.resolved && E.atStake(s, event.id)} news={news} live={!flash}
            tip={s.qi > 0 ? undefined : s.deckPos === 0 ? 'There is no right answer. Be yourself.' : s.deckPos === 1 ? 'Out of cash or sanity, and it\'s over.' : undefined}
            locks={Object.fromEntries(event.choices.map((c) => [c.id, E.lockReason(s, c)]))} onLean={onLean}
            onChoose={(id) => { setLean(null); setBeat('hold'); run((g) => E.choose(g, id)); }} />
        )}
        {s.phase === 'ACTION_MARKET' && <HustleMarket s={s} act={act} onDone={() => act(E.endActions, 'commit')} />}
        {s.phase === 'MINIGAME' && <MiniGameModal id={s.pendingMinigame!} cash={s.stats.cash} onFinish={(reward, result) => run((g) => E.finishMinigame(g, g.pendingMinigame!, reward, result))} />}
        {s.phase === 'QUARTER_SUMMARY' && <QuarterSummary s={s} paused={rescue || !!panel} onNext={() => { if (s.rescue && !s.rescue.shown) setBilled(s.qi); else next(); }} />}
      </Stage>

      {over && corner}
      {event && after && <Aftermath key={event.id} event={event} r={s.resolved!} name={nameOn(event)} before={before!} seen={s.seen.length} onBeat={setBeat} onDone={() => { if (s.rescue && !s.rescue.shown) setTold(true); else next(); }} />}
      {slate && <QuarterSlate key={s.qi} qi={s.qi} onDone={() => setSlated(s.qi)} />}
      {flash && <Flashback key={event!.id} {...because!} onDone={() => setFlashed(event!.id)} />}
      {rescue && <Rescue s={s} onDone={rescued} />}
      {event && !s.resolved && !flash && s.deckPos > 0 && !MOMENT[event.id] && E.market(s).year === 2026 && s.sub !== 200 && !NO_ADS.has(who!) && <AdBanner key={s.qi} seed={s.qi} />}

      {brief && <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0b1013]"><Brief onDone={() => setBrief(null)} /></div>}
      {drawers}
    </MotionConfig>
  );
}
