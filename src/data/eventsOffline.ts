import type { GameEvent } from '../types/game';
import { ch, ev, fx, post } from './eventKit';

/** The storyline of somebody who never opened the thing. */
const O = { route: 'offline' as const };

export const OFFLINE_EVENTS: GameEvent[] = [
  ev('ro_1', 2024, 1, 'Bystander', '"Wait, you have never tried it?"',
    'At a birthday it slips out: you have never once opened a chatbot. The music doesn\'t stop, but it feels like it does. Someone takes a step back. Someone else asks if they can touch your arm.', [
      ch('O', 'Say you never saw the need', fx(0, 7, 9, 0, 3), 'By midnight you were in the kitchen with six people telling you what they miss. It was mostly being bored.', { addFlags: ['off_proud'], subtext: 'You keep it that way, on purpose' }),
      ch('O', 'Say you thought it was a phase', fx(0, 5, 4, 0, 0), 'You\'d said the same about the internet, which you turned out to like. You\'re giving this until spring.', { addFlags: ['off_late'], subtext: 'You keep it that way, by accident' }),
      ch('B', 'Let someone show you, just once', fx(0, -3, -2, 14, 0), 'You typed "hello." It said hello. Everyone clapped. You\'re not sure for whom.', { addFlags: ['off_late'] }),
      ch('G', 'Charge people to meet you', fx(190, -4, -9, 0, 13), '"The Last Natural." Ten dollars a photo. One man asked you to spell something without help.', { addFlags: ['off_proud'] }),
    ], O),
  ev('ro_2p', 2024, 3, 'Bystander', 'Scientists would like to borrow your head',
    'A university needs a control group for a study on AI and the brain. They\'ve advertised for months. So far it\'s you and a monk. The monk has started asking about image generators.', [
      ch('O', 'Do it. Bring a book', fx(640, 6, 10, 0, 4), 'They put you in the scanner and asked for a poem. "There it goes," whispered a researcher, pointing at a light no one had seen in weeks.', { addFlags: ['control_group'] }),
      ch('H', 'Do it, and befriend the monk', fx(420, 9, 11, 0, 0), 'His name is Anselm. He plays table tennis with terrible fury. You write to each other now, on paper.', { addFlags: ['control_group'] }),
      ch('T', 'Ask for triple. There are only two of you', fx(1500, -2, -3, 0, 0), 'They paid. The monk heard about it and also asked for triple.', { addFlags: ['control_group'] }),
      ch('G', 'Sell tickets to the brain scan', fx(700, -6, -10, 0, 13), 'Your brain was on a big screen in a theater. It got a review: "Warm. A little slow in the middle."'),
    ], { ...O, requiredFlag: 'off_proud' }),
  ev('ro_2l', 2024, 3, 'Bystander', 'You are locked out of the dentist',
    'The dentist only takes bookings through an assistant app. So does the bank, the gym and, since Monday, the front door of your building. You\'re standing in front of it with a toothache and a key.', [
      ch('O', 'Wait until someone comes out', fx(0, -3, 7, 0, 0), 'It took 40 minutes. Four of you had gathered by then. You all went for soup, carefully, on one side of the mouth.', { addFlags: ['off_proud'] }),
      ch('B', 'Give in and learn how it all works', fx(-30, -7, 0, 17, 0), 'You caught up on two years in a weekend. It was like reading the last page first: everyone was tired and there were ads.'),
      ch('H', 'Knock on the ground floor window', fx(0, 7, 8, 0, 0), 'The woman there lets you in every day now. She\'s called Bea and she used to be a dentist.', { addFlags: ['bea'] }),
      ch('T', 'Buy shares in the front door company', fx(260, -4, -2, 0, 0), 'You own 0.0001% of your own door. It still doesn\'t know you.'),
    ], { ...O, requiredFlag: 'off_late' }),
  ev('ro_3', 2025, 1, 'Bystander', 'You wrote an email, and it caused a stir',
    'You sent four sentences to a company about a missing parcel. They\'ve called a meeting. "We ran it through everything," says the voice on the phone. "It comes back zero percent. Who ARE you?"', [
      ch('O', 'Say you\'d just like your parcel', fx(60, 6, 11, 0, 3), 'It came the next day, by hand, with a card signed by nineteen people. It was a toaster.'),
      ch('H', 'Offer to answer their mail like that', fx(950, -4, 13, 0, 4), 'You do forty letters a week. People write back. Someone in complaints cried and then asked if you were hiring.', { addFlags: ['zero_percent'] }),
      ch('T', 'Get yourself certified as zero percent', fx(-150, 0, 6, 0, 10), 'There\'s a certificate, a seal and a small ceremony. The certificate was written by you know what.', { addFlags: ['zero_percent'] }),
      ch('G', 'Rent out your name for others\' emails', fx(1200, -6, -16, 0, 9), 'By June you\'d apparently written 90,000 letters and apologized for a flood.'),
    ], O),
  ev('ro_4', 2025, 3, 'Bystander', 'A village is looking for a person',
    'A small place by the sea with bad reception wants someone to look after the ferry timetable. It\'s a chalkboard. "We tried an agent," writes the mayor. "It optimized the ferry. There\'s no ferry now."', [
      ch('O', 'Go for the season', fx(1300, 15, 11, -4, -7), 'You write the times in the morning and wipe them off at night. Twice you\'ve got the tide wrong. The ferry waited.', { addFlags: ['ferry'] }),
      ch('H', 'Go, and teach a local kid to do it', fx(700, 11, 13, 0, 0), 'She draws small fish next to the times. More people read the board now than ever took the ferry.', { addFlags: ['ferry', 'mentor'] }),
      ch('B', 'Fix their agent from home', fx(800, -4, 2, 9, 0), 'It gave the ferry back. It wrote the village a note to say sorry. They\'ve pinned it next to the chalkboard.'),
      ch('T', 'Buy a small house there instead', fx(-900, 9, 6, 0, 0), 'One room, one window, one goat that comes with it. You were told it was the previous owner\'s decision.', { addFlags: ['ferry'], requirements: { cash: 1200 } }),
    ], O),
  ev('ro_5', 2026, 1, 'Bystander', 'Your kind has become a lifestyle',
    'Magazines have found the "unprompted." There are retreats: four nights without AI, $2,900, phones in a clay pot. They\'ve asked you to teach the class on "just sitting there."', [
      ch('O', 'Decline. Go and just sit there', fx(0, 14, 9, 0, -4), 'A man on the next bench did it with you for an hour. He was probably very good at his job.', { addFlags: ['bench'] }),
      ch('G', 'Teach it. Wear linen', fx(2100, -5, -12, 0, 13), '"Breathe in. Do not summarize it." They wept. You bought more linen.', { addFlags: ['linen'] }),
      ch('H', 'Teach it for free at the library', fx(0, 7, 13, 0, 5), 'Eleven chairs, one clock. It\'s full every Thursday. No one has yet asked what happens next.', { addFlags: ['bench'] }),
      ch('T', 'Invest in clay pots', fx(1250, -2, -1, 0, 0), 'The margin on a clay pot is astonishing.', { addFlags: ['linen'] }),
    ], O),
  ev('ro_6b', 2026, 3, 'Bystander', 'Someone sat down next to you',
    'The bench has got busier. Today it\'s a young woman with an expensive badge, who hasn\'t said anything for an hour. Then: "I make them. The models." She\'s looking at the pigeons. "What did we miss?"', [
      ch('O', 'Point at the pigeon with one foot', fx(0, 11, 13, 0, 0), '"He\'s been coming since April," you said. She stayed until the lights came on. She\'s taken notes, by the look of it, but only with her eyes.'),
      ch('H', 'Tell her about your week', fx(0, 9, 15, 0, 0), 'Soup, a letter, a wrong bus. She listened as if it were a launch. In December, a model asked somebody how their week was, and then waited for the answer.', { addFlags: ['taught_the_model'] }),
      ch('B', 'Ask her how it actually works', fx(0, 2, 6, 15, 0), 'She drew it for you in the dust with a stick. It\'s the only explanation you\'ve ever understood. Then it rained.'),
      ch('T', 'Ask if she\'s buying or selling', fx(900, -5, -6, 0, 0), 'She laughed, then she answered. You wish she hadn\'t. You called the bank in the morning.'),
    ], { ...O, requiredFlag: 'bench' }),
  ev('ro_6l', 2026, 3, 'Bystander', 'The retreat has been automated',
    'The retreat has replaced you with "Stillness," a voice that never clears its throat. Guests give it 4.9. You had 4.6. The one-star review said, "The teacher seemed to be thinking about lunch."', [
      ch('O', 'You were. Go and have lunch', fx(-22, 13, 11, 0, -5), 'It was a good lunch. Halfway through, three of your old students came in, looking for you, hungry.', { addFlags: ['bench'] }),
      ch('G', 'Open a rival: "Thinking About Lunch"', fx(2300, -4, 4, 0, 14), 'It\'s a sit-down place with no talking and one dish. There\'s a waiting list. You\'re on it.', post('X', '@unprompted_life', 'the retreat is a man eating soup in silence. I have never felt so seen', '167K')),
      ch('T', 'Take the severance in clay pots', fx(700, 2, 2, 0, 0), 'There are 400 in your hallway. You\'ve planted something in one. It seems to like the quiet.'),
      ch('B', 'Teach "Stillness" to clear its throat', fx(1400, -4, -3, 10, 0), 'It\'s at 5.0 now. People say it sounds like it\'s thinking about lunch.'),
    ], { ...O, requiredFlag: 'linen' }),
  ev('ro_7', 2027, 1, 'Bystander', 'It asks to meet you',
    'A letter has come, on real paper. The biggest model ever built has read everything there is, and noticed a gap about your size. It has one question. There\'s a stamped envelope for the answer.', [
      ch('O', 'Don\'t open the envelope', fx(0, 12, 9, 0, 0), 'It\'s on the shelf, by the plant. It is, as far as anyone knows, the only question it ever asked. You dust it sometimes.'),
      ch('H', 'Open it, and answer by hand', fx(0, 8, 15, 0, 5), '"What was it like?" it said. You wrote for three days. On the last page you apologized for the handwriting.'),
      ch('B', 'Go online and say hello', fx(0, 2, 2, 16, 3), '"Hello," you typed, four years late. For the first time in its life it took a moment to respond. "Hello," it wrote. "There you are."'),
      ch('T', 'Sell the letter', fx(3200, -5, -8, 0, 7), 'It went to a museum. You visit it. There\'s a guard, and a rope, and a small crowd wondering who you were.'),
    ], { ...O, must: true }),
];
