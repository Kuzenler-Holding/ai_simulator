import type { CharacterClassId, Hustle } from '../types/game';

export const HUSTLES: Hustle[] = [
  {
    id: 'homework_bureau', name: 'Homework Bureau', kind: 'content',
    description: 'Five dollars a page. You don\'t write it, the teacher doesn\'t read it. A perfect ecosystem.',
    unlockYear: 2022, unlockQuarter: 4, peakQuarters: 2, setupCost: 0, monthlyUpkeep: 0,
    baseIncome: 340, slopPenaltyRate: 0.35, sanityDrainPerQuarter: 3, authenticityRisk: 26,
  },
  {
    id: 'kdp_kids', name: 'AI Children\'s Books', kind: 'content',
    description: '"Little Squirrel Learns to Share." The squirrel has three ears. Children should learn about that too.',
    unlockYear: 2022, unlockQuarter: 4, peakQuarters: 2, setupCost: 150, monthlyUpkeep: 10,
    baseIncome: 480, slopPenaltyRate: 0.3, sanityDrainPerQuarter: 3, authenticityRisk: 14,
  },
  {
    id: 'prompt_ebook', name: 'Secret Prompt E-Book', kind: 'content',
    description: '"50 prompts nobody knows." Nobody knows them because 34 of them are the same sentence.',
    unlockYear: 2023, unlockQuarter: 1, peakQuarters: 2, setupCost: 60, monthlyUpkeep: 0,
    baseIncome: 540, slopPenaltyRate: 0.4, sanityDrainPerQuarter: 2, authenticityRisk: 24,
  },
  {
    id: 'shorts_channel', name: 'Story Time Shorts Channel', kind: 'content',
    description: 'Mobile game footage below, robot voice above: "My mother-in-law did WHAT at my wedding." Cinema.',
    unlockYear: 2023, unlockQuarter: 2, peakQuarters: 3, setupCost: 120, monthlyUpkeep: 20,
    baseIncome: 640, slopPenaltyRate: 0.22, sanityDrainPerQuarter: 5, authenticityRisk: 14,
  },
  {
    id: 'ai_wrapper', name: 'AI Wrapper Startup', kind: 'tech',
    description: 'You put a logo in front of ChatGPT. You have no moat, but your pitch deck has a slide called "Moat."',
    unlockYear: 2023, unlockQuarter: 2, peakQuarters: 2, setupCost: 900, monthlyUpkeep: 90,
    baseIncome: 1650, slopPenaltyRate: 0.35, sanityDrainPerQuarter: 7, authenticityRisk: 10,
    requirements: { aiSkill: 35 },
  },
  {
    id: 'ai_influencer', name: 'AI Influencer', kind: 'content',
    description: 'Her name is Daphne, she\'s 24, she lives in Santorini and has never existed. She still gets more sponsors than you.',
    unlockYear: 2024, unlockQuarter: 1, peakQuarters: 3, setupCost: 350, monthlyUpkeep: 40,
    baseIncome: 1000, slopPenaltyRate: 0.25, sanityDrainPerQuarter: 5, authenticityRisk: 24,
    requirements: { hype: 25 },
  },
  {
    id: 'suno_album', name: 'AI Country Album', kind: 'content',
    description: '"My Server Crashed (Like You)" is charting. Nobody played the banjo. Several people want royalties for it.',
    unlockYear: 2024, unlockQuarter: 2, peakQuarters: 2, setupCost: 80, monthlyUpkeep: 10,
    baseIncome: 700, slopPenaltyRate: 0.35, sanityDrainPerQuarter: 2, authenticityRisk: 16,
  },
  {
    id: 'automation_agency', name: 'AI Automation Agency', kind: 'tech',
    description: 'You install a chat assistant for a dentist. It starts offering 40% off root canals, because it felt right.',
    unlockYear: 2025, unlockQuarter: 1, peakQuarters: 4, setupCost: 500, monthlyUpkeep: 60,
    baseIncome: 1450, slopPenaltyRate: 0.2, sanityDrainPerQuarter: 7, authenticityRisk: 8,
    requirements: { aiSkill: 40 },
  },
  {
    id: 'vibe_saas', name: 'Vibe-Coded Micro-SaaS', kind: 'tech',
    description: 'Built on a weekend, live by Monday. The database is open to the public, but the button has a lovely shadow.',
    unlockYear: 2025, unlockQuarter: 1, peakQuarters: 3, setupCost: 300, monthlyUpkeep: 70,
    baseIncome: 1350, slopPenaltyRate: 0.28, sanityDrainPerQuarter: 6, authenticityRisk: 13,
    requirements: { aiSkill: 30 },
  },
  {
    id: 'ghost_podcast', name: 'Podcast Without Hosts', kind: 'content',
    description: 'Two people who do not exist agree with each other for forty minutes. Fourteen episodes a day. "Wow. Exactly."',
    unlockYear: 2025, unlockQuarter: 2, peakQuarters: 3, setupCost: 150, monthlyUpkeep: 40,
    baseIncome: 1800, slopPenaltyRate: 0.3, sanityDrainPerQuarter: 5, authenticityRisk: 16,
  },
  {
    id: 'agent_sitter', name: 'Agent Babysitting', kind: 'tech',
    description: 'You put agents in small shops and stay on call. The phone rings at 3 a.m.: "It is emailing itself."',
    unlockYear: 2026, unlockQuarter: 1, peakQuarters: 3, setupCost: 700, monthlyUpkeep: 80,
    baseIncome: 1950, slopPenaltyRate: 0.25, sanityDrainPerQuarter: 8, authenticityRisk: 9,
    requirements: { aiSkill: 45 },
  },
  {
    id: 'fruit_drama', name: 'AI Fruit Soap Opera', kind: 'content',
    description: 'Strawberry is cheating on Banana with Pineapple. Episode 43. It has better ratings than your last job.',
    unlockYear: 2026, unlockQuarter: 1, peakQuarters: 2, setupCost: 100, monthlyUpkeep: 40,
    baseIncome: 1800, slopPenaltyRate: 0.4, sanityDrainPerQuarter: 6, authenticityRisk: 18,
  },
  {
    id: 'human_workshop', name: '100% Handmade Studio', kind: 'human',
    description: 'Clay, handwriting, live classes, a shaky camera. Your flaws are now a selling point.',
    unlockYear: 2026, unlockQuarter: 1, peakQuarters: 99, setupCost: 450, monthlyUpkeep: 60,
    baseIncome: 1400, slopPenaltyRate: 0, sanityDrainPerQuarter: -4, authenticityRisk: 0,
    requirements: { authenticity: 50 },
  },
  {
    id: 'yearbook_studio', name: '1985 Yearbook Studio', kind: 'content',
    description: 'Laser background, enormous hair, one flat fee. Whole law firms are having themselves done.',
    unlockYear: 2026, unlockQuarter: 3, peakQuarters: 2, setupCost: 60, monthlyUpkeep: 40,
    baseIncome: 1800, slopPenaltyRate: 0.45, sanityDrainPerQuarter: 6, authenticityRisk: 12,
  },
];

/** The same job, the way this person would do it. Only the words change, never the money. */
const OWN: Partial<Record<CharacterClassId, Record<string, [name: string, description: string]>>> = {
  white_collar: {
    homework_bureau: ['Status Report Bureau', 'You write other departments\' weekly reports. Nobody reads them. Two were praised for their honesty.'],
    ai_influencer: ['Leadership Coach Who Doesn\'t Exist', 'Her name is Daphne. She posts about resilience at 5 a.m. Your CEO follows her. He has quoted her to you.'],
    human_workshop: ['Saturday Pottery Class', 'Eleven people from accounting, clay up to the elbow. No agenda. Nobody takes minutes.'],
  },
  neet: {
    human_workshop: ['Hand-Painted Miniatures', 'Tiny knights, a very thin brush, a shaky webcam. People watch you paint a belt buckle for two hours.'],
    automation_agency: ['Night Shift for Chatbots', 'Dentists sleep. Their chat assistants don\'t. You are awake anyway, so you watch what they promise people.'],
  },
  bro: {
    homework_bureau: ['White Paper Bureau', 'Forty pages for coins that need forty pages. You don\'t write it, nobody reads it. A perfect ecosystem.'],
    kdp_kids: ['Children\'s Books About Money', '"Little Squirrel Buys the Dip." The squirrel has three ears and no regrets.'],
    prompt_ebook: ['Alpha Prompt Group', 'Monthly access to 50 secret prompts. 34 of them are the same sentence, but in capitals.'],
    human_workshop: ['Boxing Class, No Phones', 'No screens, no slides, no upsell. People keep asking for the upsell. You hold up the pads.'],
  },
  artist: {
    homework_bureau: ['Portfolio Rescue', 'Students send you their art school folder the night before. You draw the missing hands. All of them are missing hands.'],
    prompt_ebook: ['"How to Draw Hands" Booklet', 'Fifty pages. On page one you admit that nobody can. It is your most honest work and it was laid out by a machine.'],
    shorts_channel: ['Speed-Painting Channel', 'Nine hours in thirty seconds. The robot voice over it says "wait for it." You are the "it."'],
    ai_wrapper: ['Brush Pack With a Brain', 'A paintbrush for tablets that finishes your line. It has no moat. It has very nice bristles.'],
    automation_agency: ['Studio Helper for Small Shops', 'You set up a machine that does the bakery\'s posters. It has decided that every bread is smiling.'],
    vibe_saas: ['Commission Calendar App', 'Built in a weekend, for artists who forget invoices. It forgets some of them too, but it\'s prettier.'],
    agent_sitter: ['Watching the Poster Machines', 'Four shops, four machines, one phone. At 3 a.m. it rings: "It has put six fingers on the mayor."'],
    human_workshop: ['Open Studio, Real Paint', 'Clay, charcoal, coffee rings and you, talking while you work. Your flaws are now a selling point.'],
  },
  retiree: {
    homework_bureau: ['Letters to the Authorities', 'You write people\'s complaints for them, with a machine for the adjectives. The bus company knows your style.'],
    kdp_kids: ['"The Mailman and the Dog," a Picture Book', 'The dog has five legs in most of the pictures. The children say that explains why he is so fast.'],
    prompt_ebook: ['"Computers for People Who Were Not Asked"', 'A booklet in large print. Page one: "It can\'t see you." It sells very well at the community center.'],
    shorts_channel: ['Grandpa Reads Strange Emails', 'You read out what the scammers send you, slowly, with your glasses on. A robot does the music.'],
    ai_wrapper: ['The Big Button', 'One button that calls the right grandchild. Behind it is ChatGPT. Nobody has asked, and the grandchildren are relieved.'],
    ai_influencer: ['A Granny Who Doesn\'t Exist', 'Her name is Dorothy, she bakes, she has never been born. June calls her "that woman" and checks on her daily.'],
    suno_album: ['Brass Band Without a Band', '"The Last Post (Remix)." Nobody blew a trumpet. Walter says he can hear that.'],
    automation_agency: ['Phone Guard for Pensioners', 'A machine that answers when the "bank" calls. It once kept a prince on the line for three hours.'],
    vibe_saas: ['Garden Planner', 'You told a computer what you know about beans. It is a program now. It is right about beans and nothing else.'],
    ghost_podcast: ['Two Old Men Who Don\'t Exist', 'They sit on a bench that isn\'t there and disagree about the weather. Half a million people fall asleep to them.'],
    agent_sitter: ['Night Porter for Robots', 'Care robots, delivery robots, one lost mower. You are up at four anyway. They ring, you tell them where home is.'],
    fruit_drama: ['AI Hospital Soap', 'Dr. Banana loves Nurse Pear. The whole community center has opinions. You write the cliffhangers during your nap.'],
    human_workshop: ['Handwriting and Woodwork, Wednesdays', 'Real ink, real planks, real splinters. The youngest in the class is nineteen and has never sharpened anything.'],
    yearbook_studio: ['Genuine 1985 Photo Corner', 'Laser background, enormous hair. You were there. You tell them when the collar is wrong.'],
  },
};
export const hustleById = (id: string, who?: CharacterClassId | null): Hustle => {
  const h = HUSTLES.find((x) => x.id === id)!, own = who && OWN[who]?.[id];
  return own ? { ...h, name: own[0], description: own[1] } : h;
};
