import type { CharacterClass, CharacterClassId } from '../types/game';

export const CLASSES: CharacterClass[] = [
  {
    id: 'white_collar', name: 'White Collar', nick: 'Corporate Survivor',
    pitch: 'Salary, dental, forty tabs of dashboards. One problem: your boss just listened to an AI podcast on a long drive.',
    strengths: ['A real salary, every quarter', 'A network that owes you favors'],
    risks: ['Optimization Radar hits 100, you get "synced"', 'Meetings leave you only 3 time a quarter'],
    difficulty: 'Easy',
    start: { cash: 2400, sanity: 70, authenticity: 65, aiSkill: 15, hype: 20 }, salary: 2700, expenses: 2350, time: 3,
  },
  {
    id: 'student', name: 'Student', nick: 'Eternal Junior',
    pitch: 'The greatest cheating machine in history shipped during finals week. In 2024 you graduate and it applies for the same job.',
    strengths: ['You learn new models faster than anyone', 'Family money until graduation'],
    risks: ['You graduate in 2024 Q2 and the money stops', 'Professors wake up. Detectors never do'],
    difficulty: 'Medium',
    start: { cash: 750, sanity: 75, authenticity: 60, aiSkill: 25, hype: 15 }, salary: 620, expenses: 520, time: 4,
  },
  {
    id: 'neet', name: 'Basement Dweller', nick: 'Night Owl',
    pitch: 'No job, no boss, no mornings. Your room is nine feet wide but the whole internet fits in it. Mom does not knock.',
    strengths: ['5 time a quarter, the most of anyone', 'You smell trends before they have names'],
    risks: ['Zero salary, almost no cash', '3 quarters without income and Dad calls a meeting'],
    difficulty: 'Hard',
    start: { cash: 700, sanity: 65, authenticity: 55, aiSkill: 20, hype: 25 }, salary: 0, expenses: 260, time: 5,
  },
  {
    id: 'bro', name: 'Crypto Bro', nick: 'Early to Everything',
    pitch: 'Three weeks ago you were a genius. Then the exchange "paused." You still have the vest, the followers and a loan.',
    strengths: ['Followers pay you, as long as they look at you', 'You start louder than anyone'],
    risks: ['You start $1,500 in debt', 'When hype goes, so does the rent'],
    difficulty: 'Medium',
    start: { cash: 1500, sanity: 65, authenticity: 35, aiSkill: 20, hype: 60 }, salary: 1, expenses: 520, time: 4,
  },
  {
    id: 'artist', name: 'Starving Artist', nick: 'Paid in Exposure',
    pitch: 'You draw for a living, more or less. This summer a machine learned how to draw. It seems to have learned from you.',
    strengths: ['People believe you made it yourself', 'Commissions, while they last'],
    risks: ['Commissions shrink every single quarter', 'You and computers are not on speaking terms'],
    difficulty: 'Hard',
    start: { cash: 900, sanity: 70, authenticity: 80, aiSkill: 8, hype: 25 }, salary: 1, expenses: 590, time: 4,
  },
  {
    id: 'retiree', name: 'Retiree', nick: 'Reply to All',
    pitch: 'Forty years at the post office, a small pension and a computer your granddaughter was going to throw away. Everybody who calls says they are your bank.',
    strengths: ['A pension, every quarter, whatever happens', 'People open the door for you'],
    risks: ['Every scam on earth has your number', 'New software takes you twice as long'],
    difficulty: 'Medium',
    start: { cash: 1300, sanity: 72, authenticity: 82, aiSkill: 4, hype: 8 }, salary: 1050, expenses: 900, time: 4,
  },
];

export const classById = (id: CharacterClassId) => CLASSES.find((c) => c.id === id)!;
