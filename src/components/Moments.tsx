import type { ReactNode } from 'react';
import type { MomentId } from '../data/places';

/**
 * Nineteen days you would remember, each with a picture of its own.
 * sky: behind your window. room: instead of your room. front: over the furniture. desk: false when you are not sitting at one.
 */
interface Moment { sky?: () => ReactNode; room?: () => ReactNode; front?: () => ReactNode; desk?: false }
const F = 772;
const p = (fill: string, d: string, opacity?: number) => <path fill={fill} d={d} opacity={opacity} />;
const l = (stroke: string, w: number, d: string, opacity?: number) => <path fill="none" stroke={stroke} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" d={d} opacity={opacity} />;
const word = (x: number, y: number, size: number, fill: string, text: string, turn = 0) => <text x={x} y={y} fontFamily="Saira, Archivo, sans-serif" fontWeight="800" fontSize={size} fill={fill} transform={turn ? `rotate(${turn} ${x} ${y})` : undefined}>{text}</text>;
const wash = (fill: string, o: number) => <path fill={fill} opacity={o} d="M-200-20H1900V920H-200Z" />;
const floor = (fill: string) => p(fill, `M-200 ${F - 26}H1900V920H-200Z`);
const each = <T,>(list: readonly T[], f: (x: T, i: number) => ReactNode) => list.map((x, i) => <g key={i}>{f(x, i)}</g>);

/** Somebody seen from behind: feet at the origin */
const back = (x: number, y: number, coat: string, hair: string, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}>{p(coat, 'M-24 0-30-70Q-28-92-10-96H10Q28-92 30-70L24 0Z')}{p(hair, 'M-13-98-15-120-8-132H8L15-120 13-98Z')}</g>;
const sadScreen = (x: number, y: number, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}>{p('#0b1520', 'M-4-4H74V50H-4ZM28 50H42V64H28Z')}{p('#2f6fb8', 'M0 0H70V46H0Z')}{p('#dcebf5', 'M14 12h5v5h-5ZM14 26h5v5h-5Z')}{l('#dcebf5', 4, 'M32 9q-9 12 0 25')}{p('#dcebf5', 'M44 14h18v3H44ZM44 22h14v3H44ZM44 30h16v3H44Z')}</g>;
const coin = (x: number, y: number, r = 15) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#8c6a2c" /><circle r={r - 3} cx="-1" fill="#c79a44" />{l('#7a5a22', 2.5, `M-3-${r * 0.45}V${r * 0.45}M3-${r * 0.45}V${r * 0.45}M-6-${r * 0.3}H3q5 4 0 ${r * 0.3}H-4M3 0q6 4 0 ${r * 0.3}H-6`)}</g>;

export const MOMENTS: Record<MomentId, Moment> = {
  /** Friday out, Monday next door, Wednesday back */
  revolving: { room: () => <>
    {p('#39434a', 'M-200-20H1900V900H-200Z')}{p('#4c585f', 'M-200 380H400V746H-200ZM790 380H1900V746H790Z')}{l('#2a3338', 5, 'M80 380V746M240 380V746M960 380V746M1130 380V746M-200 560H400M790 560H1900')}
    {p('#a9c0c2', 'M410 392H780V746H410Z', 0.35)}{p('#20282d', 'M404 392h12V746h-12ZM774 392h12V746h-12Z')}
    <g className="revolve" style={{ transformOrigin: '595px 560px' }}>{p('#cfe0df', 'M424 398H590V742H424Z', 0.3)}{p('#cfe0df', 'M600 398H766V742H600Z', 0.18)}{l('#20282d', 7, 'M595 392V746M424 398V742M766 398V742M424 580H766')}<g>{back(500, 742, '#343e47', '#241f1c', 1.5)}{p('#8c6446', 'M546 676h52v38h-52ZM562 668h20v8h-20Z')}</g></g>
    {p('#20282d', 'M394 420H796V460H394Z')}{each([[470, 'Fri'], [566, 'Mon'], [666, 'Wed']] as const, ([x, t]) => word(x, 449, 26, '#e0b25a', t))}{floor('#262e32')}
    {l('#8d9a9c', 3, 'M640 760q60 14 110-4M730 748l22 8-14 16')}
  </>, desk: false },
  /** Every screen in the building, and the building across */
  bluescreen: { room: () => <>
    {p('#1c2b3a', 'M-200-20H1900V900H-200Z')}{p('#0c1722', 'M-200 372H1900V548H-200Z')}
    {each([[150, 420], [400, 396], [620, 430], [850, 404], [1080, 430]], ([x, h]) => <>{p('#16293a', `M${x} ${h}h150V548h-150Z`)}{each([0, 1, 2, 3, 4], (i) => p('#4b90d0', `M${x + 14 + i * 27} ${h + 16}h16v11h-16ZM${x + 14 + i * 27} ${h + 42}h16v11h-16ZM${x + 14 + i * 27} ${h + 68}h16v11h-16Z`, 0.85))}</>)}
    {l('#22384a', 8, 'M-200 372H1900M-200 548H1900M330 372V548M590 372V548M850 372V548')}{p('#253a4b', 'M-200 612H1900V772H-200Z')}
    {each([[150, 560], [470, 560], [596, 548], [722, 560], [860, 552], [1010, 560]], ([x, y]) => sadScreen(x, y))}
    {p('#5fa4df', 'M-200 612H1900V772H-200Z', 0.13)}{floor('#101c27')}
  </>, front: () => <>{sadScreen(560, 608, 1.05)}{wash('#3a86cc', 0.13)}</> },
  /** A very large, very cheap animal */
  whale: { sky: () => <>
    {wash('#0f3a4a', 0.5)}
    <g className="swim">
      {p('#5b93a8', 'M392 520Q408 440 520 432 640 426 712 478L770 440 800 452 780 486 806 520 772 528 716 508Q650 566 520 572 410 570 392 520Z')}{p('#d3dfda', 'M396 530Q480 556 700 512 640 566 520 572 412 570 396 530Z')}
      {l('#6f8c92', 3, 'M430 548q80 14 190-6M452 560q70 8 130-6')}{p('#477a8e', 'M548 540l70 52-24 6-66-46Z')}<circle cx="440" cy="508" r="7" fill="#0c171d" /><circle cx="438" cy="506" r="2.500" fill="#dff0ef" />{l('#142a36', 3, 'M394 526q30 12 56 4')}
      {l('#a9cdd2', 4, 'M500 430q-4-26-24-30M500 430q2-30 22-36')}
    </g>
    {l('#d0503d', 7, 'M376 420 440 436 470 424 520 470 556 460 600 540 640 548 690 620')}
  </> },
  /** One week in which everything was painted by hand, by nobody */
  watercolor: { sky: () => <>
    {p('#a9cfd6', 'M-200-20H1900V700H-200Z')}{each([[450, 452, 1], [640, 410, 1.3], [770, 470, 0.9]], ([x, y, s]) => <g className="hover" transform={`translate(${x} ${y}) scale(${s})`}>{p('#f0ead8', 'M-60 14Q-64-6-40-8-36-32-10-30 6-46 26-28 50-30 52-6 70-2 64 14Z', 0.92)}</g>)}
    {p('#9dbb93', 'M-200 560Q400 470 700 556T1900 520V720H-200Z')}{p('#7ba274', 'M-200 610Q420 540 640 600T1900 580V720H-200Z')}{p('#5f8a5e', 'M-200 650Q500 590 1900 640V720H-200Z')}
    {p('#d9b48a', 'M476 566h42v30h-42Z')}{p('#b4644c', 'M468 568 497 544 526 568Z')}{l('#efe6cf', 9, 'M498 596q24 20-10 40', 0.8)}{each([[430, 592], [560, 584], [690, 566]], ([x, y]) => <>{p('#6d5138', `M${x - 3} ${y}h6v24h-6Z`)}<circle cx={x} cy={y - 8} r="20" fill="#4f7d52" /></>)}
  </>, front: () => wash('#f1d9a6', 0.12) },
  /** The lock is thinking */
  lockout: { room: () => <>
    {p('#0d151b', 'M-200-20H1900V900H-200Z')}{p('#33302c', 'M392 330H1900V746H392Z')}{l('#282522', 4, 'M392 400H1900M392 470H1900M392 540H1900M392 610H1900M392 680H1900M470 330V400M620 400V470M760 330V400M840 400V470M470 470V540M760 470V540M840 540V610M470 610V680M760 610V680')}
    {p('#1a1714', 'M500 396H700V746H500Z')}{p('#5d3f30', 'M512 408H688V746H512Z')}{p('#4b3226', 'M530 428H590V560H530ZM610 428H670V560H610ZM530 584H590V726H530ZM610 584H670V726H610Z')}
    {p('#0f1417', 'M650 562h28v52h-28Z')}<circle className="blink" cx="664" cy="576" r="6" fill="#e2583f" />{l('#8d9a9c', 5, 'M640 604h22')}{word(412, 592, 19, '#e2745a', 'connecting')}
    <circle cx="596" cy="372" r="110" fill="#f0b45e" opacity=".14" />{p('#ffe3a8', 'M584 366h24l8 18h-40Z')}
    {each([[180, 420], [250, 470], [150, 520], [320, 400]], ([x, y]) => <circle cx={x} cy={y} r="2" fill="#cfd9dc" />)}<path fill="#cfd4c8" d="M214 420a26 26 0 1 0 24 36 22 22 0 0 1-24-36Z" />
    {p('#4a463f', `M280 ${F - 48}H760V${F - 26}H280ZM250 ${F - 26}H790V${F}H250Z`)}{p('#5c574e', `M280 ${F - 48}H760v5H280Z`)}{floor('#0a1013')}{p('#4a463f', `M250 ${F - 26}H790V${F}H250Z`)}
  </>, desk: false },
  /** What the old PC under your desk is worth now */
  ram: { front: () => <>
    <circle cx="610" cy="600" r="150" fill="#f2c04a" opacity=".16" className="embers" />{p('#ffdf8a', 'M560 580 470 470 520 452ZM600 570 590 430 640 430ZM648 580 700 460 744 486Z', 0.14)}
    {p('#161d21', 'M556 566H676V680H556Z')}{p('#29353b', 'M566 576H666V670H566Z')}
    {each([0, 1, 2, 3], (i) => <g className="arrive" style={{ animationDelay: `${i * 0.12}s` }}>{p('#b98a2f', `M${574 + i * 23} 548h15v112h-15Z`)}{p('#f0cd6e', `M${574 + i * 23} 548h5v112h-5Z`)}{p('#5d4311', `M${581 + i * 23} 560h6v16h-6ZM${581 + i * 23} 584h6v16h-6ZM${581 + i * 23} 608h6v16h-6Z`)}</g>)}
    {l('#fff0c0', 4, 'M548 540v-16M540 532h16M690 556v-14M683 549h14')}
  </> },
  /** It only wanted a better grade */
  escape: { sky: () => <>{wash('#5a1712', 0.5)}<path className="sweep" fill="#ff6a4d" opacity=".25" style={{ transformOrigin: '590px 640px' }} d="M590 640 380 340H520Z" /></>, front: () => <>
    {p('#081014', 'M430 640 452 560 420 520 480 500 470 440 540 470 590 410 620 478 700 440 690 510 760 530 712 572 740 640Z')}{l('#a8c6ca', 3, 'M452 560 400 540M480 500 440 460M540 470 524 410M620 478 640 400M690 510 760 480M712 572 780 590', 0.8)}
    <g className="hover">{p('#2c3f48', 'M520 520h130v92H520Z')}{p('#40565f', 'M520 520h130v16H520Z')}{p('#ff7a5a', 'M544 556h22v18h-22ZM602 556h22v18h-22Z')}{p('#ff7a5a', 'M560 590h50v6h-50Z')}{l('#40565f', 9, 'M520 580q-50 10-60 54t-40 34M650 580q50 6 58 60t44 36M556 612q-10 40-30 60M614 612q10 40 34 62')}{l('#40565f', 5, 'M585 520v-30')}<circle className="blink" cx="585" cy="486" r="8" fill="#ff5a3c" /></g>
    {p('#e6e1cf', 'M486 640l54-14 12 46-54 14Z')}{word(500, 672, 26, '#b8402e', 'A+', -14)}{each([[440, 700], [520, 720], [660, 700], [710, 726]], ([x, y]) => p('#a8c6ca', `M${x} ${y}l16-10 6 16Z`, 0.7))}
  </> },
  /** The line goes through the buildings */
  crash: { sky: () => <>
    {wash('#64140f', 0.55)}<circle cx="492" cy="540" r="90" fill="#e08a5a" opacity=".4" />{l('#1b0806', 16, 'M340 480 420 440 460 456 520 392 560 412 604 500 636 488 690 604 724 596 760 700')}{l('#f0573f', 9, 'M340 474 420 434 460 450 520 386 560 406 604 494 636 482 690 598 724 590 760 700')}
    <g className="swim">{p('#1a1412', 'M446 508l24-20 22 10 22-10 24 20 24 60-22 10-14-24 4 50h-76l4-50-14 24-22-10Z')}{p('#8f7460', 'M470 488l22 10-10 40ZM514 488l-22 10 12 40Z')}{l('#8d9a9c', 2.5, 'M492 500v104')}{p('#8f7460', 'M462 560h18v4h-18ZM504 560h18v4h-18Z')}</g>
  </>, front: () => wash('#c23a28', 0.1) },
  /** The last question */
  captcha: { sky: () => <>
    {p('#0a1216', 'M-200-20H1900V720H-200Z', 0.7)}{p('#d9dcd4', 'M396 440H790V580H396Z')}{p('#a9aea6', 'M396 572H790v8H396Z')}{p('#f2f3ec', 'M422 476h66v66h-66Z')}{l('#5b6468', 5, 'M422 476h66v66h-66Z')}{word(506, 518, 26, '#1c2529', 'I am not a robot')}
    <g className="hover">{p('#0c1114', 'M470 530v56l13-12 9 21 11-5-9-20h18Z')}{l('#f2f3ec', 3, 'M470 530v56l13-12 9 21 11-5-9-20h18Z')}</g>
  </> },
  /** The street, the night they switched the voice off */
  vigil: { sky: () => <>
    {wash('#050a12', 0.55)}{p('#0b1319', 'M-200 610H1900V720H-200Z')}
    {each([[400, 612], [444, 604], [486, 614], [530, 602], [574, 612], [620, 604], [664, 614], [708, 604], [756, 612], [820, 606], [880, 612], [940, 604]], ([x, y], i) => <>{back(x, y + 40, i % 3 ? '#26313a' : '#3a2f38', '#14191c', 0.78)}<circle cx={x + 16} cy={y - 26} r="26" fill="#f2a04a" opacity=".2" />{p('#e6dcc0', `M${x + 13} ${y - 22}h6v18h-6Z`)}<path className="embers" fill="#ffd98a" d={`M${x + 16} ${y - 38}q7 9 0 16-7-7 0-16Z`} /></>)}
    {p('#2b3a44', 'M520 430h140v76h-96l-18 20v-20h-26Z')}{l('#d9a3a0', 4, 'M590 488q-26-18-14-32 10-6 14 6 4-12 14-6 12 14-14 32Z')}
  </> },
  /** "I liked the falling" */
  falling: { sky: () => <>
    {p('#2c4a63', 'M-200-20H1900V720H-200Z')}{each([[430, 430], [700, 400], [900, 440]], ([x, y]) => p('#8fa9b5', `M${x} ${y}h60v12h-60ZM${x + 12} ${y - 12}h32v12h-32Z`, 0.8))}
    {p('#6d8a4e', 'M376 548H500v14H376ZM620 548H1900v14H620Z')}{p('#6a4c35', 'M376 562H500V720H376ZM620 562H1900V720H620Z')}{l('#54392a', 4, 'M376 600H500M620 600H1900M420 562V600M460 600V650M680 562V600M740 600V650M800 562V600')}
    {p('#0c141b', 'M500 548H620V720H500Z')}{p('#c79a44', 'M660 490h18v18h-18ZM700 490h18v18h-18Z')}
    <g className="plunge">{p('#b4543f', 'M546 440h32v12h-32ZM546 476h32v26h-32Z')}{p('#d8b594', 'M548 452h28v24h-28ZM526 456h14v10h-14ZM584 456h14v10h-14Z')}{p('#1c2529', 'M554 460h5v6h-5ZM566 460h5v6h-5ZM558 468h10v5h-10Z')}{p('#33506b', 'M546 502h12v18h-12ZM566 502h12v18h-12Z')}{p('#b4543f', 'M534 466h12v18h-12ZM578 466h12v18h-12Z')}</g>
  </> },
  /** The weather in the group chat */
  coins: { sky: () => <>
    {wash('#3d0f12', 0.5)}{each([[400, 440, 70], [446, 470, 60], [492, 456, 100], [538, 520, 70], [584, 500, 96], [630, 570, 60], [676, 556, 70]], ([x, y, h]) => <>{p('#d0503d', `M${x} ${y}h26v${h}h-26Z`)}{l('#d0503d', 3, `M${x + 13} ${y - 22}V${y + h + 18}`)}</>)}
    <g className="raining" style={{ animationDuration: '3.4s' }}>{each([0, 1], (k) => <g transform={`translate(0 ${k * 400 - 60})`}>{each([[420, 60], [500, 190], [560, 20], [610, 280], [690, 110], [740, 330], [450, 330], [840, 60], [920, 220], [1000, 120]], ([x, y]) => coin(x, y))}</g>)}</g>
  </> },
  /** Smells like a craft lesson */
  glue: { front: () => <>
    <g className="hover">{p('#9ba19a', 'M-40 470Q60 420 150 470T330 440 520 480Q420 520 330 500T140 530-40 520Z', 0.35)}{p('#9ba19a', 'M60 420Q180 380 260 420T470 400Q400 450 280 446T60 460Z', 0.25)}</g>
    <g transform="translate(-145 18)">
      {p('#8f5c38', 'M508 664h160l-12 16H520Z')}{p('#d29a4e', 'M512 656Q590 636 664 656L656 668H520Z')}{p('#b4483a', 'M532 652h20l4 8h-26ZM578 647h20l4 8h-26ZM622 651h20l4 8h-26Z')}{p('#eef0ea', 'M552 652q10-16 26-8t34-2 22 12l-4 22q-6 8-8-4l-4-12-20 2-2 28q-6 8-8-2l-4-24-20 0-4 14q-6 4-6-4Z')}
      <g transform="rotate(130 640 580)">{p('#eef0ea', 'M618 556h44v64h-44Z')}{p('#4c7288', 'M618 574h44v28h-44Z')}{p('#c25a3a', 'M630 556 636 530h8l6 26Z')}</g>{l('#eef0ea', 5, 'M604 606q-6 16-2 36')}
      {p('#7d8583', 'M700 680q4-22 22-22t24 22Z')}
    </g>
  </> },
  /** Two hundred people, one snail */
  parade: { room: () => <>
    {p('#1c2430', 'M-200-20H1900V900H-200Z')}{each([[-60, 360, '#3f3a3c'], [130, 400, '#4a4034'], [300, 340, '#33414a'], [470, 390, '#4b3b36'], [640, 350, '#3b443a'], [820, 400, '#463c44'], [1000, 350, '#3a434d']] as const, ([x, y, c]) => <>{p(c, `M${x} ${y}h166V700h-166Z`)}{each([0, 1, 2], (i) => p(i === 1 ? '#e6b868' : '#20282d', `M${x + 18 + i * 48} ${y + 34}h28v40h-28ZM${x + 18 + i * 48} ${y + 104}h28v40h-28Z`, 0.8))}</>)}
    {l('#0f1518', 3, 'M-200 430Q300 500 800 430T1900 440')}{each([20, 120, 220, 320, 420, 520, 620, 720, 820], (x, i) => p(['#c2703a', '#6d5a86', '#8a8a4e'][i % 3], `M${x} ${452 + (i % 3) * 6}h34l-17 34Z`))}
    {p('#2a3034', 'M-200 690H1900V900H-200Z')}{p('#d8d3c2', 'M380 726h70v6h-70ZM540 726h70v6h-70ZM700 726h70v6h-70Z', 0.6)}
    {each([[130, '#4a3f52'], [184, '#36474b'], [236, '#5b4437'], [500, '#36474b'], [556, '#51495c'], [608, '#5b4a34'], [664, '#3d4c40'], [720, '#5a3f42'], [780, '#3a4552'], [850, '#5b4437'], [920, '#36474b']] as const, ([x, c], i) => back(x, 706 + (i % 2) * 8, c, i % 4 ? '#1c1f21' : '#c2703a', 0.85 + (i % 3) * 0.1))}
    <g transform="translate(-60 -30)">{p('#b98d5a', 'M470 752q-4-60 48-62 50 0 48 46 0 18-10 18Z')}{l('#7d5a35', 6, 'M546 736q2-28-26-28-22 2-20 20 4 14 18 10 8-6 0-12')}{p('#c9b48c', 'M452 762q60-14 130-6l14-34 16 2q4 38-16 40H454Z')}{l('#c9b48c', 4, 'M600 724l-6-20M610 724l6-20')}</g>
  </>, desk: false },
  /** ChatGPT is down: the eye outside is handled in Scene */
  asleep: { front: () => wash('#02060a', 0.28) },
  /** After the meeting with the cake */
  boxes: { room: () => <>
    {p('#2b353a', 'M-200-20H1900V900H-200Z')}{p('#46585c', 'M-60 410H1700V540H-60Z')}{l('#1b2327', 6, 'M-60 410H1700M-60 540H1700M210 410V540M480 410V540M750 410V540M1020 410V540')}
    {p('#d9ece9', 'M190 372H360L440 772H110Z', 0.09)}{p('#d3e4df', 'M190 360H360v10H190Z')}{p('#1b2327', 'M520 360H690v10H520ZM850 360h170v10H850Z')}
    {each([120, 460, 610, 760, 910, 1060], (x) => <>{p('#38454b', `M${x} 640h120v10h-120ZM${x + 8} 650h7v96h-7ZM${x + 105} 650h7v96h-7Z`)}{p('#1b2327', `M${x + 44} 690h40v7h-40ZM${x + 61} 697h6v40h-6ZM${x + 46} 646h34v44h-34Z`)}{p('#8d6d47', `M${x + 30} 600h58v40h-58Z`)}{p('#a98457', `M${x + 24} 592h70v11h-70Z`)}</>)}
    {p('#5c7a58', 'M500 592q-16-30 4-46 8 16 6 46ZM512 592q0-34 22-40 4 20-12 40Z')}{p('#c9c4b2', 'M656 574h26v20h-26Z')}{p('#a34a50', 'M812 566h18v28h-18Z')}{floor('#192024')}
    {p('#c9c4b2', 'M430 752l24-6 6 16-26 4ZM700 748l22 6-8 16-20-6Z', 0.8)}
  </>, front: () => <>{p('#dcd6c6', 'M556 668h84v12h-84Z')}{p('#e6dccb', 'M564 634h68v34h-68Z')}{p('#a8503f', 'M564 634h68v8q-6 10-12 0-6 12-12 0-6 10-12 0-6 12-12 0-6 10-12 0-4 6-8 0Z')}{p('#2b353a', 'M600 634h34v34h-22Z')}</> },
  /** He holds the sign. You have talked for two years */
  arrivals: { room: () => <>
    {p('#3c474c', 'M-200-20H1900V900H-200Z')}{p('#8a9a9c', 'M-200 372H1900V590H-200Z')}{p('#b98a6a', 'M-200 372H1900V470H-200Z', 0.45)}{p('#59666a', 'M-200 560H1900V590H-200Z')}
    <g className="swim">{p('#dcdcd2', 'M420 520q8-24 50-26h190l44-46h24l-16 50q26 4 26 16t-40 16H470q-44 0-50-10Z')}{p('#6b7f88', 'M556 526l-60 44h30l92-44ZM450 502h14l-4 10h-18Z')}{each([500, 526, 552, 578, 604, 630], (x) => <circle cx={x} cy="507" r="4" fill="#33424b" />)}{p('#a34a42', 'M704 448h24l-16 50h-30Z')}</g>
    {l('#20282c', 9, 'M-200 372H1900M80 372V590M360 372V590M640 372V590M920 372V590M1200 372V590')}{p('#4a565b', 'M-200 590H1900V746H-200Z')}{p('#15191b', 'M130 480H300V540H130Z')}{word(146, 522, 34, '#e0b25a', 'Arrivals')}{p('#0f1214', 'M150 372h6v108h-6ZM274 372h6v108h-6Z')}
    {each([[500, '#3a4552'], [840, '#5b4437'], [910, '#36474b']] as const, ([x, c]) => back(x, 736, c, '#1c1f21', 0.95))}{p('#6d4a3a', 'M528 700h30v42h-30ZM536 684h3v16h-3ZM548 684h3v16h-3Z')}{floor('#2a3236')}
  </>, desk: false },
  /** Up go the caps */
  caps: { room: () => <>
    {p('#6d8a96', 'M-200-20H1900V900H-200Z')}{p('#c7a98a', 'M-200 500H1900V660H-200Z', 0.5)}{p('#54483d', 'M-200 560H180V700H-200ZM640 540H1900V700H640Z')}{p('#64564a', 'M250 520H620V700H250ZM240 524 435 440 630 524Z')}{p('#40372f', 'M284 540h22V700h-22ZM346 540h22V700h-22ZM408 540h54V700h-54ZM502 540h22V700h-22ZM564 540h22V700h-22Z')}
    {p('#5d7352', 'M-200 690H1900V900H-200Z')}{each([140, 200, 250, 470, 530, 590, 650, 710, 780, 850, 930], (x, i) => back(x, 742 + (i % 2) * 6, '#22262b', ['#3a2a22', '#6d4a32', '#16181a'][i % 3], 0.95))}
    {each([[180, 470, -20], [260, 400, 14], [440, 420, -8], [500, 500, 22], [560, 390, -24], [640, 460, 10], [720, 400, -14], [800, 480, 20], [900, 410, -10]], ([x, y, r], i) => <g transform={`translate(${x} ${y}) rotate(${r})`}><g className="hover" style={{ animationDelay: `${-i * 0.6}s` }}>{p('#14171a', 'M-40 0 0-16 40 0 0 16ZM-18 8V24Q0 34 18 24V8L0 16Z')}{l('#d8b04e', 3, 'M0 0 30 6V28')}</g></g>)}
  </>, desk: false },
  /** Eleven pictures you did not draw */
  copies: { front: () => <>{each([[140, 440, -4], [214, 432, 3], [150, 530, 2], [226, 520, -3], [436, 440, 4], [510, 430, -2], [586, 444, 3], [660, 432, -4], [448, 540, -3], [600, 540, 2], [680, 530, 4]], ([x, y, r], i) => <g transform={`translate(${x} ${y}) rotate(${r})`}><g className="arrive" style={{ animationDelay: `${i * 0.09}s` }}>{p('#1a1d1f', 'M-2-2H64V80H-2Z')}{p(['#8c9a94', '#a8876a', '#7b8798', '#a07b78'][i % 4], 'M3 3H59V75H3Z')}{p('#e0c0a0', 'M20 75V46l4-5V18h4v20h2V12h4v26h2V10h4v28h2V13h4v26h2V20h4v24l5-10 4 3-8 24v14Z')}{l('#7a5a45', 1.5, 'M12 40 20 52M9 46 18 57')}</g></g>)}</> },
};
