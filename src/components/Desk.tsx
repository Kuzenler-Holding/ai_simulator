import type { ThingId } from '../data/path';
import type { CharacterClassId as ClassId } from '../types/game';
import { Thing } from './Things';

const SLEEVE: Record<ClassId, [string, string]> = { white_collar: ['#b9c4ca', '#7f909c'], student: ['#5f7c9b', '#435a74'], neet: ['#565c50', '#3a3f36'], bro: ['#4a5661', '#2a3138'], artist: ['#cdcfc6', '#8d918c'], retiree: ['#7d5f4a', '#5c4435'] };
const SKIN: Record<ClassId, [string, string]> = { white_collar: ['#d3ab8b', '#b18668'], student: ['#8f6b55', '#6f503e'], neet: ['#d6c1ae', '#b39a85'], bro: ['#c4906a', '#9b6c4b'], artist: ['#d8b594', '#b38c6c'], retiree: ['#dcbfa8', '#bb9580'] };
const ON_DESK: [ThingId, number][] = [['mug', 440], ['arm', 215], ['mic', 392], ['screen', 330]];

/** One of your own arms, reaching in from below. Drawn for the left, mirrored for the right. */
const Arm = ({ who }: { who: ClassId }) => (
  <g>
    <path fill={SKIN[who][1]} d="M-26 34-32-8-24-40-12-58-6-56-8-34 0-64 8-64 7-34 15-60 23-58 19-30 28-46 35-42 28-12 40-24 47-18 32 14 26 36Z" />
    <path fill={SKIN[who][0]} d="M-26 34-32-8-24-40-12-58-16-24-8 0-12 36ZM0-64 4-64-2-30-6-34ZM15-60 19-59 12-28 7-32Z" />
    <path fill={SLEEVE[who][1]} d="M-34 28 32 26 62 230H-78Z" /><path fill={SLEEVE[who][0]} d="M-34 28 0 27-4 230H-78Z" /><path fill={SLEEVE[who][1]} d="M-36 24H33v13H-36Z" />
  </g>
);

const cable = (d: string, c = '#23282b') => <path fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" d={d} />;
/** What stands next to the screen. Built at home, or bought to be looked at. */
const Beside = ({ who }: { who: ClassId }) => who === 'neet' ? (
  // The side panel came off in 2025 and is now a table
  <svg className="beside" viewBox="0 0 170 330" preserveAspectRatio="xMidYMax meet">
    <path fill="#0f1214" d="M146 22 164 10V310l-18 14Z" /><path fill="#3b4247" d="M4 22 22 10H164l-18 12Z" /><path fill="#262b2f" d="M4 22H146V324H4Z" /><path fill="#171b1d" d="M14 34H136V312H14Z" />
    <path fill="#3d5a4a" d="M22 44H112V214H22Z" /><path fill="#2c4438" d="M30 118h74v8H30ZM30 176h74v6H30Z" />
    <g fill="#23292c"><circle cx="66" cy="82" r="31" /></g><circle className="fan" cx="66" cy="82" r="22" fill="none" stroke="#7fd0b0" strokeWidth="14" strokeDasharray="9 8" /><circle cx="66" cy="82" r="6" fill="#c3c9c6" />
    <path fill="#39424a" d="M20 134H130v32H20Z" /><path fill="#59656d" d="M20 134H130v6H20Z" /><circle cx="50" cy="152" r="10" fill="#171b1d" /><circle cx="94" cy="152" r="10" fill="#171b1d" />
    <path fill="#4a5257" d="M20 236H130v66H20Z" /><path fill="#1c2023" d="M28 246h50v46H28Z" /><path stroke="#4a5257" strokeWidth="3" d="M28 256h50M28 266h50M28 276h50" />
    {cable('M100 240Q140 210 108 188 92 176 104 126', '#a5483f')}{cable('M112 240Q150 190 122 150', '#c2a14e')}{cable('M92 238Q70 220 88 204 130 190 126 100 124 60 98 56')}
    <path fill="#c9b98a" d="M96 216h40v14H96Z" transform="rotate(-6 116 222)" /><circle cx="140" cy="30" r="3" fill="#7fb872" />
  </svg>
) : who === 'bro' ? (
  // One screen for the chart, one for a different part of the same chart
  <svg className="beside" viewBox="0 0 170 330" preserveAspectRatio="xMidYMax meet">
    {[0, 1].map((k) => <g key={k} transform={`translate(0 ${k * 148})`}><path fill="#0d1012" d="M6 14 156 4V142L6 136Z" /><path fill="#1f2529" d="M156 4l9 5V136l-9 6Z" /><path fill="#17242a" d="M14 22 148 13V133L14 128Z" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const up = (i * 5 + k * 3) % 7 > 2, h = 14 + ((i * 7 + k * 5) % 4) * 6, y = (k ? 40 + i * 6 : 84 - i * 6); return <g key={i} fill={up ? '#6c9c5c' : '#a5483f'}><path d={`M${22 + i * 15} ${y}h9v${h}h-9Z`} /><path d={`M${26 + i * 15} ${y - 8}h2v${h + 16}h-2Z`} /></g>; })}</g>)}
    <path fill="#1f2529" d="M76 284h18v32H76ZM44 314h84v10H44Z" />
  </svg>
) : who === 'retiree' ? (
  // The tower he was given in 2009. The grandchildren are on it, and the cloth is there so it does not catch cold
  <svg className="beside" viewBox="0 0 170 330" preserveAspectRatio="xMidYMax meet">
    <path fill="#6c675a" d="M146 82 164 70V310l-18 14Z" /><path fill="#bdb69f" d="M4 82 22 70H164l-18 12Z" /><path fill="#b9b29b" d="M4 82H146V324H4Z" /><path fill="#a39c85" d="M14 96H136v34H14ZM14 138H136v26H14Z" /><path fill="#6f6a5a" d="M22 111H128v4H22ZM22 149h70v4H22Z" /><circle cx="120" cy="151" r="4" fill="#6fae62" />
    <path fill="#8b846f" d="M96 262h34v34H96Z" /><path fill="#d8d1bb" d="M100 266h26v26h-26Z" /><path stroke="#8b846f" strokeWidth="3" d="M18 270h60M18 280h60M18 290h60M18 300h60" />
    <path fill="#e6e3d8" d="M0 84Q80 66 168 72L166 100l-11-8-8 13-10-14-12 14-11-15-13 15-11-15-12 16-12-16-12 16-12-16-13 15-12-15-12 14-13-14Z" /><path fill="none" stroke="#b9b5a5" strokeWidth="1.500" strokeDasharray="2 4" d="M4 86Q80 72 162 78" />
    <path fill="#8a6a45" d="M34 14H104V74H34Z" /><path fill="#dfe0d4" d="M40 20H98V68H40Z" /><path fill="#7d9aa3" d="M44 24H94V64H44Z" /><circle cx="60" cy="42" r="8" fill="#e0b999" /><circle cx="79" cy="45" r="7" fill="#c4906a" /><path fill="#a8604c" d="M48 64q2-14 12-14t12 14Z" /><path fill="#c9b05c" d="M68 64q2-12 11-12t11 12Z" />
    <path fill="#c0a24e" d="M20 182h40v28H20Z" transform="rotate(-4 40 196)" /><path stroke="#5a5038" strokeWidth="2" d="M25 191h28M25 198h22" transform="rotate(-4 40 196)" />
  </svg>
) : null;

/** Which keyboard, and what lies next to it. A laptop has its own. */
const Keys = ({ who }: { who: ClassId }) => {
  const laptop = who === 'white_collar' || who === 'student' || who === 'artist';
  const [body, edge, low, key, dark, odd] = who === 'white_collar' ? ['#b4b8b8', '#d2d5d4', '#7f8586', '#2a2f31', '#1b1f21', '#2a2f31'] : who === 'student' ? ['#4b4f55', '#6a6f75', '#2f3236', '#23262a', '#17191c', '#23262a']
    : who === 'artist' ? ['#c9ccca', '#e3e5e2', '#8f9492', '#f0f1ee', '#8f9492', '#d9dbd7'] : who === 'neet' ? ['#1f2326', '#3a4146', '#111416', '#2e3439', '#4f8f76', '#8f3f4a'] : who === 'bro' ? ['#26292d', '#41464b', '#15171a', '#3b4046', '#a15bb0', '#6b4a75'] : ['#cbc3ab', '#e0d9c5', '#a29a83', '#e2dbc6', '#8b846f', '#d0c7ae'];
  return (
    <g>
      <path fill="#000" opacity=".22" d="M72 136H606l10 12H82Z" />
      {laptop ? <><path fill={low} d="M46 128H624v7q0 5-8 5H54q-8 0-8-5Z" /><path fill={body} d="M112 26H558l66 102H46Z" /><path fill={edge} d="M112 26H558l2 4H109Z" /><path fill={dark} opacity=".5" d="M136 40H534l36 58H100Z" /><path fill={low} opacity=".55" d="M268 102H402l6 23H262Z" /></>
        : <><path fill={low} d="M100 112H570v16q0 6-8 6H108q-8 0-8-6Z" /><path fill={body} d="M128 40H542l28 74H100Z" /><path fill={edge} d="M128 40H542l2 5H126Z" /><path fill={low} opacity=".7" d="M130 52H540l19 50H111Z" /></>}
      {[0, 1, 2, 3].map((r) => Array.from({ length: 15 }, (_, i) => { const a = (laptop ? 396 : 412) + r * (laptop ? 15 : 9), x = 335 - a / 2 + (i * a) / 15, y = (laptop ? 44 : 55) + r * (laptop ? 13 : 11.5), w = a / 15 - 3; return <g key={`${r}${i}`}><path fill={dark} d={`M${x} ${y + 3}h${w}v7h${-w}Z`} /><path fill={(i + r) % 7 === 6 ? odd : key} d={`M${x + 1} ${y}h${w - 2}v7h${2 - w}Z`} /></g>; }))}
      {who === 'student' && <><path fill="#c9b05c" d="M74 112l16-5 8 11-16 6Z" /><circle cx="590" cy="112" r="9" fill="#8d3f3a" /><path fill="#7fa08c" d="M552 106h20l5 13h-21Z" /></>}
      {who === 'artist' ? <><path fill="#000" opacity=".22" d="M588 134H736l8 9H592Z" /><path fill="#2c3033" d="M596 52H706l28 80H586Z" /><path fill="#454b4f" d="M606 60H698l22 62H598Z" /><path fill="none" stroke="#9fc4c4" strokeWidth="2.500" d="M618 104q14-30 34-16t42-10" /></>
        : !laptop && <><path fill="none" stroke={low} strokeWidth="4" d="M614 58Q612 30 590 22 560 14 540 40" /><path fill="#000" opacity=".22" d="M592 118q24 14 48 0l4 10q-28 12-54 0Z" /><path fill={low} d="M590 92q0 34 24 34t24-34Z" /><path fill={body} d="M614 56q24 0 24 32 0 30-24 30t-24-30q0-32 24-32Z" /><path stroke={low} strokeWidth="2.500" fill="none" d="M614 57V84M591 84H637" /></>}
    </g>
  );
};

/** The near edge of the world: your desk, the keyboard and your own two hands. */
export function Desk({ who, things, gpus, typing, office }: { who: ClassId; things: ThingId[]; gpus: number; typing: boolean; /** Not your own desk, so not your own things */ office: boolean }) {
  return (
    <div className="desk" aria-hidden="true">
      {!office && <Beside who={who} />}
      <svg className="top" viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice">
        <path fill={office ? '#59666b' : '#5a3f2a'} d="M0 46H1600V200H0Z" /><path fill={office ? '#7b898d' : '#80603f'} d="M0 46H1600v7H0Z" /><path fill="#000" opacity=".1" d="M0 62H1600v3H0ZM0 88H1600v3H0ZM0 126H1600v3H0Z" /><path fill="#000" opacity=".2" d="M0 160H1600V200H0Z" />
        {!office && <g className="own">{ON_DESK.filter(([id]) => things.includes(id)).map(([id, x]) => <g key={id} transform={`translate(${x} 92) scale(1.9)`}><Thing id={id} /></g>)}
        {Array.from({ length: Math.min(6, gpus) }, (_, i) => <g key={i} transform={`translate(480 ${96 - i * 17})`}><path fill="#1b262d" d="M0 0V-15H96V0Z" /><circle cx="26" cy="-7.500" r="5" fill="#0a0f12" /><circle cx="62" cy="-7.500" r="5" fill="#0a0f12" /><path fill="var(--signal)" d="M84-10h6v4h-6Z" /></g>)}</g>}
      </svg>
      <svg className="hands" viewBox="0 0 700 220" data-typing={typing}>
        <Keys who={who} />
        <g className="arm-l"><Arm who={who} /></g><g className="arm-r"><g transform="scale(-1 1)"><Arm who={who} />{who === 'artist' && <path fill="#23282b" stroke="#c3c9c6" strokeWidth="1" d="M-14-20 18-74 24-71-6-16ZM18-74 24-82 24-71Z" />}</g></g>
      </svg>
    </div>
  );
}
