import type { GameEvent } from '../types/game';
import { ch, dm, ev, fx, push, x } from './eventKit';
import type { BuzzMap } from './eventKit';

/** Answers that used to end where they were given. Each of these comes back once, with what it turned into. */
export const TIE_EVENTS: GameEvent[] = [
  ev('t_plan_b', 0, 1, 'Echo', 'Somebody read your resume',
    'The one you quietly opened back when the bot did the work of 700 people. A small firm that repairs elevators wants to meet. They have one question about "Hobbies: reading." They want to know what.', [
      ch('H', 'Admit you made that up', fx(0, 4, 12, 0, 0), '"Good," said the owner. "The last one said Proust." She lent you a book about elevators. You finished it on the bus.', { bond: 1 }),
      ch('B', 'Show them a tool you built instead', fx(280, -4, 2, 8, 0), 'It predicts which elevator will stop next. It was right on the way down.'),
      ch('T', 'Use the offer to get a raise', fx(420, -6, -7, 0, 3), 'Your boss matched it and asked who else knew. The elevator people sent a card anyway: "Up to you."', { radar: 6 }),
      ch('O', 'Take the stairs, think about it', fx(0, 8, 3, 0, 0), 'Nine floors. You hadn\'t decided anything by the ground floor, but your legs had an opinion.'),
    ], { requiredFlag: 'plan_b', excludedFlag: 'laid_off', from: 7, speaker: 'client' }),
  ev('t_cookies', 0, 1, 'Echo', 'Your phone class has a waiting list',
    'You started with three retirees and a plate of cookies. Now there are forty names on a sheet by the door. One of them was nearly robbed by a voice that sounded like her grandson. She wants to go first.', [
      ch('H', 'Teach them all one safe word', fx(0, -5, 14, 0, 2), 'Forty families picked a word that night. The next caller asked for money and was asked for the word. He guessed "please."'),
      ch('B', 'Build them a button that checks the voice', fx(180, -6, 5, 9, 3), 'Large, red, one sentence long. They press it on their grandsons, their banks and you.'),
      ch('G', 'Film it: "Grandma vs. the machine"', fx(350, -4, -8, 0, 14), 'Six million views. She\'s been recognized at the pharmacy. She now charges for hellos.'),
      ch('O', 'Close the laptops, just have the cookies', fx(0, 11, 7, 0, 0), 'Somebody brought cards. Nobody was called by anybody for two hours.'),
    ], { requiredFlag: 'cookie_class', from: 9, speaker: 'granny' }),
  ev('t_vibe', 0, 1, 'Echo', 'The thing you vibe coded is still running',
    'Three days of work in three hours, you said. It has run ever since. This morning it stopped, and it turns out the whole company was standing on it. Raj has opened the file. He is very quiet.', [
      ch('B', 'Sit down and finally read it', fx(0, -9, 8, 13, 0), 'There was a comment on line 900, in your own words: "fix it please." You did. It took a week, and now you know what it does.', { bond: 1 }),
      ch('G', 'Type "fix it" one more time', fx(120, 3, -9, -2, 4), 'It runs. It is a different program now, but it runs. Raj has asked to be moved to another floor.', { bond: -1 }),
      ch('H', 'Tell everybody it was you', fx(-120, -5, 14, 0, 0), 'A silence in the meeting. Then four other people raised their hands.', { bond: 1 }),
      ch('T', 'Sell the company a "rewrite"', fx(600, -6, -8, 2, 0), 'You were paid twice for the same mistake. That is what experience means.'),
    ], { requiredFlag: 'vibe_native', from: 10, speaker: 'raj' }),
  ev('t_real_coder', 0, 1, 'Echo', 'There are two people left who can read it',
    'The machines wrote everything for a year. Now something deep in the bank has broken, and the machines keep apologizing to it. Raj gave them two names. His, and yours, because you learned it by hand.', [
      ch('B', 'Go in with Raj, all night', fx(700, -9, 8, 9, 2), 'It was a comma. You found it at 4:10 a.m. by reading. Raj has asked for the comma, framed.', { bond: 2 }),
      ch('T', 'Name a price with a pause in it', fx(1100, -6, -5, 2, 0), 'You said the number and then nothing. They filled the silence with a yes.'),
      ch('H', 'Teach their juniors to find it', fx(300, -4, 13, 3, 0), 'Six young people and one printout. The one who found it screamed. She has since bought a chair.', { bond: 1 }),
      ch('O', 'You are on a walk. Finish the walk', fx(0, 10, 4, 0, -2), 'The bank was closed for a day. People used coins and talked to each other. There were complaints, but not many.'),
    ], { requiredFlag: 'real_coder', from: 11, speaker: 'raj' }),
  ev('t_law_firm', 0, 1, 'Echo', 'The machine you put in the law firm has a doubt',
    'You promised it would never invent a case. It hasn\'t. Yesterday it wrote to its lawyer: "I am sixty percent sure your client did it." The lawyer has forwarded that to you with no text.', [
      ch('H', 'Tell her to ask the client', fx(0, -6, 12, 0, 0), 'She did. He had been waiting for somebody to ask since March. They settled by Friday.'),
      ch('B', 'Teach it when to keep quiet', fx(450, -5, -4, 8, 0), 'It now says "I have nothing to add," in a tone. The lawyers say it has finally understood the law.'),
      ch('T', 'Offer the doubt as a paid feature', fx(700, -7, -10, 0, 2), 'Every firm bought it. They keep it in a separate building.'),
      ch('O', 'Do not open the attachment', fx(0, 6, -3, 0, 0), 'Sixty percent of you slept very well.'),
    ], { requiredFlag: 'law_firm', from: 11, speaker: 'client' }),
  ev('t_dad_position', 0, 1, 'Echo', 'Dad wants to talk about "our position"',
    'You opened that account with him. He has checked it every morning, like the tomatoes. It is worth enough now for a new roof or a small boat. Your mother has asked which of you will tell him about the canoe.', [
      ch('H', 'Say: buy the boat', fx(0, 8, 13, 0, 0), 'He named it "Position." It leaks a little. He says that\'s how you know it\'s his.', { bond: 2 }),
      ch('T', 'Sell half, let the rest run', fx(400, 2, 3, 0, 0), 'He wrote "half" in the notebook and underlined it. He has explained the word to the mailman.', { bond: 1 }),
      ch('B', 'Build him an app that says when', fx(0, -3, -4, 8, 0), 'It says "not yet" in your voice. He says good night to it.'),
      ch('G', 'Post him: "My dad beat Wall Street"', fx(150, -5, -8, 0, 13), 'Four million people know his password hint now. It was "canoe."', { bond: -1 }),
    ], { requiredFlag: 'dad_invests', from: 9, speaker: 'dad' }),
  ev('t_honest', 0, 1, 'Echo', 'All 61 of them wrote back',
    'Your lowest post ever: "I\'m not sure what I\'m doing." Sixty-one people liked it. One of them has rented a room above a bakery and invited the other sixty. There\'s a chair with your name on it, spelled wrong.', [
      ch('H', 'Go, and sit in the wrong name', fx(0, 7, 15, 0, 0), 'Fifty-four came. Nobody was sure what they were doing. It smelled of bread, and it ran until the bakers arrived.'),
      ch('G', 'Turn it into a membership', fx(520, -7, -14, 0, 9), 'Nineteen dollars a month to be unsure together. The bakery has asked you to stop filming the bread.'),
      ch('B', 'Write them a tiny forum, no likes', fx(0, -3, 9, 7, 0), 'It has one button: "Me too." It is the slowest website you have ever loved.'),
      ch('O', 'Send your regrets, keep the invitation', fx(0, 6, 2, 0, -2), 'It\'s on the fridge. On bad days it\'s good to know there is a chair.'),
    ], { requiredFlag: 'honest_post', from: 8, speaker: 'stranger' }),
  ev('t_certified', 0, 1, 'Echo', 'They want to renew your certificate',
    'You were certified zero percent artificial. It has expired. The form asks whether, in the past year, you have used autocorrect, a map, or a dishwasher with opinions.', [
      ch('H', 'Fill it in honestly, all nine pages', fx(0, -4, 13, 0, 0), 'You came out at four percent. It was the dishwasher. They\'ve sent a smaller seal.'),
      ch('G', 'Sell your own certificates', fx(560, -5, -13, 0, 8), 'Yours is gold, and ten dollars cheaper. The first customer was the certificate office.'),
      ch('B', 'Have the model fill in the form', fx(0, 3, -9, 6, 0), 'Zero percent, it says. It was very sure. It has done this before.'),
      ch('O', 'Let it expire', fx(0, 9, 6, 0, -2), 'You went on being a person without paperwork. It\'s how the others do it.'),
    ], { requiredFlag: 'zero_percent', from: 8, speaker: 'suit' }),
  ev('t_first_class', 0, 1, 'Echo', 'The student with the bad sentence',
    'You taught that class once, and in week three somebody wrote a sentence nobody had ever written before. It was bad. Now it\'s the first line of a printed book. The author would like you to say a few words. By hand, if possible.', [
      ch('H', 'Read the bad sentence out loud', fx(0, 5, 14, 0, 3), 'You read it slowly. It is still bad. The room went silent the same way, and then somebody clapped who was not family.', { bond: 1 }),
      ch('B', 'Bring the machine\'s version, to compare', fx(0, -4, 2, 8, 4), 'The machine\'s was better in every way. Nobody remembers it.'),
      ch('T', 'Buy forty first editions', fx(-300, 4, 4, 0, 2), 'You\'re holding them long. The author has signed all forty and drawn a small bear in one.'),
      ch('O', 'Sit in the last row and listen', fx(0, 10, 8, 0, 0), 'The author saw you, lost the place, and found it again. That was the few words.'),
    ], { requiredFlag: 'taught_writing', from: 16, speaker: 'professor' }),
  ev('t_ketchup', 0, 1, 'Echo', 'Rosa has hung up the ketchup',
    'The tray from the red Monday, when nobody at the counter sold. She\'s varnished it. The five regulars have pooled their money and want you to manage it. It\'s in a pickle jar. It is not a small jar.', [
      ch('T', 'Take the jar, write everything down', fx(350, -8, 7, 0, 2), 'You report on Mondays, on a napkin. You are up nine percent and four pounds.', { bond: 1 }),
      ch('H', 'Say no, and show them how', fx(0, 3, 14, 0, 0), 'It took six lunches. They manage it themselves now. They vote by raising a fork.', { bond: 2 }),
      ch('G', 'Start "The Ketchup Fund," with a logo', fx(620, -8, -11, 0, 13), 'Three hundred strangers joined. Two real ketchup companies have written. One of them wants in.', { bond: -1 }),
      ch('O', 'Say: buy a better coffee machine', fx(0, 10, 7, 0, 0), 'They did. It has paid out every single morning since.', { bond: 1 }),
    ], { requiredFlag: 'ketchup', from: 8, speaker: 'rosa' }),
  ev('t_dad_talk', 0, 1, 'Echo', 'Dad knocks. He has never knocked',
    'Since the evening in the living room he has been thinking about what you said, and what you left out. He\'s holding two cups. "You don\'t have to talk," he says, and sits down on your floor, which takes a while.', [
      ch('H', 'Tell him the part you left out', fx(0, 9, 16, 0, 0), 'It was shorter out loud than it had been in your head. He nodded. "Me too," he said. "In \'91."', { bond: 2 }),
      ch('O', 'Drink the tea and say nothing', fx(0, 13, 9, 0, 0), 'Forty minutes. At the end he said "Good talk," and he meant it.', { bond: 1 }),
      ch('B', 'Show him what you do all night', fx(0, 3, 9, 6, 0), 'He asked good questions. He asked what it was for. You\'re still working on that one.', { bond: 1 }),
      ch('G', 'Say you\'re live right now', fx(200, -8, -13, 0, 9), 'He waved at the camera, politely, and took both cups back downstairs.', { bond: -2 }),
    ], { requiredFlag: 'dad_talk', from: 15, speaker: 'dad' }),
  ev('t_banana_kevin', 0, 1, 'Echo', 'Kevin will not leave the role',
    'You hired him to be Marcus for one afternoon. He has kept the suit. He gives talks. He has a wife, as Marcus. He is calling to ask, as Marcus, what Marcus should do about Kevin.', [
      ch('H', 'Take Kevin out for a sandwich', fx(-60, 5, 14, 0, 0), 'Halfway through he took the glasses off. "I like mustard," he said, surprised. Marcus hated mustard.'),
      ch('G', 'Give Marcus a second season', fx(650, -8, -14, 0, 14), 'Kevin has never been better. Kevin has not been seen.'),
      ch('T', 'Sell him the rights to Marcus', fx(500, -4, -7, 0, 0), 'He paid in Marcus\'s money. It was real. That worried you both.'),
      ch('B', 'Let the model be Marcus, free Kevin', fx(120, -3, -5, 8, 2), 'Marcus is available around the clock now. Kevin is playing a tree in Ohio, and the reviews are kind.'),
    ], { requiredFlag: 'kevin', from: 13, speaker: 'client' }),
];

export const BUZZ_TIES: BuzzMap = {
  t_plan_b: [dm('Elevator firm', 'Page 40 is the good part. Don\'t skip to the cables.'), push('LiftSense', 'Elevator 3 will stop in nine minutes. Consider the stairs.'), push('Calendar', 'Your boss added: "Loyalty chat," 15 min.'), push('Health', 'New record: 9 floors. Going down counts a little.')],
  t_cookies: [x('@scam_caller_no9', 'three grandmas in a row asked me for a safe word. what is happening out there', '212K'), dm('June', 'It says you are really you. I had wondered.'), x('@pharmacy_line', 'met THE grandma. she said hello and gave me a price list', '94K'), dm('June', 'You left your good plate here. That is how I know you are coming back.')],
  t_vibe: [dm('Raj, IT', 'Line 900. I printed it. It\'s on my wall. I\'m sorry and thank you.'), dm('Raj, IT', 'It has started greeting people. Did you ask it to greet people?'), dm('A colleague', 'mine is the payroll one. please never tell anyone. thank you for going first'), push('Invoices', 'Paid: "Rewrite of rewrite."')],
  t_real_coder: [dm('Raj, IT', 'I bought a frame. It\'s a very small frame.'), push('Your bank', 'Large deposit received. From us.'), x('@junior_no4', 'found a bug today by READING. with my EYES. i need to lie down', '76K'), x('@paid_in_coins', 'bank was down so the baker and i just trusted each other. weird day. nice day', '133K')],
  t_law_firm: [dm('The lawyer', 'He cried, then he thanked me, then he asked what I charge.'), push('CounselBot', 'I have nothing to add.'), x('@paralegal_pat', 'our software has doubts now. it costs extra. we keep it in the annex', '58K'), push('Inbox', '1 unread attachment. It can tell.')],
  t_dad_position: [dm('Mom', 'He sleeps in the boat. It is in the driveway.'), dm('Dad', 'HALF IS HOLDING. OTHER HALF ALSO HOLDING.'), dm('Dad', 'IT SAID NOT YET. I SAID SAME.'), dm('Dad', 'A man in Brazil calls me sir. What did you do.')],
  t_honest: [dm('No. 17 of 61', 'I took the leftover rolls. I hope that\'s fine. I wasn\'t sure.'), x('@bakery_below', 'the unsure people upstairs are charging money now. they seem quite sure', '41K'), push('MeToo-ish', '1 new "Me too." That\'s today\'s total.'), dm('No. 4 of 61', 'We left your chair where it is.')],
  t_certified: [push('Bureau of Persons', '4% is excellent. The median is a toaster.'), x('@seal_collector', 'the real certificate office is certified by some guy now', '87K'), push('Bureau of Persons', 'Your form was flawless. We have questions.'), dm('Your friend', 'expired?? you look fine to me')],
  t_first_class: [dm('The author', 'You read it worse than I wrote it. Thank you.'), x('@front_row_reader', 'the machine\'s line was perfect. i\'ve been thinking about the bad one for a week', '119K'), dm('The author', 'One of the forty has a bear. I won\'t say which.'), dm('The professor', 'I saw you back there. So did the author. Full marks.')],
  t_ketchup: [dm('Rosa', 'Napkin received. Table four asks what "nine percent" is in pancakes.'), dm('Rosa', 'They voted. Four forks to one. The one was a spoon.'), push('A ketchup company', 'We are flattered and our lawyers are also flattered.'), dm('Rosa', 'Come by. It does foam now.')],
  t_dad_talk: [dm('Mom', 'He came down smiling and washed both cups. What did you do?'), dm('Dad', 'GOOD TALK YESTERDAY.'), dm('Dad', 'I THOUGHT ABOUT IT. MAYBE IT IS FOR FUN.'), x('@was_in_the_chat', 'that dad with the two cups. man. i called mine', '304K')],
  t_banana_kevin: [dm('Kevin', 'Told my wife. She said she always preferred the mustard version.'), x('@mindset_marcus', 'Season two starts when you stop asking who I am.', '71K'), dm('Marcus', 'Pleasure doing business. Do I know you?'), x('@ohio_stage_mom', 'the tree in act two made me cry. who IS that', '22K')],
};
