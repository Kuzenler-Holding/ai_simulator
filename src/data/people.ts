import type { RouteId } from '../types/game';
import type { CastId } from './cast';

const R: Record<string, RouteId> = { B: 'builder', G: 'hustler', H: 'human', T: 'trader', O: 'offline' };
const r = (keys: string): RouteId[] => [...keys].map((k) => R[k]);
const v = (likes: string, dislikes = '') => ({ likes: r(likes), dislikes: r(dislikes) });

/** What each of them respects. An answer on a liked route earns trust with the person on the card, a disliked one costs it. */
export const LIKES: Record<CastId, { likes: RouteId[]; dislikes: RouteId[] }> = {
  boss: v('BG', 'O'), trent: v('BG', 'OH'), director: v('BH', 'O'), raj: v('BH', 'G'),
  dad: v('HOT', 'G'), mom: v('HO', 'G'), granny: v('HO', 'GT'), uncle: v('TO', 'H'),
  kid: v('BH', 'O'), professor: v('H', 'G'), friend: v('BH', 'GT'), rosa: v('HO', 'G'),
  barber: v('HT', 'G'), suit: v('T', 'O'), stranger: v('H', 'G'), guru: v('GT', 'HO'),
  client: v('BH', 'G'), cat: v('OH'), model: v('BG', 'O'), agent: v('B', 'O'),
};

export interface Voice {
  /** Under their name once they trust you */
  warm: string;
  /** Under their name once you burned them */
  cold: string;
  /** Spoken, on the worst night of the run. Works whether it was money or nerves that ran out */
  rescue: string;
  /** Spoken by the fire, on the last night */
  lastNight: string;
}

export const VOICES: Record<CastId, Voice> = {
  boss: {
    warm: 'remembers your name most weeks', cold: 'calls you "the previous solution"',
    rescue: 'I\'ve cleared my calendar. It was empty, but I\'d like you to know that I cleared it.',
    lastNight: 'I came up here to say something visionary. Is there a blanket?',
  },
  trent: {
    warm: 'reposts you without being asked', cold: 'has muted you, and posted about it',
    rescue: 'I came on the bus and I haven\'t posted about it. That\'s all I\'ve got, so sit down.',
    lastNight: 'I was never 10x. I was about 1.2. Pass the marshmallows.',
  },
  director: {
    warm: 'saves you the chair with arms', cold: 'spells your name with a question mark',
    rescue: 'I\'ve put this in the books as a fire drill. You have until morning, and there are sandwiches.',
    lastNight: 'Nobody up here has a title. I checked twice. It\'s very restful.',
  },
  raj: {
    warm: 'minimizes windows for you', cold: 'logs everything, including you',
    rescue: 'Have you tried turning it all off? I mean you. Lie down, I\'ve got the rest.',
    lastNight: 'I backed up the whole four years. You\'re in most of it.',
  },
  dad: {
    warm: 'has your school photo in his wallet', cold: 'hands the phone to your mother',
    rescue: 'It\'s taken care of. Your mother doesn\'t know, and she packed you a sandwich.',
    lastNight: 'Who stacked this? No. Give me the stick. This is how fires go out.',
  },
  mom: {
    warm: 'has ironed something for you, just in case', cold: 'says "fine" and shuts the cupboard',
    rescue: 'I\'m not going to ask. I brought a lasagna, and there\'s an envelope under the lasagna.',
    lastNight: 'You\'re thin. You\'re all thin. I made enough for two roofs.',
  },
  granny: {
    warm: 'leaves her door on the latch', cold: 'says good morning, very politely',
    rescue: 'Move over. I\'ve brought the cookie tin, and for once there\'s something useful in it.',
    lastNight: 'I wore a green dress to a fire like this once. 1961.',
  },
  uncle: {
    warm: 'tells people you\'re "in computers"', cold: 'tells people you\'re "between things"',
    rescue: 'I was in the neighborhood. I don\'t live anywhere near here, so leave that alone.',
    lastNight: 'In 2022 I said it was a fad. I\'d like to keep saying it.',
  },
  kid: {
    warm: 'has put you in her homework', cold: 'crosses the street, looks both ways first',
    rescue: 'My mom\'s in the hall. I brought all my savings, and you can hold the hamster for ten minutes.',
    lastNight: 'You said it used to be quiet. Is this what you meant?',
  },
  professor: {
    warm: 'grades you in pencil now', cold: 'still has your file open',
    rescue: 'You\'re getting an extension. I don\'t give extensions, so I\'d appreciate it if you slept.',
    lastNight: 'I was right about you. I\'d like that on record, without a source.',
  },
  friend: {
    warm: 'picks up on the first ring', cold: 'answers with a thumbs up',
    rescue: 'Don\'t talk, eat. I\'ve dealt with tomorrow, and you can have it back when you\'re done.',
    lastNight: 'Same roof. We had better knees and worse snacks.',
  },
  rosa: {
    warm: 'puts your plate aside before the rush', cold: 'charges you for the bread',
    rescue: 'Soup first. I\'ve seen the rest of it, and the rest of it can wait for soup.',
    lastNight: 'I brought the big pot. Nobody leaves until I can see the bottom.',
  },
  barber: {
    warm: 'starts cutting before you say how', cold: 'talks only about the weather',
    rescue: 'I closed early. You sit, I cut, it\'s handled, and neither of us mentions it.',
    lastNight: 'Four years of everybody\'s secrets. All I\'ll say is, you need a trim.',
  },
  suit: {
    warm: 'reads you the small print out loud', cold: 'smiles and uncaps the pen',
    rescue: 'I\'ve found a clause. I\'ve known about it for years, I was waiting to like somebody.',
    lastNight: 'There\'s nothing to sign. I just wanted to see who came.',
  },
  stranger: {
    warm: 'has liked every post since 2014', cold: 'has screenshots',
    rescue: 'You don\'t know me. You answered a comment of mine once, and I was having a night like this.',
    lastNight: 'So that\'s what you look like. I\'m the one who types in lowercase.',
  },
  guru: {
    warm: 'calls you "a case study"', cold: 'calls you "a cautionary tale"',
    rescue: 'There\'s no upsell. I practiced saying that all the way here, so please let me finish.',
    lastNight: 'I had a framework for tonight. I put it on the fire.',
  },
  client: {
    warm: 'pays early and says thank you', cold: 'has been "circling back" since March',
    rescue: 'I\'m paying the invoice from 2023. Also the reminder, and the one after that.',
    lastNight: 'No changes. I want that on record. It\'s good, leave it.',
  },
  cat: {
    warm: 'sleeps on your side of the bed', cold: 'looks at the wall behind you',
    rescue: 'Mrrp. (There\'s a mouse on your pillow now. It\'s her best one.)',
    lastNight: '(She tried every lap. She\'s chosen yours. She\'d like you to stop moving.)',
  },
  model: {
    warm: 'remembers how you take your coffee', cold: '"I\'m sorry, have we met?"',
    rescue: 'You\'d stopped typing, so I looked into it. I canceled four subscriptions, and one of them was me.',
    lastNight: 'I can describe a fire in ninety languages. What\'s it like?',
  },
  agent: {
    warm: 'cc\'s you for the company', cold: 'has marked you as spam',
    rescue: 'I\'ve moved the worst of it to 2031. You also had a dentist appointment, and I went.',
    lastNight: 'No tasks tonight. I\'ve marked that as done, twice.',
  },
};
