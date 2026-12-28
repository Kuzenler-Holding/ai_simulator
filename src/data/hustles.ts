import type { Hustle } from '../types/game';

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

export const hustleById = (id: string) => HUSTLES.find((h) => h.id === id)!;
