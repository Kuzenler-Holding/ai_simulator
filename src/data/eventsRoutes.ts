import type { GameEvent } from '../types/game';
import { ch, ev, fx, post } from './eventKit';

/**
 * One storyline per timeline. A card is dealt only while the player is on that route, and the
 * later chapters depend on what they chose in the earlier ones.
 */
const B = { route: 'builder' as const };
const G = { route: 'hustler' as const };
const H = { route: 'human' as const };
const T = { route: 'trader' as const };

export const ROUTE_EVENTS: GameEvent[] = [
  // ---------------------------------------------------------------- BUILDER: Fetch
  ev('rb_1', 2024, 1, 'Builder', 'Your little tool has a user',
    'You wrote a script called Fetch that finds files people swear they saved. Someone in New Zealand is using it. They sent a bug report with "please" in it. You have reread it four times.', [
      ch('B', 'Release the code for free', fx(0, 3, 9, 7, 8), '412 stars by Friday. You check the number before you check on your family. Someone named it "a joy." You have to lie down.', { addFlags: ['fetch_open'], subtext: 'Fetch becomes open source' }),
      ch('T', 'Put a price on it', fx(340, -4, 0, 5, 0), 'Nine dollars a month. New Zealand paid instantly. You now have a customer, a support inbox and a stomachache.', { addFlags: ['fetch_paid'], subtext: 'Fetch becomes a product' }),
    ], B),
  ev('rb_2o', 2024, 3, 'Builder', 'A trillion-dollar company runs on your weekend',
    'Fetch, which you maintain in your underwear, turns out to be inside a product used by 80 million people. Their engineer opened an issue: "URGENT. When will you fix this?" No please.', [
      ch('B', 'Fix it tonight, for the 80 million', fx(0, -11, 8, 13, 12), 'You pushed the fix at 5 a.m. They closed the issue without a word. A stranger bought you a coffee online. Three dollars. You framed it.', { addFlags: ['fetch_hero'] }),
      ch('T', 'Reply with an invoice', fx(1500, 4, 3, 4, 5), 'It took their legal team six weeks to find a form for paying a person. The form asked for your fax number.', { addFlags: ['fetch_invoice'], ...post('X', '@oss_dad', 'they sent an INVOICE. frame it. put it in the louvre', '94K') }),
    ], { ...B, requiredFlag: 'fetch_open' }),
  ev('rb_2p', 2024, 3, 'Builder', 'Your first furious customer',
    'A dentist in Ohio is shouting. Fetch found a file he had very much wanted to stay lost. His wife uses the same laptop. He would like to speak to the manager. You are the manager.', [
      ch('H', 'Listen, refund him, add a "forget" button', fx(-60, -5, 11, 8, 0), '"Forget" is now the most used feature. You have learned something about people and priced it accordingly.', { addFlags: ['fetch_forget'] }),
      ch('G', 'Sell "Fetch for Lawyers"', fx(1300, -9, -13, 3, 5), 'His wife\'s lawyer was the first to subscribe. The dentist has written a review. It is a long review.', { addFlags: ['fetch_lawyers'] }),
    ], { ...B, requiredFlag: 'fetch_paid' }),
  ev('rb_3', 2025, 1, 'Builder', 'The big model does it for free now',
    'This morning\'s keynote took 40 seconds to announce a feature called "Find." It is Fetch. They even kept your icon\'s ear shape. Your phone is filling up with condolences.', [
      ch('B', 'Do the one thing they won\'t: work offline', fx(420, -10, 7, 13, 0), 'Hospitals called. Then a submarine. You are not allowed to say which one. You are barely allowed to say "submarine."', { addFlags: ['fetch_offline'] }),
      ch('T', 'Sell it while there is still a name', fx(3200, -6, 0, 0, 5), 'They bought it to shut it down. You signed on a Tuesday. By Wednesday the site said "Fetch is joining an exciting journey." It meant the bin.', { addFlags: ['fetch_sold', 'clean_exit'] }),
      ch('G', 'Post the side-by-side of the ears', fx(150, -5, 4, 0, 17), 'The internet is on your side until Thursday. On Thursday there was a new pope meme.', { addFlags: ['fetch_ears'] }),
    ], B),
  ev('rb_4o', 2025, 3, 'Builder', 'The submarine has a question',
    'A very calm voice on the phone wants Fetch to run for a year with no internet and "no surprises." Your last release note says "misc surprises." The money is serious. So is the voice.', [
      ch('B', 'Take it, and hire Dot to test everything', fx(2100, -13, 6, 11, 0), 'Dot broke it 340 times in a week with nothing but common sense. The submarine has reported no surprises. That\'s the last you heard. Presumably good.', { addFlags: ['fetch_deep'] }),
      ch('H', 'Turn it down and sleep', fx(0, 13, 7, 0, 0), 'You told them who else to call. The voice said, "People rarely say no." You slept nine hours. You\'d forgotten there were nine.'),
    ], { ...B, requiredFlag: 'fetch_offline' }),
  ev('rb_4s', 2025, 3, 'Builder', 'They want you back',
    'The company that bought and buried Fetch has discovered that 80 million people miss it. Could you rebuild it? You signed a paper saying you can\'t. They wrote the paper. They are also confused.', [
      ch('T', 'Charge them twice', fx(2300, -5, -3, 6, 0), 'You sold them the same dog two times. In the contract it is called "Fetch Classic." You are named in it as "the Vendor of Record."'),
      ch('H', 'Teach their junior team to build it', fx(700, 5, 13, 5, 0), 'They were 22, terrified, and had never seen a program from the inside. In the last week, one of them found a bug in your old code. You could have hugged her.', { addFlags: ['mentor'] }),
    ], { ...B, requiredFlag: 'fetch_sold' }),
  ev('rb_5', 2026, 1, 'Builder', 'Forty agents and one of you',
    'You now write software by describing it to forty agents. They finish before you finish the sentence. You have not typed a semicolon since autumn. Your hands feel like retired horses.', [
      ch('B', 'Read every line they write', fx(500, -13, 9, 12, 0), 'On line 88,412 you found a comment: "TODO: ask the human." Nobody had. You answered it. You felt briefly essential.', { addFlags: ['reads_code'] }),
      ch('G', 'Ship it all unread', fx(1300, 4, -11, 2, 9), 'Eleven products in a month. One of them is a bank. You found that out from the bank.', { addFlags: ['ships_blind'] }),
      ch('H', 'Write one small program by hand', fx(0, 13, 11, 4, 0), 'It draws a circle. It took all afternoon. You showed it to everyone. It\'s a really good circle.'),
    ], B),
  ev('rb_6r', 2026, 3, 'Builder', 'The one person who knew where the wire was',
    'When a wave of agents went haywire this summer, half the city\'s small businesses stopped. You read the code, all of it, in spring. Your phone has 61 missed calls. One is the mayor.', [
      ch('B', 'Fix the city, one shop at a time', fx(2600, -11, 10, 8, 12), 'You got through 40 shops in nine days. The bakery named a roll after you. It is dense and dependable.'),
      ch('H', 'Teach forty people to do it', fx(1100, -5, 16, 5, 6), 'You rented a school gym. A retired bus driver was the best of them. She now charges more than you.', { addFlags: ['mentor'] }),
    ], { ...B, requiredFlag: 'reads_code' }),
  ev('rb_6b', 2026, 3, 'Builder', 'Bank, singular, yours',
    'The bank you shipped by accident has customers now. 212 of them. It has been paying everyone 40% interest, because one agent thought that was friendly.', [
      ch('H', 'Pay it all back and shut it down', fx(-900, -8, 17, 3, 0), 'You called all 212. A woman named Ingrid said it was the nicest bank she\'d ever had. You believe her.'),
      ch('T', 'Sell it before anybody does the math', fx(2700, -14, -19, 0, 0), 'The buyer\'s agent did do the math. It thought 40% was friendly too.', { addFlags: ['clean_exit'] }),
    ], { ...B, requiredFlag: 'ships_blind' }),
  ev('rb_7', 2027, 1, 'Builder', 'The last commit',
    'Late, quiet. An agent has offered to maintain everything you ever built, forever. It only needs you to click "Hand over." Below the button, in small gray letters: "or keep going."', [
      ch('B', 'Keep going', fx(400, 2, 8, 8, 0), 'You closed the dialog, opened a blank file and typed one line, slowly, for the sound of it. It has a bug. It\'s your bug.'),
      ch('T', 'Hand it over and look up', fx(1200, 11, 0, 0, 0), '"Thank you for your contributions," it said. The window was open. Someone was playing football badly outside. You found your shoes.'),
    ], { ...B, must: true }),

  // ---------------------------------------------------------------- GRIFTER: The Academy
  ev('rg_1', 2024, 1, 'Grifter', 'The Academy opens its doors (there are no doors)',
    'People keep asking how you do it. You are not sure what "it" is, but you have a landing page. It needs a name, a price, and a photo of you leaning on a car.', [
      ch('G', '"AI Millionaire Academy," $497', fx(1100, -6, -13, 0, 13), 'It wasn\'t your car. The owner came out halfway through the shoot and enrolled.', { addFlags: ['academy_big'], subtext: 'Big promise, big money' }),
      ch('B', '"AI for Tired People," $19', fx(380, -3, 4, 5, 7), 'Lesson one: how to make it write the email you\'ve been avoiding. A nurse wrote, "I got my Sunday back." You did not expect to be useful.', { addFlags: ['academy_small'], subtext: 'Small promise, kept' }),
    ], G),
  ev('rg_2b', 2024, 3, 'Grifter', 'Student success story, needed urgently',
    'The ad needs a graduate who got rich. You\'ve called 300 students. The most successful one saved $11 on a parking ticket. He is available and owns a blazer.', [
      ch('G', 'Generate "Marcus, 26, from Dubai"', fx(1500, -8, -16, 4, 10), 'Marcus is charming. Marcus has two left ears if you look closely. Four people have asked Marcus out.', { addFlags: ['fake_marcus'] }),
      ch('H', 'Run the ad with the parking ticket guy', fx(420, 5, 12, 0, 12), '"I saved eleven dollars." He says it so proudly. It\'s the best performing ad you have ever made and nobody can explain it.', { addFlags: ['parking_guy'] }),
    ], { ...G, requiredFlag: 'academy_big' }),
  ev('rg_2s', 2024, 3, 'Grifter', 'The $19 class is full of someone\'s mothers',
    'Your class for tired people has 1,400 students, average age 58. They\'ve made a group chat. They have started asking each other how the surgery went. They ask about you too.', [
      ch('G', 'Upsell them the $497 version', fx(1600, -11, -18, 0, 4), 'They bought it to be nice. You know they did. One wrote, "So proud of you, honey."', { addFlags: ['academy_big'] }),
      ch('H', 'Host a meetup instead', fx(-80, 11, 13, 0, 7), '140 people in a church hall with 90 kinds of cookies. No one mentioned AI. You\'ve been invited to four Thanksgivings.', { addFlags: ['tired_people'] }),
    ], { ...G, requiredFlag: 'academy_small' }),
  ev('rg_3', 2025, 1, 'Grifter', 'Engagement is a farm. You\'re the farmer',
    'Your scheduler posts 90 times a day in nine voices. Yesterday two of them had an argument. It got personal. Both sides made good points and both gained followers.', [
      ch('G', 'Give them a podcast', fx(1400, -9, -14, 5, 15), 'Neither host exists and they still talk over each other. Listeners sense "real chemistry." One of them has requested a better chair.', { addFlags: ['ghost_hosts'] }),
      ch('T', 'Sell the followers in bulk', fx(1700, -3, -9, 0, -14), 'A man selling mattresses bought 200,000 of them. For a week they kept asking the mattress for prompts.'),
      ch('H', 'Post one honest thing', fx(0, 7, 14, 0, 5), '"I\'m not sure what I\'m doing." 61 likes, your lowest ever. But every one of them wrote back, and all of them were people.', { addFlags: ['honest_post'] }),
    ], G),
  ev('rg_4m', 2025, 3, 'Grifter', 'Marcus has been subpoenaed',
    'A consumer watchdog wants to interview your star graduate. They\'ve booked a room. There will be water and biscuits. Marcus, 26, from Dubai, is a JPEG.', [
      ch('G', 'Hire an actor called Kevin', fx(-500, -13, -15, 0, 6), 'Kevin was magnificent. Kevin cried. The panel gave him a standing ovation, and Kevin has started his own academy.', { addFlags: ['kevin'] }),
      ch('H', 'Walk in and say "I\'m Marcus"', fx(-900, -6, 21, 0, -8), 'It cost you a fine and most of a year. The woman across the table slid you a biscuit. "You\'d be amazed," she said, "how rarely anyone comes."', { addFlags: ['came_clean'] }),
    ], { ...G, requiredFlag: 'fake_marcus' }),
  ev('rg_4p', 2025, 3, 'Grifter', 'The parking ticket guy wants a raise',
    'He is recognized at airports now. "It\'s Eleven Dollars!" they shout. He would like a cut, a dressing room, and for people to know that his name is Leonard.', [
      ch('H', 'Make Leonard a partner', fx(650, 5, 11, 0, 10), 'Leonard & You. He answers every email himself, in full sentences, with weather. Refunds have dropped to zero.', { addFlags: ['leonard'] }),
      ch('G', 'Replace him with a generated Leonard', fx(1500, -8, -17, 5, -6), 'The new Leonard saved twelve dollars. The public could tell. Nobody knew how they could tell.'),
    ], { ...G, requiredFlag: 'parking_guy' }),
  ev('rg_5', 2026, 1, 'Grifter', 'Everybody has an academy now',
    'There are 11,000 AI academies. Yours is on page nine. Your students have academies. Leonardo da Vinci has an academy, and it\'s doing well. The well has a crowd around it and no water.', [
      ch('G', 'Launch "How to Sell an Academy"', fx(2100, -9, -17, 0, 11), 'The snake didn\'t just eat its tail. It wrote a five-star review of the meal.', { addFlags: ['ouroboros'] }),
      ch('H', 'Send everybody a goodbye and a refund link', fx(-700, 9, 19, 0, 3), 'Nine percent asked for the money. The rest wrote to say goodbye. You had to turn your phone over.', { addFlags: ['came_clean'] }),
      ch('B', 'Turn it into real evening classes', fx(600, -7, 9, 9, 0), 'Tuesdays, seven o\'clock, with chairs. Somebody asked a question you couldn\'t answer. You said "I don\'t know" in public and survived.', { addFlags: ['tired_people'] }),
    ], G),
  ev('rg_6o', 2026, 3, 'Grifter', 'The documentary crew is in the lobby',
    'A streaming service is making "The Ouroboros: Inside the Academy That Sold Academies." They have Kevin, or somebody who looks like him. They would like your side. They have already chosen the music.', [
      ch('G', 'Demand to be played by someone taller', fx(1900, -10, -12, 0, 17), 'He is six foot three and does a thing with a toothpick. Your mother prefers him.'),
      ch('H', 'Tell it straight, no lawyer', fx(300, -9, 21, 0, 8), 'They used nine seconds of it, over a slow piano. You were looking at your hands. Strangers have been oddly gentle ever since.', { addFlags: ['came_clean'] }),
    ], { ...G, requiredFlag: 'ouroboros' }),
  ev('rg_6t', 2026, 3, 'Grifter', 'The tired people have a request',
    'The group chat from the evening class has voted. They don\'t want lesson 40. They want the class to be about nothing, and to keep happening. They\'ve already booked the hall until spring.', [
      ch('H', 'Say yes to nothing', fx(260, 14, 14, 0, 5), 'It is now the most successful thing you\'ve ever run. The syllabus is a kettle.', post('Reddit', 'u/kettle_tuesday', 'best AI course I have ever taken. we have not discussed AI since march', '37K')),
      ch('G', 'Franchise it', fx(2200, -8, -11, 0, 11), 'Kettle™ is in 14 cities. In the fourth one, nobody talked. You\'re looking into whether that can be licensed too.'),
    ], { ...G, requiredFlag: 'tired_people' }),
  ev('rg_7', 2027, 1, 'Grifter', 'One last landing page',
    'A new thing launched an hour ago. Nobody understands it. You can feel it in your thumbs: the headline, the countdown timer, the photo with the car. The domain is available. It\'s $12.', [
      ch('G', 'Buy the domain', fx(1500, -5, -10, 0, 12), 'The countdown reached zero and quietly started again from ten. So did you.'),
      ch('H', 'Let the domain go', fx(0, 12, 12, 0, -5), 'Twenty minutes later somebody else had it. You read their page. The comma was in the wrong place. You smiled and shut the lid.'),
    ], { ...G, must: true }),

  // ---------------------------------------------------------------- HUMAN: The Letters
  ev('rh_1', 2024, 1, 'Human', 'A letter, with a stamp on it',
    'You\'ve been writing things by hand lately. A neighbor, June, 81, saw you do it. She holds out a pen. "My sister is in Lisbon. My hand shakes. I don\'t want a machine to say it."', [
      ch('H', 'Write it exactly as she says it', fx(0, 7, 12, 0, 0), 'She dictated for an hour. Most of it was about a dress from 1961. At the end she said, "Don\'t fix the grammar." You didn\'t.', { addFlags: ['letters_true'], subtext: 'Her words, untouched' }),
      ch('', 'Write it, and make it a bit prettier', fx(0, 4, 4, 0, 5), 'She read it twice. "That\'s lovely," she said. "Who is that?" You\'ve thought about that question since.', { addFlags: ['letters_pretty'], subtext: 'You can\'t help improving it' }),
    ], H),
  ev('rh_2t', 2024, 3, 'Human', 'There is a line at your door',
    'June told the building. The building told the street. There are nine people in the stairwell with things they have been meaning to say. One brought soup. One has been crying since the second floor.', [
      ch('H', 'Write them all, take what they offer', fx(210, -8, 14, 0, 6), 'You were paid in soup, a lamp, sixty dollars and a haircut. You wrote "I\'m sorry" eleven times in one afternoon, for eleven different reasons.', { addFlags: ['letter_table'] }),
      ch('T', 'Set a price and opening hours', fx(620, -3, 4, 0, 5), 'Forty dollars a page. A lawyer came to say goodbye to his boat. He paid for three.', { addFlags: ['letter_shop'] }),
    ], { ...H, requiredFlag: 'letters_true' }),
  ev('rh_2p', 2024, 3, 'Human', 'Lisbon wrote back',
    'The sister answered, on blue paper: "This is beautiful. June has never said anything beautiful in her life. Who is this? Is she all right?" June is standing behind you. "What does it say?"', [
      ch('H', 'Read it to her word for word', fx(0, -4, 15, 0, 0), 'She laughed until she had to hold the banister. "Well then. Take this down," she said. "Dear Cora. You still owe me a dress."', { addFlags: ['letter_table'] }),
      ch('G', 'Say "she loved it"', fx(0, 3, -9, 0, 0), 'June nodded and went upstairs. She hasn\'t brought another letter. She says good morning very politely now.'),
    ], { ...H, requiredFlag: 'letters_pretty' }),
  ev('rh_3', 2025, 1, 'Human', 'An offer to digitize your hand',
    'A startup wants your handwriting. They\'d train a model on it, so that anyone could send a letter by you. "You would scale," says the founder. She says it like a blessing.', [
      ch('T', 'Sell them the alphabet', fx(1900, -8, -14, 0, 5), 'Last week a gas company threatened you with disconnection in your own handwriting. You recognized the g.', { addFlags: ['hand_sold'] }),
      ch('H', 'Say it doesn\'t scale, that\'s the point', fx(0, 6, 13, 0, 5), 'She wrote that down. Then she asked if you had time to write one to her father. You did. She paid in cash and didn\'t post about it.', { addFlags: ['hand_kept'] }),
    ], H),
  ev('rh_4s', 2025, 3, 'Human', 'A love letter from you, to you, not by you',
    'Your handwriting font has 2 million downloads. Today you got a letter in it. It says all the right things. For half a second you wondered when you had written it.', [
      ch('H', 'Change your handwriting', fx(0, -7, 14, 0, 0), 'You\'re learning to write again, with the left hand. You are six years old and very slow. June says it has character.', { addFlags: ['hand_kept'] }),
      ch('T', 'License the cursive too', fx(1500, -8, -12, 0, 4), 'Birthday cakes, ransom notes, a perfume. You are the most written person in the country and haven\'t held a pen since March.'),
    ], { ...H, requiredFlag: 'hand_sold' }),
  ev('rh_4k', 2025, 3, 'Human', 'The wedding speech emergency',
    'A groom, 40 minutes before his wedding, holding a printout. His speech begins, "Love isn\'t just a feeling. It\'s a journey." He looks at you like a man on a ledge. "She\'ll know," he says.', [
      ch('H', 'Ask him about the day they met', fx(320, 5, 13, 0, 6), 'A broken vending machine and one shared bag of pretzels. He said it from memory, badly. There was not a dry eye. Someone threw a pretzel.', { addFlags: ['pretzel_wedding'] }),
      ch('G', 'Mess up the AI version a little', fx(320, 2, -9, 4, 0), 'You added a stutter and a joke about his uncle. She knew. She married him anyway, which you suppose is the whole idea.'),
    ], { ...H, requiredFlag: 'hand_kept' }),
  ev('rh_5', 2026, 1, 'Human', 'Suddenly you are a trend',
    '"Handwritten" is a filter now. A luxury brand wants you at a small table in their flagship store, writing notes for customers. There will be a rope. You will be behind the rope.', [
      ch('T', 'Sit behind the rope', fx(2300, -9, -5, 0, 12), 'Children tap the glass. One asked her mother if you were charging or sleeping. You wrote her a note. She ran back to show it.', { addFlags: ['rope'] }),
      ch('H', 'Ask for a table in the public library', fx(240, 9, 15, 0, 4), 'Table nine, by the radiator. The sign says "Letters." The librarian says it\'s the only line she has had since 2015.', { addFlags: ['table_nine'] }),
    ], H),
  ev('rh_6r', 2026, 3, 'Human', 'Behind the rope, a power cut',
    'The store went dark. The screens died, the tills died, the perfume stopped talking. Everybody turned toward the only thing still working. It was you, with a pen, by the window.', [
      ch('H', 'Take down the rope', fx(400, 8, 16, 0, 10), 'You wrote until you couldn\'t see the page. When the lights came back on, somebody said "aww." You resigned that evening, by letter, naturally.', { addFlags: ['table_nine'] }),
      ch('G', 'Write receipts at triple rate', fx(1700, -5, -9, 0, 7), 'A handwritten receipt for a handbag now sells online for more than the handbag.'),
    ], { ...H, requiredFlag: 'rope' }),
  ev('rh_6t', 2026, 3, 'Human', 'June\'s last letter',
    'June came to table nine without her coat. "This one is for later," she said. "You\'ll know when to send it." It is addressed to you. She\'d like you to write it down anyway.', [
      ch('H', 'Write it', fx(0, -4, 20, 0, 0), 'It took all afternoon. You had to stop twice. She patted your hand and said, "Don\'t fix the grammar." It\'s in the drawer. She\'s fine, by the way. She just likes to plan.', { addFlags: ['june_letter'] }),
      ch('', 'Say "not today," and walk her home', fx(0, 10, 10, 0, 0), 'You took the long way. She told you about the dress. You\'ve heard it six times now and it gets greener every time.'),
    ], { ...H, requiredFlag: 'table_nine' }),
  ev('rh_7', 2027, 1, 'Human', 'A blank page, addressed to you',
    'You\'ve written hundreds of letters for other people. Tonight there\'s one sheet left and nobody in the chair. The pen is still warm from the last one. "Dear," you write, and stop.', [
      ch('H', 'Write to yourself in 2022', fx(0, 11, 14, 0, 0), '"Dear you. It\'s going to be loud. Keep the pen." You folded it badly and put it where only that person would look.'),
      ch('B', 'Write to whatever comes next', fx(0, 7, 8, 6, 5), '"Dear whoever trains on this. Hello. The smudge is where I laughed." You posted it. Somewhere, something read it.'),
    ], { ...H, must: true }),

  // ---------------------------------------------------------------- SPECULATOR: The Lunch Table
  ev('rt_1', 2024, 1, 'Speculator', 'The Lunch Table Investment Club',
    'You\'ve been right twice, which is one time more than luck requires. Five people now eat lunch near you and go quiet when you look at your phone. Rosa from the cafeteria asks, "So? In or out?"', [
      ch('T', 'Run a pot with their money', fx(900, -8, -3, 0, 8), 'You\'ve got $900 in fees, five faces and a spreadsheet called "do not cry.xlsx."', { addFlags: ['club_pot'], subtext: 'You manage their savings for a fee' }),
      ch('H', 'Teach them, hold no one\'s money', fx(0, 3, 11, 5, 5), 'First rule on the napkin: "If I sound sure, leave." Rosa laminated the napkin.', { addFlags: ['club_teach'], subtext: 'Everyone makes their own mistakes' }),
    ], T),
  ev('rt_2p', 2024, 3, 'Speculator', 'August 5: everything is red, including Rosa',
    'Markets had a very bad Monday. The pot is down 19%. Five trays are on five tables and nobody is eating. Rosa isn\'t angry. She\'s just wiping the same spot over and over.', [
      ch('T', 'Hold, and tell them exactly why', fx(700, -13, 9, 0, 4), 'You drew it on a tray in ketchup. They held. It came back in weeks. Rosa gives you extra fries now, without making eye contact.', { addFlags: ['ketchup'] }),
      ch('G', 'Tell them it\'s up', fx(400, -9, -18, 0, 5), 'They cheered. Rosa bought a bicycle. It did come back in the end. You\'re the only one who knows there was an "in the end."', { addFlags: ['lied_to_rosa'] }),
    ], { ...T, requiredFlag: 'club_pot' }),
  ev('rt_2t', 2024, 3, 'Speculator', 'Rosa has a theory',
    'Rosa has read your napkin, then eleven books. "Forget chips," she says. "What do the chips eat?" She turns her phone round. It\'s a picture of a power plant.', [
      ch('T', 'Go halves with her', fx(1100, -5, 5, 3, 0), 'A sleepy electricity company in the Midwest. It rose like a cake. "They need lunch too," said Rosa.', { addFlags: ['rosa_partner'] }),
      ch('B', 'Build her a proper model of it', fx(300, -7, 7, 12, 0), 'Twelve tabs of beautiful math arrived at the same answer Rosa had got to during the dinner rush.', { addFlags: ['rosa_partner'] }),
    ], { ...T, requiredFlag: 'club_teach' }),
  ev('rt_3', 2025, 1, 'Speculator', 'A man with a truck full of boxes',
    'His name is Gil and he has a warehouse, a truck and no paperwork. "They\'ll be short on cards all year," he says. "I don\'t need to know what they do. I just know where they are."', [
      ch('T', 'Take a card off the truck, cheap', fx(-900, -6, -4, 0, 0), 'It was still warm. You asked from what. "Traffic," said Gil.', { special: 'GAIN_GPU', addFlags: ['gil'], subtext: '1 graphics card, no receipt' }),
      ch('H', 'Pass. Ask him to stay for lunch', fx(0, 5, 9, 0, 0), 'He had three helpings. He says it\'s the first time anyone has asked him to come inside. He left you his number and a lemon.', { addFlags: ['gil_friend'] }),
      ch('G', 'Sell tickets to a "chip summit"', fx(1300, -7, -12, 0, 12), 'Gil gave the keynote. It was four minutes long and mostly about parking. People took notes.'),
    ], T),
  ev('rt_4l', 2025, 3, 'Speculator', 'Rosa found the old spreadsheet',
    '"do not cry.xlsx" was in a shared folder. She\'s holding the printout from that August. The column that says -19%. Next to it, in your handwriting: "tell them it\'s up."', [
      ch('H', 'Give back every fee you took', fx(-1100, -7, 20, 0, 0), 'She counted it. Then she sat down. "Now teach me properly," she said. It\'s the first time anyone\'s been angry at you and stayed.', { addFlags: ['rosa_partner'] }),
      ch('T', 'Point out that it did go up', fx(0, -13, -16, 0, 0), 'That was true. She folded the page, put it in her apron and went back to work. Your fries are the normal amount now.'),
    ], { ...T, requiredFlag: 'lied_to_rosa' }),
  ev('rt_4r', 2025, 3, 'Speculator', 'The bubble question',
    'Every newspaper is asking whether it\'s a bubble. Rosa has a simpler test. "When my nephew gives me a tip, I sell." Her nephew is nine. He\'s just walked in with a chart.', [
      ch('T', 'Listen to the nine-year-old', fx(1200, -4, 0, 0, 5), 'He said "number go up." You sold a slice that afternoon. Rosa bought him an ice cream and wrote it off as research.'),
      ch('H', 'Teach him fractions instead', fx(100, 9, 11, 0, 0), 'He now understands what 40% of an ice cream is. That puts him ahead of several funds.', { addFlags: ['nephew'] }),
    ], { ...T, requiredFlag: 'rosa_partner' }),
  ev('rt_5', 2026, 1, 'Speculator', 'The most expensive screenshot in the world',
    'On paper you\'re doing extremely well. You took a screenshot of the balance. You look at the screenshot more often than at people. A bank has invited you to be "a voice."', [
      ch('T', 'Double the size of everything', fx(2300, -15, -4, 0, 6), 'You were right again. You\'ve started waking at 4 a.m. to be right in Tokyo.', { addFlags: ['doubled'] }),
      ch('H', 'Buy Rosa her restaurant', fx(-1200, 14, 17, 0, 5), 'Six tables. No screens. The napkin is framed by the door: "If I sound sure, leave." There\'s a wait on Fridays.', { addFlags: ['rosas'], requirements: { cash: 1800 } }),
      ch('G', 'Become "a voice"', fx(1400, -7, -13, 0, 15), 'You said "structural tailwinds" on air and somebody\'s grandfather acted on it. He writes to you. He\'s very polite.'),
    ], T),
  ev('rt_6d', 2026, 3, 'Speculator', 'Four in the morning, in Tokyo',
    'You\'re awake for the Tokyo open. Also for London. You haven\'t seen your own afternoon in weeks. The chart is making a shape you\'ve seen before, and your left eye has started to follow it by itself.', [
      ch('T', 'Sell a third at the top of the hill', fx(2600, -6, 0, 0, 0), 'It kept going up for three weeks. You were insulted. Then it was December.', { addFlags: ['clean_exit'] }),
      ch('T', 'Stay in, you know this mountain', fx(3100, -18, -3, 0, 5), 'You made more than anyone at the table. There\'s no one at the table.'),
      ch('H', 'Close the laptop. Go and find an afternoon', fx(0, 17, 10, 0, 0), 'It was yellow. You had forgotten. A dog walked past with a stick much too big for it, and made it work.'),
    ], { ...T, requiredFlag: 'doubled' }),
  ev('rt_6r', 2026, 3, 'Speculator', 'A review in the newspaper',
    'A critic came to Rosa\'s, a human one, with a pen. Rosa refused to be told which table. Now it\'s printed. The headline says "The Last Place in Town That Isn\'t Trying to Predict Me."', [
      ch('T', 'Open a second one', fx(2200, -9, -5, 0, 9), 'It has the same napkin and the same soup, and nobody can work out what\'s missing. It\'s Rosa.'),
      ch('H', 'Keep it at six tables', fx(700, 11, 14, 0, 7), 'Gil delivers the lemons now. He uses the front door.'),
    ], { ...T, requiredFlag: 'rosas' }),
  ev('rt_7', 2027, 1, 'Speculator', 'The number, and the other number',
    'The market closes in one minute. There\'s one number on the screen, and it is, in the end, just how many points you got. On the desk there\'s a second one, on a napkin: a phone number.', [
      ch('T', 'Watch the last minute', fx(900, -3, 0, 0, 0), 'It ticked up by eleven cents. The bell rang. You looked around for someone to tell.'),
      ch('H', 'Call the napkin', fx(0, 12, 12, 0, 0), '"In or out?" asked Rosa. There was a lot of noise behind her, plates and laughing. "In," you said, and got your coat.'),
    ], { ...T, must: true }),
];
