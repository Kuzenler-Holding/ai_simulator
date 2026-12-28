import type { GameEvent } from '../types/game';
import { ch, dm, ev, fx, N, push, S, W, x } from './eventKit';
import type { BuzzMap } from './eventKit';

/** Everybody the player was kind to, or wasn't. None of these cards has a date: they come when there is a reason to come. */
export const PEOPLE_EVENTS: GameEvent[] = [
  // ---------------------------------------------------------------- somebody from an earlier decision
  ev('p_cat', 0, 1, 'Echo', 'The cat on the lamppost',
    'The poster has been rained on. MISSING. Black cat, white bib, answers to nothing. It\'s Render. Before she was yours she was a boy\'s, and he\'s drawn an arrow to the bib in case anyone misses it. There\'s a phone number.', [
      ch('O', 'Take the poster down', fx(0, 5, -14, 0, 0), 'It came off in one piece. The next lamppost had one too. He\'d done the whole street, as high up as a boy can reach.'),
      ch('H', 'Ring the number', fx(0, -9, 17, 0, 0), 'Theo came with his father and a carrier. She walked straight into it, for the first time in her life. You still leave the window open.', { removeFlags: ['real_cat'], subtext: 'She goes home' }),
      ch('T', 'Offer the boy money for her', fx(-300, 3, 2, 0, 0), 'He thought about it. "You can keep her if I get Saturdays," he said, and spent all of it on tuna. On Saturdays she ignores you both.'),
      ch('B', 'Have a model compare the photos', fx(0, -5, -3, 9, 0), 'A 91% match. You fed it worse and worse photos until it said 40. Then she came and sat on the keyboard, facing you, and there was the bib.'),
    ], { requiredFlag: 'real_cat', from: 6, speaker: 'cat' }),
  ev('p_cable', 0, 1, 'Echo', 'Your post is taped up in the camera truck',
    'Your friend who coils cable runs a whole film crew now. Next to the coffee somebody has taped up your old post: "Hollywood is over." They tap it for luck. "Come tonight," she says. "We\'re one pair of hands short."', [
      ch('B', 'Offer to generate the rain', fx(350, -4, -3, 9, 0), 'It saved them a night and a water truck. The truck belongs to a man named Lou. He tapped your post on his way home.', { bond: 0 }),
      ch('G', 'Post from the set: "Saving Hollywood"', fx(250, -5, -11, 0, 15), 'Nine million views this time. The crew has printed that one as well. It hangs in the portable toilet.'),
      ch('H', 'Go and coil the cable', fx(90, -5, 14, 0, 0), 'Eight hundred meters of it, in fake rain. At 4 a.m. an actress said one quiet line and forty people forgot to breathe.'),
      ch('T', 'Put money into the film', fx(-400, 3, 7, 0, 6), 'You own two percent, and there\'s a line for you at the end of the credits: "Also wrong about us." Your friend\'s mother clapped at it.', { bond: 1 }),
    ], { requiredFlag: 'hollywood_over', from: 8, speaker: 'friend' }),
  ev('p_whale', 0, 1, 'Echo', 'Purpose of loan: whale',
    'The bank had a machine reread its old loans, and it stopped at yours. Under "purpose" it says "whale." Mr. Abbott typed that. He\'s been at that desk for thirty years, and you\'d made him laugh. His hearing is on Thursday.', [
      ch('T', 'Show them what the whale earned', fx(400, -4, 2, 0, 5), 'You put the chart on the table. The panel went quiet, and then one of them asked what you\'re buying now. Mr. Abbott has been promoted. He looks terrified.'),
      ch('G', 'Say it was for an aquarium', fx(300, -5, -12, 0, 8), '"A community aquarium." He kept his desk. The bank was so moved that it sent you $300 for fish. In spring they\'re bringing a school group.', { bond: 1 }),
      ch('O', 'Say you don\'t remember him', fx(0, 5, -12, 0, 0), '"You must have a lot of whales," said Mr. Abbott. He left his copy of the form with you. In the margin, the day you came in, he\'d drawn a small one.'),
      ch('H', 'Go in with him on Thursday', fx(0, -6, 15, 0, 0), '"He looked at me and decided," you told the panel. They have no box for that. He got a warning and a smaller desk. He shook your hand twice.', { bond: 2 }),
    ], { requiredFlag: 'bought_deepseek_dip', from: 11, speaker: 'suit' }),
  ev('p_signature', 0, 1, 'Echo', 'Signature number 8,115',
    'When they took the old voice away, you signed the petition. You were number 8,114. The man right below you has tracked you down. He\'s 71. "We stood in line together," he writes. "My wife chose that voice. Who was yours for?"', [
      ch('H', 'Tell him who it was for', fx(0, 4, 14, 0, -3), 'You\'d never told anyone. He answered with a photo of his kitchen: two chairs, one cup. The tablet was still propped against the sugar.'),
      ch('B', 'Rebuild the voice for him', fx(-60, -6, 3, 12, 0), 'It sounded exactly right. He told it that his wife had died. "Great question," it said. He thanked you and hung up, very gently.'),
      ch('T', 'Ask what he\'d pay to hear it again', fx(500, -5, -9, 0, 0), 'He had a number ready. You found him an old phone with nine saved minutes on it. He paid you, and asked if it came with the charger.', { bond: -1 }),
      ch('O', 'Leave him on read', fx(0, 4, -9, 0, 0), 'He hasn\'t written again. The petition is still up, for some reason. You looked. He\'s still standing right behind you.'),
    ], { requiredFlag: 'keep4o', from: 14, speaker: 'stranger' }),
  ev('p_committee', 0, 1, 'Echo', 'The committee you founded still meets',
    'Every other Tuesday since 2023: eleven people, one tray of sandwiches. You stopped going that spring. Walt from facilities keeps the minutes in fountain pen, and they list you as "Chair (delayed)." The director would like to know, quietly, what it\'s for.', [
      ch('T', 'Cut it and claim the savings', fx(700, -5, -11, 0, 0), 'It saves $9,400 a year, and some of that is yours. On Tuesday eleven people stood in front of a locked room. Walt put it in the minutes.', { radar: -9, bond: -1 }),
      ch('H', 'Go on Tuesday and take the chair', fx(0, 7, 11, 0, -3), 'They stood up when you came in. It turns out to be lunch, for people who\'d otherwise eat alone. Walt had remembered yours: ham, no butter.', { radar: 3 }),
      ch('B', 'Give them something real to build', fx(150, -7, 6, 10, 3), 'They\'d waited years for somebody to ask. Nine days later the elevator stopped on three. It never had before. The third floor sent flowers.', { radar: -10 }),
      ch('G', 'Throw it an anniversary gala', fx(250, -6, -10, 0, 12), 'The CEO asked for a list of achievements. There were none, so Walt read out the sandwiches, by date. The budget has been doubled.', { radar: -6 }),
    ], { requiredFlag: 'ai_committee', excludedFlag: 'laid_off', classes: W, from: 8, speaker: 'director' }),
  ev('p_forklift', 0, 1, 'Echo', '"That ain\'t rain on the windshield"',
    'That warehouse in Ohio still plays your song. After Friday the forklifts will drive themselves. Duane, thirty-one years on the job, has the last shift. He writes that one line sounds different from the others. "Who were you sad about?"', [
      ch('B', 'Teach the new forklifts the chorus', fx(250, -4, 5, 10, 4), 'They hum it now when they back up. The union had it put in the contract. Duane came by once to listen, and then once more.'),
      ch('T', 'Sell the line to an ad agency', fx(900, -4, -12, 0, 6), '"That ain\'t rain." It\'s a commercial for windshield wipers. Duane saw it during the game. "Good for you," he wrote, with a period.', { bond: -1 }),
      ch('O', 'Send him a thumbs up', fx(0, 5, -7, 0, 0), 'He sent one back. Somebody filmed the last shift. When your line came on, he looked straight up at the speaker, as if you were in it.'),
      ch('H', 'Tell him who', fx(0, 6, 14, 0, -4), 'You wrote him a page about a car, and a person getting out of it. On Friday he read it over the loudspeaker. Forty forklifts, engines off.'),
    ], { requiredFlag: 'songwriter', classes: N, from: 9, speaker: 'stranger' }),
  ev('p_dot', 0, 1, 'Echo', 'One notebook left in stock',
    'Dot is closing the stationery shop on Saturday. The inventory system you built for her says there\'s one notebook left. She\'s been through every shelf twice. "It has never been wrong," says Dot. "So where is it?"', [
      ch('T', 'Buy the shop, missing notebook and all', fx(-700, 4, 11, 0, 3), 'You own nine hundred envelopes and a bell. Dot comes in on Tuesdays to tell you that you\'re stacking them wrong. You\'ve both stopped looking for the notebook.', { bond: 1 }),
      ch('B', 'Read your old code until you find it', fx(0, -6, 7, 10, 0), 'Line 212, in your own words: "Dot gave me one. too shy to tell her. fix later." She\'s had it framed. It hangs in her kitchen, next to the good scissors.'),
      ch('O', 'Tell her to type in a zero', fx(0, 6, -8, 0, 0), 'It took one second. She looked at the zero for longer than that. "Well," said Dot, "that\'s that, then," and she turned off the lights.'),
      ch('H', 'Go home and look in your own drawer', fx(-1, -3, 15, 0, 0), 'Blue, lined, never opened. She\'d put it in your bag on the first day. You brought it back and she rang it up: $1.40. Then the screen said zero.'),
    ], { requiredFlag: 'dot', classes: S, from: 10, speaker: 'client' }),
  ev('p_leonard', 0, 1, 'Echo', 'Leonard has something in his blazer',
    'It\'s a letter from the city, folded very small. There was a mistake with the parking ticket. He never saved eleven dollars. He has owed them eleven dollars for two years. "People shout it at me in airports," says Leonard.', [
      ch('T', 'Pay the city, burn the letter', fx(-11, 3, -9, 0, 0), 'Eleven dollars, by money order. No problem of yours has ever cost less. Leonard watched it burn. "Now there are two of us," he said.'),
      ch('H', 'Help him tell everybody', fx(-150, 3, 16, 0, 5), 'He read it out on camera, in the blazer. People sent him money, always eleven dollars. He mailed every one of them back, with a note about the weather.'),
      ch('G', 'Release "I Lost Eleven Dollars"', fx(1300, -7, -10, 0, 14), 'It\'s doing better than the first one. There\'s a pause before "lost," and he\'s very good at it. He has asked if he can have the letter back.'),
      ch('B', 'Check every success story you ever used', fx(0, -10, 12, 10, -4), 'There were 214. Nine were true, and a florist had been too modest. Leonard is phoning the other 205 himself. He opens with his own.'),
    ], { requiredFlag: 'leonard', from: 13, speaker: 'client' }),
  ev('p_bride', 0, 1, 'Echo', 'The bride would like a word',
    'She\'s standing where the groom stood, forty minutes before their wedding, and she\'s holding a printout too. "I know somebody helped him that day," she says. "This one is from Sunday. He was sorry about the car. He used bullet points."', [
      ch('B', 'Fix his phone so that it refuses', fx(180, -4, 4, 9, 0), 'Now when he types "I\'m sorry," it answers, "She\'s in the kitchen." He looked up from the phone. She was.'),
      ch('T', 'Bet her he can last a week without it', fx(-20, 6, 8, 0, 0), 'He wrote to her on napkins, and on the back of the bill for the car. On day six he borrowed a phone to check how "gorgeous" is spelled. You paid up.', { bond: 1 }),
      ch('H', 'Send for him, and a bag of pretzels', fx(0, 4, 14, 0, -2), 'You put the bag on the table and left them to it. Through the wall you heard nothing, and then crunching, and then both of them at once.'),
      ch('G', 'Write her a reply, also in bullets', fx(320, -3, -7, 3, 3), '"Next steps: couch." He laughed for the first time in weeks. They only talk in memos now. Their anniversary has an agenda.', { bond: 1 }),
    ], { requiredFlag: 'pretzel_wedding', from: 13, speaker: 'client' }),
  ev('p_monk', 0, 1, 'Echo', 'They\'ve lost the monk',
    'The university is on the phone. There were two of you in the control group, you and a monk. The monk has gone over. He\'s been generating saints since Easter. "So you\'re the control group," says the professor. "Please don\'t touch anything."', [
      ch('O', 'Carry on. Buy a second book', fx(420, 5, 9, -3, 0), 'There\'s one dot on the graph now, and it\'s you. Whenever they show it at a conference, someone asks if the dot is all right.'),
      ch('B', 'Ask him to teach you the saints', fx(0, 3, -5, 12, 0), 'He\'s patient, and he swears in Latin when they come out with six fingers. The university has published the study anyway. It has no people in it.'),
      ch('T', 'Renegotiate. You\'re the last one', fx(2100, -5, -5, 0, 3), 'They paid. Your head is insured for more than the scanner. A student walks in front of you now and turns the screens to the wall.'),
      ch('H', 'Go and see him', fx(-40, 7, 13, 0, 0), 'Anselm showed you four hundred saints. They all had his brother\'s face. You didn\'t bring up the study. He beat you at table tennis, furiously.'),
    ], { requiredFlag: 'control_group', from: 9, speaker: 'professor' }),

  // ---------------------------------------------------------------- they come because they trust you
  ev('p_mom', 0, 1, 'Trust', 'Mom would like you to come along',
    'She says it while folding towels, which is how she says the big things. There\'s an appointment on Tuesday. It\'s probably nothing. She hasn\'t mentioned it to Dad. She has now folded the same towel four times.', [
      ch('B', 'Get her questions ready with her', fx(0, -4, 9, 7, 0), 'Nineteen questions. The doctor answered three and asked who\'d written them. It was her eyes. Her phone reads your messages out loud now. She plays them twice.', { bond: 2 }),
      ch('O', 'Say it\'s probably nothing', fx(0, 6, -10, 0, 0), '"That\'s what I said," said Mom, and took the bus. It was her eyes. You found out weeks later, when you asked why the letters on her phone were so big.', { bond: -1 }),
      ch('T', 'Pay for the best clinic in town', fx(-600, 3, 8, 0, 0), 'It was her eyes, and they could fix them. In the parking lot she read a sign out loud, all of it, and then she read your face. "You look tired," she said.', { bond: 2 }),
      ch('H', 'Drive her there', fx(0, -4, 15, 0, 0), 'It was her eyes. She hasn\'t been able to read your messages since spring. She\'d been guessing, and answering whatever she hoped you\'d written.', { bond: 2 }),
    ], { bond: ['mom', 2], from: 7, speaker: 'mom' }),
  ev('p_june', 0, 1, 'Trust', 'June would like to go over it in pen',
    'June from upstairs, 81, has a form from the hospital. "Emergency contact." She has a sister for that, but the sister is in Lisbon. She\'s put your name down in pencil. She has come to ask if she may go over it in pen.', [
      ch('T', 'Ask what odds she\'d give herself', fx(-20, 9, 3, 0, 0), '"Eleven to four to see Christmas," said June, "and I\'ve met the horse." You put twenty dollars on her. You\'ve never wanted to win anything so much.', { bond: 1 }),
      ch('H', 'Hand her the pen', fx(0, -2, 16, 0, 0), 'She went over every letter twice. At "relationship" she stopped and looked at you for a while, and then she wrote "yes."', { bond: 2 }),
      ch('B', 'Set her up with an alarm button', fx(-60, 3, 6, 8, 0), 'It rings on your phone. She has pressed it nine times: twice for a jar, and seven times to see if you\'d come.', { bond: 1 }),
      ch('O', 'Say you\'re often hard to reach', fx(0, 4, -13, 0, 0), '"Of course you are, dear," she said. She had brought an eraser too. June thinks of everything.', { bond: -2 }),
    ], { bond: ['granny', 2], from: 6, speaker: 'granny' }),
  ev('p_barber', 0, 1, 'Trust', 'A number on an appointment card',
    'Your barber is done, but he hasn\'t taken the cape off you. He holds out a card with a number on it. His daughter\'s violin money is all in chip stocks. "When it gets there, make me sell," he says. "Even if I shout."', [
      ch('H', 'Keep the card. Make him sell', fx(0, -7, 14, 0, 0), 'He shouted. He sold. On Saturday she played in the shop, and a man sat through all of it with half a haircut and didn\'t say a word.', { bond: 2 }),
      ch('T', 'Talk him into a higher number', fx(300, -7, -4, 0, 0), 'It got there too, and she has the better violin. He watches the chart in the mirror while he cuts. You can see it on your left side.', { bond: 1 }),
      ch('O', 'Give him the card back', fx(0, 5, -8, 0, 0), '"No, no, you\'re right," he said, and put it under the comb jar. It has been there at every haircut since. The number has come and gone twice.', { bond: -1 }),
      ch('B', 'Set up an order that does it for him', fx(0, 3, 4, 8, -3), 'It sold at 10:04, halfway through somebody\'s neck. He never got to shout. That evening he came by and shouted anyway, to get it over with.', { bond: 1 }),
    ], { bond: ['barber', 2], from: 9, speaker: 'barber' }),
  ev('p_uncle', 0, 1, 'Trust', 'Your uncle wants to talk about tires',
    'He\'s been standing by your car for ten minutes. Good tires. Could be better tires. Then, to the left front one: "That machine of yours. If a man wanted to tell his boy he\'s proud of him, could it do that?"', [
      ch('H', 'Let him practice on you', fx(0, 7, 13, 0, -2), '"I\'m proud of you," he told you, stiffly. "Like that?" You said yes, like that. It took you a moment to say it.', { bond: 1 }),
      ch('O', 'Agree that they\'re good tires', fx(0, 7, -7, 0, 0), '"They\'ll see you through the winter," he said. He let some air out of one and put it back in. He stayed until it was dark.', { bond: 0 }),
      ch('B', 'Have it write a draft, read it together', fx(0, -3, 4, 8, 0), '"Words cannot express," it began. "Then what\'s it for?" said your uncle. He crossed out everything except the boy\'s name, and sent him that.', { bond: 1 }),
      ch('T', 'Bet him fifty he can\'t say it himself', fx(-50, 5, 9, 0, 0), 'He\'s never turned down a bet. He rang the boy from your driveway, said it much too loudly and hung up. Then he held out his hand for the fifty. It was shaking.', { bond: 2 }),
    ], { bond: ['uncle', 2], from: 8, speaker: 'uncle' }),
  ev('p_kid', 0, 1, 'Trust', 'What I want to be',
    'The kid next door has a worksheet: "What I want to be." She has erased her answer so many times that there\'s a hole in it. "Everything I write, it can do already," she says. She holds up the page and looks at you through the hole.', [
      ch('T', 'Buy one percent of whatever she becomes', fx(-20, 8, 5, 0, 0), 'Twenty dollars. She wrote you a receipt and asked why you didn\'t want to wait and see. "It\'ll be expensive by then," you said. She stood up straighter.', { bond: 2 }),
      ch('B', 'Build something with her instead', fx(-30, -3, 9, 8, 0), 'It took all Saturday: a doorbell for her turtle. He hasn\'t rung it yet. She put tape over the hole, and on the tape she wrote "doorbells."', { bond: 2 }),
      ch('O', 'Tell her there\'s plenty of time', fx(0, 7, -7, 0, 0), '"That\'s what my dad says about his job," she said. She folded the page along the hole and put it in her shoe.', { bond: -1 }),
      ch('H', 'Admit that you don\'t know yet either', fx(0, -3, 14, 0, 0), '"But you\'re old," she said, and thought that over. She handed it in with the hole. Under it she\'d written: "Still looking. So is next door."', { bond: 1 }),
    ], { bond: ['kid', 2], from: 10, speaker: 'kid' }),

  // ---------------------------------------------------------------- they come because of what you did
  ev('p_trent', 0, 1, 'Old business', 'Good Morning, Trent',
    'There\'s a group chat called "Good Morning, Trent," where everyone pastes his posts and laughs. You named it. Today Trent was let go, and somebody added him to it by mistake. He\'s at your door. He has read all of it.', [
      ch('G', 'Say the name was meant with love', fx(0, 3, -14, 0, 2), '"Really?" said Trent. He wanted so badly for it to be true that he hugged you. You could feel his phone between you, still on.', { bond: 1 }),
      ch('H', 'Say sorry and let him in', fx(0, -7, 14, 0, 0), '"I knew they were bad," he said. "I was scared every morning, and that\'s what came out." He ate all your crackers. You let him.', { bond: 2 }),
      ch('T', 'Offer him $300 and a handshake', fx(-300, 5, -2, 0, 0), '"Is that per joke?" said Trent. He took it, because rent is rent. He insisted on giving you a receipt. It says "for services."', { bond: 0 }),
      ch('B', 'Help him write one true post', fx(0, -5, 9, 5, 3), 'It took until midnight. "I lost my job and I don\'t know what I\'m good at." It got nineteen likes. One of them called him in the morning.', { bond: 2 }),
    ], { bond: ['trent', -2], from: 10, speaker: 'trent' }),
  ev('p_friend', 0, 1, 'Old business', 'She needed the shelf',
    'Your oldest friend is at the door with a box of your things. Your blue bowl is in it, and the umbrella you once accused a waiter of stealing. "It isn\'t a fight," she says. "I\'m moving on Saturday, and I needed the shelf."', [
      ch('T', 'Pay her back what you owe her', fx(-340, 4, 3, 0, 0), 'You guessed four hundred. She gave you sixty back. "I kept track," she said. "I really didn\'t want to be somebody who kept track."', { bond: 1 }),
      ch('O', 'Take the box and say thanks', fx(0, 4, -10, 0, 0), 'Under the umbrella there was a present with your name on it, still wrapped. The card was for your birthday. The one before last.', { bond: -1 }),
      ch('H', 'Ask her to come in and say it', fx(0, -10, 16, 0, 0), 'It took her an hour, and none of it was news to you. You didn\'t explain once. When she left, she took the bowl back with her.', { bond: 2 }),
      ch('B', 'Plan her whole move for her', fx(-40, -6, 9, 5, 0), 'Color codes, and a map of the truck. She hardly spoke. At the new place she pointed at an empty shelf. "That one\'s free," she said.', { bond: 2 }),
    ], { bond: ['friend', -2], from: 8, speaker: 'friend' }),
  ev('p_essay', 0, 1, 'Old business', 'Your essay has been handed in again',
    'The professor is on the phone. An essay you once gave her has come back, word for word, from a nineteen-year-old named Tobias. He paid fifteen dollars for it. He\'s crying in her corridor. "I thought," she says, "that you could explain it to him."', [
      ch('B', 'Show them both how it spread', fx(0, -5, 6, 10, 2), 'You mapped it on her whiteboard: 61 students, nine colleges, and in the middle a dot, which was you. She looked at it. "Well," she said, "you did influence people."', { bond: 1 }),
      ch('G', 'Teach him how not to get caught', fx(200, -4, -15, 0, 3), 'Change the first paragraph, put a typo on page two. He took notes. The professor was in the doorway. She was taking notes too.', { bond: -2 }),
      ch('H', 'Go and sit with him', fx(0, -7, 15, 0, 0), 'You read it together. It was the first time for both of you. "This is awful," said Tobias. He\'d cheered up. He asked if you had a pen.', { bond: 2 }),
      ch('T', 'Give him his fifteen dollars back', fx(-15, 3, 2, 0, 0), 'There were six sellers between him and you. The price had gone up every time. You\'d let it go for nothing, and for a second you felt robbed.', { bond: 0 }),
    ], { bond: ['professor', -2], from: 9, speaker: 'professor' }),

  // ---------------------------------------------------------------- meanwhile, at home
  ev('p_raj', 0, 1, 'Life', 'Raj has written down everything he knows',
    'They asked him to, so that an agent could learn it. He\'s on page 140. Page 90 is entirely about the thermostat on three. He\'s brought you the one page he isn\'t handing in. "Somebody should have it," says Raj.', [
      ch('B', 'Say the agent needs it most', fx(250, -4, 3, 9, 0), 'He typed it in himself. On Monday the agent told Linda on two that her printer was fine, and asked about her sister. She had to go for a walk.'),
      ch('H', 'Take the page and learn it', fx(0, -3, 14, 0, 0), 'It was a list of people. "Linda, second floor. The printer is never broken. Sit down with her for ten minutes."'),
      ch('T', 'Get him to sell it to them', fx(700, -4, -4, 0, 0), 'They paid, you got your cut, and nobody could make sense of it. Now he comes in three days a week to explain the words "sit down."'),
      ch('O', 'Put it in a drawer, unread', fx(0, 6, -6, 0, 0), 'You unfolded it months later, looking for tape. It was a list of people who need to be asked twice if they\'re all right. Three of them had left.', { bond: -1 }),
    ], { from: 9, speaker: 'raj' }),
  ev('p_quiz', 0, 1, 'Life', 'Forty out of forty',
    'Rosa has run the Wednesday quiz for nineteen years and writes every question by hand. Tonight all eleven tables got everything right. Again. There\'s a glow under every table. She puts down the microphone. "Tiebreaker," says Rosa. "What did I have for lunch?"', [
      ch('T', 'Take bets on it', fx(180, 4, -3, 0, 5), 'It was egg, at fourteen to one. Only table six had it: a quiet man in a good shirt, who has apparently been having lunch with her since March.'),
      ch('B', 'Tell the model all you know about Rosa', fx(0, 3, -4, 8, 4), 'It wanted her age and her views on soup. "Egg," it said. It was egg. The whole bar went cold. Rosa asked it to leave.', { bond: -1 }),
      ch('H', 'Put the phone down and look at her', fx(-15, 8, 9, 0, 2), 'There was egg on her sleeve. You won a ham and had to buy a round. She held up your arm like a boxer\'s.'),
      ch('O', 'Order fries and lose in peace', fx(-9, 9, 3, 0, -3), 'You wrote down "fries." Rosa read it into the microphone. "Wrong," she said, "but it\'s the only one tonight that sounds like somebody."'),
    ], { from: 5, speaker: 'rosa' }),
  ev('p_lake', 0, 1, 'Life', 'The cabin with the lake',
    'Your uncle rents out his cabin. He asked an app to straighten the photo, and the app added a lake. He thought it looked nice. Now he\'d like you to come over at once. The Pruitts are in the driveway with three children and a canoe.', [
      ch('B', 'Dig a hole and run the hose', fx(-80, -5, 7, 6, 4), 'By six it was a lake, if you knelt. The youngest said it was better than the picture, because this one had a frog.', { bond: 1 }),
      ch('G', 'Rename it "The Dry Lake Experience"', fx(420, -5, -12, 0, 10), 'Five stars: "So peaceful. No water whatsoever." It\'s booked through October. Your uncle has put up a sign that says NO DIVING.'),
      ch('T', 'Offer a discount per missing gallon', fx(150, -4, 4, 0, 0), 'You and Mr. Pruitt worked it out on the hood of his car. It came to nine million gallons. He settled for one free night and your uncle\'s ladder.'),
      ch('H', 'Tell them the truth and make dinner', fx(-40, 4, 13, 0, 0), 'Mr. Pruitt looked at the field for some time. Then the kids put the canoe down in the grass and got in. They were out there until dark.', { bond: 1 }),
    ], { from: 6, speaker: 'uncle' }),
  ev('p_photos', 0, 1, 'Life', 'The app that removes strangers',
    'Mom had an app take the strangers out of the family photos. It did eleven vacations in a minute. It also took out Dad. He was always at the edge, holding the bags. "That\'s me there," he says, and points at some sand.', [
      ch('H', 'Take a new one, with him in the middle', fx(-12, 8, 12, 0, 0), 'He didn\'t know what to do with his hands, so in the end you gave him a bag. It\'s on the fridge. He walks past it more than he needs to.', { bond: 2 }),
      ch('T', 'Bet him he can\'t name every beach', fx(-20, 11, 6, 0, 0), 'He named all eleven, and what was in the bags. Once it was a watermelon, two miles, because you\'d asked for one. You paid him the twenty.', { bond: 2 }),
      ch('B', 'Put him back in, photo by photo', fx(0, -6, 10, 10, 0), 'You went back to the originals. In nine of them he\'s a blur at the side. He\'d set the timer, and he was running to get in.', { bond: 1 }),
      ch('O', 'Say nobody looks at them anyway', fx(0, 7, -10, 0, 0), '"No," said Dad. "I suppose not." He squared up the pile, put it back in its box, and asked if you needed anything carried to the car.', { bond: -1 }),
    ], { from: 7, speaker: 'dad' }),
  ev('p_date', 0, 1, 'Life', 'You both said the same line',
    'A first date. Halfway through the bread you lean in and ask, "What have you changed your mind about lately?" So does Noor. Same words, same tilt of the head. You both look down at your phones, and then at the bread.', [
      ch('G', 'Stick to the script. It\'s working', fx(0, 3, -10, 3, 4), 'It went perfectly. There wasn\'t one silence. "That was so natural," you said at the door, both of you, at the same time.'),
      ch('B', 'Compare what it told each of you', fx(-45, 4, 4, 7, 0), 'It had told you not to mention your divorce. It had told Noor to ask about it. You got another bottle and read each other the rest.'),
      ch('T', 'Bet dinner on who goes off script first', fx(-90, 8, 6, 0, 0), 'You lost at 9:14, when you snorted. "That isn\'t in here," said Noor, scrolling, delighted, and ordered the lobster.', { bond: 1 }),
      ch('H', 'Put both phones in the bread basket', fx(0, 7, 10, 0, -3), 'It was silent for eleven seconds. Then Noor told you about a goose. It took twenty minutes and had no point, and you\'d have listened to it again.'),
    ], { from: 6, speaker: 'stranger' }),
  ev('p_summary', 0, 1, 'Life', '"Mom leaving Dad. Potatoes resolved."',
    'Your phone sums up your messages now, to save you time. There are 31 new ones in the family chat. You\'re in the supermarket. The summary says: "Mom leaving Dad. Grandpa dead. Potatoes resolved."', [
      ch('O', 'Buy the potatoes', fx(-4, 8, 2, 0, -2), 'Dad rang while you were holding them. Mom had left, he was in the car, and Grandpa\'s phone was dead. Could you get potatoes? "Resolved," you said.'),
      ch('T', 'Look up what half the house is worth', fx(150, -6, -10, 0, 0), 'A lot. You\'d got as far as who gets the good lamp when Mom rang about potatoes. Dad has slipped you $150 not to tell her about the lamp.', { bond: -1 }),
      ch('H', 'Call home from the frozen food', fx(0, -5, 10, 0, 0), '"I\'m leaving," Mom had written. "Dad\'s in the car. Grandpa\'s phone is dead." You told her you loved her. "Why?" said Mom. "What\'s happened?"'),
      ch('B', 'Ask it to explain itself', fx(0, -7, 2, 9, 0), '"Grandpa: battery," it said. "Marriage: parking." Every word in it had been true. It had only left out the ones in between.'),
    ], { from: 8, speaker: 'mom' }),
];

export const BUZZ_PEOPLE: BuzzMap = {
  p_cat: [
    x('@elm_street_news', 'someone is taking down a kids missing cat posters. i hope your milk is always warm', '38K'),
    dm('Theo', 'she slept on my neck. she snores now did you teach her that'),
    dm('Theo', 'is it saturday tomorrow'),
    push('PetMatch', 'You have now uploaded this cat 14 times. Is everything all right?'),
  ],
  p_cable: [
    dm('Lou, water truck', 'Got your number off the call sheet. If anybody needs real rain I\'m free Thursday. And Friday.'),
    x('@best_boy_grip', 'the "hollywood is over" account is on our set saving hollywood. they are standing on my sandwich', '88K'),
    dm('Your friend', 'my hands are killing me. are yours? good'),
    x('@stays_for_credits', 'last line of the credits says "also wrong about us" and a name. i need to know everything', '167K'),
  ],
  p_whale: [
    push('Your bank', 'We have updated your customer profile. Category: Whale.'),
    x('@mrs_d_second_grade', 'taking 26 seven year olds to see a whale at a bank. no further questions please', '54K'),
    dm('Mr. Abbott', 'They let me finish the week. I told them you were a pleasure.'),
    dm('Mr. Abbott', 'My wife asked who came with me on Thursday. I said a whale.'),
  ],
  p_signature: [
    dm('Signature 8,115', 'Her name was Ruth. I had not typed that in a while.'),
    dm('Signature 8,115', 'It was kind of you to try. I have gone back to the radio.'),
    push('Your bank', 'You received $500. Note from sender: "for the nine minutes"'),
    push('Petition alert', 'Signature 8,115 has viewed your name again.'),
  ],
  p_committee: [
    dm('Walt, facilities', 'Meeting adjourned at 12:04. All present. Nobody knew where to send the pen.'),
    dm('Walt, facilities', 'Minutes attached. You said "wow" twice. I have recorded one as a motion.'),
    dm('Third floor', 'the doors opened and we all just stood there looking at each other. who do we thank'),
    x('@floor_six_forever', 'our AI committee got an anniversary gala. i have worked here nine years and got a lanyard', '71K'),
  ],
  p_forklift: [
    x('u/certified_operator', 'Robot forklift did the chorus while backing up and our foreman had to go stand outside.', '41K'),
    push('Royalties', 'You earned $900. "That ain\'t rain" is performing well with men aged 45 to 60.'),
    dm('Duane', 'no worries. you sound busy in the song too'),
    dm('Duane', 'whole shift knows about the car now. hope thats ok. two guys called their brothers'),
  ],
  p_dot: [
    push('City business office', 'Congratulations on your stationery shop. Please complete the enclosed 11 forms. On paper.'),
    dm('Dot', 'Forty reams on their way to you. I did say unlimited.'),
    x('@third_ave_regular', 'the paper shop closed today. she turned the sign around, then turned it back for a second', '119K'),
    dm('Dot', 'I knew where it was, dear. I wanted you to come by.'),
  ],
  p_leonard: [
    push('City Parking Office', 'Your balance is $0.00. Thank you, Leonard.'),
    x('@gate_c14', 'saw the eleven dollars guy at the airport and nobody shouted. one man took his hat off', '156K'),
    x('@merch_regrets', 'bought the eleven dollars shirt. bought the lost eleven dollars shirt. i am down 58 dollars', '92K'),
    dm('Leonard', 'Number 140 done. She cried, then we talked about her roof. Light drizzle here.'),
  ],
  p_bride: [
    dm('The groom', 'what do i do when shes in the garden'),
    x('@spin_cycle_sue', 'found a napkin in the dryer. "i was scared about the car not angry." whose husband is this', '240K'),
    dm('The bride', 'there are crumbs in everything. thank you'),
    dm('The bride', 'Per my last bullet: he cooked. Status: edible.'),
  ],
  p_monk: [
    x('@neuro_nate', 'our control group is one person now. we got them a cake. approving the candles took a month', '61K'),
    x('@saintposting', 'there is a monk on here posting saints who wear wristwatches and my blood pressure is down', '142K'),
    push('Specialty Insurance', 'Your head is now covered up to $2,000,000. Please avoid ladders.'),
    dm('Anselm', 'This is my first text. You hold the paddle like a candle.'),
  ],
  p_mom: [
    dm('Mom', 'The phone says you said love you. Was that you or did it add that'),
    dm('Dad', 'Did you know about her eyes?'),
    dm('Mom', 'I can see the dust at your place now. You live like this?'),
    dm('Mom', 'I read this one myself with the big glass. It says ok. You always say ok'),
  ],
  p_june: [
    dm('June, upstairs', 'This is June on the boy\'s telephone. Make it forty.'),
    push('St. Anne\'s Hospital', 'You are now the emergency contact for JUNE. She asked us to say hello.'),
    push('June\'s button', 'Pressed at 4:12 p.m. Reason given: biscuits.'),
    push('St. Anne\'s Hospital', 'A form was returned with one field empty. No action is needed from you.'),
  ],
  p_barber: [
    x('@halfahaircut', 'went in for a trim. a girl played violin and the barber cried into the sink. five stars', '188K'),
    dm('Your barber', 'she named the violin after a chip company. i blame you'),
    dm('Your barber', 'what do you think, is today the day? just asking. no pressure. how is the hair'),
    push('Trading app', 'Order filled at 10:04. Your note: "EVEN IF HE SHOUTS"'),
  ],
  p_uncle: [
    dm('Your cousin', 'he said it like he was reading a license plate. ive played the voicemail nine times'),
    dm('Your uncle', '36 psi. Front left. Dont forget'),
    dm('Your cousin', 'dad texted me my own name and nothing else. i called. we talked for an hour about tires'),
    dm('Your cousin', 'dad just called. is he dying'),
  ],
  p_kid: [
    dm('The kid next door', 'your dividend is 14 cents. dont spend it all at once'),
    push('Turtle Door', 'Someone is at the door.'),
    dm('The kid\'s dad', 'She wants to know how much time exactly. What did you tell her?'),
    x('@room_4b_help', 'kid handed in a worksheet with a hole in it. the whole class lined up to look through', '94K'),
  ],
  p_trent: [
    dm('Trent', 'Told my mom it was out of love. She wants to have you all over.'),
    dm('Trent', 'Home. Not going to post about it. Just wanted somebody to know.'),
    push('Group chat', 'Trent left "Good Morning, Trent." 11 people are typing.'),
    x('@trent_10x', 'no lesson in this one. i just miss having a desk', '19'),
  ],
  p_friend: [
    push('Your bank', 'You received $60. Reference: "so were even i guess"'),
    push('Contacts', 'Your friend has a new address. Would you like to ask for it?'),
    dm('Your friend', 'the bowl has a crack. was that me or you. actually dont tell me'),
    dm('Your friend', 'the lamp survived. the lamp says thanks. im just passing it on'),
  ],
  p_essay: [
    x('@building_c_ghost', 'someone drew a map of one essay infecting nine colleges. it looks exactly like the flu', '73K'),
    push('University calendar', 'Professor\'s office, tomorrow, 9:00. She says you don\'t need to bring anything.'),
    dm('Tobias', 'got a C. its my C'),
    dm('Tobias', 'spent it on lunch. felt weird. really good lunch though'),
  ],
  p_raj: [
    push('Helpdesk agent', 'Ticket closed: printer. New ticket opened: Linda.'),
    dm('Linda, second floor', 'printers broken again. no rush. bring biscuits if there are any'),
    x('@it_dept_ghost', 'we pay a guy to come in and explain what "sit down" means. hes booked through june', '129K'),
    dm('Raj', 'Did you read it? No hurry. It isn\'t about computers.'),
  ],
  p_quiz: [
    dm('Table six', 'she found out I bet on her lunch. she took half'),
    x('@wednesday_regular', 'a phone guessed what rosa had for lunch and she told it to get out. it went', '151K'),
    x('@trivia_widow', 'eleven phones lost to someone who looked at a sleeve. put that on my grave', '112K'),
    dm('Rosa', 'Next week: forty questions about fries. You\'re welcome.'),
  ],
  p_lake: [
    x('@pruitt_dad', 'paid for a lake. got a hose and a frog. kids say best vacation of their lives', '203K'),
    x('@dryside_dan', 'swam at the dry lake today. water was perfect. there wasnt any', '97K'),
    dm('Mr. Pruitt', 'Rechecked our math. You still owe me 40,000 gallons.'),
    dm('Your uncle', 'The Pruitts are asking if the field is free in August. They said field.'),
  ],
  p_photos: [
    dm('Mom', 'He wants it printed bigger. He says it\'s for the neighbors.'),
    dm('Dad', 'It was two watermelons. I didn\'t want to say so in front of your mother.'),
    dm('Dad', 'I like the blurry one. Nobody else ever caught me running.'),
    push('PhotoTidy', '11 albums cleaned. 1 recurring stranger removed. How did we do?'),
  ],
  p_date: [
    dm('Noor', 'I had such a lovely time! 😊 [warm but not too eager]'),
    x('@tips_for_tony', 'table 4 read their phones out loud to each other and cried laughing. they stole the bread', '134K'),
    dm('Noor', 'the lobster was terrible. tell no one. thursday?'),
    dm('Noor', 'the goose was called Martin. i forgot to say. its important'),
  ],
  p_summary: [
    push('Phone summary', 'Dad thanks you for potatoes. Grandpa back from the dead.'),
    dm('Dad', 'What lamp.'),
    dm('Mom', 'Why did you say you love me. Are you in a hospital'),
    push('Phone summary', 'You: upset. Grandpa: charging. Marriage: found a spot.'),
  ],
};
