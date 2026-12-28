import type { GameEvent } from '../types/game';
import { ch, dm, ev, fx, N, push, S, W, x, type BuzzMap } from './eventKit';

/**
 * Dated cards hung on small true stories, seen from the kitchen table. The people are invented, the news is not.
 * Two pairs belong together: n_frozen -> n_payout (barber_claim) and n_sneeze -> n_arrivals (jomar).
 */
const office = { classes: W, excludedFlag: 'laid_off' };

export const NEWS_EVENTS: GameEvent[] = [
  // ---------------------------------------------------------------- 2022 Q4
  ev('n_frozen', 2022, 4, 'Money', 'Your barber\'s savings are "paused"',
    'FTX, the crypto exchange, went bankrupt in November. Your barber had $1,000 in it, for his daughter\'s violin. He stops mid-cut and shows you the app. "It says paused," he says. One side of your head is finished.', [
      ch('T', 'Buy the frozen account for $100', fx(-100, 4, 0, 0, 0), 'Ten cents on the dollar, the going rate that month. He signed it over on the back of a magazine and thanked you twice. You felt generous all the way home.',
        { addFlags: ['barber_claim'], subtext: 'It is yours now, whatever it is' }),
      ch('H', 'Leave double and say nothing', fx(-50, 5, 9, 0, 0), 'He found it under the talc. The next three haircuts were free, and during every one of them he told you about the violin.'),
      ch('G', 'Offer $50, call it worthless', fx(-50, 3, -11, 0, 0), 'He took it. He said you were doing him a favor. Then he did your neck with the hot towel, the good one, which is four dollars extra.', { addFlags: ['barber_claim'] }),
      ch('B', 'Save his records before the app dies', fx(-10, -4, 8, 6, 0), 'You exported eleven months of statements and printed them in the back room. He keeps the folder under the combs. His lawyer is his brother-in-law, who does boats.'),
    ], { speaker: 'barber' }),

  // ---------------------------------------------------------------- 2023 Q1
  ev('n_condolence', 2023, 1, 'Office', 'A few words for Lionel',
    'Lionel from payroll lost his wife on Sunday. Your boss wants a message from the team by noon. "Have the website do it." A university has just apologized for a condolence email that credited ChatGPT in the last line.', [
      ch('G', 'Let it write, delete the last line', fx(0, 6, -10, 5, 4), 'It was warm and it was correct. Your boss saved it as a template. In April it went out again, to Nadine, about her aunt. It still said Lionel.', { radar: -8 }),
      ch('B', 'Automate his month-end while he\'s away', fx(0, -7, 6, 11, 0), 'Payroll ran by itself for three weeks. Lionel came back, checked every line and found one mistake. You\'ve never seen anyone so relieved by a mistake.', { radar: -7 }),
      ch('H', 'Write four sentences by hand', fx(0, -5, 13, 0, -2), 'It took two hours and nine sheets. The last sentence was about the lemon cake she once sent in for the whole floor. He keeps it in the payroll safe.'),
      ch('T', 'Sign over eight of your vacation days', fx(0, -6, 13, 0, 0), 'The company gives three days. You\'d done the sum. HR had no form for it, so Lionel has a contract with you on the back of a parking permit.'),
    ], { ...office, speaker: 'boss' }),

  // ---------------------------------------------------------------- 2023 Q2
  ev('n_sermon', 2023, 2, 'Sunday', 'It is Saturday night and there is no sermon',
    'Pastor Ruth from the corner church is at your door in slippers. In Germany, 300 people just sat through a service written by ChatGPT. She has a funeral at nine, Sunday service at ten and two blank pages. "Can yours do Lutheran?"', [
      ch('B', 'Feed it her last ten years of sermons', fx(0, -5, 4, 11, 0), 'It noticed that she always comes back to her brother. She hadn\'t. She read that line twice, alone, and on Sunday she preached about him for the first time.'),
      ch('T', 'Run the pool on the sermon\'s length', fx(140, 3, -4, 0, 5), 'She spoke off the cuff for exactly eleven minutes, which paid six to one. The roof fund took a third. Pastor Ruth had five dollars on eleven.'),
      ch('H', 'Make tea and ask who died', fx(0, -5, 12, 0, 0), 'An organist, 91, who hated hymns. She talked until one in the morning and you wrote it down. She used it twice, at nine and at ten.'),
      ch('O', 'Say yours only does Catholic', fx(0, 7, 3, 0, -3), 'She laughed so hard that she had to sit down on your step. Then she went home and slept. On Sunday she read them the weather forecast and a psalm.'),
    ], { speaker: 'client' }),

  // ---------------------------------------------------------------- 2023 Q3
  ev('n_photo', 2023, 3, 'Contest', 'Mom has been disqualified for being too good',
    'Mom entered a phone picture of you in the print shop\'s contest. The jury threw it out as "probably AI." The same thing just happened to a mother in Sydney. Mom looks at the photo, then at you. "What\'s wrong with your face?"', [
      ch('H', 'Go to the shop and stand next to it', fx(0, -4, 12, 0, 5), 'The jury looked at you, at the photo and at you again. "It\'s the ears," one of them said. Mom came third, which she considers a second insult.'),
      ch('T', 'Sell prints: "Rejected by the jury"', fx(600, -4, -2, 0, 8), 'Forty went at $12 each. The jury bought one. Mom signs them on the back, with the date and what you\'d had for lunch.'),
      ch('B', 'Dig the proof out of her phone', fx(0, -4, 6, 9, 0), 'You found the date and the lens, and the jury gave in. You also found 1,140 other photos of you. In most of them you\'re asleep or leaving.'),
      ch('O', 'Tell her she won at home', fx(0, 7, 4, 0, -4), 'It\'s on the fridge with a ribbon she bought herself. Visitors are asked if it looks real. Your aunt hesitated, and hasn\'t been offered coffee since.'),
    ], { speaker: 'mom' }),

  // ---------------------------------------------------------------- 2023 Q4
  ev('n_tape', 2023, 4, 'Music', 'Grandpa is on side B',
    'There\'s a new Beatles song, because software lifted John Lennon\'s voice off an old cassette. Dad watched the report standing up. Then he went to the garage and came back with a tape. "My father," he said. "There\'s a lot of hiss."', [
      ch('H', 'Play it as it is, hiss and all', fx(0, 9, 9, -3, 0), 'You sat in the garage on two buckets. Behind the hiss somebody was setting a table. "That\'s Mom," said Dad. The software would have taken her out.'),
      ch('B', 'Lift his voice out of the noise', fx(-20, -4, 6, 11, 0), '"Is this on?" said Grandpa, clear as a bell. What followed was forty minutes about a carburetor. Dad played it twice. On Monday he took the car apart.'),
      ch('G', 'Have Grandpa wish Dad a happy birthday', fx(0, -6, -9, 9, 0), 'It took you an hour to make him say it. Dad listened politely. "He never once remembered my birthday," he said, and asked for the original back.'),
      ch('T', 'Buy every tape deck in town', fx(380, -5, 0, 2, 4), 'Nine decks, eight dollars each. By December the whole street had found a shoebox. You rent them out by the weekend. They come back with tissues in the case.'),
    ], { speaker: 'dad' }),
  ev('n_scroll', 2023, 4, 'Campus', 'One word in two thousand years',
    'A 21-year-old in Nebraska trained a model to read a burnt Roman scroll. The first word was "purple." Your Greek professor has waited thirty years for that word. She has three students left, and you\'re one. "How did he do it?" she asks.', [
      ch('B', 'Train one for her, on her office floor', fx(-40, -9, 5, 14, 0), 'After five nights you had something. It was either the letter pi or a crack. She looked at it for a long time. "It\'s a crack," she said. "But what a crack."'),
      ch('H', 'Ask her to read you the word', fx(0, 7, 11, 0, -4), '"Porphyras," she said, and then again, slower, for herself. The other two came in late and found you both in front of a blackboard, saying "purple."'),
      ch('T', 'Join a team for the $700,000 prize', fx(420, -8, 0, 9, 4), 'Eleven strangers with better graphics cards than yours. You cleaned their data and came nowhere. One of them has hired you for the spring, at forty dollars an hour.'),
      ch('O', 'Admit you\'re only there for the credits', fx(0, 10, 4, 0, -4), '"So was I," she said. "In 1988." She gave you the spare key to the reading room. It\'s warm and nobody comes. You\'ve slept there eleven times.'),
    ], { classes: S, speaker: 'professor' }),

  // ---------------------------------------------------------------- 2024 Q1
  ev('n_airline', 2024, 1, 'Refund', 'The smiley promised her a refund',
    'Your friend flew to her grandmother\'s funeral on a chatbot\'s word: pay now, discount later. The airline says no. Air Canada just lost this exact case, after arguing that its chatbot was "responsible for its own actions." Hers signs off with a smiley.', [
      ch('G', 'Make the smiley famous', fx(150, -5, -6, 0, 14), 'Nine million people saw her grief with your caption on it. The airline paid by lunch. She thanked you and asked you to take her grandmother\'s photo down.'),
      ch('B', 'Build the case, screenshot by screenshot', fx(0, -6, 9, 9, 0), 'Nineteen pages, with an index. They paid the day it arrived. She put the money toward the headstone, and there was enough for one more word.'),
      ch('T', 'Trade the threat for two free flights', fx(180, -4, 5, 0, 0), 'They had empty seats and no appetite for court. It took nine minutes. In May, when the roads were dry, she used one to show you the grave.', { bond: 1 }),
      ch('H', 'Call until somebody human answers', fx(0, -9, 12, 0, 0), 'After three hours a man named Curtis found her booking. His own grandmother had died in January. He wasn\'t allowed to refund it, and then he did.'),
    ], { speaker: 'friend' }),

  // ---------------------------------------------------------------- 2024 Q2
  ev('n_split', 2024, 2, 'Market', 'Your uncle is lying on the kitchen floor',
    'He bought two Nvidia shares in May, at about $1,000 each. This morning they say $121. Nobody told him about the stock split: he now owns twenty. "Don\'t tell your aunt," he says, from down there.', [
      ch('H', 'Cut a pizza into ten and explain', fx(-18, 6, 8, 0, 0), 'Same pizza, ten slices. He looked at it for a while. "So I\'m not ruined," he said. "I\'m sliced." He ate eight of his shares.', { bond: 1 }),
      ch('T', 'Go in with him for ten more', fx(560, -6, 3, 0, 3), 'You made him write down his reason first, on paper. He wrote, "You looked calm." A week later you\'d both made money, and he had told your aunt it was his idea.'),
      ch('G', 'Type loudly, then say you fixed it', fx(90, 4, -8, 0, 9), 'After ten minutes you showed him the number of shares. Twenty. He wept. At the barbecue he introduced you as the one who got the money back.', { bond: 1 }),
      ch('B', 'Build him an app with one number', fx(0, -4, 5, 9, 0), 'Just the total, in large type, with no arrows. You called it Floor. Your aunt has it on her phone now too, and has asked him about the name.'),
    ], { speaker: 'uncle' }),

  // ---------------------------------------------------------------- 2024 Q3
  ev('n_mayor', 2024, 3, 'Election', 'Wendell wants a chatbot to be mayor',
    'In Cheyenne, Wyoming, a man ran for mayor so that his chatbot could do the governing. It got 327 votes. Your neighbor Wendell, newly divorced, finds that encouraging. He has a banner with a robot on it and one signature. His.', [
      ch('T', 'Take bets on his vote count', fx(340, -3, -5, 0, 8), 'You opened at thirty. People who had never voted went in to protect their stake, and he got 211. Wendell thinks it was the banner.'),
      ch('H', 'Ask what he would do himself', fx(0, 3, 11, 0, -4), '"A light at the crossing by the school," he said. "I have my daughter on Fridays." He scraped the robot off the banner with a butter knife.'),
      ch('B', 'Build it, and feed it the town minutes', fx(60, -7, 5, 12, 4), 'It read nine years of them and found a bench the town had paid for and never put up. Wendell lost by a landslide. The bench arrived in October.'),
      ch('O', 'Sign it and go home', fx(0, 6, 2, 0, -3), 'Signature number two. He shook your hand with both of his. On election night there was one lit window on the street, and a man in it, clapping.'),
    ], { speaker: 'client' }),

  // ---------------------------------------------------------------- 2024 Q4
  ev('n_parade', 2024, 4, 'Halloween', 'Everybody came except the parade',
    'In Dublin, thousands of people turned up for a Halloween parade that a website had made up. Your town fell for one too. Two hundred of you are standing on Main Street in the cold. The kid next door is a snail. "When does it start?" she asks.', [
      ch('B', 'Find the website and fix the listing', fx(40, -5, 6, 9, 0), 'It belonged to nobody, in three countries. You had it corrected by eight. By then the street was empty, except for a snail who had waited to hear if you won.'),
      ch('T', 'Buy the hot dog man\'s last sixty', fx(190, -5, 0, 0, 5), 'Two hundred cold people and no parade: you\'d sold out by seven. The snail got hers free. She ate it inside the shell and asked if this was the parade.'),
      ch('H', 'Start walking, and wave', fx(-10, 11, 12, 0, 6), 'The snail followed you, then a dentist, then everybody. On the second lap there was a trombone. It\'s in the town calendar now, for next year.'),
      ch('O', 'Take her home the long way', fx(0, 9, 7, 0, -4), '"Was that it?" she asked at every lit house, and at every lit house you said yes. By the time she was in bed she had seen fourteen parades.', { bond: 1 }),
    ], { speaker: 'kid' }),

  // ---------------------------------------------------------------- 2025 Q1
  ev('n_payout', 2025, 1, 'Money', 'The worthless account has paid out',
    'In February, FTX paid back its small creditors in full, with interest. An email says $1,190 is yours. It\'s the frozen account you bought from your barber in 2022, when he was saving for a violin. You have an appointment at four.', [
      ch('G', 'Keep it and say nothing', fx(1920, -9, -13, 0, 0), '"What\'s new?" he asked. "Not much," you said. He finished, and held the mirror up behind your head so that you could see all of it.', { subtext: 'You did pay for it' }),
      ch('T', 'Split it down the middle', fx(840, -3, 6, 0, 0), 'He did the sum in the steam on the mirror. "So you were right and I was tired," he said. He shook your hand for slightly too long.'),
      ch('H', 'Give him all of it', fx(100, -2, 15, 0, 0), 'He locked the door, turned the sign around and sat down in his own chair. You weren\'t allowed to leave until you had taken your hundred dollars back.', { bond: 2 }),
      ch('B', 'Find every other lost account in his shop', fx(1100, -8, 4, 10, 3), 'Six customers had one, and four had given up. You got them all paid, for ten percent. He watched you do it and asked, quite lightly, who owned his.'),
    ], { speaker: 'barber', requiredFlag: 'barber_claim', must: true }),
  ev('n_cattax', 2025, 1, 'Night', 'Someone in Chengdu would like to see your cat',
    'TikTok was about to go dark, so half a million people moved to a Chinese app. The locals ask newcomers for one thing: a cat photo. You paid, with a neighbor\'s cat. Now a student named Xiaoyu has sent you her English homework. It\'s due in forty minutes.', [
      ch('H', 'Do it with her, line by line', fx(0, 8, 9, 0, -3), 'Question six was "Describe your bedroom." You read each other yours. They were the same size. She got an A minus. The minus was your spelling.'),
      ch('B', 'Build a translator for the whole group', fx(90, -6, 3, 12, 5), 'Four hundred people were using it by the weekend. Xiaoyu\'s grandmother joined, and her first question was whether it\'s true that you eat alone.'),
      ch('T', 'Ask what everyone there is buying', fx(560, -5, -2, 0, 3), '"A small monster with teeth," she wrote. You ordered thirty. By summer people were fighting over them in shops. She still thinks they\'re ugly.'),
      ch('O', 'Wish her luck and go to bed', fx(0, 8, -3, 0, -2), 'In the morning there was a photo of the homework, mostly red. Under it she had drawn the cat. She\'d got the ears exactly right.'),
    ], { classes: N, speaker: 'stranger' }),

  // ---------------------------------------------------------------- 2025 Q2
  ev('n_booklist', 2025, 2, 'Library', 'The novel that nobody wrote',
    'A Chicago newspaper printed a summer reading list. AI had made up ten of the fifteen books. At your library, a widower named Mr. Abel has come in three days running for one of them. The librarian can\'t bring herself to say it. She asks you.', [
      ch('H', 'Tell him, and ask what he\'d hoped for', fx(0, -3, 12, 0, 0), '"Something by the sea," he said. "My wife used to read the endings first and tell me if it was safe." The librarian found one. She read the ending first.'),
      ch('B', 'Write it with the machine, bind one copy', fx(-30, -6, 2, 12, 4), 'It has 212 pages and a lighthouse. He brought it back on Tuesday with a note inside: "She\'d have liked the ending. The middle is a robot."'),
      ch('T', 'Buy up the ten made-up titles', fx(520, -4, -4, 2, 5), 'Ten web addresses, ninety dollars. By June a real publisher needed one, for a real book. Mr. Abel is first on the waiting list, ahead of the author.'),
      ch('O', 'Say it\'s out on loan', fx(0, 5, -4, 0, 0), 'He nodded and took the chair by the window. He comes every day now to wait for it. In July he started on the other shelves.'),
    ], { speaker: 'client' }),
  ev('n_sneeze', 2025, 2, 'Assistant', 'Your AI assistant just sneezed',
    'Prosecutors say an "AI" shopping app was really a call center in the Philippines, buying things by hand. You pay $9 a month for Pepper, an assistant that never sleeps. Tonight it sneezed. Then it typed, very slowly, "excuse me."', [
      ch('H', 'Type "bless you. what\'s your name?"', fx(0, 6, 9, 0, -2), 'Jomar. It was 4 a.m. in Cebu, and he\'d been eleven people\'s Pepper since March. He knew your shoe size, and when you\'d stopped ordering for two.', { addFlags: ['jomar'], bond: 1 }),
      ch('G', 'Post the sneeze', fx(90, -6, -9, 0, 13), 'Four million views. The company thanked you for your feedback and improved the service. The new Pepper doesn\'t sneeze. It has never asked how your mother is.'),
      ch('T', 'Hire him yourself and skip the app', fx(260, -4, 6, 0, 0), 'The app kept seven of your nine dollars. You pay him twenty. In his first week Jomar got you a refund on a chair you\'d forgotten about, and asked for a reference.', { addFlags: ['jomar'] }),
      ch('B', 'Build him a Pepper of his own', fx(0, -7, 6, 12, 0), 'It does the small talk and wakes him for anything sad. Jomar slept six hours in a row. His customers say Pepper has never been more human.', { addFlags: ['jomar'] }),
    ], { speaker: 'model' }),

  // ---------------------------------------------------------------- 2025 Q3
  ev('n_cork', 2025, 3, 'Books', 'The robots have read her book about cork',
    'Your old professor wrote one book, a history of cork. It sold 190 copies. Now Anthropic has agreed to pay authors $1.5 billion, about $3,000 for each pirated book. Hers is on the list. "Somebody read it," she says.', [
      ch('T', 'Buy the last copies in print', fx(1230, -5, -2, 0, 6), 'There were nine left, at a dollar. Then a paper called it "the book the machines loved," and they went for ninety. She\'d like one. She gave all of hers away.'),
      ch('H', 'Read it, all 340 pages', fx(-20, 4, 12, 0, -3), 'It\'s very good. A cork oak needs nine years between cuts, so the cutters write the date on the trunk. You called her from page 300, at midnight.'),
      ch('B', 'Build a search for other forgotten authors', fx(340, -6, 9, 12, 4), 'You found 1,900 people who had no idea they were on the list. One is your dentist. It was poems. He\'d been waiting since 1996 for someone to mention it.'),
      ch('O', 'Help her spend it', fx(0, 12, 7, -3, -4), 'Three thousand dollars is two tickets to Portugal and lunch. She stood with her hand on a tree until the guide asked if she was all right. She was.', { bond: 2 }),
    ], { speaker: 'professor' }),

  // ---------------------------------------------------------------- 2025 Q4
  ev('n_mention', 2025, 4, 'Office', 'Trent has bet the wedding on "flywheel"',
    'People now bet on which words a CEO will say. One just read out the whole list at the end of an earnings call. Yours speaks at four, and you write the script. Trent is at your desk, gray. The wedding money is on "flywheel."', [
      ch('B', 'Check the script against every open bet', fx(200, -7, 6, 11, 0), 'Eleven words on the page had money on them. Four of the accounts were on your floor, and one was the lawyer\'s. Trent got out in time, at half.', { radar: -14 }),
      ch('T', 'Write it in, with $200 of your own', fx(1100, -11, -13, 0, 4), 'The boss said it twice, with feeling. You and Trent looked at your screens and not at each other. At the wedding you\'re at the front, next to the grandmothers.', { radar: 7 }),
      ch('O', 'Take a very long coffee at four', fx(0, 7, 1, 0, -4), 'When you came back, Trent was sitting under his desk. "It came out as flying wheel," he whispered. The judges are still deciding whether that counts.', { radar: 4 }),
      ch('H', 'Leave it out, go with him to tell her', fx(0, -7, 13, 0, 0), 'His fiancée listened to all of it. Then she asked which word. She laughed until she cried, or the other way round. They married at city hall, with sandwiches.', { bond: 1 }),
    ], { ...office, speaker: 'trent' }),
  ev('n_country', 2025, 4, 'Music', 'The number one cowboy doesn\'t exist. Your uncle does',
    'A cowboy who doesn\'t exist has a number one on a Billboard country chart. It took about 3,000 downloads. Your uncle has been writing country songs since 1985, in a notebook, for nobody. He puts it on your table. "Three thousand," he says.', [
      ch('B', 'Give his words the robot\'s voice', fx(480, -5, -4, 9, 8), 'It got 40,000 plays in a week. He listened with his eyes closed. "He sings it better," he said, and went outside to check on the car.'),
      ch('H', 'Record him in the kitchen, one take', fx(0, 8, 13, -2, 3), 'You can hear the fridge. In verse two he lost the line, and your aunt sang it from the hallway. She\'s known all the words since 1985.', { bond: 2 }),
      ch('T', 'Find him a smaller chart', fx(350, -4, -3, 0, 9), 'In Luxembourg, ninety sales will do it. You bought ninety. He went to number one, and a beer festival there flew you both over. You were the band.'),
      ch('O', 'Say the charts were always fake', fx(0, 5, -6, 0, -2), 'He closed the notebook and said that was probably true. It\'s back in the drawer with the batteries. You\'d seen page one. It had your name in it.'),
    ], { speaker: 'uncle' }),

  // ---------------------------------------------------------------- 2026 Q1
  ev('n_meatspace', 2026, 1, 'Gig', 'A piece of software wants to rent your body',
    'There\'s a site where AI agents hire people for things they can\'t do, like being somewhere. You signed up as a joke, from bed. An agent called Quill has booked you: "Go to the park. Third bench from the pond. Describe it. $85."', [
      ch('G', 'Describe it from bed', fx(85, 4, -10, 2, 0), '"Sunny," you wrote. "Peaceful." It was snowing. Quill paid, and asked one more question: "Is the little plaque still there?" You typed yes.'),
      ch('T', 'Pass it on to a man who likes parks', fx(350, -4, -4, 2, 0), 'A retiree named Bert does it for thirty and you keep fifty-five. He\'s up to six benches. He says he\'d have paid you. You\'ve thought about that.'),
      ch('H', 'Put on shoes and go', fx(85, -3, 11, 0, 0), 'You wrote two pages, mostly about a couple in matching hats who weren\'t speaking. Someone who wasn\'t Quill replied: "Thank you. We used to sit there. I can\'t do the stairs."'),
      ch('B', 'Mount a camera on the bench instead', fx(320, -4, -3, 11, 0), 'Quill took it for a year. It describes the bench to a woman on a fourth floor, every hour. On most days the message is, "Still there."'),
    ], { classes: N, speaker: 'agent' }),
  ev('n_orangutan', 2026, 1, 'Zoo', 'Mom owns the last orangutan in town',
    'A baby monkey in a Japanese zoo, left by his mother, drags an IKEA orangutan everywhere. The world cried, the toy sold out, and on eBay they ask $350. Mom got one. At dinner it sits in your chair.', [
      ch('T', 'Sell it before IKEA restocks', fx(320, -6, -5, 0, 3), '$310, to a father in Ohio who paid extra for speed. "Good," said Mom. "It was only a toy." She still says good night to that end of the table.'),
      ch('B', 'Put a little speaker inside', fx(-40, -3, 3, 10, 0), 'It says "Did you eat?" in your voice. She tested it once, and then most evenings. On Sunday she told you, "He\'s very attentive."'),
      ch('H', 'Go and sit in your chair', fx(0, 9, 12, 0, -3), 'The orangutan was moved to the sofa without a word, and you got its plate. It was all cut up into small pieces. You ate it that way.', { bond: 2 }),
      ch('O', 'Watch the monkey videos with her', fx(0, 8, 4, -2, -2), 'He\'s made friends. In the new clips he forgets the toy in a corner for whole minutes. "That\'s how it should be," said Mom, and got up to look for something.'),
    ], { speaker: 'mom' }),

  // ---------------------------------------------------------------- 2026 Q2
  ev('n_names', 2026, 2, 'Graduation', 'The machine skipped her name',
    'In Arizona a college let AI read out its graduates, and it skipped a crowd of them. Now it\'s happening here. Your cousin Tamsin, first in the family, is on stage in silence. Your old professor holds out the paper list. "Can you still read?"', [
      ch('T', 'Get everyone skipped their fee back', fx(420, -6, 6, 0, 4), 'You opened at "lawsuit" and closed at $95 a head before the band had packed up. Tamsin won\'t cash hers. It\'s the only thing from that day with her name on it.'),
      ch('H', 'Take the microphone', fx(0, -5, 14, 0, 8), 'You read 112 names, and before each one you asked how it goes. It took an hour. At Tamsin\'s you needed a second try, for other reasons.'),
      ch('B', 'Fix it from the sound desk', fx(180, -8, 5, 12, 0), 'It had lost its place by one line. You found the line in four minutes. It read her name perfectly to an empty stage, and again when she came running back.'),
      ch('O', 'Take her for fries in the gown', fx(-25, 9, 7, 0, -3), 'The man at the counter asked what name for the order. "Tamsin," she said. He called it out across the whole restaurant, and people clapped.'),
    ], { classes: S, speaker: 'professor' }),

  // ---------------------------------------------------------------- 2026 Q3
  ev('n_bakery', 2026, 3, 'Search', 'The bakery is open. Google says it isn\'t',
    'In July, Google\'s AI announced the end of a bakery in Ontario. It had mixed it up with one in Illinois. Now it has buried the one on your corner. Oda, who runs it, is getting flowers. People hug her across the rolls. She opens at six tomorrow.', [
      ch('B', 'Correct what the machine believes', fx(300, -6, 6, 11, 0), 'You fixed the map, and eleven sites that had copied each other. It took nine days. Google now says she\'s open. It also says she\'s in Illinois.'),
      ch('G', 'Sell tickets for the last loaf', fx(1100, -5, -12, 0, 12), 'They stood around the block, crying, for the last loaf. You sold it four days in a row. On the fifth a boy asked Oda where she was going.'),
      ch('T', 'Buy a tenth of it, today', fx(950, -5, 3, 0, 0), 'She gave you a tenth for the price of a new oven. It\'s been her best month in thirty years. Nobody can stop saying goodbye.', { bond: 1 }),
      ch('H', 'Stand in the window with her and wave', fx(0, 7, 12, 0, -2), 'You wore the spare apron. By Friday the bus driver was ringing his bell. The man who\'d sent the biggest wreath came in, embarrassed, and took twelve rolls.'),
    ], { speaker: 'client' }),

  // ---------------------------------------------------------------- 2026 Q4
  ev('n_bedtime', 2026, 4, 'Family', 'Your friend wants a copy of her voice',
    'She has a nine-week-old and hasn\'t slept since October. She wants her voice cloned, to read the bedtime story. A father in San Francisco has just been shouted off the internet for the same idea. "You\'re good at this," she says, already crying a little.', [
      ch('H', 'Go over and read it yourself', fx(0, -6, 14, 0, 0), 'It\'s about a mole who loses a button. You read it nineteen times. By page three your friend was asleep, sitting up, holding one very small sock.'),
      ch('B', 'Build it, for two weeks only', fx(150, -5, -2, 12, 0), 'It read beautifully, and she slept. On the tenth night he wouldn\'t settle. She went in, lost her place twice, and that did it.'),
      ch('T', 'Trade her three nights for the car', fx(240, -8, 7, 0, 0), 'You got the car. You also got the four o\'clock feed and a song about a duck. She slept eleven hours and asked what you\'d want for Thursdays.', { bond: 1 }),
      ch('O', 'Point out that he can\'t follow the plot', fx(0, 6, 4, 0, -3), 'She laughed, then she thought about it. She reads him the electricity bill now, very tenderly. He\'s asleep before the taxes.'),
    ], { speaker: 'friend' }),

  // ---------------------------------------------------------------- 2027 Q1
  ev('n_arrivals', 2027, 1, 'Arrivals', 'A man at the airport is holding a sign',
    'Jomar, who used to be your AI, is on his way to a job on a ship. He has nine hours in your city between flights. You\'ve talked for almost two years and never seen his face. His sign says "Pepper."', [
      ch('T', 'Ask what eleven strangers\' shopping taught him', fx(900, -7, -2, 0, 0), '"People buy a suitcase two months before they leave someone," he said. You bought shares in a luggage company from the gate. Then he asked about yours, the gray one.'),
      ch('H', 'Take him home for dinner', fx(-40, 12, 12, 0, 0), 'He walked through your kitchen naming things before he saw them: the blue mug, the bad knife. He\'d bought most of it. He\'d always wondered where it went.'),
      ch('B', 'Build him an assistant for the ship', fx(0, -4, 8, 11, 0), 'It works without a signal, and it can say no to a foreman in six languages. He had one request. He wanted it to sneeze.', { bond: 1 }),
      ch('O', 'Write that you\'re out of town', fx(0, 5, -10, 0, -2), '"No problem at all," he wrote, in the Pepper voice. He hadn\'t used it on you in two years. Then he waited at Arrivals anyway, in case.', { bond: -1 }),
    ], { speaker: 'stranger', requiredFlag: 'jomar', must: true }),
  ev('n_kidmoves', 2027, 1, 'Goodbye', 'The kid next door is moving away',
    'The truck is outside with its engine running. The kid next door, who is ten now, has come to say goodbye. She\'s holding a notebook labeled THINGS YOU TOLD ME. There are two pages left. "Say something good," she says.', [
      ch('B', 'Show her how to fix her bike pedal', fx(0, 5, 7, 6, -2), 'It took the whole ten minutes. She drew it instead of writing: you and the wrench, with arrows. Underneath she put your name, and "ask first which way it turns."'),
      ch('H', 'Say what you\'d have liked to hear at ten', fx(0, 9, 12, 0, -3), 'You said it badly. She wrote it down badly and held it up for you to check. The spelling was terrible, except for your name.'),
      ch('O', 'Wave and go back inside', fx(0, 5, -7, 0, 0), 'She waved the notebook. From your window you watched her write something anyway, for quite a long time, looking at your house.'),
      ch('T', 'Offer her twenty for the notebook', fx(-20, 11, 5, 0, 0), '"Thirty," she said, "and I copy it first." You settled at twenty. Page one says, "Never take the first price." You\'d told her that over lemonade.'),
    ], { speaker: 'kid' }),
];

export const BUZZ_NEWS: BuzzMap = {
  n_frozen: [
    dm('Your barber', 'she has a violin. rented. she knows one song. we all know it now'),
    x('@waitingforchair3', 'guy at my barber just hid cash under the talc and speed-walked out like a spy', '6K'),
    dm('Your barber', 'told my wife what you did for us. she made you a cake'),
    x('@maritime_moe', 'my brother in law just handed me a crypto case in a beautiful folder. i do boats', '19K'),
  ],
  n_condolence: [
    dm('Nadine', 'Who is Lionel to my aunt'),
    dm('Lionel', 'Line 212 was wrong. I fixed it. Thank you for leaving me one.'),
    dm('Lionel', 'She put salt in that cake by mistake. You all finished it anyway.'),
    x('@payroll_lurker', 'someone here gave a widower eight vacation days on a parking permit. hr is looking away', '88K'),
  ],
  n_sermon: [
    dm('Pastor Ruth', 'somebody filmed it. my brother saw. he just called'),
    x('@pew_seven', 'pastor finished at 11:00 on the dot and three grown men stood up', '38K'),
    dm('Pastor Ruth', 'the organist\'s son wants to know who wrote it. i said someone with good tea'),
    x('@backpew_brenda', 'pastor read out the weather, one psalm, and sat down. best one in years', '71K'),
  ],
  n_photo: [
    x('@printshop_jury', 'we have now seen the ears in person. we withdraw everything', '54K'),
    x('@wallart_wendy', 'bought a photo of a stranger eating soup because a jury said they don\'t exist', '23K'),
    dm('Mom', 'You went through my phone? Did you see the one in the hospital. You were so small'),
    dm('Your aunt', 'Tell your mother it looks real. Tell her I can see that now. I\'d like my coffee'),
  ],
  n_tape: [
    dm('Mom', 'Your father has set the table. He never sets the table. What did you two listen to'),
    dm('Dad', 'It was the carburetor.'),
    dm('Mom', 'Your father is sitting in the car with the radio off. What did you play him'),
    x('@deck_no_4', 'rented a tape deck. my dad is about to get to the part where i\'m born', '143K'),
  ],
  n_scroll: [
    x('@classics_basement', 'my professor has a framed photo of a crack over her desk and she keeps smiling at it', '34K'),
    dm('The professor', 'There are five of you now. One says he heard about the purple.'),
    x('@ink_or_crumb', 'our scroll team just lost $700,000. we had four letters and one guy who cleaned everything', '12K'),
    push('Campus Security', 'Reading room lights on at 3:12 a.m. again. One blanket found. It was folded.'),
  ],
  n_airline: [
    x('@griefandlegroom', 'whoever put a smiley under "sorry for your loss" is never getting an upgrade', '212K'),
    dm('Your friend', 'we can afford one more word. "beloved" or "stubborn"'),
    push('Your airline', 'Seat 14B confirmed. Your companion has checked one bag. Contents: tulip bulbs.'),
    dm('Unknown number', 'This is Curtis from the airline. I shouldn\'t have this number. How was the service?'),
  ],
  n_split: [
    x('@route9_mailman', 'guy on my route says he isn\'t ruined, he\'s sliced. i just had a parcel', '29K'),
    dm('Your uncle', 'bought a frame for the paper. your aunt asks who looked calm'),
    dm('Your cousin', 'dad says you can undo crashes. mine\'s a honda'),
    push('Floor', '$2,431. Your uncle has checked this 41 times today.'),
  ],
  n_mayor: [
    x('@townhallwatcher', 'turnout is up 9%. half the line was asking what wendell was at', '17K'),
    dm('Wendell', 'they put up the light. she pressed the button eleven times'),
    x('@pam_on_main', 'town put up a bench it bought nine years ago. a man named wendell was already on it', '26K'),
    push('County Elections', 'Official result, W. Pruitt: 2 votes. Thank you for taking part.'),
  ],
  n_parade: [
    dm('The kid next door', 'did you beat the website. mom says it has no house'),
    x('@mainst_mustard', 'no parade. freezing. then somebody came round with sixty hot dogs. 10/10 parade', '66K'),
    x('@mainst_windows', 'there was no parade and then there was one. a snail was leading it', '187K'),
    dm('The kid\'s mom', 'She says there were FOURTEEN?? Where did you take her'),
  ],
  n_payout: [
    dm('Your barber', 'cleaning up and found the old ftx papers. funny. did it ever come to anything'),
    dm('Your barber', 'she picked a cello. i said how much is half a cello. she is so happy'),
    dm('The barber\'s daughter', 'dad wont stop crying so im writing. i know two songs now. which one do you want'),
    x('@chair_two', 'went in for a trim, came out with $900 from an app i\'d filed under bad dreams', '41K'),
  ],
  n_cattax: [
    dm('Xiaoyu', 'teacher asks who is "my friend with the window that does not open"'),
    dm('Xiaoyu\'s grandmother', 'Breakfast is 7:00. Put the phone on the table. I will also eat.'),
    push('Customs', '30 small monsters are waiting for you. Please confirm they are for personal use.'),
    x('@xiaoyu_0214', 'my american friend went to sleep. i got 47 of 100. i drew the cat instead', '55K'),
  ],
  n_booklist: [
    dm('The librarian', 'He finished it last night. He says to tell you it was safe.'),
    x('@holdshelf', 'library has a novel with eleven holds and no author. nobody at the desk will look at me', '63K'),
    x('@lighthouse_lit', 'preordered a novel a robot recommended before anybody had written it. i\'m the problem', '49K'),
    dm('The librarian', 'He has borrowed fourteen books while he waits for that one. We must never tell him.'),
  ],
  n_sneeze: [
    dm('Pepper', 'please order one more soap today. then i can keep this chat open'),
    x('@asks_pepper', 'is it just me or was pepper nicer when it had a cold', '118K'),
    dm('Jomar', 'reference received. my mother printed it. it is next to the pope'),
    dm('Jomar', 'slept. dreamed i was choosing your yogurt'),
  ],
  n_cork: [
    x('@corkboard_carl', 'paid $90 for a history of cork because the robots liked it. the robots are right', '31K'),
    dm('The professor', 'Page 211 has a mistake. In thirty years you are the first to call about it.'),
    dm('Your dentist', 'You read them? All of them? The one about the gull too?'),
    x('@lisbon_layover', 'woman ahead of me at customs had a piece of bark. she told them it was a citation', '109K'),
  ],
  n_mention: [
    push('Legal', 'Effective today, the word "flywheel" requires written approval.'),
    x('@earningsgoblin', 'this ceo said flywheel twice and then smiled. nobody has ever smiled at flywheel', '44K'),
    x('@mentionmarkets', 'day 3 of the flying wheel dispute. somebody has hired a linguist', '96K'),
    dm('Trent\'s wife', 'It was in the vows. He cried first. Thank you for coming with him.'),
  ],
  n_country: [
    dm('Your aunt', 'He\'s in the garage singing it the way the robot does. Make it stop.'),
    x('@front_porch_radio', 'somebody\'s aunt comes in from the hallway in verse two and i had to pull the car over', '230K'),
    x('@moselle_musik', 'the number one here is somebody\'s uncle from america. he hugged the whole tent', '28K'),
    dm('Your uncle', 'no hard feelings. is it too late to change a chorus from 1985'),
  ],
  n_meatspace: [
    x('@parkbenchplaques', 'third bench from the pond says HAROLD, NEVER BORED. someone swept the snow off it today', '62K'),
    x('@pond_regular', 'there\'s a retiree in my park who reviews benches for a computer. he gave mine a 6', '82K'),
    dm('Quill, for Mrs. Adeyemi', 'She asks: were they green, the hats? She knitted those. They were speaking in 2019.'),
    push('BenchCam', 'Motion detected: a man left one glove and waved at the camera.'),
  ],
  n_orangutan: [
    x('@ohio_dad_of_one', 'paid $310 for a used ikea ape. it smells like somebody\'s kitchen. he won\'t let go of it', '77K'),
    dm('Mom', 'It said I look tired. Did you tell it to say that, or is that you'),
    dm('Mom', 'You left your jacket. He\'s wearing it.'),
    dm('Mom', 'He slept without it last night, it was on the news. I\'m fine. I was just telling you'),
  ],
  n_names: [
    push('Bursar\'s Office', '112 refunds issued. Reason entered: "silence."'),
    dm('Tamsin', 'grandma filmed it. it\'s 40 minutes of her elbow and then you saying my name'),
    x('@row14grandpa', 'robot got my granddaughter\'s name right on the second try. took me one, in 2004', '119K'),
    x('@fryguy_dev', 'girl in a graduation gown ordered small fries so i announced her like a heavyweight', '402K'),
  ],
  n_bakery: [
    x('@route14_regular', 'google says my bakery is open again. it smelled open the whole time', '58K'),
    dm('Oda', 'The boy made me a card. It says good luck in heaven. You tell him.'),
    x('@mrs_pell', 'said goodbye to my bakery for the third time today. bought a cake each time to be safe', '95K'),
    push('City Transit', 'Bus 14 is running 6 minutes late due to rolls.'),
  ],
  n_bedtime: [
    dm('Your friend', 'woke up at 6. you\'d put one blanket on me and one on the diaper bag'),
    dm('Your friend', 'he smiled today. at the speaker. i\'m only telling you'),
    dm('Your friend', 'car\'s out of gas and he\'s asking for the duck. well, screaming for it'),
    push('Power Company', 'Your bill has been opened 31 times this month. Is everything all right?'),
  ],
  n_arrivals: [
    push('Your broker', 'Order filled: luggage. Customers also bought: storage units.'),
    dm('Jomar', 'boarding. your blue mug is in my bag. accident. mostly'),
    dm('Jomar', 'day 3. told the foreman no. it sneezed so i had a second to think'),
    x('@gate_c14', 'there\'s a man at arrivals with a sign that says PEPPER. since noon. somebody please be pepper', '340K'),
  ],
  n_kidmoves: [
    x('@acrossthestreet', 'new kid fixed my son\'s pedal and charged him four dollars. they moved in an hour ago', '73K'),
    dm('The kid next door', 'new house has a window like yours. nobody in it yet'),
    dm('The kid next door', 'wrote: waved with the left hand. sad or busy?? ask later'),
    push('Your bank', 'Transfer of $20 received by a minor. Her note: "pleasure doing business."'),
  ],
};
