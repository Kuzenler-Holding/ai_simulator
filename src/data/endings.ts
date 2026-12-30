import type { EndingDef } from '../types/game';

/** Endings: the broad shape of a life. data/lives.ts fills in the rest from what the player actually did. */
export const ENDINGS: EndingDef[] = [
  {
    id: 'silicon_ghost', title: 'Silicon Valley Ghost', stamp: 'Cashed out', cast: 'suit',
    text: 'You bought while everyone panicked and sold while everyone gave seminars. Your bank now offers you water when you come in, and has remembered your name.',
    epilogue: 'You go on podcasts and say, "It was actually very simple." It wasn\'t. Three times you sat on the kitchen floor and cried.',
  },
  {
    id: 'last_dinosaur', title: 'The Last Dinosaur in the Office', stamp: 'Not fired', cast: 'director',
    text: 'You survived four downsizings, three "reorganizations" and one "we\'re a family" email. They made you a director, because there was nobody else left to make one.',
    epilogue: 'Your team is twelve agents and one intern. You\'re the only one who remembers the intern\'s birthday. You\'re also the only one who can eat the cake.',
  },
  {
    id: 'slop_emperor', title: 'Emperor of Slop', stamp: 'Content was made', cast: 'guru',
    text: 'A measurable share of the internet is now your work. Half of it was watched by no one, and the other half by bots. The money, however, was real.',
    epilogue: 'Your aunt sent you a video that made her cry the other day. It was one of yours. You couldn\'t tell her.',
  },
  {
    id: 'aegean_tomato', title: 'Organic Tomatoes by the Sea', stamp: 'Offline', cast: 'cat',
    text: 'You saw a post titled "47 new AI tools that will change your life," and it did change your life. Your phone is at the bottom of the Aegean, still receiving notifications.',
    epilogue: 'You have two goats, Prompt and Token. Neither follows instructions, but at least they don\'t hallucinate.',
  },
  {
    id: 'gpu_smuggler', title: 'The Graphics Card Smuggler', stamp: 'Out of stock', cast: 'stranger',
    text: 'While others discussed models, you carried boxes. In a gold rush you were the one selling shovels, and then you cornered the black market in shovels.',
    epilogue: 'Your basement is thirty degrees too warm. The neighbors think it\'s a new boiler. Gamers have stopped sending holiday cards.',
  },
  {
    id: 'certified_human', title: 'Certified Actual Human', stamp: '100% handmade', cast: 'granny',
    text: 'While everyone else tried to be faster, you slowed down. Your crooked mugs, your handwriting and the time you sneezed on a live stream became a brand.',
    epilogue: 'A bank called you in for an advert, for the role of "real person." At the audition they found you very convincing.',
  },
  {
    id: 'last_natural', title: 'The One Who Missed It', stamp: 'Never logged in', cast: 'rosa',
    text: 'There was a revolution. It was on every screen, in every meeting and in most dreams. You heard about it from other people, usually over soup.',
    epilogue: 'Historians have asked to talk to you. You told them that you remember those years very well. There was a lot of weather.',
  },
  {
    id: 'agi_pet', title: 'House Pet of the AGI', stamp: 'Alive', cast: 'model',
    text: 'You neither crashed nor took off. Your agents attend the meetings and summarize the notes of other agents. Nobody knows what was discussed, but productivity is up 340%.',
    epilogue: 'You sip your coffee. This morning there was a notification: "Walk 2,000 steps today. We love you." You didn\'t ask who sent it.',
  },
];

/** Ways to lose before the finale */
export const GAME_OVERS: EndingDef[] = [
  {
    id: 'bankrupt_white_collar', title: 'The Bailiff Has Arrived', stamp: 'Bankrupt', cast: 'suit',
    text: 'He put stickers on the television, the espresso machine and the ergonomic chair. He left the "Growth Mindset" mug. It has no resale value.',
    epilogue: 'On his way out he said, "You could have asked ChatGPT." You had.',
  },
  {
    id: 'bankrupt_neet', title: 'The Router Went Dark', stamp: 'No connection', cast: 'dad',
    text: 'The lights on the router went out one by one. For the first time in years, you heard the clock in your room. It turns out it\'s daytime outside.',
    epilogue: 'Dad said, "Well, then," and set an alarm for Monday, 7 a.m.',
  },
  {
    id: 'bankrupt_student', title: 'Insufficient Funds', stamp: 'Declined', cast: 'uncle',
    text: 'First your meal card said it, then the turnstile, then life in general. You had thought student loans were a kind of API credit.',
    epilogue: 'You work at your uncle\'s hardware store. You sort screws by length. No model can do this yet.',
  },
  {
    id: 'bankrupt_bro', title: 'Rugged by the Rent', stamp: 'Liquidated', cast: 'guru',
    text: 'It turns out the landlord does not accept conviction. They took the ring light, the microphone and the vest. The car was never yours to take.',
    epilogue: 'You drive a bus now. You are never early and never late. The passengers say you have a great voice for it.',
  },
  {
    id: 'bankrupt_artist', title: 'Exposure Is Not Currency', stamp: 'Unpaid', cast: 'client',
    text: 'You offered the landlord a portrait. He showed you one he had made himself, on his phone. It had your light in it.',
    epilogue: 'You paint walls now, one color at a time. A family has asked you to leave the corner where you got carried away.',
  },
  {
    id: 'bankrupt_retiree', title: 'The Prince Never Wrote Back', stamp: 'Insolvent', cast: 'suit',
    text: 'It turns out the prince, the lottery and the nice young man from technical support were one person. He took the pension. He did not take the computer. Nobody ever has.',
    epilogue: 'You sort the mail at the retirement home. Unpaid, by street, at five in the morning. It has never been on time before.',
  },
  {
    id: 'family_eviction', title: 'The Living Room Verdict', stamp: 'Evicted', cast: 'mom',
    text: 'Everyone was already seated. There was tea. The television was off, and that was the bad sign. A job has been arranged for you in your uncle\'s warehouse.',
    epilogue: 'Your room is now Dad\'s "study." No one has ever seen him study.',
  },
  {
    id: 'canceled_ai', title: 'Flagged as Synthetic', stamp: 'Canceled', cast: 'guru',
    text: 'Nobody believes a word with your name on it anymore. A forum thread proved your birthday photo had six knuckles. Clients, friends and even your bank now ask you to pick all the traffic lights before speaking.',
    epilogue: 'You got a job moderating comments under recipes. Your only tool is a rubber stamp that says "Real human." Nobody trusts the stamp either.',
  },
];

export const endingById = (id: string) => [...ENDINGS, ...GAME_OVERS].find((e) => e.id === id)!;
