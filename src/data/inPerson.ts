import type { Buzz, GameEvent, GameState } from '../types/game';
import type { CastId } from './cast';

/**
 * Not everything reaches you through a phone. If you leave the house, people also stop you and say it.
 * The basement dweller does not leave the house, so there it stays messages.
 */

/** A message that is said out loud instead: card and answer, then where they catch you. The words are the message itself. */
const SAID: Record<string, string> = {
  'q0_homework.a': 'The professor stops you in the corridor.',
  'q0_monday_deck.a': 'The elevator doors close. It is you and the CEO.',
  'q0_monday_deck.d': 'Nadine passes your desk on the way to the printer.',
  'q0_fingers.b': 'The café owner waves you over from the counter.',
  'q0_family_oracle.c': 'Your mother says it quietly, at the front door.',
  'q1_ai_strategy.c': 'Nadine leans over the partition.',
  'q1_ai_strategy.d': 'Trent is sitting on the edge of your desk.',
  'q1_teacher_wakes.c': 'The professor is packing up the projector.',
  'q2_prompt_eng.d': 'Your uncle puts down his fork.',
  'q2_spaghetti.b': 'Your uncle, from the other end of the table.',
  'q2_spaghetti.c': 'The downstairs neighbor meets you on the stairs.',
  'q2_fake_cases.a': 'The librarian calls you over with one finger.',
  'q2_fake_cases.b': 'Dr. Henderson turns out to be real, and outside your classroom.',
  'q2_secret_paste.a': 'Raj is at the coffee machine. He doesn\'t turn around.',
  'q3_accused.b': 'The dean walks you to the door.',
  'q3_newsletter.a': 'The CEO catches you by the elevator.',
  'q3_newsletter.b': 'Nadine puts a stack of paper on your desk.',
  'q3_newsletter.d': 'Trent stops at your desk with an open laptop.',
  'q4_finals.a': 'The professor hands your paper back.',
  'q4_yearend_layoff.b': 'Nadine rolls her chair over to yours.',
  'q5_devin.d': 'The CEO is holding the elevator door open.',
  'q5_wonka.b': 'The promoter finds you behind the warehouse.',
  'q5_thesis.b': 'Your father comes in with wet sleeves.',
  'q6_graduation.a': 'First morning. Your new manager pulls up a chair.',
  'q6_glue.c': 'Your father is still in his bathrobe.',
  'q6_drivethru.c': 'The owner comes out from behind the grill.',
  'q7_bluescreen.b': 'The CEO lowers his voice.',
  'q7_junior_wall.b': 'Dot looks up from the front desk.',
  'q8_pro200.b': 'Trent sits down across from you.',
  'q8_perf.b': 'The CEO stops you in the parking garage.',
  'q8_jobless_winter.d': 'Your aunt, in the doorway, blocking it.',
  'q9_agents_desk.c': 'Your client is already at the table.',
  'q9_deepseek.a': 'Your barber, over the sound of the clippers.',
  'q9_vibe_intern.b': 'The senior engineer sits down next to you at lunch.',
  'q9_local_deepseek.d': 'Your neighbor knocks, in slippers.',
  'q10_syco.c': 'Rosa runs after you into the street.',
  'q11_mit95.c': 'One of the consultants walks you to the elevator.',
  'q12_amazon.a': 'The CEO is standing at your desk, with the page.',
  'q12_amazon.d': 'A whisper from the next desk.',
  'q12_portfolio.a': 'Your old lecturer is waiting on the stairs.',
  'q13_16k.c': 'Desmond from security jogs after you.',
  'q14_office_token.b': 'Your boss comes back with your page in one hand.',
  'q15_office_boss.b': 'The director falls into step beside you.',
  'q15_office_boss.d': 'Raj is out of breath.',
  'q15_student_teach.c': 'A student has waited until everybody left.',
  'q16_crash.c': 'Your mother, while you both do the dishes.',
  'q16_ipo.a': 'Your barber turns the chair around.',
  'q16_office_last.a': 'Nadine, putting on her coat.',
  'q16_office_last.b': 'The director knocks on your open door.',
  'q16_student_reunion.d': 'The plumber stops you at the exit.',
  'q17_office.d': 'The director, still in the next chair.',
  'q17_student.a': 'The professor has brought the folder.',
  'n_condolence.a': 'Nadine is holding a printed page.',
  'n_condolence.b': 'Lionel stops at your desk.',
  'n_condolence.c': 'Lionel, by the coffee machine.',
  'n_mention.d': 'Trent\'s wife finds you by the coat rack.',
  'n_sermon.a': 'Pastor Ruth takes both your hands.',
  'n_photo.d': 'Your aunt has followed you into the kitchen.',
  'n_tape.c': 'Your mother has pulled the curtain aside.',
  'n_booklist.a': 'The librarian comes round the desk to tell you.',
  'n_booklist.d': 'The librarian lowers her voice.',
  'n_bakery.b': 'Oda leans across the bread.',
  'n_cork.b': 'The professor stops you outside the library.',
  'e_raj.a': 'Raj, in the elevator, facing the front.',
  'e_raj.b': 'Raj puts a small envelope on your keyboard.',
  'e_raj.d': 'Raj, in the stairwell.',
  'e_spreadsheet.a': 'The barista, wiping the next table.',
  'e_defender.d': 'Somebody from desk two has run out after you.',
  'e_fakecv.b': 'Your boss, with a mouth full of lunch.',
  'e_atlas_p.c': 'Raj waits until the room is empty.',
  'e_atlas_e.b': 'Raj crawls out from under your desk.',
  'e_soup.a': 'Oskar walks you to the corner.',
  'e_teacher.b': 'The professor, on the bench outside.',
  'f_garden.a': 'Your mother has seen the windowsill.',
  'p_committee.a': 'Walt from facilities, in the doorway.',
  'p_dot.d': 'Dot, without looking for it.',
  'p_quiz.d': 'Rosa collects the pencils.',
  'p_raj.d': 'Raj has stopped by. He is pretending to look at the printer.',
  'p_mom.c': 'Your mother runs a finger along the shelf.',
  'p_photos.b': 'Your father waits until she has left the room.',
  'rh_1.d': 'June calls down the stairwell.',
  'rh_5.b': 'The librarian, with shining eyes.',
  'rt_1.a': 'Rosa presses an envelope into your hand.',
  'rt_1.c': 'Rosa puts the soup down a little too hard.',
  'rt_2p.c': 'Rosa takes the menu away from you.',
  'rt_2t.b': 'Rosa points under the table.',
  'rt_3.a': 'Gil slides the truck door shut.',
  'rt_4l.d': 'Rosa sets out a second plate.',
  'rt_6r.d': 'Rosa, without looking up from the pot.',
  'rt_7.c': 'Rosa holds out her hand.',
  't_vibe.a': 'Raj comes to your desk with a printout.',
  't_vibe.b': 'Raj is standing very still behind your chair.',
  't_vibe.c': 'A colleague pulls you into the supply closet.',
  't_real_coder.a': 'Raj has brought something wrapped in tissue paper.',
  't_first_class.d': 'The professor is waiting by the door.',
  't_ketchup.b': 'Rosa counts the forks out loud.',
  't_cookies.b': 'June presses the button on you.',
  'cb_course.b': 'Raj from the back row stays behind.',
  'ar_exposure.d': 'The baker comes out from behind the counter.',
};

const say = (from: string, at: string, text: string, who?: CastId): Buzz => ({ kind: 'say', from, at, text, ...(who ? { who } : {}) });
/** Said to your face, before the phone gets its turn. */
const EXTRA: Record<string, Buzz> = {
  'q0_monday_deck.b': say('Nadine, accounting', 'Nadine is the last one left in the meeting room.', 'I listened. Slide seven was good. I just wanted one person to have said it.'),
  'q0_monday_deck.c': say('Walt, facilities', 'Walt from facilities stands in front of the sixty notes.', 'Is this art, or can I clean it?'),
  'q1_ai_strategy.a': say('Raj, IT', 'Raj looks round the door of the committee.', 'Quick question. Who do I report the committee to?', 'raj'),
  'q1_ai_strategy.b': say('The CEO', 'The CEO puts a hand on your shoulder.', 'Between us. How does it know when a fax is coming?', 'boss'),
  'q2_secret_paste.b': say('Trent, 10x', 'Trent has taken the stairs. Because of the sign.', 'I read it four times a day now. It\'s changed how I paste.', 'trent'),
  'q2_secret_paste.c': say('Raj, IT', 'Raj nods at you across the canteen. Then he comes over.', 'She\'s running at 61 degrees. You can visit, if you like.', 'raj'),
  'q3_newsletter.c': say('Nadine, accounting', 'Nadine has seen your screen. She closes the door.', 'Send me that. I won\'t use it either.'),
  'q4_yearend_layoff.a': say('Nadine, accounting', 'Nadine stops at your desk, but not for long.', 'You spelled everybody\'s name right. I noticed that.'),
  'q4_yearend_layoff.c': say('The next desk', 'Your neighbor looks at your plate, then at you.', 'Same. I had two.'),
  'q5_devin.a': say('Someone from Legal', 'A woman from Legal pulls up a chair. She has a binder.', 'Think carefully. Did it say what color refrigerator?'),
  'q5_devin.b': say('Raj, IT', 'Raj stands up when you come in.', 'Eyes. Just eyes. I\'ve printed it.', 'raj'),
  'q6_sparkles.b': say('The new intern', 'The intern is still standing by the printer.', 'You just... opened it?'),
  'q6_sparkles.d': say('Nadine, accounting', 'Nadine puts an apple next to your keyboard.', 'We heard you don\'t press it. This is from all of us.'),
  'q7_bluescreen.a': say('The CEO', 'The CEO is holding your notebook in both hands.', 'And it works without a password?', 'boss'),
  'q8_perf.c': say('Trent, 10x', 'Trent, on his way out on Friday.', 'See you tomorrow, then. Page four, right?', 'trent'),
  'q9_agents_desk.b': say('Nadine, accounting', 'Nadine says good morning. Then she comes back.', 'It\'s nice when it\'s quiet. I didn\'t see anything, by the way. I saw it very clearly.'),
  'q9_agents_desk.d': say('Raj, IT', 'Raj stops at your desk with 340 sheets of paper.', 'Your invites. Atlas asked me to give you the originals.', 'raj'),
  'q10_memo.a': say('The next desk', 'Your neighbor reads your report standing up.', 'Page nine is about me. You\'re right. I don\'t know either.'),
  'q10_memo.d': say('Trent, 10x', 'Trent looks over the partition.', 'Did you read the memo? What does it say? I only shared it.', 'trent'),
  'q11_mit95.a': say('Someone from Finance', 'A man from Finance walks beside you for a while.', 'Up and to the right of what, exactly? I won\'t tell anybody.'),
  'q11_mit95.b': say('The cook', 'The cook puts down the ladle.', 'So a computer says chickpeas. I\'ve been saying chickpeas since 2009.'),
  'q11_mit95.d': say('The CEO', 'The CEO is at your desk with a clipboard.', 'Don\'t mind me. Do whatever you would have done.', 'boss'),
  'q12_amazon.c': say('Nadine, accounting', 'Nadine stands next to you at the window.', 'He took his plant. He didn\'t look angry. He looked like somebody on a school trip.'),
  'q13_16k.a': say('Nadine, accounting', 'Nadine looks into the loop.', 'There\'s only the one chair?'),
  'q13_16k.d': say('The next desk', 'The person at the next desk breathes out.', 'It was the stapler. I\'m buying that stapler.'),
  'q14_office_token.c': say('Someone from Finance', 'Finance has come up in person. That never happens.', 'Lentil soup. Sixty-one thousand dollars. I just wanted to shake your hand.'),
  'q14_office_token.d': say('Trent, 10x', 'Trent stands beside your screen, looking at the flat line.', 'How do you even know if you\'re working?', 'trent'),
  'q15_office_boss.a': say('Nadine, accounting', 'Nadine shows you her own review.', 'It says I have feelings about Q4. I don\'t. Can you teach me columns?'),
  'q17_office.a': say('The new hire', 'The new hire has paper dust up to the elbows.', 'I opened it, I pulled the paper, I closed it. It works! Does it always feel like this?'),
  'e_atlas_p.d': say('Nadine, accounting', 'Nadine passes your photo in the corridor.', 'It has caught something, though. That\'s how you look on Thursdays.'),
  'e_atlas_e.a': say('Raj, IT', 'Raj comes to look at your window.', 'I\'ve seen the log. It has saved your voice under "sincere, probably."', 'raj'),
  'e_atlas_e.d': say('Desmond, security', 'Desmond from the door has come up in the elevator.', 'Is it true about the airflow? I can pay a deposit.'),
  'e_fakecv.a': say('Your boss', 'Your boss is looking at the running screen from a safe distance.', 'Can it hear us?', 'boss'),
  'e_fakecv.c': say('A colleague', 'Somebody catches you at the door.', 'When you say synergize. Do I need to install something?'),
  'n_mention.c': say('Nadine, accounting', 'Nadine brings a second coffee and looks under Trent\'s desk.', 'Is he staying there? I need the outlet.'),
  // ------------------------------------------------ on campus and around town
  'q0_homework.b': say('The one from the third row', 'Someone from the third row waits for you at the door.', 'You checked the sources? We\'re supposed to check the sources?'),
  'q0_homework.c': say('The professor', 'The professor puts eleven essays on the desk, side by side.', 'I have read this essay eleven times. I am beginning to agree with it.', 'professor'),
  'q0_art_dead.b': say('An illustrator', 'Somebody with ink on their sleeve stops you outside the café.', 'I read what you wrote. I don\'t need anything. I just wanted to see your face.'),
  'q0_fingers.a': say('The café owner', 'The café owner has moved the poster to the window.', 'People come in and ask if he\'s all right. They stay for cake.'),
  'q0_fingers.c': say('The café owner', 'The café owner has been looking at the hands for a while.', 'Five. I counted them this morning, with my coffee. It\'s very calming.'),
  'cb_exchange.b': say('Your cousin', 'Your cousin is standing at the bottom of the stairs.', 'Bullish. Say it to me. Say it to my face.'),
  'ar_yourstyle.a': say('The neighbor from the first floor', 'The neighbor from the first floor points at your hands.', 'There\'s blue on you. Good. I was worried.'),
  'ar_festival.a': say('The man from logistics', 'The winner has paint on his good shoes.', 'It doesn\'t have an undo. How do you live like that?'),
};

type Shown = [from: string, at: string, text: string, who?: CastId];
/** Somebody holds the post in front of you. Any stranger's post will do. */
const SHOWN: Record<'office' | 'campus' | 'town', Shown[]> = {
  office: [
    ['Nadine, accounting', 'Nadine turns her screen towards you.', 'Have you seen this one?'],
    ['Two colleagues', 'Two people stop talking when you reach the coffee machine. One holds up a phone.', 'We were just reading this.'],
    ['Somebody from the third floor', 'Somebody from the third floor holds the elevator for you.', 'My wife sent me this. She said, "Isn\'t that where you work?"'],
    ['Raj, IT', 'Raj walks past without slowing down, phone held out.', 'You\'re on the internet again. I\'m not blocking it. I like it.', 'raj'],
    ['The new intern', 'The new intern is standing at your desk, very straight.', 'Sorry. Is this about here?'],
  ],
  campus: [
    ['The row behind you', 'Someone in the row behind you taps your shoulder.', 'You have to read this. Quietly.'],
    ['Someone in the canteen', 'In the canteen line, the person in front turns round with a phone.', 'I don\'t know you. I just think you should see this.'],
    ['Your roommate', 'Your roommate reads it out from the top bunk.', 'Listen to this one. I\'ll do the voice.'],
  ],
  town: [
    ['The barista', 'The barista slides your coffee over, and then a phone.', 'Seen this?'],
    ['A man at the bus stop', 'A man at the bus stop looks at his screen, then at you, then at his screen.', 'Huh.'],
    ['Your barber', 'Your barber stops cutting and holds his phone up to the mirror.', 'You\'ll have to read it backwards. It\'s worth it.', 'barber'],
    ['The woman from downstairs', 'The woman from downstairs catches you on the stairs, phone first.', 'My sister sent me this. From Canada!'],
  ],
};

/** Nobody speaks in lowercase. */
const spoken = (t: string) => t.replace(/(^|[.?!] )([a-z])/g, (_, a, b) => a + b.toUpperCase()).replace(/\bi\b/g, 'I').replace(/([a-z])$/, '$1.');

/** Which of your phone's messages somebody delivers in person instead. */
export function inPerson(s: GameState, e: Pick<GameEvent, 'id'>, choiceId: string, buzz: Buzz[], turn: number): Buzz[] {
  if (s.classId === 'neet' || s.classId === null) return buzz;
  const key = `${e.id}.${choiceId}`, at = SAID[key], extra = EXTRA[key];
  if (at) return buzz.map((b) => (b.kind === 'dm' ? { ...b, kind: 'say' as const, at, text: spoken(b.text) } : b));
  if (extra) return [extra, ...buzz];
  if (buzz[0]?.kind !== 'post' || turn % 3 !== 1) return buzz;
  const has = (f: string) => s.flags.includes(f);
  const list = SHOWN[(s.classId === 'white_collar' && !has('laid_off')) || has('junior_job') ? 'office' : s.classId === 'student' && !has('graduated') ? 'campus' : 'town'];
  const [from, where, text, who] = list[Math.floor(turn / 3) % list.length], { from: by, text: said, likes } = buzz[0];
  return [{ kind: 'say', from, at: where, text, ...(who ? { who } : {}), shown: { from: by, text: said, likes } }, ...buzz.slice(1)];
}
export const SAID_KEYS = [...Object.keys(SAID), ...Object.keys(EXTRA)];
