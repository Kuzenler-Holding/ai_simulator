import type { GameEvent, StatKey } from '../types/game';
import { ch, dm, ev, fx, push, x } from './eventKit';
import type { BuzzMap } from './eventKit';

/**
 * What happens to somebody who runs empty, and to somebody who is too full of one thing. engine.ts slips
 * these into the deck (year -1 keeps them out of the normal draw). Each comes once per run.
 */
export const BAR_EVENTS: GameEvent[] = [
  ev('m_sanity_low', -1, 1, 'You', 'You put the phone in the fridge',
    'You found it by calling it. The milk was in your coat. You have been awake since Tuesday, and your friend is at the door, because it is a different Tuesday.', [
      ch('O', 'Give your friend the phone, go to bed', fx(-120, 24, 3, -4, -8), 'You slept for two days. Your friend answered your messages. Several people have asked if you are seeing somebody, you sound so well.', { bond: 1 }),
      ch('H', 'Say it out loud: "I\'m not all right"', fx(0, 17, 9, 0, -3), 'It took four words and a kettle. Your friend stayed until the milk was back where it lives.', { bond: 1 }),
      ch('B', 'Coffee. You\'re nearly done', fx(160, 5, -4, 8, 0), 'You were not nearly done. But you finished something, and you will find out what when you open the oven.', { bond: -1 }),
    ], { speaker: 'friend' }),
  ev('m_sanity_high', -1, 1, 'You', 'You slept nine hours',
    'Nothing woke you. You made eggs. The world had ended twice by lunch, according to 340 notifications, and you heard about it from June on the stairs. She wants to know your secret.', [
      ch('H', 'Show her the eggs', fx(0, -4, 9, 0, 2), 'By Sunday there were six people in your kitchen and no eggs. It was loud. You liked most of it.', { bond: 1 }),
      ch('G', 'Sell the secret', fx(480, -14, -8, 0, 12), '"The Nine Hour Method." You were up until four finishing it.'),
      ch('O', 'Tell her: "I missed everything"', fx(0, -5, 4, -7, -9), 'It worked beautifully. On Monday someone mentioned a tool everybody has used since March, and you nodded.'),
    ], { speaker: 'granny' }),
  ev('m_authenticity_low', -1, 1, 'You', 'Your mother asks if it\'s you',
    'You sent her a birthday message. She is on the phone, checking. It was a lovely message, she says, that\'s the problem. She asks what color your first bike was, and you have to think about it.', [
      ch('H', 'Drive there and say it again', fx(-90, 5, 24, 0, -4), 'You said it badly, in the doorway, with a cake from the gas station. She has the cake box on the shelf now.', { bond: 2 }),
      ch('O', 'Say: "Red. It was red. I miss you"', fx(0, 3, 17, 0, 0), 'It was blue. She said that was how she knew.', { bond: 1 }),
      ch('G', 'Let the assistant answer her', fx(0, 6, -3, 3, 5), 'It knew the color. It also knew the name of the shop. There was a long silence, and then she thanked it.', { bond: -2 }),
    ], { speaker: 'mom' }),
  ev('m_authenticity_high', -1, 1, 'You', 'Everybody wants your honest opinion',
    'Strangers send you their poems, their startups and one husband. You are the last person around who says what they think. It has become a full-time job, and the husband is waiting downstairs.', [
      ch('H', 'Read every poem', fx(0, -13, -3, 0, 6), 'Two hundred and six. One was wonderful. You have spent a week trying to say so in a way she\'ll believe.'),
      ch('T', 'Open an honesty desk, $40 a truth', fx(560, -6, -13, 0, 5), 'The queue goes around the corner. People have started to leave happier than they should.'),
      ch('O', 'Say "It\'s nice" to all of them', fx(0, 7, -17, 0, -4), 'Nobody minded. The husband went home. You washed your face twice and it was still there.'),
    ], { speaker: 'stranger' }),
  ev('m_aiSkill_low', -1, 1, 'You', 'The door wants a prompt',
    'The new intercom only opens if you ask it properly. You asked properly. You asked nicely. It is raining. The kid next door looks at you the way you once looked at your father and the video recorder.', [
      ch('B', 'Ask the kid to teach you', fx(-20, -4, 4, 19, 0), 'He charges in chocolate. He is strict. You have homework, and last night you did it.', { bond: 1 }),
      ch('H', 'Ring the neighbors, one by one', fx(0, 6, 9, 0, 2), 'You met all of them. Somebody on the second floor has a key. It turns out there has always been a key.'),
      ch('O', 'Climb through the window', fx(-110, 3, 5, 0, 7), 'You are the only person in the building who can get in without a login. There is a small hole in your trousers and a video.'),
    ], { speaker: 'kid' }),
  ev('m_aiSkill_high', -1, 1, 'You', 'You are the help desk now',
    'Everybody you know has your number. Your uncle\'s printer, your barber\'s bot, a dentist you have never met. It is 11 p.m., dinner is cold, and the phone is ringing again.', [
      ch('H', 'Answer all of them', fx(0, -15, 8, 0, 4), 'You fixed nineteen things. The dentist cried. You ate at two, standing over the sink.', { bond: 1 }),
      ch('T', 'Send an invoice', fx(520, -5, -8, 0, 0), 'Half of them paid. The other half learned to restart the printer. Your uncle did neither.', { bond: -1 }),
      ch('O', 'Say you\'ve forgotten how', fx(0, 8, -3, -20, 0), 'They believed you by Thursday. By Friday it was slightly true.'),
    ], { speaker: 'uncle' }),
  ev('m_hype_low', -1, 1, 'You', 'Nobody noticed you were gone',
    'You posted. One like. It was your own, from the old account. The app asks if you would like to follow yourself. Then it asks if you are still there, and it isn\'t being polite. It would like to delete you.', [
      ch('G', 'Post something desperate', fx(0, -6, -12, 0, 27), 'It worked. You are known, for now, as the person with the soup.'),
      ch('H', 'Call one person instead', fx(0, 7, 6, 0, 9), 'You talked for an hour. Then she told somebody, who told somebody. That used to be the app.'),
      ch('O', 'Let it delete you', fx(-240, 11, 4, 0, 0), 'It was very quiet. Two clients could not find you any more, and one of them had really tried.', { addFlags: ['vanished'] }),
    ], { speaker: 'model' }),
  ev('m_hype_high', -1, 1, 'You', 'Someone is wearing your face',
    'A stranger at the station has you on a shirt. He asks you to move. You are in the way of the picture. Behind him, forty people are filming, and not one of them has said hello.', [
      ch('G', 'Sign the shirt, start a line of shirts', fx(980, -14, -13, 0, -8), 'Your face is now washable at thirty degrees. In the shop they asked you for proof.'),
      ch('H', 'Ask him about his day', fx(0, -5, 13, 0, -17), 'His name is Paul. He drives a crane. Forty people stopped filming, because nothing was happening.'),
      ch('O', 'Pull up your hood and take the bus', fx(0, 6, 3, 0, -30), 'You sat behind a girl who was watching you. In the video you were funnier.'),
    ], { speaker: 'stranger' }),
  ev('m_authenticity_low_r', -1, 1, 'You', 'Your granddaughter asks if it\'s really you',
    'You sent her a birthday card by email. It was warm, brisk, and used the phrase "as you embark on this next chapter." She called from the bus to ask what you did with the old dog\'s name.', [
      ch('H', 'Post a real card, in crooked ink', fx(-12, 5, 24, 0, -4), 'It arrived two days late with a smudge from the toast. She taped it above her sink.', { bond: 2 }),
      ch('O', 'Read her the dog\'s name out loud', fx(0, 3, 17, 0, 0), 'She laughed so hard the bus driver told her to sit down.', { bond: 1 }),
      ch('G', 'Let the assistant write the apology', fx(0, 6, -4, 3, 5), 'It apologized with grace and three bullet points. There was a long silence, then she hung up politely.', { bond: -2 }),
    ], { classes: ['retiree'], speaker: 'friend' }),
  ev('m_aiSkill_low_r', -1, 1, 'You', 'The intercom wants a passphrase',
    'The building put in a voice-activated lock. You spoke clearly. You spoke kindly. It is drizzling, and the boy from 2B is watching you negotiate with a doorbell like it owes you a parcel.', [
      ch('B', 'Trade peppermint drops for lessons', fx(-15, -4, 4, 19, 0), 'He is nine and a strict examiner. By Tuesday you could open the door and change his tablet\'s weather.', { bond: 1 }),
      ch('H', 'Ring June and share an umbrella', fx(0, 7, 10, 0, 2), 'She still has the brass key taped inside her coat. Half the floor turns out to have one.', { bond: 1 }),
      ch('O', 'Leave a note for the landlord', fx(-40, 4, 6, 0, 5), 'You taped a very polite notice in black marker. By Friday someone taped a spare key underneath it.'),
    ], { classes: ['retiree'], speaker: 'kid' }),
  ev('m_aiSkill_high_r', -1, 1, 'You', 'You are the building\'s IT department',
    'Walter brought a toaster with Wi-Fi. June brought a tablet stuck in German. Number 9 brought a smart thermostat that thinks it is 1998. Dinner is getting cold on your counter.', [
      ch('H', 'Fix them all over one pot of tea', fx(0, -14, 9, 0, 4), 'Four appliances bowed to you by nine. Walter left a jar of pickled pears by the door.', { bond: 1 }),
      ch('T', 'Charge ten dollars and a slice of cake', fx(420, -4, -6, 0, 0), 'Word spread past the choir. You now own four spare cake tins and a brisk side trade.'),
      ch('O', 'Tell them the manual burned in \'87', fx(0, 8, -2, -18, 0), 'They believed you immediately. Peace returned to the third floor before the tea cooled.'),
    ], { classes: ['retiree'], speaker: 'granny' }),
];

/** Which card belongs to which end of which bar */
const RETIREE_BAR_ALT = new Set(['m_authenticity_low', 'm_aiSkill_low', 'm_aiSkill_high']);
export const barCard = (k: Exclude<StatKey, 'cash'>, end: 'low' | 'high', classId?: string) => {
  const id = `m_${k}_${end}`;
  return classId === 'retiree' && RETIREE_BAR_ALT.has(id) ? `${id}_r` : id;
};
export const isBarCard = (id: string) => id.startsWith('m_') && BAR_EVENTS.some((e) => e.id === id);

export const BUZZ_BARS: BuzzMap = {
  m_sanity_low: [dm('Your friend', 'answered 61 messages for you. you agreed to a marathon'), dm('Your friend', 'milk is in the fridge. phone is on the table. you are in bed'), push('Your oven', 'There is a notebook inside.')],
  m_authenticity_low: [dm('Mom', 'The cake was awful. Come again.'), dm('Mom', 'It was blue, darling.'), push('Your assistant', 'She sounded tired. I didn\'t want to mention it.')],
  m_aiSkill_high: [dm('A dentist', 'you have a free crown for life'), dm('Your uncle', 'What is this invoice. Also the printer.'), dm('Your barber', 'hey no worries man we all forget stuff')],
  m_hype_low: [x('@soup_witness', 'is this the soup person', '212K'), dm('A friend of a friend', 'she says you\'re worth calling. so, hi'), push('The app', 'You were here for 11 years. Goodbye, [name].')],
  m_hype_high: [push('Shop', 'Your face is on sale.'), x('@crane_paul', 'met someone nice at the station today', '4'), push('For you', 'You may like: you.')],
  m_authenticity_low_r: [dm('Your granddaughter', 'I put the smudged card right above the kettle. Thank you, Grandpa.'), dm('Your granddaughter', 'Good. Don\'t ever write "embark" to me again.'), push('Your assistant', 'Would you like me to draft a warmer follow-up?')],
  m_aiSkill_low_r: [dm('The boy from 2B', 'passing grade. bring lemon drops next time.'), dm('June, 81', 'Brass still beats electricity.'), push('Landlord', 'Your note has been filed. Also, check behind the drainpipe.')],
  m_aiSkill_high_r: [dm('Walter', 'The toaster speaks English again. You are a wizard.'), dm('June, 81', 'I brought walnut cake and another Wi-Fi thing.'), dm('Number 9', 'Fair enough. Let me know if it turns up.')],
};
