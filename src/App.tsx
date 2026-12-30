import { lazy, Suspense, useCallback, useEffect, useState, useRef } from 'react';
import { AdBanner } from './components/AdBanner';
import { ClassSelect } from './components/ClassSelect';
import type { CodexTab } from './components/Codex';
import { Drawer } from './components/Drawer';
import type { Act } from './components/HustleMarket';
import { Corner, Meters } from './components/Meters';
import { Bars, Menu } from './components/Menu';
import { Flashback, QuarterSlate, Rescue } from './components/Slates';
import { Stage } from './components/Stage';

const Aftermath = lazy(() => import('./components/Aftermath').then((m) => ({ default: m.Aftermath })));
const Brief = lazy(() => import('./components/Brief').then((m) => ({ default: m.Brief })));
const CodexDrawer = lazy(() => import('./components/Codex').then((m) => ({ default: m.CodexDrawer })));
const DecisionCard = lazy(() => import('./components/DecisionCard').then((m) => ({ default: m.DecisionCard })));
const EndingScreen = lazy(() => import('./components/EndingScreen').then((m) => ({ default: m.EndingScreen })));
const Feed = lazy(() => import('./components/Feed').then((m) => ({ default: m.Feed })));
const PostCard = lazy(() => import('./components/Feed').then((m) => ({ default: m.PostCard })));
const HustleMarket = lazy(() => import('./components/HustleMarket').then((m) => ({ default: m.HustleMarket })));
const MiniGameModal = lazy(() => import('./components/MiniGameModal').then((m) => ({ default: m.MiniGameModal })));
const QuarterSummary = lazy(() => import('./components/QuarterSummary').then((m) => ({ default: m.QuarterSummary })));
import { Actor, eraIndex, STATS } from './components/ui';
import { isGuest, nameOn, portraitOn, senderOn, speakerOf, type CastId } from './data/cast';
import { eventById, isNews } from './data/events';
import { jobOf, selfOf } from './data/path';
import { faceOf } from './data/faces';
import { MOMENT, sceneOf } from './data/places';
import { incoming } from './data/screen';
import { isThreatPassing } from './data/threats';
import { hush, setLevels, setMood, sfx, wake } from './lib/audio';
import { foley } from './lib/foley';
import { roomUrl } from './lib/art';
import type { Shot as Score } from './lib/music';
import * as E from './store/engine';
import { useGame } from './store/gameStore';
import type { CharacterClassId, StatKey } from './types/game';

/** Nobody advertises over your mother */
const NO_ADS = new Set<CastId>(['dad', 'mom', 'granny', 'friend', 'kid', 'rosa', 'uncle', 'professor', 'cat', 'barber']);

export function App() {
  const { game: s, codex, lastRunNew, lastRunId, playerName, muted, music, fx, voices, briefed, streamerMode, pollTimer, start, act: run, markRunSubmitted, restart, set } = useGame();
  const [lean, setLean] = useState<string | null>(null);
  const [brief, setBrief] = useState<CharacterClassId | 'again' | null>(null);
  const [panel, setPanel] = useState<'feed' | 'menu' | 'bars' | 'codex' | null>(null);
  const [codexTab, setCodexTab] = useState<CodexTab>('leaderboard');
  // What this visit has already been shown. A reload simply plays the last title card again.
  const [slated, setSlated] = useState(-1), [flashed, setFlashed] = useState(''), [told, setTold] = useState(false), [billed, setBilled] = useState(-1);
  const [beat, setBeat] = useState<'hold' | 'good' | 'bad'>('hold');
  const close = useCallback(() => setPanel(null), []);
  const openCodex = useCallback((tab: CodexTab = 'leaderboard') => { setCodexTab(tab); setPanel('codex'); }, []);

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
  useEffect(() => setLevels({ muted, music, fx, voices }), [muted, music, fx, voices]);
  useEffect(() => {
    const on = () => wake();
    window.addEventListener('pointerup', on); window.addEventListener('keydown', on);
    return () => { window.removeEventListener('pointerup', on); window.removeEventListener('keydown', on); };
  }, []);
  useEffect(() => { window.scrollTo(0, 0); document.querySelector('.side')?.scrollTo(0, 0); }, [s.phase, s.qi, s.deckPos]);

  // Every press is a mouse, and the world outside makes a noise now and then
  useEffect(() => {
    const on = (e: PointerEvent) => { if ((e.target as Element | null)?.closest?.('button, [role=button], input')) (e.type === 'pointerdown' ? foley.down : foley.up)(); };
    window.addEventListener('pointerdown', on); window.addEventListener('pointerup', on);
    let t = 0;
    const later = () => { t = window.setTimeout(() => { if (!document.hidden) foley.outside(); later(); }, 24000 + Math.random() * 32000); };
    later();
    return () => { clearTimeout(t); window.removeEventListener('pointerdown', on); window.removeEventListener('pointerup', on); };
  }, []);
  // Out of a new year and into a screen
  const reading = s.phase === 'QUARTER_INTRO' && !slate;
  useEffect(() => { if (reading) foley.boot(s.classId!); }, [reading, s.classId]);
  // You hear whoever is at the door first. And when it is close, you hear yourself
  const door = event && !flash && !s.resolved && !incoming(event.id) ? event.id : null, close2 = s.phase === 'EVENT_DECK' && !s.resolved && s.qi > 0 && (s.stats.sanity <= 18 || s.stats.cash < 150);
  useEffect(() => { if (door) foley.comesIn(portraitOn(eventById(door), s.classId)); }, [door, s.classId]);
  useEffect(() => { if (close2) { const t = setTimeout(() => foley.heartbeat(3), 1400); return () => clearTimeout(t); } }, [close2, s.deckPos]);

  // One low thud when a bar runs dry, once per way down
  const dry = STATS.filter(({ key }) => key !== 'cash' && s.stats[key] <= 15).length, wasDry = useRef(dry);
  useEffect(() => { if (dry > wasDry.current && s.qi > 0) sfx.drop(); wasDry.current = dry; }, [dry, s.qi]);

  const act: Act = useCallback((fn, sound = 'tap') => { (sfx[sound] as () => void)(); run(fn); }, [run]);
  const next = useCallback(() => { setTold(false); setLean(null); hush(); (useGame.getState().game.phase === 'QUARTER_INTRO' ? foley.shut : useGame.getState().game.resolved ? foley.whoosh : sfx.paper)(); run(E.advance); }, [run]);
  const onLean = useCallback((id: string | null) => { setLean(id); if (id) sfx.lean(); }, []);
  const again = () => { setSlated(-1); setFlashed(''); setTold(false); setBilled(-1); setPanel(null); restart(); };
  const instantRetry = useCallback(() => {
    const cls = s.classId;
    if (!cls) { again(); return; }
    sfx.slam();
    setSlated(0); setFlashed(''); setTold(false); setBilled(-1); setPanel(null); setLean(null);
    start(cls);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.classId, start]);

  const activeRun = (s.phase === 'ENDING' || s.phase === 'GAME_OVER')
    ? (codex.history?.find((r) => r.id === lastRunId)
      ?? (codex.history?.[0]?.endingId === s.endingId && codex.history?.[0]?.classId === s.classId ? codex.history[0] : undefined))
    : undefined;

  const corner = <Corner bare={s.phase === 'CLASS_SELECT'} feed={s.phase === 'QUARTER_INTRO'} who={s.classId} muted={muted} onToggleSound={() => set({ muted: !muted })} onMenu={() => setPanel('menu')} />;
  const drawers = (
    <>
      {panel === 'feed' && (
        <Drawer title="The feed" onClose={close}>
          <ul className="grid gap-3">{s.feed.map((p, i) => <li key={i} className={`post !w-full ${p.mine ? 'about-you' : ''}`} style={{ background: 'var(--field)' }}><PostCard post={p} /></li>)}</ul>
        </Drawer>
      )}
      {panel === 'bars' && (
        <Drawer title="What keeps you going" onClose={close}>
          <Bars s={s} />
          <p className="mt-6 font-semibold">Too much of one thing is trouble too.</p>
        </Drawer>
      )}
      {panel === 'codex' && <CodexDrawer codex={codex} playerName={playerName} initialTab={codexTab} onSubmitted={markRunSubmitted} onClose={close} />}
      {panel === 'menu' && (
        <Menu
          s={s}
          music={music}
          fx={fx}
          voices={voices}
          streamerMode={streamerMode}
          pollTimer={pollTimer}
          set={set}
          onClose={close}
          onCodex={() => openCodex('leaderboard')}
          onHelp={() => { setPanel(null); setBrief(s.classId ?? 'again'); }}
          onAgain={again}
        />
      )}
    </>
  );
  const outside = s.phase === 'CLASS_SELECT' ? brief ? <Brief onDone={() => { sfx.slam(); if (brief !== 'again') start(brief); set({ briefed: true }); setBrief(null); }} /> : <ClassSelect codex={codex} onCodex={openCodex} onPick={(id) => { sfx.slam(); if (briefed) start(id); else setBrief(id); }} />
    : s.phase === 'ENDING' || s.phase === 'GAME_OVER' ? <EndingScreen s={s} isNew={lastRunNew} playerName={playerName} runId={activeRun?.id} submitted={activeRun?.submitted} bestQuarter={codex.bestQuarter} onSubmitted={markRunSubmitted} onCodex={openCodex} onInstantRetry={instantRetry} onAgain={again} /> : null;
  if (outside) return <Suspense fallback={null}><Stage s={s} shot={s.phase === 'ENDING' || s.phase === 'GAME_OVER' ? 'end' : 'wide'} layout="over">{outside}</Stage>{corner}{drawers}</Suspense>;

  const choice = event?.choices.find((c) => c.id === lean), leanAt = event && choice ? event.choices.indexOf(choice) : -1;
  const who = event && speakerOf(event), via = event ? incoming(event.id) : undefined;
  // Out of the house there is no computer to sit at, so you see yourself there instead
  const spot = sceneOf(s), away = !!event && !via && ((spot.place !== 'home' && spot.place !== 'office') || (!!spot.moment));
  // Until the footsteps, the counter does not know about the money either
  const shown = s.rescue?.kind === 'cash' && !s.rescue.shown ? { ...s.stats, cash: s.stats.cash - s.rescue.amount } : s.stats;
  const meters = <Meters s={s} qi={s.qi} life={[jobOf(s), selfOf(s)].filter(Boolean).join(' · ')} stats={shown} muted={muted} onToggleSound={() => set({ muted: !muted })} onFeed={() => setPanel('feed')} onMenu={() => setPanel('menu')} onBars={() => setPanel('bars')} />;
  const over = s.phase === 'QUARTER_INTRO' || s.phase === 'MINIGAME';
  const before = s.resolved && Object.fromEntries(STATS.map(({ key }) => [key, s.stats[key] - (s.resolved!.applied[key] ?? 0)])) as Record<StatKey, number>;
  const rescued = () => { run((g) => { E.seenRescue(g); if (g.resolved) E.advance(g); }); setTold(false); };
  const threatStatus = s.threat ? {
    title: s.threat.title,
    checkLabel: s.threat.checkLabel,
    passing: isThreatPassing(s, s.threat, E.netWorth(s)),
    penaltyText: s.threat.penaltyText,
  } : null;

  return (
    <Suspense fallback={null}>
      <Stage s={s} fallout={after} screen={`${s.phase}${s.qi}.${s.deckPos}${slate}${after}${flash}${rescue}`} look={leanAt < 0 ? 0 : leanAt / 3 - 0.5} layout={over ? 'over' : 'split'} pov={away ? undefined : event && !via ? 'far' : 'near'} typing={!!choice || s.phase === 'ACTION_MARKET'} reading={s.phase === 'QUARTER_INTRO'} shot={s.phase === 'QUARTER_INTRO' ? 'feed' : after ? 'close' : event ? (choice ? 'lean' : 'talk') : 'work'}
        hud={over ? undefined : meters}
        visitor={event && who && !flash && !via && !after && <div key={event.id} className="visitor" data-moment={event.id in MOMENT} style={{ animation: `enter .55s cubic-bezier(.2,.9,.2,1) ${MOMENT[event.id] ? '1.9s' : '0s'} backwards` }}><Actor who={portraitOn(event, s.classId)} mood={faceOf(event, isGuest(event) ? 0 : E.trust(s, who))} lean={!!choice} className="h-full" /></div>}>
        {s.phase === 'QUARTER_INTRO' && !slate && <Feed key={s.qi} s={s} paused={!!panel} act={run} onNext={next} />}
        {event && who && !s.resolved && (
          <DecisionCard me={s.classId} key={event.id} sat={!away} via={via} event={event} speaker={who} speakerName={nameOn(event)} trust={isGuest(event) ? 0 : E.trust(s, who)} because={because} last={last} stake={!s.resolved && E.atStake(s, event.id)} news={news} live={!flash}
            streamerMode={streamerMode} pollTimer={pollTimer}
            tip={s.qi > 0 ? undefined : s.deckPos === 0 ? 'Risky choices pay +25% cash. Watch your Q1 crisis check.' : s.deckPos === 1 ? 'Cash, Sanity, or Auth at 0 ends your run.' : undefined}
            locks={Object.fromEntries(event.choices.map((c) => [c.id, E.lockReason(s, c)]))}
            profiles={Object.fromEntries(event.choices.map((c) => [c.id, E.choiceProfile(s, c)]))}
            threat={threatStatus}
            onLean={onLean}
            onChoose={(id) => { setLean(null); setBeat('hold'); run((g) => E.choose(g, id)); }} />
        )}
        {s.phase === 'ACTION_MARKET' && <HustleMarket s={s} act={act} onDone={() => act(E.endActions, 'commit')} />}
        {s.phase === 'MINIGAME' && <MiniGameModal id={s.pendingMinigame!} cash={s.stats.cash} rngSeed={(s.rng ^ ((s.qi + 1) * 97)) | 0} onFinish={(reward, result) => run((g) => E.finishMinigame(g, g.pendingMinigame!, reward, result))} />}
        {s.phase === 'QUARTER_SUMMARY' && <QuarterSummary s={s} paused={rescue || !!panel} onNext={() => { if (s.rescue && !s.rescue.shown) setBilled(s.qi); else next(); }} />}
      </Stage>

      {over && corner}
      {event && after && <Aftermath room={roomUrl(spot.place === 'home' ? s.classId! : spot.place)} me={s.classId!} key={event.id} event={event} r={s.resolved!} name={senderOn(event)} before={before!} seen={s.seen.length} onBeat={setBeat} onDone={() => { if (s.rescue && !s.rescue.shown) setTold(true); else next(); }} />}
      {slate && <QuarterSlate key={s.qi} qi={s.qi} onDone={() => setSlated(s.qi)} />}
      {flash && <Flashback key={event!.id} {...because!} onDone={() => setFlashed(event!.id)} />}
      {rescue && <Rescue s={s} onDone={rescued} />}
      {event && !s.resolved && !flash && s.deckPos > 0 && !MOMENT[event.id] && E.market(s).year === 2026 && s.sub !== 200 && !NO_ADS.has(who!) && <AdBanner key={s.qi} seed={s.qi} />}

      {brief && <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0b1013]"><Brief onDone={() => setBrief(null)} /></div>}
      {drawers}
    </Suspense>
  );
}
