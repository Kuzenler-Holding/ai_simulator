import type { ThingId } from '../data/path';
import type { CharacterClassId as ClassId } from '../types/game';
import { deskUrl } from '../lib/art';
import { roomOf } from '../data/things';
import { kindOf, Thing } from './Things';

/** Up to four things fit next to the keyboard, in the order they can turn up */
const DESK_X = [330, 215, 392, 440];

/** The near edge of the world: your desk, the keyboard and your own two hands. */
export function Desk({ who, things, gpus, pose, office }: { who: ClassId; things: ThingId[]; gpus: number; pose: 'read' | 'type' | 'rest'; /** Not your own desk, so not your own things */ office: boolean }) {
  const beside = deskUrl(who, 'beside'), arm = <image href={deskUrl(who, 'arm')} x="-125" y="-190" width="250" height="330" />;
  return (
    <div className="desk" aria-hidden="true">
      {!office && beside && <img className="beside" src={beside} alt="" />}
      <svg className="top" viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice">
        {/* The front edge of the desk, lit by the screen above it */}
        <defs><linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={office ? '#54656d' : '#5b4a3c'} /><stop offset=".35" stopColor={office ? '#2c373d' : '#33251b'} /><stop offset="1" stopColor={office ? '#161d21' : '#1a110b'} /></linearGradient><radialGradient id="spill" cx=".5" cy="0" r=".6"><stop offset="0" stopColor="#8fd0ee" stopOpacity=".4" /><stop offset="1" stopColor="#8fd0ee" stopOpacity="0" /></radialGradient></defs>
        <path fill="url(#wood)" d="M0 46H1600V200H0Z" /><path fill="url(#spill)" d="M0 46H1600V200H0Z" /><path fill="#b9dcea" opacity=".3" d="M0 46H1600v2H0Z" /><path fill="#000" opacity=".12" d="M0 70H1600v2H0ZM0 98H1600v2H0ZM0 136H1600v2H0Z" />
        {!office && <g className="own">{roomOf(who).filter((t) => kindOf(t.id) === 'desk').map((t, i) => [t.id, DESK_X[i]] as const).filter(([id]) => things.includes(id)).map(([id, x]) => <g key={id} transform={`translate(${x} 92) scale(1.9)`}><Thing id={id} /></g>)}
        {Array.from({ length: Math.min(6, gpus) }, (_, i) => <g key={i} transform={`translate(480 ${96 - i * 17})`}><path fill="#1b262d" d="M0 0V-15H96V0Z" /><circle cx="26" cy="-7.500" r="5" fill="#0a0f12" /><circle cx="62" cy="-7.500" r="5" fill="#0a0f12" /><path fill="var(--signal)" d="M84-10h6v4h-6Z" /></g>)}</g>}
      </svg>
      <svg className="hands" viewBox="0 0 700 220" data-typing={pose === 'type'} data-pose={pose}>
        <image href={deskUrl(who, 'keys')} width="700" height="240" />
        {pose === 'read' && <g className="mouse" transform="translate(768 88)"><path fill="#0006" d="M-50 34q50-14 100 0v52q-50 20-100 0Z" /><path fill="var(--lid, #4b555a)" d="M-42 34q0-40 42-40t42 40v44q0 28-42 28t-42-28Z" /><path fill="#fff" opacity=".22" d="M-34 30q4-28 34-28v4q-24 2-28 26Z" /><path fill="#0008" d="M-3-2h6v26h-6ZM-42 36h84v2h-84Z" /></g>}
        <g className="arm-l"><g>{arm}</g></g><g className="arm-r"><g transform="scale(-1 1)"><g>{arm}</g></g></g>
      </svg>
    </div>
  );
}
