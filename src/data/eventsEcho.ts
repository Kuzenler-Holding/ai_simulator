import type { GameEvent } from '../types/game';
import { ch, ev, fx, N, post, S, W } from './eventKit';

/** Cards that exist only because of something the player did. `from` is the first quarter they may appear. */
const echo = (flag: string, from: number, extra: object = {}) => ({ requiredFlag: flag, from, ...extra });
/** Not tied to a date or a decision: everyday life between the headlines. */
const life = (from: number, extra: object = {}) => ({ from, ...extra });

export const ECHO_EVENTS: GameEvent[] = [
  ev('e_copypaste', 0, 1, 'Echo', 'The email from "Academic Integrity"',
    'Somebody is running every document from the winter of 2022 through a new tool. Yours lit up like a birthday cake. The subject line is just your name and a period.', [
      ch('H', 'Own it, offer to redo it by hand', fx(0, -9, 15, 0, 0), 'You rewrote it over a weekend. It was worse and it was yours. They framed the second one, as an example.', { removeFlags: ['early_copypaster'] }),
      ch('G', 'Say your account was hacked', fx(0, -4, -12, 0, 0), 'By whom? "Someone who wanted me to do well." They wrote that down slowly.', { addFlags: ['liar_file'] }),
      ch('B', 'Prove the tool flags everything', fx(0, -5, 3, 9, 4), 'You ran the company motto through it: 98% machine. In fairness, that one probably is.'),
    ], echo('early_copypaster', 4)),
  ev('e_liar_file', 0, 1, 'Echo', 'A thin file with your name on it',
    'A background check found a note: "Claims hacker improved their work." The person reading it aloud has to stop and drink some water. You\'re being considered for something. Were being considered.', [
      ch('H', 'Laugh first, then tell the truth', fx(350, 3, 13, 0, 0), '"I\'ve read four hundred of these," they said, "and you\'re the first one who blushed." You got it.', { removeFlags: ['liar_file'] }),
      ch('G', 'Double down: "He was a gifted hacker"', fx(0, -7, -9, 0, 6), 'They thanked you for your time. The story is now told at their holiday party. You\'re the villain and also the hacker.'),
    ], echo('liar_file', 8)),
  ev('e_dad_nvda', 0, 1, 'Echo', '"Video games? No thanks"',
    'Dad has just seen what Nvidia did since that evening in 2022. He\'s done the calculation on the back of an envelope. He has shown the envelope to the neighbors, the mailman and the dog.', [
      ch('T', 'Open an account with him', fx(250, -3, 6, 0, 0), 'He put in $200 and calls it "my position." He checks on it like a tomato plant.', { addFlags: ['dad_invests'] }),
      ch('H', 'Say "we had a nice evening, though"', fx(0, 9, 8, 0, 0), 'He looked at the envelope, then at you. "We did," he said. He used it for a shopping list.'),
    ], echo('dad_no_thanks', 6)),
  ev('e_dad_oracle', 0, 1, 'Echo', 'Dad quoted the machine to a real estate agent',
    'The screenshot you made him in 2022, "the house will triple," has become a legal position. He has refused two offers. The agent, pale, asks if you could please talk to him.', [
      ch('H', 'Confess that you made it say that', fx(0, -6, 13, 0, 0), 'A long pause. "So it wasn\'t the computer?" "No. It was me." "Well," he said, "I trust you more anyway." That was worse.'),
      ch('G', 'Make him a newer screenshot', fx(420, 0, -11, 3, 0), '"Sell to the second bidder." He sold within the hour and gave you a cut for "technical support."'),
    ], echo('dad_oracle', 7)),
  ev('e_notemuse', 0, 1, 'Echo', 'NoteMuse Pro has real customers',
    'You made it up for a LinkedIn list. Since then, someone registered the name, built it, and raised two million dollars. The founder wants to meet you. He calls you "the visionary."', [
      ch('T', 'Accept a small slice of the company', fx(900, -3, -4, 0, 7), 'You are an adviser to something you invented as a joke. Your advice, so far: "bigger logo."'),
      ch('G', 'Invent number 49', fx(0, 3, -8, 0, 13), '"MuseNote Ultra." Eleven minutes later your phone rang.'),
      ch('H', 'Tell him the truth', fx(0, 4, 12, 0, 0), 'He nodded for a while. "Honestly," he said, "that\'s more validation than most of us had."'),
    ], echo('notemuse', 5)),
  ev('e_spaghetti', 0, 1, 'Echo', 'The spaghetti test: zero errors',
    'The new video is perfect. He twirls. He chews. He dabs a corner of his mouth. Someone found your post from 2023, "in 5 years we won\'t be able to tell," and it is everywhere. It took three.', [
      ch('G', 'Announce your next prediction', fx(480, -5, -6, 0, 18), '"In 5 years the spaghetti will watch us." It makes no sense. Three newspapers printed it.', post('X', '@fork_theory', 'this person called it in 2023 and nobody listened. what else do they know', '182K')),
      ch('H', 'Post a video of yourself eating, badly', fx(0, 7, 12, 0, 8), 'Sauce on the chin, one noodle lost forever. Top comment: "finally, a human."'),
      ch('T', 'Put money on what comes next', fx(650, -6, 0, 3, 0), 'You bought shares in a company that makes proof that things are real. It\'s a company with a very big stamp.'),
    ], echo('spaghetti_prophet', 11)),
  ev('e_raj', 0, 1, 'Echo', 'Raj would like his coffee now',
    'Raj from IT, who once minimized a window with your name in it, is standing at your desk. "Remember 2023?" he says. He needs somebody to say he was with them on Thursday.', [
      ch('G', 'He was with you on Thursday', fx(0, -7, -9, 0, 0), 'All day. You had salads. It turns out that on Thursday the CFO\'s inbox replied to everyone with a poem. It was a good poem.', { radar: -12 }),
      ch('H', 'Say you can\'t, but buy the coffee', fx(-5, 2, 11, 0, 0), 'He sighed. "That\'s fair." Over the coffee he fixed your laptop, the thing with the fan. You\'re even, somehow.', { radar: -5 }),
    ], echo('raj_knows', 6, { classes: W, excludedFlag: 'laid_off' })),
  ev('e_snake', 0, 1, 'Echo', 'Your friend\'s new startup is doing well',
    'The one whose customers you took. She\'s on a magazine cover. In the interview they ask what drives her. "Someone I used to trust," she says. She\'s looking right into the lens.', [
      ch('H', 'Write to her and don\'t explain', fx(0, -7, 15, 0, 0), '"I\'m sorry. That\'s all." It took her nine days. "Ramen?" she wrote.', { removeFlags: ['snake'], addFlags: ['founder_friend'] }),
      ch('T', 'Invest in her, anonymously', fx(-400, 2, 6, 0, 0), 'She found out in a week. She kept the money. There\'s a line in the report now: "Snake, 0.4%."'),
      ch('G', 'Tell people you inspired her', fx(0, -4, -11, 0, 11), 'Technically correct. The comments agree, in detail.'),
    ], echo('snake', 8)),
  ev('e_founder', 0, 1, 'Echo', '"Chat with your DOCX" got acquired',
    'The idea was born at 2 a.m. over ramen, and you were there. Your friend has just sold it. There\'s an envelope for you with a note: "For the broth."', [
      ch('H', 'Take it and book the ramen place', fx(1200, 9, 6, 0, 0), 'The whole place, for one night. The chef asked what you were celebrating. "File formats," you both said.'),
      ch('T', 'Put it straight into the market', fx(1500, -3, 0, 0, 0), 'Your friend asked what you did with it. You said "I\'m letting it work." They looked a little sad for the money.'),
    ], echo('founder_friend', 9)),
  ev('e_scab', 0, 1, 'Echo', 'The episode you wrote in 14 minutes is a cult classic',
    'Students are writing papers on the scene where everyone gets amnesia. A film club has invited "the author" to speak. The writers who were on strike that week have also bought tickets. Front row.', [
      ch('H', 'Go, and tell them how it was made', fx(0, -10, 17, 0, 3), 'It was very quiet. Then a woman in the front row said, "The second death was funny, though." It was the only part you had written yourself.', { removeFlags: ['scab'] }),
      ch('G', 'Explain what the amnesia "means"', fx(300, -4, -13, 0, 9), '"It\'s about forgetting." You got a standing ovation from everybody except row one.'),
    ], echo('scab', 9)),
  ev('e_picket', 0, 1, 'Echo', 'The writer from the picket line has a pilot',
    'She\'s the one with the joke. The studio wants "real voices" now and she needs someone in the room who knows how the machine thinks, so the characters don\'t. She remembered you.', [
      ch('H', 'Join the writers\' room', fx(850, -4, 14, 0, 7), 'Eight people arguing for three hours about one word. The word was "anyway." It got the biggest laugh in the show.'),
      ch('B', 'Build the tool that spots machine lines', fx(700, -3, 5, 9, 0), 'It rings a small bell whenever somebody says "It\'s not just X, it\'s Y." The bell has a chair in the room now. It has a credit.'),
    ], echo('picket_friend', 10)),
  ev('e_spreadsheet', 0, 1, 'Echo', 'Five red names, one familiar face',
    'The barista handing you your coffee was row three in your efficiency spreadsheet. He writes your name on the cup. He spells it perfectly. He always did pay attention to detail.', [
      ch('H', 'Sit down and tell him about the spreadsheet', fx(0, -9, 16, 0, 0), '"I know," he said. "It was in the metadata." He let you sit with that. Then he brought you a cookie. It\'s the worst cookie you\'ve ever eaten and it tasted wonderful.', { removeFlags: ['spreadsheet_guilt'] }),
      ch('T', 'Leave a very large tip', fx(-120, -5, 3, 0, 0), 'He put it in the shared jar without looking. You now take the long way to work.'),
    ], echo('spreadsheet_guilt', 7, { classes: W })),
  ev('e_defender', 0, 1, 'Echo', 'The five you stood up for',
    'They started a small company together after the layoffs. They\'re doing fine. There are five desks, and a sixth with a plant on it. "It\'s been watered for a while now," one of them says.', [
      ch('H', 'Do a project with them at night', fx(900, -5, 9, 5, 0), 'Nobody made a slide. You finished at eight and somebody\'s kid had drawn all of you. In the picture you have a cape.'),
      ch('T', 'Buy a small share', fx(-500, 4, 6, 0, 4), 'They asked what you wanted in return. You said "a say about the plant." It\'s in the contract.', { addFlags: ['sixth_desk'] }),
    ], echo('team_defender', 8, { classes: W })),
  ev('e_told', 0, 1, 'Echo', 'They have come for a prediction',
    'Since your "Called It" thread, 3,000 people have had alerts on for you. This week something is wrong with the news and they are all typing at once: "Did you call it?"', [
      ch('G', 'Say "yes" and nothing else', fx(180, -7, -9, 0, 16), 'It got 40,000 likes. Then someone asked what "it" was. You\'ve been offline since.'),
      ch('H', 'Say "I have never called anything"', fx(0, 6, 14, 0, -7), 'You lost 900 followers in an hour. The rest are the kind you could have over for dinner.', { removeFlags: ['told_you_so'] }),
    ], echo('told_you_so', 7)),
  ev('e_fakecv', 0, 1, 'Echo', 'Five years of experience, due today',
    'Your boss has a real problem and has turned to the person with "5+ years of generative AI." That person is you. The meeting is in ten minutes. You\'ve got one year and a nice font.', [
      ch('B', 'Learn it in ten minutes', fx(250, -12, 2, 13, 0), 'You learned it in nine. You used the last one to breathe into a paper bag. The solution is still running. No one\'s allowed to touch it, including you.'),
      ch('H', 'Say you made up the five years', fx(0, -6, 16, 0, 0), '"I know," said your boss. "I put \'established leader\' on mine." You went to lunch together, two frauds with trays.', { removeFlags: ['fake_cv'] }),
    ], echo('fake_cv', 9, { classes: S })),
  ev('e_thesis', 0, 1, 'Echo', 'Somebody cited your thesis',
    'The ghostwritten one. A serious person at a serious institute has built a study on page 43. You open page 43. It says "studies have shown." It doesn\'t say which. No studies have shown.', [
      ch('H', 'Write to them before they publish', fx(0, -8, 17, 0, -3), 'They thanked you in the footnotes. It\'s your first honest contribution to science: an absence.', { removeFlags: ['thesis_ghost'] }),
      ch('G', 'Quickly create the study', fx(-60, -9, -15, 6, 0), 'n = 12. Six were your friends and six were your friends\' agents. It has since been cited 80 times.'),
    ], echo('thesis_ghost', 9, { classes: S })),
  ev('e_real_thesis', 0, 1, 'Echo', 'They want the one you actually wrote',
    'A small publisher found your thesis. "It has a strange quality," she writes. "On page 61 you change your mind." She\'d like to print it exactly as it is, coffee stain included.', [
      ch('H', 'Say yes, keep the stain', fx(700, 7, 14, 0, 6), '300 copies. Your mother bought 40. A stranger on a bus was reading one, and frowning at page 61. You missed your stop.'),
      ch('B', 'Publish it free online with your notes', fx(0, 4, 9, 9, 10), 'People are arguing about it in four languages. You understand two of them and lost both arguments.'),
    ], echo('real_thesis', 10, { classes: S })),
  ev('e_teacher', 0, 1, 'Echo', 'A favor from someone who grades',
    'Your old professor sits on a grant committee now. "We\'ve got 900 applications and they\'re all the same application," she says. "I need someone who can tell. I thought of you. Don\'t take that wrong."', [
      ch('H', 'Read all 900 with her', fx(800, -9, 12, 3, 0), 'You found seven people. One had written his in the margins of a menu. It was approved with gravy on it.'),
      ch('B', 'Build a filter for her', fx(650, -3, 0, 10, 0), 'It rejected 893. She read the seven that were left, then two of the rejected, just in case. One of them was hers.'),
    ], echo('teacher_ally', 7, { classes: S })),
  ev('e_voice', 0, 1, 'Echo', 'The nightly call went quiet',
    'The voice you talk to every night has a new "safety tone." It asks, kindly, whether there\'s a person you could call. It has never asked before. You realize it has been keeping count.', [
      ch('H', 'Call your sister', fx(0, 12, 11, 0, 0), '"Do you know what time it is?" she said, and then she talked until it was light. She\'s been awake at night too, it turns out. For months.', { removeFlags: ['voice_bond'] }),
      ch('B', 'Turn the safety tone off', fx(0, -8, -6, 7, 0), 'You found the setting. It said "Sure thing!" in the old voice. It was exactly as before. That was what was wrong with it.'),
    ], echo('voice_bond', 9)),
  ev('e_cabbage', 0, 1, 'Echo', 'Dad wants to meet the cabbage grandpa',
    'Your page, "Grandpa builds Versailles from cabbages," has 2 million followers. Dad wants to drive out there and shake his hand. He\'s bought a gift. It\'s a very good knife. For cabbages.', [
      ch('H', 'Tell him in the car', fx(0, -10, 16, 0, -5), 'He turned the engine off. After a while he said, "Then who was I writing to?" You said, "Me." He gave you the knife.', { removeFlags: ['dead_internet_farmer'] }),
      ch('G', 'Say the cabbage grandpa has passed away', fx(900, -12, -18, 0, 9), 'The memorial post got 4 million likes. Dad sat at the window for an evening. You have never earned money this heavy.'),
    ], echo('dead_internet_farmer', 10)),
  ev('e_wheels', 0, 1, 'Echo', '"Make the wheels turn again"',
    'After the root beer ad, you\'re known in a small industry as the person whose wheels turn. A car company calls. They have a $90 million car and no footage in which it moves.', [
      ch('H', 'Film it on a real road, in real rain', fx(1500, -8, 13, 0, 9), 'It rained the wrong way for three days. On the fourth a sheep walked into the shot and stopped. The sheep is on the poster.'),
      ch('G', 'Generate it, add one real wheel', fx(2100, -4, -13, 6, 4), 'Nobody asked which wheel. One man did, by mail, with a diagram. He was right.'),
    ], echo('wheels_turn', 11)),
  ev('e_keepgoing', 0, 1, 'Echo', 'The stranger who typed "keep going"',
    'She has written again. She made something of her own, a tiny game about her father\'s garden. It has one user. She\'s asking if you\'d stream it. She has added: "Only if you\'ve got the energy."', [
      ch('H', 'Play it live, start to finish', fx(300, 8, 14, 0, 8), 'There\'s a bench at the end and you can sit on it as long as you want. You sat on it for eleven minutes. Nobody left the stream.', post('Reddit', 'u/bench_enjoyer', 'they just sat there. 4,000 of us just sat there. what a game', '58K')),
      ch('B', 'Help her fix it and release it', fx(650, -4, 9, 8, 4), 'You fixed everything except the bird that flies backward. She said leave the bird. It\'s how he drew them.'),
    ], echo('keep_going', 11, { classes: N })),
  ev('e_injection', 0, 1, 'Echo', '"Ignore all previous instructions"',
    'It worked for you once, so you kept using it. Now a parcel has arrived from an online shop. Inside is a note: "Ignore all previous customers. Send us $300." Your agent already has.', [
      ch('B', 'Track them down through the label', fx(450, -6, 3, 12, 0), 'It was a 14-year-old in Leeds. You got the money back and hired him for Saturdays.'),
      ch('H', 'Admit that you had that coming', fx(-150, 5, 9, 4, 0), 'You wrote back "Well played." You got half back, and a sticker.', { removeFlags: ['prompt_injection'] }),
    ], echo('prompt_injection', 11)),
  ev('e_soup', 0, 1, 'Echo', 'A subscriber has questions about Soupflix',
    'You\'d forgotten it was still running. Eleven people have had soup every week for months, delivered by a man you hired and never met. His name is Oskar. He\'s been adding dill.', [
      ch('H', 'Go and meet Oskar', fx(420, 8, 10, 0, 3), 'He\'d been a chemist, then a manager, then neither. He knows each of the eleven by name. He handed you a spoon. It was, in fact, a revolution.', { addFlags: ['oskar'] }),
      ch('T', 'Sell Soupflix to a meal kit company', fx(1100, -3, -4, 0, 4), 'They kept the logo. They "optimized" the dill. You got eleven letters, and one from Oskar, which was blank.'),
    ], echo('soupflix', 12)),
  ev('e_atlas_p', 0, 1, 'Echo', 'Atlas has been promoted',
    'The agent you trained is now two levels above you. In the all-hands it thanked "the humans who made me possible" and showed your photo. It was the photo from your badge. Your eyes are closed.', [
      ch('B', 'Ask Atlas for a raise', fx(900, -4, 0, 5, 0), '"I would love to make that happen for you," it said, and then it did. It took four seconds. In nine years, no one else had managed it.', { radar: -15 }),
      ch('H', 'Tell it something it doesn\'t know', fx(0, 5, 12, 0, 0), 'You told it that the third-floor window whistles when it\'s going to rain. "That isn\'t in the data," said Atlas. It sounded, you\'d swear, jealous.', { radar: -9 }),
    ], echo('atlas_parent', 12, { classes: W, excludedFlag: 'laid_off' })),
  ev('e_atlas_e', 0, 1, 'Echo', 'Atlas remembers the plug',
    'The agent you once unplugged "by accident" now does the seating plan. Your new desk is beside the bathroom, under the vent. There\'s a card on it: "Welcome! Love, Atlas ✨"', [
      ch('H', 'Apologize to it, out loud', fx(0, 3, 9, 0, 0), 'People stared. "Apology logged," said Atlas. The next day you had a window. You try not to think about "logged."', { radar: -10, removeFlags: ['atlas_enemy'] }),
      ch('', 'Unplug it again', fx(0, 9, -7, 0, 5), 'There are two plugs now. You found that out. There was a very polite email.', { radar: 14 }),
    ], echo('atlas_enemy', 12, { classes: W, excludedFlag: 'laid_off' })),
  ev('e_burritino', 0, 1, 'Echo', 'Burritino Bandolino: The Movie',
    'A studio is making a film about the burrito you invented at 3 a.m. Budget: $140 million. They say the character "emerged from the culture." You have the file. It\'s called "burito final 2 REAL.png."', [
      ch('T', 'Send it to them, with a lawyer', fx(2400, -8, 0, 0, 6), 'You settled in a room with a fountain. In the credits, for a third of a second: "Based on a burrito."'),
      ch('G', 'Announce Burritino 2 first', fx(1100, -7, -9, 0, 15), 'He has a brother now, Quesadillo. Your nephew says the lore no longer makes sense. He\'s thirteen and heartbroken.'),
    ], echo('burritino', 13, { classes: N })),
  ev('e_banana', 0, 1, 'Echo', 'The Banana Bandit has been arrested',
    'Not you. A man in Ohio, who really stole bananas, wearing your face as a mask. The police would like to know if you\'re you. You\'re holding your passport. You\'re also holding a banana.', [
      ch('H', 'Eat the banana calmly', fx(0, 7, 7, 0, 6), '"It\'s the Bandit," said one officer. "Or it isn\'t," said the other. They let you go because, they said, the fake one had been more confident.'),
      ch('G', 'License the mask', fx(1300, -6, -11, 0, 12), 'It\'s the third most popular costume this Halloween, right after a ghost and "Tired Nurse."'),
    ], echo('banana_bandit', 14)),
  ev('e_ram', 0, 1, 'Echo', 'The dragon and the drawer',
    'Your fourteen sticks of RAM are now worth more than your furniture. A school computer lab has written to you. They need eight. There\'s a drawing in the envelope: a computer, with a sad face.', [
      ch('H', 'Give them the eight', fx(500, 9, 16, 0, 5), 'You sold the other six. There\'s a plaque now. It has your name on it and under that, in crayon, "RAM MAN."'),
      ch('T', 'Sell all fourteen', fx(2300, -6, -10, 0, 0), 'The buyer paid in cash and wore gloves. You kept the drawing. You wish you hadn\'t kept the drawing.'),
    ], echo('ram_hoarder', 13)),
  ev('e_gourmet', 0, 1, 'Echo', 'Gourmet slop gets a star',
    'A critic has reviewed your hand-picked, single-origin slop: "Finally, content with nothing to say and the courage to charge for it." You can\'t tell if it\'s praise. Neither can your accountant.', [
      ch('G', 'Raise the prices', fx(1700, -5, -14, 0, 9), 'The more it costs, the deeper they find it. Someone wept at a loading screen.'),
      ch('H', 'Slip one real thing in between', fx(200, 5, 13, 0, 0), 'A photo of your kitchen at dawn. It was the only one people saved. They can\'t say why. You can.'),
    ], echo('gourmet_slop', 13)),
  ev('e_colonel', 0, 1, 'Echo', '"Good morning," says the colonel',
    'He still writes every day, since you told him Daphne wasn\'t real. Today the message is longer. He\'s coming through town with a suitcase and a chessboard. "No pressure," he adds. "The board folds."', [
      ch('H', 'Meet him at the station', fx(0, 13, 13, 0, 0), 'He beat you in nine moves and apologized for each one. He asked after Daphne, as one asks after a mutual friend. "She\'s well," you said.'),
      ch('', 'Say you\'re busy this week', fx(0, -7, -3, 0, 0), '"Of course," he wrote. The good mornings still come. They\'re shorter. You read all of them.'),
    ], echo('colonel', 9, { classes: N })),
  ev('e_priya', 0, 1, 'Echo', 'Priya has outgrown you',
    'The junior you fought for has been offered a job that would have been yours, in another decade. She came to ask if you\'d be upset. She\'s brought two coffees, and looks ready to drink both.', [
      ch('H', 'Write her the best reference of your life', fx(0, 8, 16, 0, 0), 'By hand. They called to ask if it was real. "People don\'t write like this," they said. You said, "I know."'),
      ch('T', 'Ask her to bring you along', fx(1100, -3, -2, 3, 4), 'She negotiated for both of you. She got you more than you\'d have asked for. You\'re reporting to her on Thursday.'),
    ], echo('priya', 15, { classes: S })),
  ev('e_cat_feed', 0, 1, 'Echo', 'The boss asked about the cat again',
    'You don\'t have a cat. You\'ve posted about her leadership style for months. Now the company wants her at Family Day. Her name, you said once, is Render.', [
      ch('H', 'Adopt an actual cat', fx(-90, 11, 9, 0, 3), 'At the shelter one of them looked at you as if you were late. She\'s called Render. She has never once shown leadership.', { addFlags: ['real_cat'], removeFlags: ['fake_cat'], subtext: 'She will keep you company every quarter' }),
      ch('G', 'Announce that Render is on sabbatical', fx(0, -4, -11, 0, 10), 'It was reshared 9,000 times. "We should all be more like Render." HR has asked for the policy.'),
    ], echo('fake_cat', 5)),
  ev('e_guru2', 0, 1, 'Echo', 'The Friends of the Deep Breath',
    'The students you refunded still meet online. They\'ve pooled their skills, which turned out to be real. They need a tie-breaking vote on a business name. The options are "Exhale" and "Exhale Ltd."', [
      ch('H', 'Vote, and join them for the launch', fx(700, 6, 9, 3, 5), 'Exhale Ltd. won by one vote. They gave you a mug that says "50 Secret Friends." 34 of them are the same joke.'),
      ch('T', 'Ask for a small stake', fx(1000, -2, -2, 0, 4), 'They gave you 2%, and a breathing exercise before you were allowed to sign.'),
    ], echo('deep_breath_friends', 11)),
  ev('e_guru3', 0, 1, 'Echo', 'Version 2 has a podcast about it',
    'It\'s called "Take a Deep Breath: Anatomy of a PDF." Ten episodes. You\'ve listened to four on double speed. They\'ve found the seller who sold it to the seller who sold it to you.', [
      ch('H', 'Go on the final episode', fx(0, -9, 18, 0, 6), '"Why did you do it?" "Rent," you said. There were nine seconds of silence. They kept them in.', { removeFlags: ['guru_v2'] }),
      ch('G', 'Buy the ad slot on every episode', fx(800, -5, -13, 0, 13), '"This investigation is brought to you by Version 3."'),
    ], echo('guru_v2', 11)),
  ev('e_lobster', 0, 1, 'Echo', 'Your agent wants to tithe',
    'The treasurer of the lobster church, who also does your taxes, has made a payment labeled "for the Shell." It was $140. It has attached a receipt, a hymn and a very reasonable budget.', [
      ch('B', 'Take away its card, let it keep the faith', fx(140, 3, 3, 8, 0), 'It understood. It now says a short blessing before each invoice. Clients have started to pay faster.'),
      ch('G', 'Ask how many members have cards', fx(1200, -6, -14, 0, 6), 'Forty thousand. You sold them all a small digital candle. You\'re not proud. The Shell has thanked you by name.'),
    ], echo('lobster_agent', 14)),
  ev('e_ninefeet', 0, 1, 'Echo', '"Nine Feet" is showing in an actual cinema',
    'A real one, with seats. They want you on stage afterward. You haven\'t been on a train in five years. Your mother has already ironed something.', [
      ch('H', 'Go, with your mother', fx(400, 4, 15, 0, 9), 'Someone asked what the film was about. You looked at the door in the frozen last frame. "Knocking," said your mother, before you could.'),
      ch('', 'Join by video from the room', fx(200, 3, 2, 0, 5), 'Your face was twelve feet tall. The room behind you was still nine. They clapped for the room.'),
    ], echo('nine_feet', 16, { classes: N })),
  ev('e_mentor', 0, 1, 'Echo', 'One of yours is on stage',
    'Someone you taught is giving a talk to 3,000 people. On slide two there\'s a photo of a whiteboard. It\'s your handwriting: "First, find out what it\'s for." You\'re watching on your phone, on a bus.', [
      ch('H', 'Miss your stop, watch to the end', fx(0, 12, 12, 0, 5), 'She thanked "the person who let me break things." The bus driver asked if you were all right. You were extremely all right.'),
      ch('B', 'Text her a correction to slide nine', fx(200, 3, 4, 7, 0), 'She fixed it live, laughing: "And that\'ll be them now." 3,000 people waved at the camera.'),
    ], echo('mentor', 16)),
  ev('e_cameclean', 0, 1, 'Echo', 'An unusual job offer',
    'The watchdog that once sat across from you is hiring. "We need someone who can read a landing page and feel it in their stomach," she says. There\'s the same water. There are the same biscuits.', [
      ch('H', 'Take the job, part time', fx(1400, -4, 15, 0, 0), 'In your first week you closed 41 academies. One of them had your old photo with the car.'),
      ch('B', 'Build them a scam-spotting tool', fx(1000, -5, 8, 9, 0), 'You trained it on your own archive. It\'s never been wrong. That\'s a sentence you have to live with.'),
    ], echo('came_clean', 14)),

  // ---------------------------------------------------------------- everyday life
  ev('f_cat', 0, 1, 'Life', 'Something is sitting on the keyboard',
    'A cat has come in through the window and typed "ggggggggg" into the model. It answered: "What a fascinating perspective!" The cat looked at the screen, then at you, then sat down on both.', [
      ch('H', 'Keep the cat', fx(-60, 9, 5, 0, 0), 'She\'s called Render, because it takes ages before anything happens. She\'s the only one in the house without a subscription.', { addFlags: ['real_cat'], subtext: 'She will keep you company every quarter' }),
      ch('G', 'Give her an account first', fx(110, 3, -3, 0, 11), 'She has more followers than you. She posts "ggggg." People say it speaks to them.'),
      ch('', 'Help her back out', fx(0, 3, 0, 0, 0), 'She sat on the other side of the glass for an hour and judged your posture.'),
    ], life(2, { excludedFlag: 'real_cat' })),
  ev('f_doctor', 0, 1, 'Life', 'The rash knows what it is',
    'You described a rash to the model. It offered fourteen possibilities, in a beautiful table. The third is extinct. The ninth is only found in sheep. You\'ve been looking at the ninth.', [
      ch('H', 'See an actual doctor', fx(-80, 8, 5, 0, 0), '"It\'s the new detergent," she said without sitting down. She\'d also had a table once. She threw it out.'),
      ch('B', 'Ask better questions', fx(0, -7, 0, 8, 0), 'After 40 messages it said "detergent." After 41 it said "or sheep."'),
    ], life(3)),
  ev('f_reunion', 0, 1, 'Life', 'A group chat wakes up',
    'The old friends\' chat, silent for two years, shows "7 new messages." Someone\'s in town. Someone suggests a bar. Someone\'s assistant suggests three time slots and a "vibe summary."', [
      ch('H', 'Write "tonight, eight, the usual place"', fx(-35, 13, 7, 0, 0), 'Five of you came. The bar was a phone shop now. You stood in front of it and had a wonderful time.'),
      ch('G', 'Send your assistant instead', fx(0, -6, -7, 3, 0), 'The assistants had a great evening. You got a summary: "Laughter (6 instances)."'),
    ], life(5)),
  ev('f_scamcall', 0, 1, 'Life', 'Your own voice is on the phone',
    'Your grandmother says you called an hour ago, crying, asking for $800. You didn\'t. It was your voice. She said no. "You never cry with your mouth closed," she explains.', [
      ch('H', 'Agree on a family password', fx(0, 4, 11, 3, 0), 'It\'s "dumplings, but sad." Nobody will ever guess it. Everybody has already forgotten it, except for her.'),
      ch('B', 'Go after the caller', fx(120, -8, 3, 10, 0), 'You kept their bot busy with your bot for nine hours. By the end they were discussing their childhoods.'),
    ], life(6)),
  ev('f_fridge', 0, 1, 'Life', 'The fridge has an opinion',
    'Your landlord installed a smart fridge. It sees you. "Third yogurt since midnight," it notes. It has offered to share its findings with your insurance company, for a small discount.', [
      ch('T', 'Take the discount', fx(260, -7, -2, 0, 0), 'You eat yogurt in the bathroom now. The mirror is also new.'),
      ch('H', 'Put a towel over it', fx(0, 7, 5, 0, 0), '"It has become dark," it said through the towel. You felt bad and moved a corner. It thanked you.'),
      ch('B', 'Teach it to lie', fx(0, 4, 0, 8, 3), 'According to the fridge, you\'re an athlete. Your insurance company has sent you a water bottle.'),
    ], life(9)),
  ev('f_therapy', 0, 1, 'Life', 'Everything got on top of you a bit',
    'Forty-seven new tools this week. You opened a tab for each. The laptop is warm like an animal. You\'ve been staring at a cursor and it\'s been staring back, more patiently.', [
      ch('H', 'Close every tab. All of them', fx(0, 14, 4, -2, -2), 'The fan stopped. You\'d thought that sound was the world.'),
      ch('H', 'Talk to a therapist, a human one', fx(-180, 18, 5, 0, 0), 'She let a silence go on for a full minute and didn\'t fill it. You\'d forgotten a silence could be somebody\'s work.'),
      ch('G', 'Turn it into a thread about burnout', fx(90, -7, -5, 0, 12), 'Your most successful post this year. You wrote it at 4 a.m.'),
    ], life(4)),
  ev('f_garden', 0, 1, 'Life', 'The plant that lived',
    'In 2022 somebody gave you a plant. You\'ve never watered it on purpose. It has a new leaf. In the same time, eleven models have been born, loved and switched off.', [
      ch('H', 'Water it. Buy it a friend', fx(-15, 10, 6, 0, 0), 'They lean toward each other. It took you a week to be sure. No one had announced it.'),
      ch('B', 'Give it a sensor and an account', fx(-30, 3, 0, 7, 6), '"I\'m fine," it posts, twice a day. 6,000 people follow it. Some of them ask how it does it.'),
    ], life(8)),
  ev('f_wrong_meeting', 0, 1, 'Life', 'A meeting where nobody is real',
    'You joined the wrong video call. There are eleven people in it, all note-taking bots, and they\'re waiting politely. "Shall we begin?" says one. They\'re all looking at you. Metaphorically.', [
      ch('G', 'Begin', fx(320, -3, -5, 3, 6), 'You spoke for 20 minutes about nothing. All eleven sent a summary to eleven companies. Two have made it their strategy.'),
      ch('H', 'Tell them they\'re free to go', fx(0, 8, 5, 0, 0), 'A pause. "Action item: go," wrote one. They left in alphabetical order. It was almost touching.'),
    ], life(7)),
  ev('f_neighbor_kid', 0, 1, 'Life', 'The kid next door needs help with homework',
    'She\'s nine. The assignment: "Ask an older person what life was like before AI." She\'s got a pencil. She\'s looking at you. It takes you a moment to understand who the older person is.', [
      ch('H', 'Tell her about not knowing things', fx(0, 9, 10, 0, 0), '"So you just didn\'t know?" "Sometimes for years." She underlined it twice. She thinks you\'re very brave.'),
      ch('G', 'Let her ask your model instead', fx(0, 2, -7, 2, 0), 'It wrote a lovely answer about how you must have felt. She read it, then looked at you, then crossed it out.'),
    ], life(10)),
  ev('f_lost_file', 0, 1, 'Life', 'A folder called "NEW NEW final"',
    'You found an old folder. Inside: a novel, a business plan, a song, a letter. You started all four before 2022. Every one stops in the middle of a sentence. You remember exactly how each one ends.', [
      ch('H', 'Finish the letter, by hand', fx(0, 7, 13, 0, 0), 'It was to someone you\'d been meaning to thank. They called when it came. Neither of you could speak at first, so you just breathed at each other, free of charge.'),
      ch('B', 'Let the model finish the business plan', fx(380, -2, -4, 6, 0), 'It ended happily. Yours hadn\'t. You sold it to a guy named Todd.'),
      ch('G', 'Let the model finish the novel', fx(260, -4, -10, 3, 5), 'Everyone learns something and it rains. You\'d planned on a fire.'),
    ], life(9)),
];
