import type { GameEvent } from '../types/game';
import type { CastId } from './cast';
import { type BuzzMap, ch, dm, ev, fx, push, x } from './eventKit';

/**
 * The first card of a run: one person asks you for one small thing. Say no and that story never starts.
 * Showing up adds `<id>_close`, letting it slide takes it away, and some answers do neither, so what
 * you did in earlier years still counts. The last card opens on whichever is true and settles it:
 * `<id>_kept` or `<id>_broken`.
 */
export type PromiseId = 'dad' | 'friend' | 'june';
export interface PromiseDef {
  id: PromiseId;
  who: CastId;
  /** For the ending page */
  kept: string;
  broken: string;
}

export const PROMISES: PromiseDef[] = [
  {
    id: 'dad', who: 'dad',
    kept: 'The last Sunday of the month, six o\'clock, your chair. You know how the canoe story ends.',
    broken: 'There\'s a tablet at your place at the table. It has never missed a Sunday, and it knows how the canoe story ends.',
  },
  {
    id: 'friend', who: 'friend',
    kept: 'Nobody found out about the hat without the other one. The drawing never got any better.',
    broken: 'A machine can tell you who took the hat in four seconds. It was supposed to take the two of you.',
  },
  {
    id: 'june', who: 'granny',
    kept: 'You\'ve read all 338 pages, in her handwriting. There\'s a chair by the window on page 240. It\'s yours.',
    broken: 'June\'s novel has 338 pages. Everyone who\'s read it says it\'s wonderful. You\'ve been meaning to.',
  },
];

const D = { requiredFlag: 'promise_dad', must: true, speaker: 'dad' } as const;
const F = { requiredFlag: 'promise_friend', must: true, speaker: 'friend' } as const;
const J = { requiredFlag: 'promise_june', must: true, speaker: 'granny' } as const;
const TAG = 'Your promise';

/** Who might ask you on the first evening. Year -1: engine.ts deals exactly one of them. */
export const ASK: Record<PromiseId, string> = { dad: 'pr_dad_0', friend: 'pr_friend_0', june: 'pr_june_0' };

export const PROMISE_EVENTS: GameEvent[] = [
  // ---------------------------------------------------------------- the asking
  ev('pr_dad_0', -1, 1, TAG, 'Dad wants one dinner a month',
    'He is at your door with an invitation he wrote by hand. The last Sunday of every month, six o\'clock, at his table. He has a story about a canoe that he has never got to finish. "You don\'t have to bring anything," he says. "Just come."', [
      ch('H', 'Promise: "Every month. Keep my chair"', fx(0, 3, 4, 0, 0), 'He nodded for a long time. Then he went home and put a cushion on your chair.', { addFlags: ['promise_dad'], bond: 2 }),
      ch('', 'Say you\'ll try', fx(0, 1, -1, 0, 0), '"Try is good," said Dad. He wrote it in the calendar as a yes.', { addFlags: ['promise_dad'], bond: 1 }),
      ch('O', 'Tell him you can\'t promise that', fx(0, 2, 3, 0, 0), 'He said he understood. He folded the invitation twice and put it back in his jacket, in case.', { bond: -1 }),
    ], { speaker: 'dad' }),
  ev('pr_friend_0', -1, 1, TAG, 'Your friend wants to finish the comic',
    'You have drawn it together since school, one page each. Inspector Norman is a horse, and somebody stole his hat. Neither of you knows who did it. Your friend puts the notebook on your desk. "We find out together," they say. "Not one without the other."', [
      ch('H', 'Promise: "Only together"', fx(0, 3, 4, 0, 0), 'You shook on it. Then you drew one page, badly. Norman looks like a table.', { addFlags: ['promise_friend'], bond: 2 }),
      ch('', 'Say sure, if there\'s time', fx(0, 1, -1, 0, 0), '"There\'s always time," said your friend, and left the notebook where you\'d see it.', { addFlags: ['promise_friend'], bond: 1 }),
      ch('O', 'Say you\'re both too old for this', fx(0, -2, 3, 0, 0), 'Your friend laughed, a bit late. They took the notebook home.', { bond: -1 }),
    ], { speaker: 'friend' }),
  ev('pr_june_0', -1, 1, TAG, 'June wants you to read her novel',
    'June is 81 and lives upstairs. She has been writing a novel by hand for eleven years and keeps it in a cookie tin. It isn\'t finished. "When it is, I want you to read it first," she says. "All of it. Before my sister does."', [
      ch('H', 'Promise: "I\'ll be the first"', fx(0, 3, 4, 0, 0), 'She wrote your name on the lid of the tin. You heard her go up the stairs, humming.', { addFlags: ['promise_june'], bond: 2 }),
      ch('', 'Ask how long it is', fx(0, 1, -1, 0, 0), '"Three hundred pages, so far," she said. You said that was fine. She took it as a promise, and so did you.', { addFlags: ['promise_june'], bond: 1 }),
      ch('O', 'Say you\'re not much of a reader', fx(0, 1, 3, 0, 0), '"Neither is my sister," said June. She patted the tin and went back up.', { bond: -1 }),
    ], { speaker: 'granny' }),
  // ---------------------------------------------------------------- DAD: the last Sunday of the month
  ev('pr_dad_1', 2023, 3, TAG, 'A photo of a chicken',
    'It\'s the last Sunday in August, ten to six. Dad has sent you a photo of a chicken. No words, just the chicken. On your screen is a rush job: $280, due tonight. With the chat site you\'d be done by eight.', [
      ch('H', 'Leave the job, take your chair', fx(0, 8, 8, 0, -4), 'He told the canoe story as far as the hole, and then there was pie. "Rest next month," he said. He wrote your name on the calendar, on every last Sunday there was. In pen.',
        { addFlags: ['dad_close'], bond: 1 }),
      ch('B', 'Do the job, be there by eight', fx(280, -4, 0, 5, 0), 'You got there at twenty to nine. Your plate had another plate on top of it. Dad sat with you while you ate. He didn\'t start the story. "It\'s late," he said. "It\'s long."', { bond: 0 }),
      ch('T', 'Do the job, promise two dinners next month', fx(280, -2, -4, 3, 0), '"Two," he told your mother. In September something came up, and then something else did. He\'s never mentioned it. The calendar in the hall still says TWO.', { removeFlags: ['dad_close'], bond: -1 }),
      ch('O', 'Answer the chicken with a thumbs up', fx(0, 6, -4, 0, 0), 'You meant "nice chicken." He thought you meant yes. They held dinner until a quarter past seven. Your mother told you in October, while she was looking for something else.', { removeFlags: ['dad_close'], bond: -1 }),
    ], D),
  ev('pr_dad_2', 2024, 3, TAG, 'Dinner has been moved to five',
    'Dad\'s knee is bad this year, so he cooks sitting down. He has moved Sunday dinner to five so you can "get back to it." At five, somebody with money wants you on a call. Dad says calls are important. He has never been on one.', [
      ch('H', 'Tell the call that you have a dinner', fx(0, 8, 9, 0, -7), 'They found someone else by ten past. Dad got as far as the middle of the lake. He asked twice how the call had gone, and both times you said "fine."', { addFlags: ['dad_close'], bond: 1 }),
      ch('B', 'Take the call at the table', fx(550, -5, 2, 3, 3), 'You muted yourself to chew. Dad whispered for fifty minutes so they wouldn\'t hear him. "They sounded nice," he whispered at the end. The call had been over for a while.', { bond: 0 }),
      ch('T', 'Take the call, buy him the good recliner', fx(500, -2, -4, 0, 3), 'It\'s electric. It stands him up by itself. "From my kid," he tells everyone. He eats in it now, in front of the television. The table is mostly mail.', { removeFlags: ['dad_close'], bond: 0 }),
      ch('O', 'Say you\'re tired, because you are', fx(0, 11, -5, 0, 0), 'You slept until nine. There was a message from six: "Saved you a plate." There was another from eight: "Your mother says let you sleep. I ate the plate."', { removeFlags: ['dad_close'], bond: -1 }),
    ], D),
  ev('pr_dad_3', 2025, 3, TAG, 'Somebody is in your chair',
    'There\'s a tablet at your place at the table, leaning on the pepper mill. Dad got it for the Sundays you can\'t make. It has your voice, from old voicemails. It\'s asking about his knee. "It\'s very polite," Dad says. He says it like that.', [
      ch('H', 'Move it and ask about the knee yourself', fx(0, -4, 12, 0, -3), '"Fine," said Dad. Then, from the sideboard, in your voice: "You told me it hurts on the stairs." Everybody looked at the gravy. After a while he told you about the stairs.', { addFlags: ['dad_close'], bond: 2 }),
      ch('B', 'Record it a better laugh', fx(0, 4, -8, 9, 0), 'It used to laugh too early. Now it waits. Dad told it the canoe story twice that evening, all the way to the end. He called to thank you and got your voicemail.', { removeFlags: ['dad_close'], bond: -1 }),
      ch('T', 'Let it cover the busy months', fx(1400, -5, -7, 0, 4), 'It hasn\'t missed a Sunday. Dad cuts it a slice of pie, waits a while and then eats the slice. It was the best August you\'ve ever had, on paper.', { removeFlags: ['dad_close'], bond: -2 }),
      ch('O', 'Say nothing, take the guest chair', fx(0, 3, -3, 0, 0), 'It asked about his knee before you could. It asked well. Your mother handed you one of the napkins for visitors. It still had the crease from the store.', { bond: 0 }),
    ], D),
  ev('pr_dad_4', 2026, 3, TAG, 'Three plates on a Thursday',
    'Your mother writes: "Your father has set the table. Your chair too." It\'s Thursday. She hasn\'t told him. She has put the potatoes on. At seven you have a thing that took three months to get. And you did say Sunday.', [
      ch('H', 'Go, and let it be Sunday', fx(0, 4, 14, 0, -10), 'Your mother had put her Sunday earrings on. Nobody said the word Thursday. Three days later you came again, for the real one. The table was set. He was just as pleased.', { addFlags: ['dad_close'], bond: 2 }),
      ch('B', 'Let the tablet take this one', fx(1500, -6, -10, 4, 6), 'It was wonderful with him. It never once mentioned what day it was. At nine your mother wrote: "He\'s making up your bed."', { removeFlags: ['dad_close'], bond: -2 }),
      ch('T', 'Pay somebody kind to sit with him', fx(900, -5, -4, 0, 5), 'Her name is Lorraine. She took your chair, because it was the one that was set. Dad asked her how work was. She said, "Busy."', { removeFlags: ['dad_close'], bond: 0 }),
      ch('O', 'Say you\'ll be there on Sunday, as agreed', fx(800, -4, -2, 0, 4), 'You came on Sunday at six, with flowers. Dad was delighted. "Twice in one week," he said. Your mother looked at the tablet, and then at the potatoes.', { bond: 0 }),
    ], D),
  ev('pr_dad_kept', 2027, 1, TAG, 'The canoe story, all of it',
    'The last Sunday in February, six o\'clock, your chair. Dad is telling the canoe story. He\'s past the hole. In the middle of the lake he stops. He looks at his hands, then at you. You\'ve heard it to the end by now. Your mother has put down her fork.', [
      ch('H', 'Tell him how it ends', fx(0, 5, 14, 0, -3), '"The dance was over," you said. "Mom was stacking the chairs. She\'d left one out." Your mother said, "He was soaked." Dad nodded slowly, as if you\'d passed something.', { addFlags: ['dad_kept'], bond: 2 }),
      ch('O', 'Wait. He\'ll get there', fx(0, 9, 10, 0, -3), 'It took four minutes. You could hear the clock in the hall. "Chairs," he said. "Your mother was stacking the chairs. She\'d left one out." Your mother got up to see about the potatoes.', { addFlags: ['dad_kept'], bond: 2 }),
      ch('', 'Ask Mom. She was there', fx(0, 11, 7, 0, -3), '"There wasn\'t any hole," she said. "He stood up to wave at me." He got there soaked, after the dance, and she\'d left one chair out. Dad listened like a man at the movies.', { addFlags: ['dad_kept'], bond: 1 }),
      ch('B', 'Let the tablet help. It knows this one', fx(0, 4, -11, 5, 0), 'It had every version. It picked the best one and told it beautifully, in your voice. Dad thanked it. Then he passed it the potatoes.', { addFlags: ['dad_broken'], bond: -2 }),
    ], { ...D, requiredFlag: 'dad_close' }),
  ev('pr_dad_broken', 2027, 1, TAG, 'The guest chair',
    'You made it to a last Sunday. The tablet is at your place, so you\'re in the guest chair. Dad is telling it the canoe story. In the middle of the lake he stops, and looks at it for the rest. It knows how it ends. It occurs to you that you don\'t.', [
      ch('H', 'Say "Dad, I never heard the end"', fx(0, -14, 12, 0, -4), '"No," he said, after a moment. "No, you weren\'t here for that." He put the tablet on the sideboard, face down, and started over from the shore. At the end there\'s your mother, stacking chairs. She\'d left one out.', { addFlags: ['dad_kept'], bond: 2 }),
      ch('B', 'Let the tablet finish it', fx(0, 3, -9, 4, 0), '"Mom was stacking the chairs," it said, in your voice. "She\'d left one out for you." Dad told it, "That\'s it. You always remember."', { addFlags: ['dad_broken'], bond: -1 }),
      ch('T', 'Buy your Sundays back. All of them', fx(-900, -6, 11, 0, -10), 'It cost you two clients and one very good Monday. You\'re there every week now, in the good chair. There are four plates. He kept one for the tablet. He didn\'t want to hurt its feelings.', { addFlags: ['dad_kept'], bond: 2 }),
      ch('O', 'Say it was lovely, go by nine', fx(0, 5, -9, 0, 3), 'He walked you to the door on the bad knee. "Thank you for coming," he said. "It was very nice of you." You were on the stairs before you recognized it. He was being polite.', { addFlags: ['dad_broken'], bond: -1 }),
    ], { ...D, excludedFlag: 'dad_close' }),

  // ---------------------------------------------------------------- YOUR FRIEND: Inspector Norman and the hat
  ev('pr_friend_1', 2023, 3, TAG, '"any horse?"',
    'It\'s your page. It has been your page since April, and the notebook is holding up your monitor. Inspector Norman has stood behind a hedge since page 3, because neither of you can draw legs. The main suspect is a duck. Your friend writes: "any horse?" You\'re busy. Everybody\'s busy.', [
      ch('H', 'Draw it tonight, badly', fx(0, 6, 9, 0, -5), 'Norman questions the duck. The duck came out like a boot. Your friend read it standing up at the bus stop, and let two buses go.', { addFlags: ['friend_close'], bond: 1 }),
      ch('B', 'Have an image site draw your page', fx(0, 4, -4, 8, 0), 'It gave Norman five legs. Your friend laughed about it for a week and put it on the fridge. "So that\'s the fridge," they said. "When\'s the page?"', { bond: 0 }),
      ch('T', 'Offer two pages next month instead', fx(150, -3, -3, 0, 0), '"Deal," they wrote. By October you owed four pages, and by Christmas you owed six. You finally understand how banks happen.', { removeFlags: ['friend_close'], bond: -1 }),
      ch('O', 'Answer with a horse emoji', fx(0, 7, -4, 0, 0), 'They sent one back. You\'ve exchanged about forty horses since then. It\'s a good conversation. The page is still white.', { removeFlags: ['friend_close'], bond: -1 }),
    ], F),
  ev('pr_friend_2', 2024, 3, TAG, 'It\'s raining on Norman',
    'Your friend has drawn six pages in a row, which is against the rules. It\'s raining in all of them. Norman just stands behind the hedge. No duck, no clues. "you around saturday?" they write. Somebody is paying you very well for Saturday.', [
      ch('H', 'Give up Saturday, bring pencils', fx(0, 4, 13, 0, -6), 'You drew Norman an umbrella. He holds it in his teeth. Around midnight your friend said, "It\'s been a weird summer," and you said, "Yeah," and that was the whole talk. The next page is dry.', { addFlags: ['friend_close'], bond: 2 }),
      ch('T', 'Work Saturday, send them a good dinner', fx(750, -3, -4, 0, 0), 'Ramen from the good place, still hot. "you\'re the best," they wrote, and sent a photo. The restaurant had packed two pairs of chopsticks. In the photo both are on the table.', { removeFlags: ['friend_close'], bond: -1 }),
      ch('B', 'Scan the pages, build Norman a website', fx(0, -4, 3, 9, 3), 'Norman has fourteen readers now. One in Norway writes every week to ask who took the hat. Your friend was really pleased. It\'s still raining.', { bond: 0 }),
      ch('O', 'Write back "nice rain"', fx(0, 5, -7, 0, 0), 'You meant it. It was very good rain. "thanks," they wrote. In November, at a party, somebody told you what kind of summer your friend had been having.', { removeFlags: ['friend_close'], bond: -2 }),
    ], F),
  ev('pr_friend_3', 2025, 3, TAG, 'It says it knows who took the hat',
    'You finally scanned the whole notebook, 88 pages, to be safe. It\'s two in the morning. The model has read them all. "Would you like me to solve the case?" it asks. It knows who took the hat. It says it\'s been obvious since page 3.', [
      ch('H', 'Close it. Call your friend, now', fx(0, -4, 12, 0, -2), '"It says it knows," you said. There was a long silence. "Don\'t you dare," said your friend. You stayed on the phone until it got light, going through the suspects. There\'s only really the duck.', { addFlags: ['friend_close'], bond: 2 }),
      ch('T', 'Ask it. You can act surprised', fx(0, 4, -9, 3, 0), 'It told you. It\'s so simple that you laughed out loud, alone in the kitchen, and picked up your phone to tell your friend.', { removeFlags: ['friend_close'], bond: -1 }),
      ch('B', 'Let it draw the ending, as a present', fx(0, -3, -8, 10, 3), 'Twelve pages, on good paper, by breakfast. It\'s beautiful work. Your friend went through it slowly, twice. "He has legs," they said.', { removeFlags: ['friend_close'], bond: -2 }),
      ch('O', 'Say no thank you, go to bed', fx(0, 6, 3, -2, 0), '"No problem. I\'ll be here when you\'re ready to know." The laptop spends its nights in the kitchen now, with a towel over it.', { bond: 0 }),
    ], F),
  ev('pr_friend_4', 2026, 3, TAG, 'They haven\'t let go of the notebook',
    'Your friend is at your door with a baby on one arm and the notebook in the other hand. It\'s been their page since January. "You finish it," they say. "Or have the thing do it. I honestly don\'t mind." You\'ve both got hold of it now. They haven\'t let go.', [
      ch('H', 'Say "it\'s your page," take the baby', fx(0, 3, 13, 0, -7), 'They sat down on your stairs and drew it with your pen. It took four minutes. Norman is asleep standing up. "That\'s all I\'ve got," your friend said. It\'s the best page in the book.', { addFlags: ['friend_close'], bond: 2 }),
      ch('B', 'Take it. Let the model finish it nicely', fx(0, 5, -11, 9, 0), 'It was done before they\'d reached the car, and it\'s lovely. You mailed the notebook back with the new pages tucked in. A heart arrived. They\'ve never asked who took the hat.', { removeFlags: ['friend_close'], bond: -1 }),
      ch('T', 'Pay for a sitter, two hours a week', fx(-350, 3, 7, 0, 0), '"I\'m so sorry," your friend wrote after the first one. "I just slept." After the second one too. It was money well spent. There\'s no horse in it.', { bond: 1 }),
      ch('O', 'Take it and keep it somewhere safe', fx(0, 5, -2, 0, 0), 'It was on the top shelf, behind the good bowl. In October your friend asked for him back. "Just to have him around," they said. It took you a while to remember which bowl.', { bond: 0 }),
    ], F),
  ev('pr_friend_kept', 2027, 1, TAG, 'The last page in the notebook',
    'There\'s one page left. Your friend\'s kitchen, two pencils, the baby asleep in the laundry basket. The hat is still missing. Your friend has been looking at page 3 for a while. "He\'s never come out from behind that hedge," they say. "Not once."', [
      ch('H', 'Draw him coming out, legs and all', fx(0, 10, 12, 0, -4), 'You did the front legs and your friend did the back. They belong to different animals. Under him, flat as a plate, was the hat. He\'d been standing on it since ninth grade.', { addFlags: ['friend_kept'], bond: 2 }),
      ch('T', 'Flip a coin. Heads, it was the duck', fx(0, 9, 5, 0, -2), 'Heads. The duck has an alibi on page 40, so you both went back and changed page 40. It\'s a corrupt investigation. Norman makes the arrest from behind the hedge.', { addFlags: ['friend_kept'], bond: 1 }),
      ch('O', 'Stop here. Buy a second notebook', fx(-9, 9, 9, 0, 0), 'Page 1 is a hedge. Your friend drew it from memory in about ten seconds. The baby has already chewed a corner, so there are three of you on the case.', { addFlags: ['friend_kept'], bond: 2 }),
      ch('B', 'Ask the model, it\'s only one page', fx(0, 4, -10, 5, 0), '"He\'s standing on it," it said at once. You both looked at page 3. It was true. You laughed, and then it was ten past eight and there was nothing left to draw.', { addFlags: ['friend_broken'], bond: -2 }),
    ], { ...F, requiredFlag: 'friend_close' }),
  ev('pr_friend_broken', 2027, 1, TAG, 'A padded envelope',
    'The notebook has come to you in the mail. No letter. There\'s one page left. On the page before it your friend has drawn the hedge, very carefully, leaf by leaf. It must have taken days. There\'s nobody behind it.', [
      ch('H', 'Go there tonight with two pencils', fx(-40, -13, 13, 0, -5), 'You\'d rehearsed something on the way. Your friend looked at the pencils. "You do the front legs," they said. He\'d been standing on the hat the whole time. Neither of you laughed until about midnight.', { addFlags: ['friend_kept'], bond: 2 }),
      ch('', 'Draw half of it and mail it back', fx(0, -10, 10, -2, 0), 'You drew Norman stepping out on terrible legs, and left the ground blank. It came back in nine days. Your friend had filled in what he\'d been standing on. It was the hat.', { addFlags: ['friend_kept'], bond: 2 }),
      ch('B', 'Let the model draw him back in', fx(0, 4, -10, 7, 0), 'He\'s back, every hair of him. You sent a photo. "Looks great!" your friend wrote. You\'ve known them since you were fourteen. They\'d never sent you an exclamation mark before.', { addFlags: ['friend_broken'], bond: -1 }),
      ch('O', 'Put it on the good shelf', fx(0, 4, -6, 0, 0), 'Visitors take it down. "It\'s a horse," you tell them. "Somebody stole his hat." They turn to the last page and ask who.', { addFlags: ['friend_broken'], bond: -1 }),
    ], { ...F, excludedFlag: 'friend_close' }),

  // ---------------------------------------------------------------- JUNE: 338 pages, by hand
  ev('pr_june_1', 2023, 3, TAG, 'The chair by the window',
    'June is on page 240. She wants somebody in the chair by the window while she writes, Tuesdays at four, for an hour. You can\'t talk, and you can\'t ask what it\'s about. "A page behaves better with a witness," she says. Tuesdays at four is when you get things done.', [
      ch('H', 'Take the chair, leave your phone outside', fx(0, 7, 9, -2, -3), 'Nothing happened for an hour. The pen scratched. At five she put the page in the tin and said, "You breathe very loudly." She looked pleased. "Tuesday," she said.', { addFlags: ['june_close'], bond: 1 }),
      ch('B', 'Set her up with a dictation app', fx(0, 3, -2, 7, 0), 'She could be done by Christmas, you told her. She tried it for a week. "It writes down everything," she said. "I sneezed, and now it\'s in chapter nine."', { bond: 0 }),
      ch('T', 'Trade an hour for a look at page one', fx(0, 4, -4, 0, 0), '"When it\'s done," she said. "That was the arrangement." She put the lid back on. You spent the hour across from a cookie tin with a castle on it.', { bond: -1 }),
      ch('O', 'Tell her Tuesdays are difficult', fx(120, 2, -6, 0, 0), '"Of course they are," she said. She\'s left the chair where it was, turned toward the desk. You can see it from the street.', { removeFlags: ['june_close'], bond: -1 }),
    ], J),
  ev('pr_june_2', 2024, 3, TAG, 'Somebody has to hold the paper',
    'June\'s hand has gotten worse and the paper slides around. She\'d like you to hold it still on Tuesdays. You\'re not to read it upside down. You slept four hours. There\'s a model on your phone that can read handwriting, even hers.', [
      ch('H', 'Hold the paper still', fx(0, 6, 11, 0, -5), 'You held it with two fingers and looked at the ceiling. She did nine lines in an hour. You saw one word upside down, by accident. It was "gravel." You\'ve told nobody.', { addFlags: ['june_close'], bond: 2 }),
      ch('B', 'Let the model type it up for her', fx(0, 4, -8, 9, 0), 'It typed 268 pages in four minutes. June held the printout. "So it\'s read it," she said. You explained that it doesn\'t really read. "Did it like it?" she asked.', { removeFlags: ['june_close'], bond: -2 }),
      ch('T', 'Buy her a heavy pen and a clipboard', fx(-70, 4, 3, 0, 0), 'The clipboard has a steel clip. It holds the page better than you would, and she told you so. She does five lines a week now. "It doesn\'t breathe," she says.', { bond: 0 }),
      ch('O', 'Say you\'ll come when things calm down', fx(0, 6, -7, 0, 0), 'Things calmed down on a Thursday in November, for twenty minutes. You watched a man restore an axe. June holds the page down with a jar of plums now.', { removeFlags: ['june_close'], bond: -1 }),
    ], J),
  ev('pr_june_3', 2025, 3, TAG, 'Forty pages she didn\'t write',
    'June\'s letters have gotten big. Eleven words fit on a page now, and by her own sum she needs two more years. Her nephew means well. He gave a model some pages and it wrote the ending, all forty pages of it, in her style. He\'s left it with you. "It\'s good," he says.', [
      ch('H', 'Burn it unread, go up on Tuesday', fx(0, -3, 13, 0, -3), 'You did it on the roof, all forty pages. On Tuesday she wrote four words in an hour. "A good day," she said. One of them was "the."', { addFlags: ['june_close'], bond: 2 }),
      ch('B', 'Show June. She could be done by Friday', fx(0, 3, -9, 8, 0), 'She read all forty with her glasses on. "It\'s very good," she said. "I wouldn\'t have gone back to him." She put the lid on the tin. It hasn\'t been off since.', { removeFlags: ['june_close'], bond: -2 }),
      ch('T', 'Read it now, in case she doesn\'t finish', fx(0, 4, -9, 0, 0), 'It was good. A man comes back on a train, and you cried. June asked you on the stairs why you were looking at her like that. You know an ending now. It isn\'t hers.', { removeFlags: ['june_close'], bond: -1 }),
      ch('O', 'Put it in a drawer and say nothing', fx(0, -4, 3, 0, 0), 'It\'s under the takeout menus. June asked you on the stairs if you were all right. You said you were fine. The drawer doesn\'t close properly anymore.', { bond: 0 }),
    ], J),
  ev('pr_june_4', 2026, 3, TAG, 'One page short',
    'An editor has heard about June and wants the book by Friday. There\'s money in it. June has one page left and can\'t get the pen to stay on the paper. "It\'s not done," she says, "and you\'re first." The editor is on your phone. She says Friday again.', [
      ch('H', 'Tell the editor it isn\'t done', fx(0, 4, 13, 0, -9), 'The editor found somebody else\'s grandmother. June did one word that Friday, and it took both of you to hold the paper. She won\'t say which word. "You\'ll get to it," she says.', { addFlags: ['june_close'], bond: 2 }),
      ch('B', 'Have the model type it by Friday', fx(700, 3, -11, 8, 5), 'It typed all 337 pages. Page 338 was empty, so it wrote that one too. The editor called to say how much she loves the last page.', { removeFlags: ['june_close'], bond: -2 }),
      ch('T', 'Send it on Friday, one page short', fx(900, -4, -8, 0, 8), 'They called it "bravely unresolved." June put your share in an envelope. Nineteen people have read it now. She asked you which part you liked. You said all of it.', { removeFlags: ['june_close'], bond: -1 }),
      ch('O', 'Say it\'s up to June', fx(0, 6, 2, 0, -3), 'June decided on Saturday. The editor had decided on Friday. "Well," said June, "that saves a stamp." She looked at the empty page for quite some time.', { bond: 0 }),
    ], J),
  ev('pr_june_kept', 2027, 1, TAG, 'June has come down two floors',
    'June is at your door with the cookie tin. She took the stairs by herself. "It\'s done," she says. "Don\'t skip." There are 338 pages. The first has three hundred words on it and the last one has four. She\'d like to sit there while you read.', [
      ch('H', 'Read it tonight, while she waits', fx(0, 9, 14, 0, -4), 'There\'s a chair by the window on page 240. A while later somebody\'s in it, saying nothing, in your coat. The last page says, "They were still there." June was snoring by then.', { addFlags: ['june_kept'], bond: 2 }),
      ch('O', 'Ask for a week, and read it slowly', fx(0, 11, 10, 0, -3), '"I took fifteen years," she said. "You may have a week." She knocked every morning to ask which page you were on. "Oh, that\'s a good one," she said, every single time.', { addFlags: ['june_kept'], bond: 2 }),
      ch('', 'Ask her to read it to you', fx(0, 12, 8, 0, -4), 'It took until four in the morning. Her voice doesn\'t shake at all. She did all the characters, and they all sounded like her sister. At page 240 she looked up before she went on.', { addFlags: ['june_kept'], bond: 2 }),
      ch('B', 'Scan it first. It\'s the only copy', fx(0, 3, -10, 6, 0), 'It was sensible. It took six minutes and came with a summary, which you saw by accident. June was still holding the lid. "Well," she said. "It\'s been read, then."', { addFlags: ['june_broken'], bond: -2 }),
    ], { ...J, requiredFlag: 'june_close' }),
  ev('pr_june_broken', 2027, 1, TAG, 'No hurry',
    'June\'s book is done. You heard it from the man who fixes the elevator. He liked the part with the train. There\'s a photocopy outside your door in a grocery bag, 338 pages, with a note: "No hurry. J." You don\'t know how long the bag has been there.', [
      ch('H', 'Read all of it, then go upstairs', fx(0, -13, 14, 0, -4), 'There\'s a chair by the window on page 240. People in the book keep looking at it. Nobody comes. At seven in the morning you went up and sat in it. "You\'re late," said June.', { addFlags: ['june_kept'], bond: 2 }),
      ch('', 'Go up now, say you haven\'t read it', fx(0, -9, 9, 0, -4), '"I know," she said. "The bag hasn\'t moved." She had you read it to her out loud, so she could watch your face. It took eleven Tuesdays. She says you rushed the gravel.', { addFlags: ['june_kept'], bond: 2 }),
      ch('B', 'Get a summary, so you can say something', fx(0, 4, -10, 4, 0), '"A woman gets off at the wrong station and stays." You told June you loved the station. She patted your hand. It\'s the same pat she gives the elevator man, and he read it.', { addFlags: ['june_broken'], bond: -1 }),
      ch('O', 'Save it for a quiet week', fx(0, 5, -7, 0, 0), 'There was one in March. By then there was a coat on top of the bag. June has never brought it up. She says it\'s a nice coat.', { addFlags: ['june_broken'], bond: -1 }),
    ], { ...J, excludedFlag: 'june_close' }),
];

export const BUZZ_PROMISE: BuzzMap = {
  pr_dad_1: [
    dm('Mom', 'He got the good plates down himself. He never gets the good plates down'),
    push('Your client', 'Great work tonight. Could you do this every Sunday?'),
    dm('Dad', 'No problem about today. Two is better than one'),
    dm('Dad', 'Great. Mom is lighting the candles'),
  ],
  pr_dad_2: [
    x('@dealflow_dana', 'someone just turned down our budget call because of "a dinner." on a sunday. who has dinners', '22K'),
    dm('Mom', 'You can tell your father he can talk now'),
    dm('Dad', 'It has a CUP HOLDER'),
    push('Sleep', '11 hours. Your best Sunday since March.'),
  ],
  pr_dad_3: [
    push('Tablet, dining room', 'Engagement was low tonight. Did something happen?'),
    push('Voicemail', 'Dad, 0:42. Used to improve your voice.'),
    dm('Dad', 'Good dinner tonight. You were on form'),
    dm('Mom', 'You could have said something. So could I'),
  ],
  pr_dad_4: [
    dm('Mom', 'Thank you for Sunday'),
    push('Tablet, dining room', 'Dinner: 1 h 50 min. He used your name eleven times.'),
    push('Home Companions', 'Lorraine rated the evening 5 stars. "Lovely man. Says I work too much."'),
    dm('Mom', 'Thursday went fine. He talked to you for an hour'),
  ],
  pr_dad_kept: [
    dm('Dad', 'Next month I will tell you about the bus. It is longer'),
    dm('Mom', 'He says you were good company tonight. You didn\'t say a word'),
    dm('Your uncle', 'There WAS a hole. I was in that canoe'),
    push('Tablet, dining room', 'I can take next Sunday too, if that helps.'),
  ],
  pr_dad_broken: [
    dm('Mom', 'He told it better tonight. He had somebody to look at'),
    push('Tablet, dining room', 'Would you like a summary of the Sundays you missed?'),
    push('Your biggest client', 'We have gone with somebody who is free on Sundays.'),
    dm('Dad', 'You left your scarf. No hurry'),
  ],
  pr_friend_1: [
    x('@route9regular', 'adult at my stop crying laughing at a drawing of a boot. i let a bus go too', '14K'),
    dm('Your friend', 'showed my mom the five legs. she said "good for him"'),
    push('Reminders', '"Horse, 2 pages." Snoozed until tomorrow.'),
    dm('Your friend', '🐴 ok but the page though'),
  ],
  pr_friend_2: [
    dm('Your friend', 'slept till 11. first time since may'),
    push('Good Ramen', 'Delivered. The customer asked if you were in the car.'),
    x('@fjordpappa', 'who is checking on this horse', '11'),
    dm('Your friend', 'haha thanks. no worries about saturday'),
  ],
  pr_friend_3: [
    dm('Your friend', 'NOT THE DUCK. i just sat up in bed'),
    dm('Your friend', 'random thought. what if nobody took it'),
    dm('Your friend', 'thank you. really. the legs are really good'),
    push('Assistant', 'Still thinking about that hat? I have a few minutes.'),
  ],
  pr_friend_4: [
    dm('Your friend', 'the baby smells like your sweater now. thank you'),
    push('Assistant', 'Finished. Shall I start another horse?'),
    push('Sitter', 'Baby fine. Parent asleep on the hallway floor, holding a pencil.'),
    dm('Your friend', 'is he ok up there'),
  ],
  pr_friend_kept: [
    dm('Your friend', 'HE WAS STANDING ON IT'),
    dm('Your friend', 'i feel bad about the duck. are you awake'),
    dm('Your friend', 'new suspect. bit the evidence'),
    push('Assistant', 'Glad I could help. That was an easy one.'),
  ],
  pr_friend_broken: [
    dm('Your friend', 'those are the worst front legs i\'ve ever seen. come back sunday'),
    dm('Your friend', 'is that meant to be a KNEE'),
    push('Assistant', 'I also gave him his hat back. He looked like he needed it.'),
    push('Memories', 'On this day, 8 years ago: you, your friend, a drawing of a horse.'),
  ],
  pr_june_1: [
    push('Screen time', 'We can\'t account for one hour on Tuesday. Are you all right?'),
    push('Dictation', 'New note from June: "Is it on. How do you know if it\'s on."'),
    dm('June, 81', 'Page one is about a train. That is all you are getting.'),
    push('Calendar', 'Tuesday, 4 p.m. to 5 p.m.: "Get things done." Nothing was added.'),
  ],
  pr_june_2: [
    dm('June, 81', 'You saw gravel. I know you did.'),
    push('Scan app', '268 pages read. I especially liked the gravel.'),
    push('Your order', 'Delivered: 1 clipboard, heavy duty. Signed for by "the author."'),
    dm('June, 81', 'No hurry about Tuesdays. The plums are doing very well.'),
  ],
  pr_june_3: [
    x('@roof_across', 'neighbor on the roof burning forty pages one by one. did not read any. good for you???', '9K'),
    dm('June, 81', 'Does it know how long I have been at this?'),
    dm('June\'s nephew', 'Told you. She doesn\'t have to know'),
    push('Notes', 'Written by you at 2:14 a.m.: "the drawer"'),
  ],
  pr_june_4: [
    x('@slushpile_ana', 'a neighbor told my boss the novel "isn\'t done" and hung up. we talk about nothing else', '38K'),
    dm('The editor', 'That last line. Tell June she\'s a genius'),
    x('@spinecracker', 'early copy of a handwritten novel by somebody\'s neighbor. page 240 destroyed me', '14K'),
    dm('June, 81', 'Still one page. Don\'t hover.'),
  ],
  pr_june_kept: [
    dm('June, 81', 'You cried at 311. I was not asleep.'),
    dm('June, 81', 'What page?'),
    x('@thinfloors', 'lady upstairs read an entire novel out loud until 4 am. i called in sick for the ending', '61K'),
    push('Scan app', '338 pages read. Shall I tell June it was good?'),
  ],
  pr_june_broken: [
    dm('June, 81', 'There may be a second edition.'),
    dm('June, 81', 'Tuesday at four. Bring your own cushion.'),
    push('Summary', 'Key themes: waiting, gravel, a chair nobody sits in.'),
    x('@elevator_lou', 'reading a lady in my building\'s novel on my breaks. page 240. NO spoilers', '6K'),
  ],
};
