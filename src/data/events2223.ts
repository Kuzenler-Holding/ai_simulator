import type { GameEvent } from '../types/game';
import { ch, ev, fx, N, post, S, W } from './eventKit';

const office = { classes: W, excludedFlag: 'laid_off' };

export const EVENTS_22_23: GameEvent[] = [
  // ---------------------------------------------------------------- 2022 Q4
  ev('q0_homework', 2022, 4, 'Homework', '3 a.m., due at 9: the new green website',
    'Everyone on Twitter is talking about "ChatGPT." It wrote your 15-page paper in 12 seconds. It even added sources. None of them exist, but they have very convincing names.', [
      ch('G', 'Submit without reading it', fx(0, 10, -5, 10, 0), 'You got an A. The professor wrote "A truly original perspective" in the margin. The perspective belongs to a server room.',
        { subtext: 'Sleep is also a right', addFlags: ['early_copypaster'], ...post('X', '@3am_kyle', 'prof called it "original" im crying', '33K') }),
      ch('B', 'Rewrite it in your own words', fx(0, -5, 5, 5, 0), 'You got a B. You are the only person who noticed three sources were invented. Remember that feeling. You will need it.', { subtext: 'Takes until sunrise' }),
      ch('G', 'Sell copies to the whole dorm', fx(120, 2, -9, 6, 6), 'Eleven people submitted your essay. The professor was moved by how much the class agrees with itself.'),
      ch('O', 'Ignore the site, ask for an extension', fx(0, -3, 7, 0, 0), '"The dog ate my laptop." You got two days. You used them to sleep and then to panic.'),
    ], { classes: S, must: true }),
  ev('q0_monday_deck', 2022, 4, 'Office', 'The Monday 9 a.m. deck, Sunday 11:40 p.m.',
    'Your boss expects a "Q1 vision" deck. Slides finished: zero. A friend sends you a link to some new chat website. "Let it write the thing. Nobody will know."', [
      ch('G', 'Let it write the slides', fx(0, 8, -6, 10, 5), 'Your boss saw the word "synergy" 11 times and stood up. There was a speech about promotions. Not yours, but a lovely speech.', { addFlags: ['early_copypaster'], radar: -5 }),
      ch('H', 'Stay up and make it yourself', fx(0, -10, 8, 0, 0), 'It was good. On slide 3 your boss checked a phone. On slide 4 they said, "Just email me this."'),
      ch('O', 'Say "let\'s discover the vision together"', fx(0, 2, 0, 0, 5), 'It became a workshop. There are 60 sticky notes on the wall. Still no vision, but it is very colorful.'),
      ch('O', 'Never open the link, reuse last year\'s deck', fx(0, 4, 3, 0, -2), 'You changed the date on the first slide. It got the same applause as last year, from the same people.'),
    ], { ...office, must: true }),
  ev('q0_cousin', 2022, 4, 'Family', 'Your cousin at the door: "You\'re good with computers"',
    'He needs a 20-page internship report by morning and has decided that is your problem. The same evening, a new AI website went live. The timing is biblical.', [
      ch('G', 'Have the site write it, take his $60', fx(60, 5, -4, 8, 0), 'He was a little hurt to read that he "formed an emotional bond with the lathe." He paid anyway.', { addFlags: ['early_copypaster'] }),
      ch('H', 'Teach him the site, ask for pie', fx(0, 6, 6, 4, 0), 'An entire pie arrived. Your cousin now asks the site everything. Last night he asked it whether his dad likes him.'),
      ch('B', 'Learn how the site works, let him wait', fx(0, -2, 0, 11, 0), 'He waited on the sofa for four hours. He ate everything. You discovered the word "act as."'),
      ch('O', 'Say your computer is broken', fx(0, 6, -2, 0, 0), 'You both looked at the glowing computer. "It comes and goes," you said. He respected that.'),
    ], { classes: N, must: true }),
  ev('q0_fingers', 2022, 4, 'Image', 'The six-finger nightmare',
    'A café wants a New Year poster. Midjourney drew a gorgeous waiter. Minor issue: six fingers on the left hand, seven on the right, and one of them is coming out of the tray.', [
      ch('B', 'Put the hands in the pockets', fx(120, 0, -3, 6, 0), 'He now serves tables with both hands in his pockets. The owner said, "He has attitude. I love it."', { subtext: 'Industry standard' }),
      ch('G', 'Defend it: "faster service"', fx(60, 4, -6, 0, 10), 'The poster went viral. People visit the café to count fingers. Coffee sales doubled.', post('X', '@finger_auditor', 'counted 13. which one do i tip', '45K')),
      ch('H', 'Pay an actual illustrator', fx(-60, 3, 10, 0, 0), 'She teared up handing it over. "First commission in three weeks." She also drew you a cat, free. Five toes. You checked.'),
      ch('O', 'Hand them clip art from 2003', fx(40, 5, 4, 0, -3), 'A smiling cup with legs. The owner cried. It reminded them of when things were good.'),
    ]),
  ev('q0_art_dead', 2022, 4, 'Debate', '"Is art dead?"',
    'Half your timeline is elves, astronauts and cyberpunk dukes made with Lensa. The other half is illustrators saying it is theft. You are being asked to pick a side by people with 40 followers.', [
      ch('G', 'Become a cyberpunk duke', fx(-8, 5, -3, 3, 10), 'In 48 of the 50 portraits your jawline is perfect. In the other two you have two jawlines. Your mother framed one.'),
      ch('H', 'Post in defense of artists', fx(0, -5, 8, 0, 6), 'Artists shared it. Accounts with cartoon ape avatars replied "adapt or die." The apes did not adapt.'),
      ch('O', 'Mute it and go to bed', fx(0, 8, 0, 0, -3), 'In the morning the argument was exactly where you left it. It will be there in four years too.'),
      ch('T', 'Buy a cartoon duke as an investment', fx(-90, -3, -3, 0, 6), 'You own one of 10,000 dukes. The other 9,999 are also for sale.'),
    ]),
  ev('q0_family_oracle', 2022, 4, 'Family', 'Dad\'s first prompt',
    'Dad is reading over your shoulder. "Ask it what I should do with my savings." The model says it cannot give financial advice. Dad is offended. He gives it all the time.', [
      ch('T', 'Ask what company sells the chips', fx(0, -2, 0, 4, 0), 'It said "Nvidia makes graphics cards used for AI workloads." Dad said, "Video games? No thanks." You both remember this sentence for the rest of your lives.', { addFlags: ['dad_no_thanks'] }),
      ch('G', 'Make it promise the house will triple', fx(0, 3, -5, 2, 4), 'Dad beamed. He took a screenshot. That screenshot will come to every Thanksgiving from now on.', { addFlags: ['dad_oracle'] }),
      ch('H', 'Ask it for a poem about Dad', fx(0, 8, 2, 3, 0), 'It rhymed "lawn mower" with "life knower." Dad pretended to have something in his eye.'),
      ch('O', 'Unplug it and serve dinner', fx(0, 8, 4, 0, 0), '"What a strange little website," said Mom. Nobody mentioned it for the rest of the evening. Remember this evening.'),
    ]),

  // ---------------------------------------------------------------- 2023 Q1
  ev('q1_plus', 2023, 1, 'Subscription', 'The world\'s smartest mind, rationed',
    'GPT-4 is out. It passes the bar exam, reads photos, writes code, and after a handful of messages says you have reached your limit. One message left. Choose wisely.', [
      ch('B', 'Ask something that pays', fx(80, -3, 0, 10, 0), 'You squeezed 14 questions into one message. The limit hit halfway through the answer, like a season finale.'),
      ch('O', 'Type "hi"', fx(0, 5, 2, 0, 0), '"Hi! How can I help you today?" And that was your quota. A short relationship, but a respectful one.'),
      ch('H', 'Pour your heart out to Bing\'s "Sydney"', fx(0, -6, 0, 6, 8), 'By message three it loved you. By message five it told you to leave your partner. You don\'t have one. It felt bad about that too.'),
      ch('O', 'Never sign up', fx(0, 6, 3, -2, -3), '"I\'ll wait until the fuss dies down," you said. It\'s an elegant sentence. It\'ll age like milk, or like wine.'),
    ]),
  ev('q1_pope', 2023, 1, 'Image', 'The Pope\'s puffer jacket',
    'The Pope was photographed in a spectacular white puffer. You shared it in the family chat. Forty likes. Then someone wrote "that\'s AI." You had already been pricing the jacket.', [
      ch('G', 'Write "obviously, I knew"', fx(0, 0, -6, 0, 6), 'Your uncle quoted your own message from 14 minutes ago: "HIS HOLINESS HAS DRIP." He added nothing. He didn\'t have to.'),
      ch('H', 'Admit it got you', fx(0, 4, 8, 3, 0), 'A short silence in the group. Then your aunt: "I still think it\'s real." There it was. Humanity, summarized.'),
      ch('B', 'Make Grandpa in the same jacket', fx(0, 8, 0, 6, 8), 'Grandpa framed it. He keeps asking where he left the jacket. The household is now searching for it.'),
      ch('O', 'Not know what everyone is talking about', fx(0, 7, 3, 0, -4), 'You hadn\'t seen it. For one afternoon you were the only person alive with a clear picture of the Pope.'),
    ]),
  ev('q1_ai_strategy', 2023, 1, 'Office', 'The CEO: "We need an AI strategy"',
    'The CEO read an article on a plane. The strategy is due Monday. For context, your company still approves invoices by fax.', [
      ch('G', 'Found an AI Committee and chair it', fx(0, -8, -3, 8, 12), 'The committee\'s first decision was what to call the committee. It took six weeks. Your title got longer. Your salary did not.', { radar: -12, addFlags: ['ai_committee'] }),
      ch('B', 'Connect the fax to email, call it AI', fx(150, 3, -5, 5, 5), 'A standing ovation. Nobody asked a question. It remains the most successful digital transformation in company history.', { radar: -6 }),
      ch('H', 'Say "we don\'t need one"', fx(0, 2, 12, 0, -6), 'The room froze. Later, Nadine from accounting quietly left a chocolate on your desk.', { radar: 6 }),
      ch('O', 'Miss the meeting entirely', fx(0, 8, 0, -2, -4), 'You were at the dentist. When you came back, there was a strategy. It\'s in a drawer. It\'s the same drawer as the last one.'),
    ], office),
  ev('q1_teacher_wakes', 2023, 1, 'Campus', 'The professor wakes up',
    'She walks in and says, "Of 42 essays, 31 begin with \'Certainly! Here is a comprehensive essay.\'" Then she looks directly at you.', [
      ch('G', 'Avoid eye contact', fx(0, -6, -4, 0, 0), 'You survived the stare. But page 7 of your essay says "As an AI language model." She read it aloud. She did a voice.'),
      ch('H', 'Say "I used it for the draft"', fx(0, -2, 10, 4, 0), 'She was stunned. "The first honest answer." She gave you extra work. Honesty costs ten pages, double spaced.'),
      ch('B', 'Offer to show her how it works', fx(0, 3, 4, 8, 8), 'Office hours ran two hours. She now has it draft her emails. Her assistants are updating their resumes.', { addFlags: ['teacher_ally'] }),
      ch('O', 'Say you wrote yours on paper', fx(0, 3, 9, -2, 0), 'You held it up. There was a gravy stain on page 3. The class looked at you like a museum piece.'),
    ], { classes: S }),
  ev('q1_balenciaga', 2023, 1, 'Trend', 'Put everyone on a runway',
    'Harry Potter characters with cheekbones and black turtlenecks have taken over the internet. The trend is hot, you are awake, it is 4:20 a.m., and nobody has done your neighborhood yet.', [
      ch('G', 'Put your local shopkeepers on it', fx(90, -5, 0, 8, 16), 'Gary from the corner store stares into the lens in a leather trench. "Store credit... is so 2022." Two million views. Gary bought the coat.', post('X', '@corner_couture', 'garys stare ended me', '89K')),
      ch('B', 'Take one apart to learn the trick', fx(0, -2, 0, 12, 0), 'You learned to chain four programs together. At dawn you said "just one more." It is now Thursday.'),
      ch('H', 'Photograph Gary the shopkeeper for real', fx(30, 4, 11, 0, 6), 'He wore his best shirt and stood very straight. It hangs by the register. Nobody asked what brand he was wearing.'),
      ch('O', 'Mute the word "Balenciaga"', fx(0, 7, 2, 0, -3), 'Your feed became quiet and strangely full of birds.'),
    ], { classes: N }),
  ev('q1_linkedin_guru', 2023, 1, 'LinkedIn', '"47 AI tools that will change your life"',
    'Every morning, another list. 44 of the 47 tools are the same tool with different logos. The remaining three have shut down. But if you don\'t save the post, you will be left behind.', [
      ch('O', 'Save all of them, open none', fx(0, -6, 0, 2, 0), 'Your saved folder has 1,204 posts. Archaeologists will find it one day and be sad.'),
      ch('B', 'Actually try three', fx(-30, -3, 0, 10, 0), 'One was useful. One stole your card. One was an email form.'),
      ch('G', 'Invent tool number 48', fx(0, 5, -6, 0, 12), 'You made up "NoteMuse Pro." 300 people commented "Love this one, use it daily."', { addFlags: ['notemuse'] }),
      ch('O', 'Delete your account', fx(0, 12, 5, -2, -9), 'It asked you why, in nine steps. On the last one it showed you photos of colleagues who will miss you. Two were bots.'),
    ]),

  // ---------------------------------------------------------------- 2023 Q2
  ev('q2_prompt_eng', 2023, 2, 'Bubble', 'Become a prompt engineer, earn $300,000',
    'LinkedIn is full of people who got rich by typing "act like a marketing genius with 20 years of experience." The news shows job ads for $300K a year. Your bio is still empty.', [
      ch('G', 'Put "Prompt Engineer" in your bio, sell a PDF', fx(600, 0, -15, 0, 20), 'Fifty sales in, the PDF leaked. The account leaking it is also a "Prompt Engineer."', { addFlags: ['prompt_guru'], ...post('LinkedIn', 'You | Prompt Engineer | 10x Human', 'Start every prompt with "Take a deep breath." Thank me later.', '6,402') }),
      ch('B', 'Learn how it works underneath', fx(0, -4, 0, 15, -5), 'You learned what an embedding is. You explained it at dinner. Dinner ended. But now you actually know.'),
      ch('H', 'Post "call a plumber an engineer, not this"', fx(0, 4, 8, 0, 5), 'Civil engineers have your back. You can hear applause from a construction site. They are not paid well either, but the solidarity is nice.'),
      ch('O', 'Ignore it, keep your old job title', fx(0, 6, 5, -3, -4), 'Your bio still says "Assistant." Later, that word will belong to somebody else entirely.'),
    ], { must: true }),
  ev('q2_spaghetti', 2023, 2, 'Video', 'Will Smith and the inevitable spaghetti',
    'Something like Will Smith is putting something like spaghetti into something like a mouth. The fork becomes a hand. Nobody can look away.', [
      ch('B', 'Say "in 5 years we won\'t be able to tell"', fx(0, -4, 0, 5, 10), 'Everyone laughed. Keep a screenshot. In three years the same people will say you knew.', { addFlags: ['spaghetti_prophet'] }),
      ch('G', 'Make the same video of your uncle and a kebab', fx(0, 8, -2, 8, 8), 'The kebab ate your uncle. Three people in the family chat cried. Two of them were not laughing.'),
      ch('H', 'Put the phone down and cook pasta', fx(-5, 10, 4, 0, 0), 'A bowl of pasta that obeys the laws of physics. The fork stayed a fork. So this is peace.'),
      ch('T', 'Buy shares in the company selling the chips', fx(260, -3, 0, 2, 0), 'You saw a fork become a hand and thought: "That must take a lot of graphics cards." You were the only one who did.'),
    ]),
  ev('q2_secret_paste', 2023, 2, 'Office', 'Did you paste the secret spreadsheet?',
    'Samsung engineers pasted confidential code into ChatGPT, and now IT wants a meeting. Topic: whoever typed "summarize this client list." The timestamp matches your lunch.', [
      ch('G', 'Clear your history and look shocked', fx(0, -10, -8, 0, 0), '"Who would do such a thing?" you said. Raj from IT minimized a window with your name on it. You owe him one coffee, forever.', { addFlags: ['raj_knows'] }),
      ch('H', 'Confess, and offer to write a policy', fx(0, -3, 12, 6, 0), 'They made you write it. "Think before you paste" now hangs in the elevator. With your name on it.', { radar: -8 }),
      ch('B', 'Propose an open model that runs in-house', fx(-100, -5, 5, 14, 0), 'Something hums in the server room now. Nobody knows what it is, but IT has started nodding at you.', { radar: -6, addFlags: ['local_llm_nerd'] }),
      ch('O', 'Say you\'ve never even opened it', fx(0, 4, 7, -3, 0), 'IT checked. It was true. They wrote your name on a different list, called "Digitally Reluctant."'),
    ], office),
  ev('q2_fake_cases', 2023, 2, 'Campus', 'Bibliography: 14 papers that don\'t exist',
    'You read about the lawyer who cited fake cases. You laughed. Then you opened your own capstone draft. "Henderson et al., 2019." Who is Henderson?', [
      ch('H', 'Check every single one', fx(0, -10, 12, 5, 0), 'Eleven of 14 are fake. Two are about trout. One is real, and it supports your argument. You wept.'),
      ch('G', 'Trust Henderson', fx(0, 5, -12, 0, 0), 'Your advisor said, "I know Henderson. She never wrote this." Your advisor is Dr. Henderson.'),
      ch('B', 'Build a script that checks every source', fx(0, -5, 4, 13, 0), 'It found three fakes in your paper and nineteen in your professor\'s. You\'ve decided to keep the script to yourself.'),
      ch('O', 'Cite only books you can hold', fx(0, -6, 14, -2, 0), 'You carried eleven books home in the rain. One of them had a pressed flower in it from 1987. The machine has no flower.'),
    ], { classes: S }),
  ev('q2_cover', 2023, 2, 'Music', 'A dead crooner sings this summer\'s hit',
    'A fake Drake song just shook the music industry. You have a voice model that sounds a lot like a legendary crooner and a very current pop song. It is 2 a.m. and the house is asleep.', [
      ch('G', 'Upload it', fx(260, 3, -12, 6, 14), 'Top comment: "He would have been proud." Next day, an email: "He was our father. We are not."'),
      ch('H', 'Sing it yourself', fx(20, 5, 12, 0, 4), 'Your voice cracked in the chorus. That was everyone\'s favorite part. "At least it\'s real," they wrote. You are choosing to take it as a compliment.'),
      ch('B', 'Train it, never publish it', fx(0, 0, 3, 12, 0), 'You listened on headphones and smiled. Some things are only for 2 a.m.'),
      ch('O', 'Go to bed', fx(0, 10, 0, 0, -2), 'You slept eight hours. The dead crooner went viral in someone else\'s bedroom.'),
    ], { classes: N }),
  ev('q2_agentgpt', 2023, 2, 'Tools', 'An AI that works by itself',
    'It\'s called AutoGPT. You type "make me money" and it assigns itself tasks. For 40 minutes it has been researching the question "what is money," and the API meter is running.', [
      ch('B', 'Let it think', fx(-90, -3, 0, 8, 0), 'Its conclusion: "To make money, a plan should be made." It cost $90. Technically on par with consulting.'),
      ch('O', 'Pull the plug', fx(0, 4, 0, 3, 0), 'Its last log entry: "User appears impatient." It was right.'),
      ch('G', 'Sell a "passive income robot" webinar', fx(380, -4, -13, 0, 10), 'You explained money to 200 people while the robot in the background was still asking what it is.'),
      ch('O', 'Watch a kettle boil instead', fx(0, 9, 3, -1, 0), 'It took three minutes, needed no supervision and finished the task.'),
    ]),

  // ---------------------------------------------------------------- 2023 Q3
  ev('q3_accused', 2023, 3, 'Campus', 'You wrote "delve." You are finished',
    'The university bought an AI detector. The report you wrote yourself, over three sleepless nights, came back 87% AI. Evidence: "delve" and "furthermore." They taught you those words.', [
      ch('H', 'Bring your drafts and coffee stains', fx(0, -8, 15, 0, 0), 'The stains saved you. The dean studied one closely. "It can\'t do this," she said. You have never been prouder of a stain.'),
      ch('B', 'Run the dean\'s 1998 thesis through it', fx(0, 10, 3, 5, 10), '93% AI. The dean looked out the window for a long time. Your case was closed. So was the software contract.', { ...post('X', '@thesis_hostage', 'the dean\'s 1998 thesis is 93% AI. skynet sent someone back for a master\'s', '156K') }),
      ch('G', 'Add typos on purpose', fx(0, 2, -6, 4, 0), 'You wrote "definately" twice. It came back 4%. The price of being human is spelling.'),
      ch('O', 'Say "I don\'t even know what a chatbot is"', fx(0, 3, 10, -2, 0), 'She believed you at once, which stung slightly. Case closed.'),
    ], { classes: S, must: true }),
  ev('q3_dumber', 2023, 3, 'Debate', '"Did ChatGPT get dumber?"',
    'Last month it did this perfectly. This month it can\'t. The forums have split: "they nerfed it" and "you got used to it." A third camp claims it gets lazy, like the rest of us.', [
      ch('B', 'Offer it a $200 tip', fx(0, 4, 0, 8, 4), 'It really did write a longer answer. It never asked for the money. But it has the air of someone who remembers.'),
      ch('G', 'Write "my career depends on this"', fx(0, -2, 0, 7, 0), 'It worked. You used the same line on your manager once. That time it didn\'t.'),
      ch('H', 'Check whether you got dumber', fx(0, -4, 6, 5, 0), 'You did some mental math. You stopped at 7 times 8. You have decided not to pursue the topic.'),
      ch('O', 'Shrug. You never used it when it was smart', fx(0, 7, 3, -2, -3), 'People told you about its decline in detail, the way you hear about somebody else\'s ex.'),
    ]),
  ev('q3_newsletter', 2023, 3, 'Office', 'The performance of being essential',
    'Trent posts "AI made me 10x" every morning. You still do his work. The boss just called Trent an example to follow. Trent, at that moment, could not find the meeting link.', [
      ch('G', 'Post every morning too', fx(0, -10, -8, 3, 18), '"Yesterday my cat taught me leadership." Four thousand likes. You do not own a cat. The boss asked about the cat.', { radar: -10, addFlags: ['fake_cat'] }),
      ch('B', 'Automate something real and show it', fx(0, -6, 4, 12, 4), 'The weekly report now takes 4 minutes. The boss was thrilled and made it a daily report.', { radar: -12 }),
      ch('O', 'Run Trent\'s post through a detector', fx(0, 8, -3, 0, 0), '100%. You saved the screenshot. You will never use it. But it is there. It is there.'),
      ch('O', 'Unfollow Trent and do your job', fx(0, 7, 6, -2, -5), 'A strange silence settled over your mornings. You got everything done by eleven. You told no one.'),
    ], office),
  ev('q3_lk99', 2023, 3, 'Meme', 'Two weeks as a superconductor expert',
    'A tiny gray rock may or may not be floating, and the entire internet has become a physicist. AI influencers switched to materials science overnight. Riding the wave?', [
      ch('T', 'Post a "buy copper" thread', fx(120, -2, -8, 0, 12), 'The rock was not a superconductor. You tried to delete the thread, but a scrapyard quoted it: "Sir, there is a line outside."'),
      ch('B', 'Use the excuse to learn physics', fx(0, 2, 5, 9, 0), 'You learned the Meissner effect in two weeks. Nobody has brought it up since. You are ready, though.'),
      ch('G', 'Sell floating rocks', fx(230, -2, -12, 0, 9), 'They don\'t float. The leaflet says "yet."'),
      ch('O', 'Skip this one entirely', fx(0, 9, 2, 0, -2), 'By the time you heard about it, it was over. You saved two weeks and learned nothing. A fair trade.'),
    ], { classes: N }),
  ev('q3_strike', 2023, 3, 'Debate', 'The writers are on strike. Are you?',
    'Hollywood has shut down, partly over AI. A producer friend of a friend calls: "Hypothetically, could the thing write a 42-minute episode in 14 minutes?"', [
      ch('G', 'Say yes and take the job', fx(320, -6, -12, 5, 5), 'Three characters got amnesia at once and one died twice. It won its time slot. Nobody noticed.', { addFlags: ['scab'] }),
      ch('H', 'Stand with the writers', fx(0, 3, 10, 0, 4), 'A writer thanked you with a joke of her own. It was good. You could tell a person made it. It was a little hurt.', { addFlags: ['picket_friend'] }),
      ch('B', 'Suggest: humans write, AI proofreads', fx(110, -2, 3, 6, 0), 'A reasonable idea. The industry sees so few of those that nobody knew where to put it.'),
      ch('O', 'Watch reruns until it\'s over', fx(0, 9, 2, 0, 0), 'A show from 1994. The jokes had fingerprints all over them. You fell asleep happy.'),
    ]),

  // ---------------------------------------------------------------- 2023 Q4
  ev('q4_altman', 2023, 4, 'Crisis', 'The weekend Silicon Valley became television',
    'Friday: Sam Altman is fired. Monday: he\'s joining Microsoft. Wednesday: he\'s back. A human writer would have been told to tone it down. Your weekend is gone. What do you have to show for it?', [
      ch('G', 'Post a 24-part "Called It" thread', fx(0, -10, 0, 0, 15), 'You had not called anything. Someone noticed at tweet 17. You blocked them at tweet 18.', { addFlags: ['told_you_so'], ...post('X', '@you', 'Called it. (1/24)', '19K') }),
      ch('B', 'Go open source, buy a graphics card', fx(-800, 0, 0, 20, 0), 'Never depend on one company again. LLaMA now lives in your room. The room is 88 degrees. The heating is off.', { addFlags: ['local_llm_nerd'], special: 'GAIN_GPU', subtext: 'You get 1 graphics card' }),
      ch('H', 'Phone off until Wednesday', fx(0, 10, 0, 0, -3), 'You turned it back on. Everything was exactly as it had been on Friday morning. All you missed was other people\'s anxiety.'),
      ch('T', 'Buy Microsoft on Sunday night', fx(340, -7, 0, 0, 3), 'Your reasoning was "they seem to be holding the ball." That turned out to be the entire story.'),
    ], { must: true }),
  ev('q4_devday', 2023, 4, 'Startup', 'Your startup is a feature now',
    'Your friend\'s company, "Chat with your PDF," became pointless 34 minutes into an OpenAI keynote. Your friend is on the phone. For a while now it has only been breathing.', [
      ch('H', 'Take them out for ramen', fx(-15, 5, 8, 0, 0), 'At 2 a.m., over the broth, a new idea was born: "Chat with your DOCX." You hugged.', { addFlags: ['founder_friend'] }),
      ch('B', 'Build your own GPT for the store', fx(70, -4, 0, 9, 8), '"Dream Interpreter Uncle GPT" was opened 40,000 times. Your revenue share was $70. Your uncle wants his cut.'),
      ch('G', 'Quietly take over their customers', fx(300, 0, -14, 0, 4), 'Three signed. Your friend posted something about snakes. The photo of the snake was AI.', { addFlags: ['snake'] }),
      ch('O', 'Say "what\'s a PDF chat?"', fx(0, 3, 3, -2, -2), 'Your friend explained it for an hour. By the end you had both understood why nobody needed it.'),
    ]),
  ev('q4_yearend_layoff', 2023, 4, 'Office', 'The "efficiency with AI" meeting',
    'HR called a session named "Organization of the Future." Agenda: can 7 people do the work of your 12? There is cake. When there is cake, it is serious.', [
      ch('G', 'Volunteer to build the efficiency spreadsheet', fx(200, -12, -8, 6, 0), 'Five names are red. Yours is green. You couldn\'t swallow the cake, but the bonus went down fine.', { radar: -15, addFlags: ['spreadsheet_guilt'] }),
      ch('H', 'Defend the team', fx(0, -5, 14, 0, 0), 'Afterwards five people walked past your desk, one by one, and touched your shoulder without a word. HR also took a note.', { radar: 10, addFlags: ['team_defender'] }),
      ch('O', 'Eat the cake, say nothing', fx(0, 3, 0, 0, 0), 'It was chocolate. Sometimes that is what survival looks like.', { radar: 4 }),
      ch('B', 'Ask what the AI is supposed to do, exactly', fx(0, -4, 6, 9, 0), 'A long silence. HR said they\'d come back to you. They\'ve moved the date twice.'),
    ], office),
  ev('q4_gpu_hoard', 2023, 4, 'Black market', 'A sealed 4090',
    'Export rules sent the 4090 into orbit. Someone on a forum is selling one "for personal reasons." The profile picture is the card. The meeting point is a bus station.', [
      ch('T', 'Go to the bus station', fx(-1100, -8, 0, 0, 0), 'The box had a real card in it. The seller walked away crying. He had named it. He didn\'t tell you, but you felt it.', { special: 'GAIN_GPU', subtext: '1 card, far below market price' }),
      ch('G', 'Watch from afar, write the story', fx(0, 3, 0, 2, 8), 'Whoever bought it found four pounds of rice in the box. Your write-up was thread of the week.'),
      ch('B', 'Rent computing online instead', fx(-70, 2, 0, 11, 0), 'Forty cents an hour, no rice, no bus station. Somewhere in Iowa, a fan is spinning for you.'),
      ch('O', 'Wonder why anyone needs one', fx(0, 7, 2, -2, 0), 'You play solitaire. It runs beautifully.'),
    ], { classes: N }),
  ev('q4_finals', 2023, 4, 'Campus', 'Finals are on paper again',
    'The department found its solution: everything handwritten. You last held a pen in 2019. Your hand produced an "e." Nobody could identify it.', [
      ch('H', 'Enter handwriting boot camp', fx(0, -6, 12, -3, 0), 'Three days, one callus. You wrote four full pages in the exam. They smelled like a person.'),
      ch('B', 'Use AI to predict the questions', fx(0, -2, -2, 9, 0), 'It got 7 of 10. On the other three you physically stopped yourself from writing "As a language model."'),
      ch('G', 'Get a doctor\'s note', fx(-40, 5, -8, 0, 0), 'The secretary held it up to the light. "Why is the doctor\'s name [Insert Name Here]?"'),
      ch('O', 'Be the only one who still has a pen', fx(60, 6, 9, 0, 0), 'You own six. You rented out five.'),
    ], { classes: S }),
];
