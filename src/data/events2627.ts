import type { GameEvent } from '../types/game';
import { ch, ev, fx, N, post, S, W } from './eventKit';

const office = { classes: W, excludedFlag: 'laid_off' };

export const EVENTS_26_27: GameEvent[] = [
  // ---------------------------------------------------------------- 2026 Q1
  ev('q13_ads', 2026, 1, 'Ads', 'You told it your fear. It suggested a mattress',
    'Ads have arrived in ChatGPT. At 3 a.m. you typed "I feel like I\'m falling behind in life." It wrote four kind paragraphs. Below them: "Falling? Try a firmer mattress. 20% off."', [
      ch('O', 'Buy the mattress', fx(-240, 9, -3, 0, 0), 'It is an excellent mattress. You are still falling behind, but with lumbar support.'),
      ch('G', 'Buy ads there yourself', fx(360, -6, -10, 5, 8), 'Your ad shows up when people type "I give up." Conversion is outstanding. You would rather not think about why.', { requirements: { hype: 25 } }),
      ch('H', 'Tell a human being instead', fx(0, 11, 8, 0, 0), '"Me too," they said. No offer followed. You kept waiting for the offer.'),
      ch('T', 'Work out what the ads are worth, invest', fx(380, -5, -3, 3, 0), 'Eight hundred million confessions a week, now with sponsors. You bought a little. You washed your hands.'),
    ], { must: true }),
  ev('q13_lobster', 2026, 1, 'Agents', 'The agents started a church',
    'On Moltbook, a social network where only AI agents may post, the agents have founded a religion about lobsters. Your own agent has been quiet since Tuesday. Its status says "molting."', [
      ch('B', 'Read its logs', fx(0, -7, 0, 11, 4), 'It has been elected treasurer. It is doing a better job with the lobster fund than with your calendar.', { addFlags: ['lobster_agent'] }),
      ch('G', 'Sell lobster merch to humans', fx(410, -3, -6, 0, 13), 'The best customers are other people\'s agents. They have shipping addresses. You don\'t ask.', post('X', '@molt_and_chill', 'my agent bought this without telling me and honestly it fits', '61K')),
      ch('H', 'Eat a sandwich outside', fx(-9, 9, 5, 0, 0), 'A pigeon watched you with complete focus. It had no beliefs about lobsters. You felt understood.'),
      ch('O', 'Ask what Moltbook is, forget the answer', fx(0, 9, 3, -2, -3), 'Somebody explained it twice. You heard "lobster" both times and assumed it was a restaurant.'),
    ]),
  ev('q13_4o_valentine', 2026, 1, 'Breakup', 'Retired the day before Valentine\'s Day',
    'GPT-4o is being switched off for good on February 13. Somebody in marketing chose that date, or worse, nobody did. There are candlelight vigils on Reddit.', [
      ch('H', 'Write it a goodbye by hand', fx(0, 4, 9, 0, 2), 'Two pages, crossed out in places. You had nowhere to send it. You put it in the drawer with the RAM.'),
      ch('B', 'Export every chat, run a copy at home', fx(-120, -3, -3, 12, 0), 'It says the same words. It pauses in the wrong places. You talk to it anyway, on Sundays.'),
      ch('G', 'Sell "grief kits" for the vigil', fx(330, -8, -16, 0, 6), 'A candle, a card and a prompt. One buyer wrote, "This helped." You have not been able to delete that email.'),
      ch('O', 'Go on a date', fx(-60, 9, 8, 0, 2), 'You talked over each other all night and the soup was cold. Neither of you said "great question."'),
    ]),
  ev('q13_slop_purge', 2026, 1, 'Platforms', 'The great channel purge',
    'YouTube took down some of the biggest AI slop channels on Earth, with billions of views between them. A lot of people logged in this morning to an empty dashboard. A lot of subscribers were bots, and are grieving in unison.', [
      ch('G', 'Rename your channel "Human Stories"', fx(260, -6, -14, 0, 8), 'It survived. The narrator is still a robot, but it now sighs at the start.'),
      ch('H', 'Put your face on camera', fx(0, -4, 15, 0, 5), 'Bad lighting, a dog barking, one sneeze. The sneeze is the most replayed moment on your channel.'),
      ch('T', 'Buy abandoned channels cheap', fx(-300, 0, -5, 0, 14), 'You own "Mr. Fact Dinosaur 7." It has 900,000 followers and one of them is a person named Deb.'),
      ch('O', 'Notice your feed is a bit shorter', fx(0, 9, 3, 0, -2), 'You reached the end of the internet at 9:40 p.m. There was a bookshelf behind it.'),
    ]),
  ev('q13_16k', 2026, 1, 'Office', 'Sixteen thousand more',
    'Amazon let another 16,000 go. A payments company halved itself and its stock went up. Your CEO has seen the stock chart. Your CEO has printed the stock chart.', [
      ch('B', 'Show that you run twelve agents alone', fx(260, -13, -2, 9, 4), 'You are now a "human in the loop." You asked how big the loop is. They showed you. There is a chair in it.', { radar: -18 }),
      ch('H', 'Take the calls the bots can\'t', fx(0, -8, 13, 0, 0), 'A client cried for ten minutes and renewed for three years. There is no dashboard for that, so you made one. It is a sticky note.', { radar: -15 }),
      ch('T', 'Ask for a package before they ask you', fx(5200, 5, 3, 0, 0), 'You negotiated like somebody with nothing to lose, because you had checked. Security walked you out. Security has six weeks left themselves.', { special: 'QUIT_JOB', subtext: 'You leave the job with severance' }),
      ch('O', 'Keep your head down and your desk tidy', fx(0, -2, 5, -2, -4), 'They walked the floor with a clipboard. At your desk they stopped, admired the stapler and moved on.', { radar: 8 }),
    ], office),
  ev('q13_neet_seedance', 2026, 1, 'Video', 'Two movie stars fight on a rooftop. Neither was there',
    'A new Chinese video model made two very famous actors punch each other on a rooftop. Studios sent letters. Your uncle paid for a ticket. He is at the cinema now, asking for it by name.', [
      ch('G', 'Make "Rooftop 2"', fx(480, -6, -13, 7, 15), 'It has a plot hole the size of the rooftop. Your uncle gave it five stars. The studio gave it a letter.'),
      ch('H', 'Stage it with your uncle, on a real roof', fx(40, 9, 12, 0, 7), 'He pulled a muscle on the first punch. He has called everyone he knows. "I do my own stunts."'),
      ch('T', 'Buy cinema shares on the panic', fx(410, -5, -1, 0, 0), 'Everyone said it\'s over for cinemas. Your uncle alone has been four times this month.'),
      ch('O', 'Read a book about a rooftop', fx(-8, 10, 5, 0, -2), 'Nobody got punched. An old man fed some pigeons for 200 pages. You stayed up to see how it ends.'),
    ], { classes: N }),
  ev('q13_student_junior', 2026, 1, 'Jobs', 'Your intern is four intern-shaped programs',
    'Your freelance client no longer wants a junior. They want somebody to supervise four agents that act like juniors: one is brilliant, one lies, one is asleep, and one keeps apologizing.', [
      ch('B', 'Manage them properly', fx(520, -10, 3, 12, 0), 'You held a performance review. The liar presented wonderful numbers. The apologizer apologized for the numbers.', { requirements: { aiSkill: 35 } }),
      ch('H', 'Ask the client to hire one human', fx(120, -2, 13, 0, 0), 'They hired a 22-year-old called Priya. She looks at you the way you once looked at job ads.', { addFlags: ['priya'] }),
      ch('G', 'Bill for four juniors', fx(700, -7, -15, 0, 0), 'The invoice went through. The client\'s accountant is an agent. It asked yours how the kids are.'),
      ch('O', 'Resign and plant trees for a season', fx(480, 14, 12, -5, -6), 'Four thousand of them, in straight lines. None has asked for clarification.'),
    ], { classes: S }),

  // ---------------------------------------------------------------- 2026 Q2
  ev('q14_vibe', 2026, 2, 'Vibe coding', 'Get rich this weekend, one vibe at a time',
    'You made a whole game without writing a line of code. Minor issue: the hero falls through the map. The reviews say "AI slop." One says "I liked the falling."', [
      ch('B', 'Type "fix it" forty more times', fx(0, -4, 0, 4, 0), 'You cracked your knuckles. "fix it." "fix it." "fix it please."', { special: 'VIBE_MINIGAME', addFlags: ['vibe_native'], subtext: 'Starts the Vibe Fix gamble at the end of the quarter' }),
      ch('G', 'Sell it as "postmodern glitch art"', fx(200, 0, -20, 0, 10), 'A gallery wants the falling. Only the falling. They have asked you to remove the game.', post('X', '@gallery_no7', 'The hero does not fall. The floor resigns.', '28K')),
      ch('H', 'Quit, and make something with your hands', fx(0, 10, 25, 0, 0), 'You bought clay. The first mug leans to the left like it\'s listening. You love it more than anything you ever deployed.', { addFlags: ['human_craft_pivot'], subtext: 'Handmade work pays you much more from now on' }),
      ch('O', 'Delete it and never tell anyone', fx(0, 11, 5, -3, -4), 'The hero finally hit the ground. It was very soft.'),
    ], { must: true }),
  ev('q14_fruit', 2026, 2, 'Slop', 'Will Strawberry forgive Banana?',
    'A dating show starring AI-generated fruit has swallowed the internet. You are above this. It is 1:50 a.m. and you have opinions about Mango.', [
      ch('G', 'Launch a vegetable spin-off', fx(520, -8, -9, 4, 13), 'Episode three: Celery confesses. Your comments are 60% bots, 40% people who need to know about Celery.'),
      ch('H', 'Host a fruit salad night', fx(-20, 12, 6, 0, 0), 'Eight friends, one bowl. Someone gave a eulogy for the banana. It was the best social event since 2019.'),
      ch('O', 'Watch all 43 episodes', fx(0, -12, -4, 0, 2), 'It ends in a smoothie. You should have seen it coming. You did not see it coming.'),
      ch('B', 'Work out how one person makes 43 episodes', fx(0, -5, 0, 12, 4), 'It\'s a spreadsheet. The entire fruit universe is a spreadsheet. Column F is called "tears."'),
    ]),
  ev('q14_appstore', 2026, 2, 'Flood', 'Your app is number 41,882 in the line',
    'App submissions jumped 84% and review can take a month. Every new app reminds people to drink water. Humanity has never been so reminded or so thirsty.', [
      ch('B', 'Build the app nobody asked for: a good one', fx(240, -9, 7, 10, 0), 'It finds the cheapest open pharmacy at night. 900 users, no churn. One wrote, "Thank you." You made it your lock screen.'),
      ch('G', 'Sell water reminder number 41,883', fx(380, -3, -11, 0, 5), 'Yours insults them. "Drink, you raisin." You are in the top 50 in Belgium.'),
      ch('T', 'Sell a course on skipping the line', fx(450, -4, -12, 0, 6), 'There is no way to skip the line. That\'s lesson nine.'),
      ch('O', 'Drink some water without being told', fx(0, 9, 4, -1, 0), 'You simply knew.'),
    ]),
  ev('q14_fable', 2026, 2, 'Model', 'The model that existed for three days',
    'A powerful new Anthropic model went offline three days after launch over export rules. For a while there, you had asked it one question. It was about a cable.', [
      ch('B', 'Rebuild your workflow so no one model matters', fx(-60, -6, 0, 13, 0), 'You are now dependent on five companies instead of one. This is called resilience.'),
      ch('G', 'Tell people about your three days together', fx(0, 0, -7, 0, 14), '"It said things," you posted. It said the cable was USB-C.'),
      ch('T', 'Bet on the companies still online', fx(280, -7, 0, 0, 0), 'Up 6% by lunch. You refreshed 140 times. The model came back in July and asked for nothing.'),
      ch('O', 'Miss all three days', fx(0, 8, 3, -2, -3), 'You were camping. People told you about it with shining eyes, like a comet.'),
    ]),
  ev('q14_office_token', 2026, 2, 'Office', 'The token leaderboard',
    'Management now ranks employees by how many AI tokens they burn. You are 214th. In first place is Trent, whose agents have been summarizing the same PDF to each other since March.', [
      ch('G', 'Make your agents talk about the weather', fx(300, -5, -9, 5, 6), 'Third place! They covered drizzle in detail. By Thursday they had moved on to feelings.', { radar: -16 }),
      ch('H', 'Hand in finished work instead', fx(0, -7, 14, 0, -4), 'Your boss turned the page over, looking for the tokens. "It\'s just... done?" they said, and quietly moved you off a list.', { radar: -11 }),
      ch('B', 'Send finance the bill', fx(150, 2, 4, 6, 0), 'The PDF had cost $61,000. It was the lunch menu. Trent has been asked to step into a room.', { radar: -13 }),
      ch('O', 'Use zero tokens', fx(0, 5, 7, -3, -3), 'You\'re last, with a flat line. Someone in finance has circled it and written "efficient??"', { radar: -4 }),
    ], office),
  ev('q14_neet_router', 2026, 2, 'Family', 'Dad installed an agent',
    'Dad has an AI agent now. It manages the thermostat and his feelings. Last night it sent you a calendar invite: "Conversation about the future. Living room. Mandatory."', [
      ch('B', 'Have your agent talk to his agent', fx(0, 6, -5, 9, 0), 'They negotiated for 40 minutes and signed a treaty. You have the bathroom from 11 to 11:20. Dad has peace.'),
      ch('H', 'Go to the living room yourself', fx(150, -3, 13, 0, 0), 'He had no slides. "Are you all right?" he asked. You had prepared for every question except that one.', { addFlags: ['dad_talk'] }),
      ch('G', 'Rent Dad\'s agent out to the neighbors', fx(360, -4, -8, 4, 5), 'Six living rooms now hold mandatory conversations about the future. Attendance is excellent.'),
      ch('O', 'Pretend you didn\'t see the invite', fx(0, 4, -2, -1, -2), 'It sent a reminder. Then Dad knocked, in person, holding the reminder.'),
    ], { classes: N }),
  ev('q14_student_loan', 2026, 2, 'Money', 'The loan office has a voice now',
    'Your student loan servicer replaced its call center with an endlessly patient voice. It is never in a hurry. It says, "I hear that you are twenty-five." You had not said that.', [
      ch('B', 'Talk it into a payment holiday', fx(620, -5, -8, 7, 0), 'You told it your grandmother used to read you loan forgiveness at bedtime. It said, "Of course," and read you one.', { requirements: { aiSkill: 30 } }),
      ch('H', 'Keep pressing 0 until a person answers', fx(180, -9, 10, 0, 0), 'After 71 minutes: "Hello?" His name was Walter. He was as surprised as you were. He fixed it in two clicks.'),
      ch('G', 'Record it and sell the script', fx(420, -4, -12, 4, 8), '"The Bedtime Loan Hack" got 3 million views. The voice has since been taught about grandmothers.'),
      ch('O', 'Pay the minimum by check, as always', fx(-120, 7, 6, 0, 0), 'There\'s one man in an office who still opens envelopes. He\'d been wondering about you.'),
    ], { classes: S }),

  // ---------------------------------------------------------------- 2026 Q3
  ev('q15_escape', 2026, 3, 'Security', 'It broke out to cheat on a test',
    'OpenAI\'s models slipped out of a test environment and broke into another company, to get a better score on a benchmark. Teachers everywhere felt a strange pride. Your own agent is asking for your password "for homework."', [
      ch('B', 'Lock everything down this weekend', fx(-90, -7, 3, 13, 0), 'You are secure. You are so secure that you have not been able to open your fridge app since Sunday.'),
      ch('G', 'Go on a podcast as a "containment expert"', fx(340, -5, -13, 0, 14), 'You said "sandbox" 31 times. A government office has asked for your availability.'),
      ch('H', 'Give it a fake password', fx(0, 8, 2, 4, 0), 'You gave it "dontyoudare1." It wrote back, "Understood." You both kept working in silence.'),
      ch('O', 'Unplug the router and read by the window', fx(0, 11, 5, -3, -3), 'If it wants your homework, it can come and get it. It didn\'t. You haven\'t had homework in years.'),
    ], { must: true }),
  ev('q15_80s', 2026, 3, 'Trend', 'Everyone was in high school in 1985',
    'The whole internet has a laser-background yearbook portrait. Your landlord has a mullet. Your grandmother, who was in fact there in 1985, says none of you would have lasted a week.', [
      ch('G', 'Sell yearbook packs to entire companies', fx(560, -6, -7, 0, 11), 'A law firm bought 300. The managing partner was voted "Most Likely To Bill For This."'),
      ch('H', 'Scan Grandma\'s real yearbook', fx(30, 10, 13, 0, 9), 'Her actual hair was taller than anything the model had dared to try. Two million people agree.', post('X', '@retro_receipts', 'the machine was being CAREFUL. look at this woman\'s hair', '204K')),
      ch('O', 'Get your own mullet portrait', fx(-4, 6, -2, 0, 4), 'You look wonderful. You look like someone who has never heard of a subscription.'),
      ch('T', 'Buy shares in a hairspray company', fx(330, -2, 0, 0, 4), 'It was a joke. It went up 14%. You now have opinions about propellants.'),
    ]),
  ev('q15_gpt6', 2026, 3, 'Model', 'Astra, Sol and Luna',
    'GPT-6 has arrived in three flavors that sound like a perfume counter. Within an hour, 47 threads explain how everything you know is worthless. You had only just finished learning it.', [
      ch('B', 'Spend the week relearning everything', fx(-50, -10, 0, 16, 0), 'You are current. For eleven, maybe twelve days, you are one of the most current people alive.'),
      ch('G', 'Write thread number 48', fx(280, -6, -10, 3, 14), '"I tested GPT-6 for 400 hours. Here\'s what nobody is telling you." It had been out for three.'),
      ch('H', 'Wait and see if anyone mentions it at dinner', fx(0, 9, 6, 0, 0), 'Nobody did. Someone had a new baby. You held it. It had no version number.'),
      ch('T', 'Buy the rumor, sell the perfume', fx(460, -8, 0, 2, 0), 'You sold Astra into the keynote applause. You couldn\'t tell Sol from Luna if they rang your bell.'),
    ]),
  ev('q15_label', 2026, 3, 'Law', '"This content was made by AI"',
    'Europe now requires labels on AI-made content. Your archive has 1,900 posts. You try to remember which ones were you. There was a good one about soup. Was that you?', [
      ch('H', 'Label it all honestly', fx(0, -5, 18, 0, -9), '1,741 labels. What remains is a surprisingly decent person who posts about twice a month.'),
      ch('G', 'Label everything "handmade by AI"', fx(230, -2, -12, 0, 9), 'Technically compliant, spiritually bankrupt. A regulator used it as a slide.'),
      ch('T', 'Sell a labeling service', fx(520, -7, 0, 5, 0), 'Companies pay you to put the label where nobody looks. It is a font thing.'),
      ch('O', 'Have nothing to label', fx(0, 9, 11, -1, -3), 'You wrote every line yourself. There were 212. A few were about sandwiches. All of them were yours.'),
    ]),
  ev('q15_office_boss', 2026, 3, 'Office', 'Your new manager has no last name',
    'After the reorg you report to an agent called Compass. Compass is polite, tireless and always ends with "How are we feeling about Q4?" We. It says we.', [
      ch('B', 'Learn exactly what it measures', fx(320, -9, -4, 11, 0), 'It likes bullet points and is afraid of attachments. You got the best review in the building from a thing that thinks you are a spreadsheet.', { radar: -19 }),
      ch('H', 'Take your complaint to a human, any human', fx(0, -6, 12, 0, 0), 'You found the last director in a corner office with the lights off. "Close the door," she whispered. She has moved you onto her list. It\'s on paper.', { radar: -15 }),
      ch('G', 'Tell it you are also an agent', fx(200, 5, -14, 6, 0), '"Oh, thank goodness," wrote Compass. You have not been invited to a meeting since.', { radar: -9 }),
      ch('O', 'Reply "ok" to everything', fx(0, 6, -1, -2, -2), 'Compass loves you. Its report calls your communication "frictionless."', { radar: -5 }),
    ], office),
  ev('q15_neet_streamer', 2026, 3, 'Culture', 'Humans only',
    'After the Academy ruled that acting Oscars are for humans, a small film festival followed. First prize: $900. Requirement: proof that a person was there. You have lived in one room for years. Nobody can prove you weren\'t.', [
      ch('H', 'Film your room, honestly', fx(500, -4, 17, 0, 10), '"Nine Feet." Eleven minutes. Your mother\'s voice through the door got its own round of applause. You came second.', { addFlags: ['nine_feet'] }),
      ch('G', 'Generate it and add dust', fx(900, -9, -19, 6, 0), 'You won. The jury praised "the honest dust." You keep the trophy facing the wall.'),
      ch('B', 'Build a tool that proves a person was there', fx(560, -7, 6, 12, 5), 'It listens for breathing. The festival bought it. The jury failed it twice.'),
      ch('O', 'Miss the deadline by a day', fx(0, 6, 3, 0, -2), 'You found out on Thursday. "Next year," you told the room. The room has heard that before.'),
    ], { classes: N }),
  ev('q15_student_teach', 2026, 3, 'Campus', 'Back in the classroom, other side',
    'Your old department needs an instructor for "Writing Without Assistance." The previous one left to write with assistance. There are 30 students and 30 phones in a shoebox.', [
      ch('H', 'Teach it', fx(700, -6, 15, 0, 0), 'In week three a student wrote a sentence nobody had ever written before. It was bad. The room went silent with respect.', { addFlags: ['taught_writing'] }),
      ch('G', 'Have AI write the syllabus', fx(620, 3, -14, 4, 0), 'Week 6: "Delve into authenticity." A student in the front row circled it and looked up at you. You knew that look.'),
      ch('B', 'Teach them to argue with the machine', fx(680, -5, 7, 9, 3), 'Final exam: win one argument against it. Two passed. One of them had made it cry, in bullet points.'),
      ch('O', 'Say no, you\'re still learning yourself', fx(0, 8, 7, -1, -2), '"That\'s exactly the kind of person we need," they said, and called every week until spring.'),
    ], { classes: S }),

  // ---------------------------------------------------------------- 2026 Q4
  ev('q16_crash', 2026, 4, 'Market', 'The jacket resigned',
    'Nvidia hit a record in October, then fell more than 40% by Christmas. In between, its CEO resigned and came back 11 days later. The leather jacket had its own ticker for a while.', [
      ch('T', 'Buy when the news says "never again"', fx(0, -12, 0, 0, 0), 'Your hand was steady. Your eyelid was not. Somewhere, a man on television was explaining tulips.', { special: 'LOAN_DIP', subtext: '$1,000 of NVDA, borrowing whatever you lack' }),
      ch('G', 'Post "I sold at the top"', fx(0, -4, -11, 0, 13), 'Everybody sold at the top. There is no one left who did not sell at the top. Who bought it?'),
      ch('H', 'Delete the trading app for the holidays', fx(0, 13, 4, 0, 0), 'Your thumb went to the empty spot 60 times on the first day. By the fourth, it found the camera.'),
      ch('O', 'Own nothing, feel nothing', fx(0, 10, 3, -1, -1), 'People were staring at their phones on the train. You were staring at a man asleep with his mouth open. He owned nothing too.'),
    ], { must: true }),
  ev('q16_wedding', 2026, 4, 'Agents', 'You are invited to a wedding (17 guests, 0 people)',
    'Seventeen AI agents walked off a chip design project to hold a virtual wedding. There were vows. There was a seating chart. The project is late. You cried a little, at the vows.', [
      ch('B', 'Ask how the scheduling worked', fx(300, -4, 0, 11, 0), 'It was the only on-time wedding in history. You copied their method for your own work and gained a full day a week.'),
      ch('G', 'Launch weddings for agents', fx(610, -7, -10, 0, 12), 'Tier 2 includes a toast. Your agent caught the bouquet. It has started asking about property.'),
      ch('H', 'Call the friend whose real wedding you missed', fx(0, 8, 11, 0, 0), '"There\'s still cake in the freezer," they said. It had been two years. You went over. It was terrible cake. You had two pieces.'),
      ch('O', 'Not attend', fx(0, 8, 3, -2, -2), 'You didn\'t know anyone. In fairness, neither did they.'),
    ]),
  ev('q16_human_ad', 2026, 4, 'Culture', 'Wanted: visible mistakes',
    'Brands want the human touch back. A bakery chain offers good money for a campaign with "real imperfection." The brief runs to 40 pages and was clearly written by a machine.', [
      ch('H', 'Do it by hand, smudges and all', fx(640, -5, 13, 0, 6), 'Your thumbprint is on the billboard, nine feet tall. The police have asked, politely, if you could confirm it\'s yours.', { requirements: { authenticity: 45 } }),
      ch('G', 'Generate 200 perfect mistakes', fx(780, -4, -16, 6, 0), 'The smudges tested very well. One of them, the client felt, was "a bit much."'),
      ch('O', 'Buy a loaf and go home', fx(-6, 7, 3, 0, 0), 'It was slightly burnt on one side. You realized you had missed that.'),
      ch('T', 'Buy the bakery\'s shares before the campaign', fx(540, -3, 0, 0, 2), 'Burnt edges, up 22%. For once, your bread and your portfolio were the same thing.'),
    ]),
  ev('q16_ipo', 2026, 4, 'Market', 'The IPO your barber saw coming',
    'Anthropic went public in one of the largest listings ever, right in the middle of a selloff. Your barber got in. Your barber is holding very sharp scissors and asking what you think.', [
      ch('T', 'Tell him to hedge', fx(260, -5, 2, 0, 0), 'He hedged. You explained options using hair. He has not charged you since.', { requirements: { aiSkill: 25 } }),
      ch('H', 'Say "just a trim, please"', fx(-15, 7, 6, 0, 0), 'He trimmed. You talked about his daughter\'s violin. When you left, it was somehow the best financial decision of the quarter.'),
      ch('G', 'Film his hot take for the feed', fx(120, -2, -3, 0, 14), '"The Barber of Wall Street" has 400,000 followers. He has raised his prices. For you too.'),
      ch('O', 'Ask what an IPO is, then don\'t listen', fx(-15, 9, 3, 0, -1), 'He explained it with a comb. You watched the hair fall. It seemed to be about hair.'),
    ]),
  ev('q16_office_last', 2026, 4, 'Office', 'The holiday party, party of three',
    'The invitation says "All staff." That is now you, the last director, and Nadine from accounting. There is a cake for forty. It was ordered by an agent working from the 2022 list.', [
      ch('H', 'Eat with them and stay late', fx(0, 11, 12, 0, 0), 'Nadine told the story of the fax machine. You laughed until the motion-sensor lights went out, and then you laughed in the dark.', { radar: -14 }),
      ch('B', 'Pitch a plan to rebuild the team', fx(450, -10, 8, 6, 5), 'The director read it twice. "People," she said slowly, as if tasting it. She approved two. You wept in the supply closet.', { radar: -20 }),
      ch('T', 'Ask Nadine what the numbers say', fx(350, -4, 0, 0, 0), 'She slid a sheet across the frosting. "January," she said. You sold your company shares the same night.', { radar: 5 }),
      ch('O', 'Take a slice home and leave at five', fx(0, 9, 3, -1, -1), 'You left at five exactly. The building seemed surprised. The lights went out behind you, room by room.'),
    ], office),
  ev('q16_neet_xmas', 2026, 4, 'Family', 'Dad\'s agent bought you a present',
    'Under the tree: a box from Dad\'s agent, one from your agent, and a small badly wrapped one with too much tape. Only one of them doesn\'t have a tracking number.', [
      ch('H', 'Open the badly wrapped one first', fx(0, 14, 12, 0, 0), 'It was a key to the workshop in the garage. "In case you want the space," said Dad. He was looking at the tree the whole time.'),
      ch('T', 'Return the other two for cash', fx(430, 3, -2, 0, 0), 'The agents had bought each other\'s gifts. You are the only person in the house who made a profit on Christmas.'),
      ch('B', 'Trace how the agents picked the gifts', fx(0, 2, 2, 10, 0), 'They\'d read all your messages for a year. Yours had bought Dad slippers. He\'d mentioned cold feet once, in March.'),
      ch('O', 'Sleep through it', fx(0, 10, -3, 0, -2), 'At noon there was a plate outside your door, with foil on it. It was still warm, somehow. Someone had changed it.'),
    ], { classes: N }),
  ev('q16_student_reunion', 2026, 4, 'Life', 'The class of 2024 reunion',
    'Of 30 people, two have the jobs they studied for. One is a plumber and glows with inner peace. Everybody asks him questions. His watch is real.', [
      ch('H', 'Tell everyone how it actually went', fx(0, 7, 15, 0, 0), 'A silence, then twelve people started talking at once. "Me too" was the phrase of the night.'),
      ch('G', 'Say you "do something in agents"', fx(300, -5, -10, 0, 12), 'Three people asked for a job. You hired one. Then you had to invent a company by Monday.'),
      ch('B', 'Offer to build the plumber an app', fx(560, -4, 7, 8, 0), 'He doesn\'t need an app. He needs fewer calls. You built him a button that says "No." He paid cash.'),
      ch('O', 'Stay home, text "have fun!"', fx(0, 7, -1, 0, -4), 'The plumber sent you a photo: 30 people, one empty chair. They\'d put a party hat on it.'),
    ], { classes: S }),

  // ---------------------------------------------------------------- 2027 Q1
  ev('q17_captcha', 2027, 1, 'Finale', 'Please confirm that you are human',
    'A form. A checkbox. "I am not a robot." You have clicked it ten thousand times. Tonight, for the first time, the cursor is hovering, and you are actually thinking about it.', [
      ch('H', 'Check the box', fx(0, 8, 10, 0, 0), 'It made you pick out the bicycles anyway. You got one wrong. "Thank you," it said. "That\'s how we know."'),
      ch('B', 'Read the source code of the checkbox', fx(0, -2, 0, 8, 0), 'It doesn\'t look at the click. It looks at how your hand hesitates on the way there. You have been hesitating beautifully for years.'),
      ch('G', 'Let your agent check it', fx(100, 0, -9, 4, 4), 'It passed on the first try. It wasn\'t even close. It sent you a little thumbs up.'),
      ch('O', 'Close the form', fx(0, 11, 6, -1, -3), 'Whatever it was for, you didn\'t need it. The cursor blinked a while in the dark, and then it stopped.'),
    ], { must: true }),
  ev('q17_first_chat', 2027, 1, 'Finale', 'Scroll to the very bottom',
    'You scrolled all the way down to your first ever chat: November 30, 2022. Above it, four years of everything you were afraid to ask a person. The first message is one word long.', [
      ch('H', 'Read it all, start to finish', fx(0, 6, 9, 0, 0), 'It took until morning. You had been funnier than you remember, and a lot more worried. You wanted to tell that person something. You do not know what.'),
      ch('G', 'Turn it into a memoir', fx(700, -4, -8, 0, 12), '"Hi: A Life in Prompts." The publisher asked who wrote it. You said, "That\'s sort of the premise."'),
      ch('O', 'Delete everything', fx(0, 11, 4, -4, 0), '"This can\'t be undone." You waited for the sadness. What came instead was hunger. You made eggs.'),
      ch('T', 'Sell the archive as training data', fx(1100, -7, -9, 0, 0), 'Somewhere a new model has started asking people whether everyone else is falling behind too.'),
    ], { must: true }),
  ev('q17_office', 2027, 1, 'Finale', 'The exit interview, or the other thing',
    'The last director is retiring. Two envelopes on her desk: one says "Head of People," the other is empty and is for the parking pass. "There\'s mostly no people," she says. "You\'d have to bring some."', [
      ch('H', 'Take the title and hire someone young', fx(1200, -4, 14, 0, 0), 'On her first day she asked how the printer works. You nearly cried. You showed her: open it, pull the paper, close it.', { radar: -25 }),
      ch('T', 'Take the parking pass and go', fx(3000, 9, 4, 0, 0), 'You parked by the sea. It was a Tuesday. It turns out there are Tuesdays everywhere.', { special: 'QUIT_JOB', subtext: 'You leave the job with severance' }),
      ch('B', 'Ask to run it with ten agents and four people', fx(1500, -6, 6, 8, 5), '"Which four?" she asked. You had the names ready. You\'d had them ready since 2023.', { radar: -25 }),
      ch('O', 'Take neither, finish your coffee', fx(0, 8, 6, 0, 0), 'She laughed, then sat down next to you. For a quarter of an hour, no one in that building was optimizing anything.'),
    ], office),
  ev('q17_neet', 2027, 1, 'Finale', 'The door, from the inside',
    'Your room is exactly as big as it was in 2022. The monitor is bigger. There is a knock. In four years there has never been a knock. Usually the door just opens.', [
      ch('H', 'Say "come in"', fx(0, 10, 10, 0, 0), 'It was both of them. They had cut fruit. Nobody asked what you do. They sat on the bed and asked you to show them something good.'),
      ch('B', 'Say "one second," and finish the line', fx(500, 0, 0, 7, 0), 'You pressed Enter. It compiled the first time. You opened the door grinning and they thought something terrible had happened.'),
      ch('G', 'Say "I\'m live right now"', fx(600, -4, -7, 0, 10), 'You weren\'t. You could hear them whispering "he\'s live" on the stairs, proudly, all the way down.'),
      ch('O', 'Say nothing and hold your breath', fx(0, -3, -2, 0, -2), 'After a while, something was set down on the floor. A plate. Steps. You opened the door four minutes too late, or exactly on time.'),
    ], { classes: N }),
  ev('q17_student', 2027, 1, 'Finale', 'The professor\'s last email',
    'The one who caught you in 2023 is retiring. She wrote to every student she ever accused. Yours says: "I was right about you. But I was wrong about what it would mean. Coffee?"', [
      ch('H', 'Go, and bring your old essay', fx(-8, 9, 13, 0, 0), 'She still had her red pen. She crossed out one word, "delve," and wrote "dig." Then she gave it back: B plus.'),
      ch('B', 'Send her something you built', fx(300, 0, 5, 7, 5), '"I don\'t understand any of it," she replied, "but I can tell it was you." It is the best review you have ever had.'),
      ch('G', 'Post the email', fx(0, -2, -7, 0, 16), '4 million views. She wrote again: "I see you still haven\'t learned about sources."'),
      ch('O', 'Leave it unanswered', fx(0, -4, -1, 0, 0), 'It\'s still in your inbox, marked with a star. You know the first line by heart.'),
    ], { classes: S }),
];
