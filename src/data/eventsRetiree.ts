import type { CharacterClassId, GameEvent } from '../types/game';
import { ch, dm, ev, fx, push, x } from './eventKit';
import type { BuzzMap } from './eventKit';

/** The cards only the Retiree gets: forty years at the post office, one inherited computer. */
const R: CharacterClassId[] = ['retiree'];

export const RETIREE_EVENTS: GameEvent[] = [
  ev('pn_setup', 2022, 4, 'Computer', 'Your granddaughter has installed "the AI"',
    'She gave you her old computer in 2009 and comes by once a year to be shocked by it. Today she opened a white page with a box in it. "Ask it anything, Grandpa." She is standing next to you. The cursor is blinking.', [
      ch('H', 'Write it a proper letter', fx(0, 5, 12, 2, 0), '"Dear Sir or Madam." It answered in full sentences and signed off politely. Nobody under sixty has done that since 1998.'),
      ch('B', 'Ask how it works, take notes', fx(0, -5, 2, 13, 0), 'Eleven pages, in pencil, with a drawing. Your granddaughter took a photo of the drawing. She uses it at work now.'),
      ch('G', 'Have it write your complaints', fx(140, 2, -9, 5, 6), 'Six companies apologized before lunch. The bus company sent a hat.'),
      ch('O', 'Offer her soup instead', fx(-10, 9, 5, 0, 0), 'She stayed until nine. The cursor blinked at nobody. You both forgot to turn it off.'),
    ], { classes: R, must: true, speaker: 'friend' }),
  ev('pn_bank', 2023, 2, 'Bank', 'The bank has closed the last counter',
    'There is a screen now, with a face on it. It\'s called Bella. Bella is happy to help. You need cash and a stamp. Bella has offered you a credit card, twice, by your first name.', [
      ch('H', 'Teach Bella some manners', fx(0, -2, 13, 2, 3), 'She now says "good morning." There is a line behind you, and nobody in it is angry. They have all been waiting for this.'),
      ch('T', 'Take the welcome offer', fx(260, -4, -4, 0, 0), 'You read all forty pages. On page 31 they had made a mistake in your favor. You have worked with forms before.'),
      ch('B', 'Learn the app, out of spite', fx(0, -7, 0, 12, 0), 'It took you two days. You found a button that calls a human. You have told no one but the entire choir.'),
      ch('O', 'Go to the bakery and swap', fx(20, 8, 6, 0, 0), 'You gave the baker a transfer, she gave you cash and a stamp. That\'s a bank. You two have founded a bank.'),
    ], { classes: R, speaker: 'model' }),
  ev('pn_voice', 2023, 4, 'Phone', '"Grandpa, it\'s me, I\'m in jail"',
    'It is your granddaughter\'s voice. She is crying and needs $900 in gift cards. Your granddaughter is also in the kitchen, eating your cheese. She has stopped chewing.', [
      ch('H', 'Keep the caller talking', fx(0, -6, 14, 0, 0), 'After an hour it was a boy of nineteen. He told you his real name and that his feet hurt. You told him the post office is hiring. He asked for the address.'),
      ch('B', 'Hand the phone to the real one', fx(0, 4, 2, 9, 4), 'They argued about who was the real one. It took a while. The other one knew more birthdays.'),
      ch('G', 'Cry back, louder', fx(0, 9, -3, 0, 12), 'You asked for $900 back. You were so good that the caller hung up first. Your granddaughter had filmed it.'),
      ch('O', 'Hang up and cut more cheese', fx(-6, 7, 5, 0, 0), 'You agreed on a password. It\'s the name of a dog from 1961. You will not write it down.'),
    ], { classes: R, speaker: 'friend' }),
  ev('pn_glue', 2024, 2, 'Hallucination', 'The computer says to glue the cheese',
    'Google\'s new AI answer recommends glue on pizza and one small rock a day. June has printed it out. She is standing at your door with a pizza, a rock and a question.', [
      ch('H', 'Cook her a proper one', fx(-14, 7, 11, 0, 0), 'She kept the rock. It holds the kitchen door open now. That was the only useful part of the answer.', { bond: 1 }),
      ch('B', 'Show her where answers come from', fx(0, -4, 6, 9, 0), 'You followed the source together. It was a joke from eleven years ago. June has written to the man. He was very sorry.'),
      ch('G', 'Taste it. For the internet', fx(180, -8, -6, 0, 17), '"Chewy," you said, into the camera, for a long time. Four million views. Your dentist is one of them.'),
      ch('O', 'Trade the rock for a card game', fx(0, 9, 5, 0, 0), 'She won the rock back.'),
    ], { classes: R, must: true, speaker: 'granny' }),
  ev('pn_route', 2024, 4, 'Post', 'A drone is doing your old route',
    'Forty years, 312 mailboxes, one bad dog. The drone does it in nineteen minutes. It has just delivered a parcel into the pond. The new manager would like to ask you, "informally," where the houses are.', [
      ch('T', 'Tell him. By the hour', fx(620, -4, 0, 2, 0), 'You remembered very slowly. It came to eleven hours, plus one for the dog.'),
      ch('H', 'Walk the route, deliver it yourself', fx(0, 7, 16, 0, 4), 'It took all day, because of the coffees. Three people cried. The dog has died, but his son bites as well.'),
      ch('B', 'Draw it the map it needs', fx(150, -6, 4, 13, 0), 'It knows about the pond now, and that number 14 doesn\'t open before ten. There is a street in it named after you.'),
      ch('O', 'Fish the parcel out of the pond', fx(0, 8, 7, 0, 0), 'It was a barometer. It said "damp."'),
    ], { classes: R, speaker: 'boss' }),
  ev('pn_choir', 2025, 2, 'Choir', 'The choir has lost its bass to an app',
    'Walter\'s back has retired. The conductor has a tablet that sings his part, perfectly, in his voice, without coughing. Walter is sitting in the second row and listening to himself.', [
      ch('H', 'Put a chair on stage for Walter', fx(0, 6, 15, 0, 2), 'He sang sitting down, one bar late, very loudly. It was the best evening since the roof came in.', { bond: 1 }),
      ch('B', 'Teach it to cough', fx(0, 3, 4, 10, 4), 'Every nineteen bars, like the original. Walter nodded. "Now it\'s me," he said.'),
      ch('G', 'Book the tablet for weddings', fx(540, -6, -11, 0, 8), 'Walter gets a third. He has bought a boat. He can\'t get into it, because of his back.'),
      ch('O', 'Skip rehearsal and go for a beer', fx(-12, 9, 6, 0, 0), 'The whole bass section came, both of you. You sang there instead. The landlord turned off the radio.'),
    ], { classes: R, speaker: 'director' }),
  ev('pn_robot', 2026, 1, 'Care', 'Your children have sent you a robot',
    'It is white, as tall as a fridge, and reminds you to drink water. It has told them that you had cake at eleven last night. They have called a family meeting. The robot is taking the minutes.', [
      ch('H', 'Tell them to come themselves', fx(0, 5, 16, 0, 0), 'They came on Sunday. All of them, with cake. The robot stood in the corner and wrote "cake."', { bond: 1 }),
      ch('B', 'Teach it to keep a secret', fx(0, 4, -2, 13, 0), 'It needed one evening and the word "please." It now reports soup. It has also learned to shuffle cards.'),
      ch('T', 'Rent it to the neighbors', fx(480, -3, -5, 2, 0), 'It reminds the whole building to drink water. The plumbing has noticed.'),
      ch('O', 'Take it for a walk and lose it', fx(0, 8, 4, 0, 0), 'It found its way home on its own, with somebody else\'s dog. The two of them are inseparable.'),
    ], { classes: R, speaker: 'agent' }),
  ev('pn_letter', 2026, 4, 'Post', 'Somebody has written you a letter',
    'On paper, with a stamp, licked. It\'s from a girl of nine. Her teacher said nobody alive knows how letters work, and she would like to check. She has eleven questions. Number four is "were you scared of the dogs."', [
      ch('H', 'Answer all eleven, by hand', fx(-2, 8, 18, 0, 0), 'Six pages. A week later there were twenty-six letters in your mailbox. The whole class. Your successor, the drone, had to fly twice.'),
      ch('T', 'Give a course: "How to Letter"', fx(760, -4, 5, 0, 7), 'It was full in an hour. Mostly adults. Two of them had never licked anything official.'),
      ch('G', 'Read it out on the feed', fx(300, -3, -5, 0, 16), 'It went around the world in a day. She wrote again. "I sent it to YOU," it says.'),
      ch('O', 'Put it on the fridge, answer slowly', fx(0, 11, 9, 0, 0), 'You look at it every morning. You are on question seven. It\'s a good one.'),
    ], { classes: R, speaker: 'kid' }),
];

export const BUZZ_RETIREE: BuzzMap = {
  pn_setup: [push('ChatGPT', 'Thank you for your kind letter of today.'), dm('Your granddaughter', 'the whole office has your drawing on the wall. HR asked who the artist is'), push('The bus company', 'We hope that the hat fits.'), dm('Your granddaughter', 'is there more soup')],
  pn_bank: [x('@queue_no_41', 'an old man taught the bank screen to say good morning. i have never felt so safe', '88K'), push('Your bank', 'You have read our terms. You are the first. Congratulations.'), dm('The choir (34)', 'IT WORKS. A PERSON. HER NAME IS SUSAN.'), dm('The baker', 'our bank is closed on Mondays')],
  pn_voice: [dm('Unknown number', 'got the job. they gave me the bag. it is very heavy sir'), dm('Your granddaughter', 'the fake one knew your birthday and i didn\'t. i want you to know that i know that'), x('@scam_archive', 'grandpa out-cries a voice clone. put it in a museum', '310K'), dm('Your granddaughter', 'i told mom the password. sorry. new dog?')],
  pn_glue: [dm('June, 81', 'The rock is very good. The door has never been so open.'), dm('A man on Reddit', 'sir i was nineteen and it was a joke. please tell June i am so sorry'), x('@chewy_grandpa', 'he didn\'t even blink. "chewy." legend', '402K'), dm('June, 81', 'Rematch. Bring your own rock.')],
  pn_route: [push('The post office', 'Your invoice includes "one hour, dog." Approved.'), x('@number_14_upstairs', 'the real mailman came today. i put on a clean shirt', '96K'), push('Drone 7', 'Parcel delivered. Not in the pond.'), dm('Number 9', 'That was my barometer. It\'s right, though.')],
  pn_choir: [dm('Walter', 'My back says thank you. The rest of me too.'), dm('Walter', 'It coughs better than I do. I\'ve asked it for tips.'), dm('Walter', 'Do you know anybody with a crane?'), dm('The conductor', 'WHERE is my bass section')],
  pn_robot: [dm('Your daughter', 'We left the cake. Don\'t tell the robot.'), push('Your robot', 'Today he ate soup. Only soup. Everything is soup.'), dm('June, 81', 'It has told me to drink water while I was drinking water.'), dm('Number 9', 'Is that your fridge walking my dog?')],
  pn_letter: [dm('Class 3b', 'WE HAVE MORE QUESTIONS'), x('@first_time_licker', 'the stamp tastes like 1974. i get it now', '57K'), x('@paper_is_back', 'question four made me cry at work', '240K'), dm('Your daughter', 'Who is Emma and why is she on your fridge where I used to be?')],
};

/** Cards about parents, teachers and term papers. He is the grandfather. */
const YOUNG = /\b(Mom|Dad|Your uncle|your uncle|Your aunt|your aunt|[Yy]our mother|[Gg]randmother|[Yy]our old professor|control group)\b/;
export const tooYoung = (e: GameEvent): boolean => !e.classes && (['mom', 'dad', 'uncle', 'professor'].includes(e.speaker ?? '') || YOUNG.test([e.title, e.description, ...e.choices.flatMap((c) => [c.label, c.outcomeText])].join(' ')));
