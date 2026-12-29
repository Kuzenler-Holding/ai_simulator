import type { CharacterClassId as Who } from '../types/game';

/**
 * Five rooms, one cliché each. Wall and sofa colors come from [data-who] in index.css; this is what stands in them.
 * The wall runs from 0 to 376, the window from 376 to `right`, the floor is at 772.
 */
interface Props { who: Who; top: number; right: number; /** Something is going on outside, so you have opened the curtains */ open: boolean }
const F = 772;
const p = (fill: string, d: string, opacity?: number) => <path fill={fill} d={d} opacity={opacity} />;
const l = (stroke: string, w: number, d: string) => <path fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" d={d} />;
const each = <T,>(list: readonly T[], f: (x: T, i: number) => React.ReactNode) => list.map((x, i) => <g key={i}>{f(x, i)}</g>);

/** Blinds, four identical shirts, a poster about teamwork and a filing cabinet. At home. */
const Office = ({ top, right, open }: Props) => <>
  {each(Array.from({ length: open ? 3 : Math.round((626 - top) * 0.42 / 17) }), (_, i) => <>{p('#a9aca6', `M382 ${top + 8 + i * 17}H${right - 6}v9H382Z`, 0.85)}{p('#6d7370', `M382 ${top + 17 + i * 17}H${right - 6}v3H382Z`, 0.8)}</>)}
  {p('#22282a', 'M52 402H190V502H52Z')}{p('#b8bdb8', 'M59 409H183V480H59Z')}{p('#7f8b8d', 'M59 480 100 430 124 458 146 436 183 480Z')}{p('#d5d8d2', 'M90 442 100 430 110 442 102 446Z')}{p('#8f9793', 'M82 487h78v5H82Z')}
  {l('#8d9291', 5, `M398 ${F}V560H556V${F}M384 ${F}H412M542 ${F}H570`)}
  {each([418, 452, 486, 520], (x) => <>{l('#3b4143', 2.5, `M${x + 8} 560v8`)}{p('#cfd3cf', `M${x - 10} 580 ${x + 8} 568 ${x + 26} 580 ${x + 24} 690H${x - 8}Z`)}{p('#a7adab', `M${x + 8} 568 ${x + 26} 580 ${x + 24} 690H${x + 10}Z`)}{p('#8a4a4c', `M${x + 6} 572h5l3 46-5 8-5-8Z`)}</>)}
  {p('#6b7475', `M600 ${F}V622H690V${F}Z`)}{p('#59615f', `M690 ${F}V622l14-8V${F - 6}Z`)}{p('#7f898a', 'M600 622l14-8H704l-14 8Z')}{each([632, 680, 728], (y) => <>{p('#7a8485', `M607 ${y}h76v38h-76Z`)}{p('#3b4143', `M634 ${y + 12}h22v5h-22Z`)}</>)}
</>;

/** A bunk bed, a cork board and a pizza that has been here since Tuesday. */
const Dorm = () => <>
  {p('#8a6a45', 'M44 396H214V508H44Z')}{p('#a98556', 'M51 403H207V501H51Z')}{each([[60, 412, '#d8d4c2', -4], [104, 420, '#c9b05c', 3], [150, 410, '#9db3ab', -2], [70, 456, '#c08a78', 4], [122, 462, '#d8d4c2', -5], [166, 456, '#c9b05c', 2]] as const, ([x, y, c, a]) => <g transform={`rotate(${a} ${x} ${y})`}>{p(c, `M${x} ${y}h34v30h-34Z`)}{p('#8d3b34', `M${x + 14} ${y}h5v5h-5Z`)}</g>)}
  {p('#8d3f3a', 'M232 402 352 424 232 448Z')}{p('#c8bd9b', 'M232 402h9v46h-9Z')}{p('#c8bd9b', 'M256 420 300 424 256 430Z')}
  {/* the bunk */}
  {p('#6a5138', `M424 500h11V${F}h-11ZM716 500h11V${F}h-11Z`)}{p('#7f6345', 'M424 572H727v12H424ZM424 716H727v12H424Z')}
  {p('#b9b29c', 'M435 552H716v20H435Z')}{p('#5c7383', 'M500 540Q600 528 716 548v24H500Z')}{p('#6f8896', 'M500 540Q600 528 716 548v7Q600 538 500 550Z')}{p('#d8d4c2', 'M440 540h50q8 0 8 8v8H440Z')}
  {p('#b9b29c', 'M435 696H716v20H435Z')}{p('#8a5147', 'M520 684Q620 668 716 690v26H520Z')}{p('#d8d4c2', 'M440 684h54q8 0 8 8v8H440Z')}{p('#8a5147', 'M640 712q30 30 60 22l16-22Z')}
  {l('#7f6345', 6, `M688 500V${F}M688 600H716M688 640H716M688 680H716`)}
  {/* laundry and dinner */}
  {p('#75808a', `M352 ${F}q-6-26 20-28 6-20 28-10 26-8 26 16 20 4 14 22Z`)}{p('#8d3f3a', `M372 ${F}q0-16 24-16t26 16Z`)}
  {p('#b08c5c', `M748 ${F - 6}h82v6h-82Z`)}{p('#c8a673', `M748 ${F - 6}l10-46h80l-8 46Z`)}{p('#8d3f3a', `M782 ${F - 34}h24v14h-24Z`)}
</>;

/** The curtains have not been opened since 2021. There is a pyramid of cans and it has a plan. */
const Den = ({ top, right, open }: Props) => <>
  {open ? <>{p('#2b2d33', `M366 ${top - 10}H452Q430 460 446 640H366Z`)}{p('#1f2126', `M400 ${top - 10}h12q-8 330 0 650h-12Z`)}</> : <>
    {p('#33343b', `M366 ${top - 12}H${right - 250}Q${right - 270} 440 ${right - 246} 640H366Z`)}{p('#2b2c33', `M${right - 150} ${top - 12}H${right + 12}V640H${right - 156}Q${right - 140} 440 ${right - 150} ${top - 12}Z`)}
    {each(Array.from({ length: Math.floor((right - 640) / 52) + 1 }), (_, i) => p('#24252b', `M${392 + i * 52} ${top - 12}h13q-10 330 2 652h-14q-8-320-1-652Z`))}
  </>}
  {l('#4d4b48', 7, `M356 ${top - 14}H${right + 20}`)}
  {/* a poster of a girl and her robot */}
  {p('#5d5470', 'M48 392H164V530H48Z')}{p('#7d6f8e', 'M54 398H158V524H54Z')}{p('#3f4a58', 'M92 440h56v84H92ZM104 416h32v22h-32Z')}{p('#9fd0d0', 'M110 424h7v5h-7ZM123 424h7v5h-7Z')}{p('#c98a95', 'M62 462q18-26 34 0l4 62H60Z')}{p('#e0c3ae', 'M70 462h18v18H70Z')}{p('#c98a95', 'M66 464q12-14 26 0v-4q-12-18-26 0Z')}
  {p('#6e4650', 'M196 406 296 398 302 496 202 504Z')}{p('#b77b6c', 'M206 414 288 408 292 460 209 466Z')}{p('#2c2026', 'M230 456 248 420 270 454Z')}
  {/* a mattress on the floor */}
  {p('#6f7269', `M400 ${F - 34}H680q8 0 8 8V${F}H392v-26q0-8 8-8Z`)}{p('#575a52', `M392 ${F - 12}H688V${F}H392Z`)}{p('#4d5a63', `M470 ${F - 48}Q560 ${F - 76} 650 ${F - 44}L688 ${F - 30}V${F - 8}H480Z`)}{p('#60707a', `M470 ${F - 48}Q560 ${F - 76} 650 ${F - 44}l10 6Q560 ${F - 62} 474 ${F - 34}Z`)}{p('#8f9186', `M398 ${F - 52}h58q8 0 8 10v10H398Z`)}
  {each([[0, 0], [22, 0], [44, 0], [66, 0], [11, 1], [33, 1], [55, 1], [22, 2], [44, 2], [33, 3]] as const, ([x, r]) => <>{p((x + r) % 2 ? '#5f8f6e' : '#8b9196', `M${706 + x} ${F - r * 30}v-28h18v28Z`)}{p('#c6c9c4', `M${706 + x} ${F - r * 30 - 28}h18v4h-18Z`)}</>)}
  {each([318, 344], (x) => <>{p('#b9ae96', `M${x} ${F}l-4-24h24l-4 24Z`)}{p('#8d3f3a', `M${x - 3} ${F - 18}h22l-1 7h-20Z`)}{l('#8a6a45', 2.5, `M${x + 6} ${F - 24}l10-18`)}</>)}
</>;

/** Everything is gold, or was described as gold by the seller. */
const Flat = ({ top, right }: Props) => <>
  <g fill="none" strokeLinejoin="round"><path stroke="#a15bb0" strokeWidth="16" opacity=".22" d={`M366 640V${top - 8}H${right + 10}V640`} /><path stroke="#c792cf" strokeWidth="4" d={`M366 640V${top - 8}H${right + 10}V640`} /></g>
  {/* the only chart he ever framed */}
  {p('#a5873f', 'M44 394H214V508H44Z')}{p('#15181c', 'M52 402H206V500H52Z')}{each([[64, 470, 18], [80, 456, 24], [96, 462, 14], [112, 440, 30], [128, 432, 22], [144, 420, 30], [160, 412, 26], [176, 406, 30]] as const, ([x, y, h], i) => <>{p(i === 2 ? '#a5483f' : '#6c9c5c', `M${x} ${y}h9v${h}h-9Z`)}{l(i === 2 ? '#a5483f' : '#6c9c5c', 1.5, `M${x + 4.5} ${y - 7}V${y + h + 7}`)}</>)}
  {/* a column that holds up nothing, and a bull */}
  {p('#b7b2a4', `M424 ${F}v-10h72v10ZM434 ${F - 10}V640H486V${F - 10}ZM426 628h68v12h-68Z`)}{p('#8f8a7d', `M446 ${F - 10}V640h5V${F - 10}ZM460 ${F - 10}V640h5V${F - 10}ZM474 ${F - 10}V640h12V${F - 10}Z`)}
  {p('#b5944a', 'M424 628V600Q424 580 446 580L478 576Q486 562 500 566L516 580 508 594 496 594 492 628H482L478 604H444L436 628Z')}{l('#d9c48a', 4, 'M494 568Q490 552 502 548M506 570Q512 556 522 558')}{p('#8a6d30', 'M424 604Q414 610 416 622L410 624Q408 604 424 594Z')}
  {/* one leather chair, two dumbbells */}
  {p('#2a2528', `M560 ${F - 8}V676Q560 650 584 650H606V712H690V${F - 8}Z`)}{p('#3b3438', `M560 676Q560 650 584 650H606V712H690v12H594V664Q576 664 572 690V${F - 8}H560Z`)}{p('#b5944a', `M568 ${F - 8}h6v8h-6ZM678 ${F - 8}h6v8h-6Z`)}
  {each([716, 772], (x) => <>{p('#4a4f54', `M${x} ${F}v-24h9v24ZM${x + 31} ${F}v-24h9v24Z`)}{p('#7d8488', `M${x + 9} ${F - 15}h22v6h-22Z`)}</>)}
</>;

/** North light, a cold floor and one picture that is nearly finished. */
const Studio = ({ top, right }: Props) => <>
  <path fill="none" stroke="var(--frame)" strokeWidth="5" d={`${Array.from({ length: Math.ceil((right - 376) / 96) - 1 }, (_, i) => `M${472 + i * 96} ${top}V626`).join('')}M376 ${top + 170}H${right}M376 ${top + 340 < 610 ? top + 340 : 540}H${right}`} />
  {l('#8c8674', 2, 'M20 398Q180 424 372 392')}{each([[44, 404, '#c2b48e', '#8d5a44'], [118, 412, '#a9b7ae', '#4d6a70'], [192, 412, '#cfc6ae', '#9a7838'], [266, 408, '#b79a90', '#5b4757']] as const, ([x, y, a, b], i) => <g transform={`rotate(${[-2, 1, -1, 2][i]} ${x} ${y})`}>{p(a, `M${x} ${y}h54v72h-54Z`)}{i % 2 ? <circle cx={x + 27} cy={y + 32} r="15" fill={b} /> : p(b, `M${x + 8} ${y + 60}l18-40 20 40Z`)}{p('#6a5138', `M${x + 24} ${y - 6}h6v13h-6Z`)}</g>)}
  {/* the easel */}
  {l('#7f6345', 7, `M470 ${F}L520 520L570 ${F}M520 520V${F - 40}`)}{p('#7f6345', 'M462 706H580v9H462Z')}{p('#d9d3c0', 'M464 560H576V706H464Z')}{p('#5d7f84', 'M472 568H568V640H472Z')}{p('#b98350', 'M472 640Q510 612 568 636V698H472Z')}<circle cx="544" cy="594" r="12" fill="#d6b45e" />{p('#5b4757', 'M490 698q0-40 14-40t14 40Z')}
  {/* canvases with their backs turned */}
  {p('#a59a80', `M640 ${F}L656 640H740L728 ${F}Z`)}{l('#7f6345', 5, `M646 ${F - 4}L661 645H734L723 ${F - 4}M684 ${F - 4}L697 645`)}{p('#8d5a44', `M744 ${F}L756 676H820L810 ${F}Z`)}{p('#c2b48e', `M754 ${F - 14}L763 690H806L799 ${F - 14}Z`)}
  {p('#8b9196', `M604 ${F}v-26h22v26Z`)}{l('#7f6345', 3, `M609 ${F - 26}l-7-28M614 ${F - 26}l1-34M620 ${F - 26}l8-26`)}
  {each([[380, '#8d5a44', 16], [420, '#5d7f84', 11], [598, '#d6b45e', 13], [330, '#5b4757', 9]] as const, ([x, c, r]) => <ellipse cx={x} cy={F + 1} rx={r} ry={r * 0.28} fill={c} />)}
</>;

const HOMES: Record<Who, (x: Props) => React.ReactNode> = { white_collar: Office, student: Dorm, neet: Den, bro: Flat, artist: Studio };
export const Home = (x: Props) => <>{HOMES[x.who](x)}</>;
