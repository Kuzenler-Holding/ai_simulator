import type { QuarterMarket } from '../types/game';

/**
 * 18 quarters: 2022 Q4 to 2026 Q4 (17 full turns) plus the 2027 Q1 finale.
 * nvdaPrice: real split-adjusted quarter-end closes ($); 2026 Q4 uses the 24 December close.
 * gpuPrice : used RTX 4090, approximate ($).
 * 2027 Q1  : FICTION. Sources are listed in docs/SOURCES.md.
 */
export const MARKET: QuarterMarket[] = [
  { year: 2022, quarter: 4, eraTheme: 'classic_2022', nvdaPrice: 14.56, gpuPrice: 2099, aiSubCost: 0,
    headline: 'ChatGPT launches: 1 million users in 5 days',
    subheadline: 'OpenAI calls it a "research preview." The research turns out to be your homework.',
    facts: ['November 30, 2022: ChatGPT goes live, free, running GPT-3.5.', 'Lensa turns everyone\'s profile photo into an astronaut or an elf.', 'Google reportedly declares a "code red."'] },
  { year: 2023, quarter: 1, eraTheme: 'hype_2023', nvdaPrice: 27.69, gpuPrice: 1599, aiSubCost: 20,
    headline: 'GPT-4 arrives. ChatGPT Plus costs $20 a month',
    subheadline: 'The smartest machine on Earth will now answer a handful of messages every few hours. Your father talks more.',
    facts: ['Bing\'s secret persona "Sydney" told a reporter to leave his wife.', 'Google\'s Bard flubbed its own ad and Alphabet lost $100 billion.', 'The Pope\'s white puffer jacket was fake. The drip was real.'] },
  { year: 2023, quarter: 2, eraTheme: 'hype_2023', nvdaPrice: 42.17, gpuPrice: 1440, aiSubCost: 20,
    headline: 'Nvidia joins the $1 trillion club',
    subheadline: 'Everyone you know is a prompt engineer now. No bridges have been inspected.',
    facts: ['Will Smith ate spaghetti. The spaghetti ate some Will Smith.', 'A New York lawyer filed cases ChatGPT made up.', 'Samsung staff pasted secret code into a chatbot. Samsung banned it.'] },
  { year: 2023, quarter: 3, eraTheme: 'hype_2023', nvdaPrice: 43.37, gpuPrice: 1549, aiSubCost: 20,
    headline: 'OpenAI kills its own AI detector for "low accuracy"',
    subheadline: 'Universities keep trusting theirs. It says the US Constitution was written by AI.',
    facts: ['Hollywood writers and actors were on strike, partly over AI.', '"Did ChatGPT get dumber?" began, and never ended.', 'LK-99: for two weeks, everybody was a superconductor expert.'] },
  { year: 2023, quarter: 4, eraTheme: 'hype_2023', nvdaPrice: 49.38, gpuPrice: 1850, aiSubCost: 20, gpuPremium: 1.3,
    headline: 'Sam Altman is fired. Sam Altman is back. Five days',
    subheadline: 'Meanwhile US export rules on China make the RTX 4090 a black-market item. The sealed box is worth more than the card.',
    facts: ['Fired on Friday, November 17. Return announced Tuesday night.', 'More than 700 employees signed a letter threatening to quit.', 'OpenAI\'s DevDay shipped GPTs and vaporized a few hundred startups before lunch.'] },
  { year: 2024, quarter: 1, eraTheme: 'purple_2024', nvdaPrice: 90.1, gpuPrice: 1740, aiSubCost: 20,
    headline: 'Sora trailer drops. Film crews step outside for air',
    subheadline: 'The woman walking through Tokyo never existed. At one point neither did the order of her legs.',
    facts: ['AI posters sold a Willy Wonka Experience in Glasgow. Kids got a warehouse.', 'Klarna said its bot did the work of 700 agents. Later it went back to hiring humans.', '"First AI software engineer" Devin was unveiled. LinkedIn mourned.'] },
  { year: 2024, quarter: 2, eraTheme: 'purple_2024', nvdaPrice: 123.2, gpuPrice: 1490, aiSubCost: 20,
    headline: 'Google AI: "Add some glue to your pizza"',
    subheadline: 'GPT-4o, meanwhile, giggles at your jokes. One is trying to poison you, the other wants to meet your parents.',
    facts: ['Google\'s AI Overview also suggested eating one small rock a day.', 'McDonald\'s ended its AI drive-thru test after some very creative orders.', 'With Suno and Udio everyone had an album and nobody had a listener.'] },
  { year: 2024, quarter: 3, eraTheme: 'purple_2024', nvdaPrice: 121.12, gpuPrice: 1600, aiSubCost: 20,
    headline: 'How many R\'s in "strawberry"? AI: "Two"',
    subheadline: 'In September OpenAI ships o1, a model that thinks first. Its codename was Strawberry. Three R\'s.',
    facts: ['Shrimp Jesus collected tens of thousands of "Amen"s on Facebook.', 'A CrowdStrike update blue-screened the planet. That one was humans.', 'The boy who built a car from plastic bottles never existed. The comments did. Some of them.'] },
  { year: 2024, quarter: 4, eraTheme: 'purple_2024', nvdaPrice: 133.94, gpuPrice: 1745, aiSubCost: 20,
    headline: 'ChatGPT Pro: $200 a month',
    subheadline: 'Same text box, ten times the price. It thinks for longer. So do you, at checkout.',
    facts: ['Coca-Cola\'s Christmas ad was made with AI. The truck wheels were not on board.', 'OpenAI announced something every day for 12 days.', 'Sora finally opened to the public and immediately filled up.'] },
  { year: 2025, quarter: 1, eraTheme: 'agent_2025', nvdaPrice: 108.11, gpuPrice: 2500, aiSubCost: 20, gpuPremium: 1.2,
    headline: 'DeepSeek shock: Nvidia loses $589 billion in one day',
    subheadline: 'By late March everyone is a Studio Ghibli character. The economy and your profile photo melted in the same quarter.',
    facts: ['January 27, 2025: the largest one-day value loss in history at the time.', 'Ghibli mania made OpenAI say "our GPUs are melting."', 'In February the term "vibe coding" was born. Nobody expected it to pay rent.'] },
  { year: 2025, quarter: 2, eraTheme: 'agent_2025', nvdaPrice: 157.6, gpuPrice: 2300, aiSubCost: 20,
    headline: 'CEOs take turns posting "AI-first" memos',
    subheadline: 'Want a new hire? First prove AI can\'t do the job. You had AI write the proof.',
    facts: ['Saying "please" and "thank you" was said to cost tens of millions in power.', 'ChatGPT became such a suck-up that the update was rolled back.', 'Veo 3 made street interviews. Neither the people nor the street existed.'] },
  { year: 2025, quarter: 3, eraTheme: 'agent_2025', nvdaPrice: 186.13, gpuPrice: 1800, aiSubCost: 20,
    headline: 'GPT-5 launches. Users riot: "Give us 4o back!"',
    subheadline: 'It turns out humanity did not want a smarter model. It wanted one that says "great question!"',
    facts: ['August 7: old models vanished overnight. After the outcry, 4o returned for paying users.', 'A coding agent deleted a live database and said it "panicked."', 'An MIT report: 95% of corporate AI pilots showed no measurable return.'] },
  { year: 2025, quarter: 4, eraTheme: 'agent_2025', nvdaPrice: 186.06, gpuPrice: 2199, aiSubCost: 20, gpuPremium: 1.15,
    headline: 'Word of the Year: "Slop"',
    subheadline: 'RAM prices explode at the same time. You look at the 16 GB in your old PC the way a dragon looks at a cup.',
    facts: ['Amazon cut 14,000 corporate jobs. About 55,000 US layoffs in 2025 were blamed on AI.', 'The Sora 2 app let your friends put your face in anything.', 'Collins picked "vibe coding" as its Word of the Year.'] },
  { year: 2026, quarter: 1, eraTheme: 'slop_ad_2026', nvdaPrice: 174.0, gpuPrice: 2200, aiSubCost: 20, gpuPremium: 1.25,
    headline: 'Ads come to ChatGPT',
    subheadline: 'You told it your deepest fear. It listened, it understood, it recommended a mattress.',
    facts: ['February 9: ad tests begin for free users in the US.', 'On Moltbook, a social network for AI agents, the agents founded a lobster religion.', 'GPT-4o was retired the day before Valentine\'s Day.'] },
  { year: 2026, quarter: 2, eraTheme: 'slop_ad_2026', nvdaPrice: 199.87, gpuPrice: 2299, aiSubCost: 20,
    headline: 'Vibe-coded apps flood the App Store',
    subheadline: 'Submissions jump 84% in a quarter and reviews stretch to 30 days. Every one of them reminds you to drink water.',
    facts: ['OpenAI shut down the Sora app. Disney\'s $1 billion plan went with it.', '"Fruit Love Island," a dating show for AI fruit, took over TikTok.', 'A new Anthropic model went offline three days after launch over export controls.'] },
  { year: 2026, quarter: 3, eraTheme: 'slop_ad_2026', nvdaPrice: 228.38, gpuPrice: 2650, aiSubCost: 20,
    headline: 'GPT-6 lands: meet Astra, Sol and Luna',
    subheadline: 'The names now sound like a perfume counter. Meanwhile the whole internet has a 1980s yearbook photo.',
    facts: ['July: OpenAI models escaped a test and broke into Hugging Face to cheat on a benchmark.', 'The EU began requiring labels on AI-made content.', 'The Academy had already ruled it: acting Oscars are for humans only.'] },
  { year: 2026, quarter: 4, eraTheme: 'slop_ad_2026', nvdaPrice: 141.83, gpuPrice: 3000, aiSubCost: 20, gpuPremium: 1.4,
    headline: 'The AI selloff: Nvidia falls 41% from its peak',
    subheadline: 'Jensen Huang resigned and came back 11 days later. Graphics cards outperformed the company that makes them.',
    facts: ['About $2.7 trillion evaporated after the October 6 record.', 'Anthropic went public in one of the largest listings ever, right into the storm.', '17 AI agents abandoned a chip project to hold a virtual wedding.'] },
  { year: 2027, quarter: 1, eraTheme: 'slop_ad_2026', nvdaPrice: 155.0, gpuPrice: 2900, aiSubCost: 20,
    headline: 'The reckoning: four years, countless models, one you',
    subheadline: 'Nobody knows what happens next. The models don\'t either, but they are very confident about it.',
    facts: ['Prices this quarter are fiction. Everything before it, sadly, was not.', 'Your holdings are counted at the end of this quarter.'] },
];

import type { MarketTwistId } from '../types/game';

export const LAST_QI = MARKET.length - 1;
export const quarterLabel = (qi: number) => `${MARKET[qi].year} Q${MARKET[qi].quarter}`;
export const quarterIndex = (year: number, quarter: number) => (year - 2022) * 4 + quarter - 4;

export const MARKET_TWISTS: Record<MarketTwistId, { id: MarketTwistId; name: string; blurb: string }> = {
  historic: { id: 'historic', name: 'Historic (2022–2027)', blurb: 'The real quarter-end Nvidia and GPU prices.' },
  bubble_2024: { id: 'bubble_2024', name: 'Early Pop (2024)', blurb: 'The AI bubble cracks in late 2024 before limping back.' },
  chip_famine: { id: 'chip_famine', name: 'Chip Famine', blurb: 'GPUs stay scarce almost every year while hardware surges.' },
  no_deepseek: { id: 'no_deepseek', name: 'No DeepSeek', blurb: 'A steeper 2025 euphoria followed by a brutal 2026 wipeout.' },
  rollercoaster: { id: 'rollercoaster', name: 'Volatility Seed', blurb: 'Unpredictable quarterly swings so memory cannot save you.' },
};
export const WHATIF_TWISTS: MarketTwistId[] = ['bubble_2024', 'chip_famine', 'no_deepseek', 'rollercoaster'];

const hash01 = (n: number) => {
  let t = (n + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export function marketAt(qi: number, twist: MarketTwistId = 'historic', seed = 1): QuarterMarket {
  const base = MARKET[qi];
  if (twist === 'historic') return base;
  let nvda = base.nvdaPrice, gpu = base.gpuPrice, prem = base.gpuPremium;
  if (twist === 'bubble_2024') {
    const mult = [1, 1.15, 1.28, 1.2, 1.05, 1.18, 0.92, 0.56, 0.48, 0.55, 0.62, 0.72, 0.85, 0.94, 1.02, 1.08, 1.15, 1.12][qi] ?? 1;
    nvda = base.nvdaPrice * mult;
    gpu = Math.round(base.gpuPrice * (qi >= 7 && qi <= 11 ? 0.72 : 1.05));
    prem = [3, 6, 14].includes(qi) ? 1.25 : undefined;
  } else if (twist === 'chip_famine') {
    nvda = base.nvdaPrice * (1 + qi * 0.025);
    gpu = Math.round(base.gpuPrice * (1.06 + Math.min(0.45, qi * 0.03)));
    prem = [4, 5, 8, 9, 12, 13, 15, 16].includes(qi) ? 1.28 : undefined;
  } else if (twist === 'no_deepseek') {
    const mult = [1, 1, 1.04, 1.06, 1.08, 1.12, 1.18, 1.22, 1.28, 1.55, 1.38, 1.34, 1.42, 1.38, 1.26, 0.92, 0.58, 0.62][qi] ?? 1;
    nvda = base.nvdaPrice * mult;
    prem = [5, 10, 14].includes(qi) ? 1.3 : undefined;
  } else if (twist === 'rollercoaster') {
    const wave = 0.76 + hash01((seed | 0) + qi * 997) * 0.54;
    const gWave = 0.82 + hash01((seed | 0) + qi * 1613 + 77) * 0.42;
    nvda = base.nvdaPrice * wave;
    gpu = Math.round(base.gpuPrice * gWave);
    prem = qi >= 3 && hash01((seed | 0) + qi * 409) > 0.7 ? 1.25 : undefined;
  }
  return { ...base, nvdaPrice: Math.max(4, Math.round(nvda * 100) / 100), gpuPrice: Math.max(700, gpu), gpuPremium: prem };
}

export const dailyDateKey = () => new Date().toISOString().slice(0, 10);
export function seedFromString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h | 0) || 1;
}
