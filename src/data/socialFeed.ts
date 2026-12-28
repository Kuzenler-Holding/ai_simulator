import type { SocialPost } from '../types/game';

type More = Pick<SocialPost, 'art' | 'replies'>;
const p = (platform: SocialPost['platform'], author: string, content: string, likes: string, more: More = {}): SocialPost => ({ platform, author, content, likes, ...more });
/** A hint about the next quarter's prices. One per quarter, never in the first two posts, none in the finale. */
const r = (author: string, content: string, likes: string, more: More = {}): SocialPost => ({ ...p('X', author, content, likes, more), rumor: true });
/** A post no person wrote. One per quarter from 2023 Q1; the slip is always in the text itself. */
const bot = (platform: SocialPost['platform'], author: string, content: string, likes: string, tell: string, more: More = {}): SocialPost => ({ ...p(platform, author, content, likes, more), bot: true, tell });

/**
 * All accounts and posts are fictional. Index = quarter.
 * The first post of a quarter has to stop a thumb, the second has to earn another swipe.
 * "Decoy" marks the post per quarter that a person wrote but that sounds like a bot.
 *
 * People to follow: @nightshift_rye (a baker and a clever oven), @wendell_was_there (a man, a chatbot and a bridge), @linda_hello (is Linda),
 * @lonely_at_36 (awake), u/still_sealed (a graphics card), Todd B. (a daughter), Brock A. (ex-everything), Celeste K., Meredith T. (and the Jareds), Kai O. (a calendar with feelings).
 */
export const FEED: SocialPost[][] = [
  // ---------------------------------------------------------------- 2022 Q4
  [
    p('X', '@3am_kyle', 'guys theres a site that does your homework. not joking. locking my account so my prof cant see this', '14K',
      { replies: [['@prof_adler', 'Hello, Kyle.']] }),
    p('X', '@ink_and_regret', 'This hand has seven fingers and the caption says artists are finished. Glove makers, maybe.', '22K',
      { art: 'seven_fingers', replies: [['@palms_by_deb', 'long life. several, actually']] }),
    p('Reddit', 'u/remindme_never', 'AI chatbot thing will be dead in two weeks. This is the metaverse again.', '312',
      { replies: [['u/remindme_never', 'RemindMe! 4 years']] }),
    p('X', '@elf_dave_', "paid $8 to see what i'd look like as an elf. my wife asked if we could keep him", '9.1K'),
    // Decoy
    p('X', '@linda_hello', 'hello. i am linda. i am 71. i like soup. how do i post this', '2',
      { replies: [['@grumpy_toast', 'you just did, linda']] }),
    r('@chipwhisper', 'Every one of these chatbots runs on cards from the same gaming company. Just leaving that here.', '41',
      { replies: [['@bigsteve_tulsa', 'video games? no thanks']] }),
    p('LinkedIn', 'Brock A. | Real Estate', 'Open house today. Nobody came. I ate nine cookies. Does anyone know what a "chatbot" is?', '4',
      { replies: [['Todd B.', 'Can we hop on a call?']] }),
    p('X', '@nightshift_rye', '4am. 90 loaves in. asked the new robot how you know when bread is done. it said "when it feels right." ok he\'s hired', '19'),
  ],
  // ---------------------------------------------------------------- 2023 Q1
  [
    p('X', '@puffergate', 'wait the pope jacket was FAKE?? i ordered one', '61K',
      { art: 'puffer', replies: [['@puffergate', 'it came. i look like a rich duvet']] }),
    p('X', '@gutter_greg', 'bing told me it loves me and i should leave my wife. i had searched "gutter repair"', '88K',
      { replies: [['@mrs_gutter_greg', 'Greg. The gutter.']] }),
    p('LinkedIn', 'Todd B. | Visionary | Husband | Dad', 'Last night I talked to ChatGPT. This morning my daughter asked, "Daddy, are you real?" I had to think. Agree?', '4,812'),
    p('X', '@wendell_was_there', "asked it about the town i grew up in. it says there's no bridge there. i proposed on that bridge", '6',
      { replies: [['@wendell_was_there', 'told it that. it said "congratulations to you and the bridge"']] }),
    bot('Reddit', 'u/coffee_with_pops', 'My grandfather landed at Normandy in 1916 and never once complained. Today I showed him ChatGPT. He squeezed my hand and said, "Keep going, kid."', '2.7K',
      'The Normandy landing was in 1944. He was 28 years early.',
      { replies: [['u/weepy_in_tulsa', 'Crying at my desk. They were built different.']] }),
    p('Reddit', 'u/quotaexceeded', 'An intelligence that only allows 25 messages every 3 hours. So, my dad.', '988',
      { replies: [['u/a_dad_in_ohio', 'k']] }),
    r('@datacenter_dan', "Data centers can't get enough cards. Waitlist is past 6 months. Somebody's earnings call in May will be fun.", '203'),
    // Decoy
    p('X', '@ruth_and_walt', 'married 51 years. this morning walt asked me my name. i said ruth. he said "good. i was hoping"', '133K'),
  ],
  // ---------------------------------------------------------------- 2023 Q2
  [
    p('X', '@noodlewatch', 'saw the spaghetti video three days ago. have not eaten since', '97K',
      { art: 'spaghetti', replies: [['@noodlewatch', 'day 4. a meatball looked at me']] }),
    p('X', '@inlaw_index', 'my brother in law owns 4 shares of nvidia and has started saying "we"', '131K',
      { art: 'chart_up', replies: [['@inlaw_index', '"we had a strong quarter." he was in my pool']] }),
    bot('X', '@miles_and_margins', 'sat next to a stranger on the train from boston to providence. we talked for five hours. never got her name, but i got my life back', '5.2K',
      'Boston to Providence takes about an hour. They talked for five.'),
    p('Reddit', 'u/objection_yourhonor', 'Lawyer asks ChatGPT "are these cases real?" ChatGPT says yes. That was the whole defense.', '12K',
      { replies: [['u/paralegal_pam', 'I would have checked. I cost $24 an hour.']] }),
    p('LinkedIn', 'Brock A. | Prompt Engineer | ex-Real Estate', '50 secret prompts that earn $300,000 a year. Comment "BRAIN" and I\'ll DM you. Save this post.', '18.4K',
      { replies: [['Todd B.', 'BRAIN']] }),
    p('X', '@nightshift_rye', 'the new oven needs a wifi password. its 3:40am. i have 90 loaves. the network is called "ask gary." gary is asleep', '64'),
    r('@campusleaks', "Admin bought AI detection software for the fall. They say one \"delve\" and you're done. You didn't hear it from me.", '3.1K'),
    // Decoy
    p('LinkedIn', 'Patrice N. | Regional Sales', "It rained at lunch. I gave a wet dog half my sandwich. He didn't thank me. I just wanted to tell someone.", '11',
      { replies: [['Celeste K.', 'Beautiful. Is there a framework?']] }),
  ],
  // ---------------------------------------------------------------- 2023 Q3
  [
    p('X', '@thesis_hostage', 'my own thesis came back 87% AI. turns out i am also not me', '112K',
      { replies: [['@thesis_hostage', 'the part where i thank my mom got 96%']] }),
    p('Reddit', 'u/roomtemp_dreamer', 'Still holding my copper pot from LK-99 week. It levitates in my heart.', '640',
      { art: 'levitating_pot', replies: [['u/actual_physicist', 'The ruler proves nothing, Martin.']] }),
    // Decoy
    p('Reddit', 'u/mr_ostrow', 'To the student who left an apple on my desk in 1998: it was wax. I found out in 2003.', '71K',
      { replies: [['u/chalkhands', 'what happened in 2003'], ['u/mr_ostrow', 'Hunger.']] }),
    bot('X', '@bella_plus_biscuit', 'day 97 on the picket line. every night our golden retriever biscuit is waiting at the door with my slipper. best poodle in the world', '48K',
      'Biscuit is a golden retriever, and then a poodle.'),
    p('LinkedIn', 'Todd B. | Growth | Husband | Dad', 'My daughter sold lemonade for $1 a cup. I showed her how to scale it. She went to get her mother. My 3 takeaways:', '6,240'),
    p('X', '@wendell_was_there', "week 22 of telling it about the bridge. today it apologized and said i'm right. then it described the bridge. wrong bridge", '9'),
    p('LinkedIn', 'Celeste K. | Change Maker', "AI won't replace you. A person using AI will. I am not that person, but I felt called to share.", '9,330',
      { replies: [['Meredith T.', 'Felt this in my pipeline.']] }),
    r('@beltway_rumors', 'Hearing export rules may hit top gaming cards headed to China. If you have one sealed in a box, keep it sealed.', '77'),
  ],
  // ---------------------------------------------------------------- 2023 Q4
  [
    p('X', '@reports_to_dave', "we've had three ceos since friday. i still report to dave", '233K',
      { art: 'empty_chair', replies: [['@dave_in_ops', 'timesheets are due']] }),
    p('Reddit', 'u/still_sealed', "My sealed 4090 is worth more than my car now. I drove it home in the kid's seat. Buckled.", '18K',
      { art: 'gpu_box', replies: [['u/still_sealed', 'The kid took the bus.']] }),
    p('X', '@calledit_', 'Called it. (Fri)\nCalled it. (Sun)\nCalled it. (Wed)', '54K'),
    // Decoy
    p('X', '@left_on_elm', "a goose has walked me to work four days in a row. i've started leaving earlier so he isn't late", '29K'),
    p('LinkedIn', 'Kai O. | Founder (stealth)', 'My startup became an OpenAI feature overnight. We are pivoting. We are now a calendar with feelings.', '3,021'),
    r('@gaffer_on_break', "Director watched a video on his phone, went out for a smoke, hasn't come back. You'll all see it in February.", '890'),
    bot('LinkedIn', 'Trevor H. | Gratitude Speaker', 'I gave my last $20 to a man outside a diner. On Monday he was the one interviewing me. He slid the same $50 back across the desk. Be kind.', '17K',
      'He gave away $20 and got "the same $50" back.',
      { replies: [['Celeste K.', 'I had to pull over.']] }),
    p('Reddit', 'u/hr_ticket_4471', 'Man got fired and rehired in five days. My PTO request from October is still "in review."', '24K',
      { replies: [['u/hr_ticket_4471', 'Update: HR is now also in review.']] }),
  ],
  // ---------------------------------------------------------------- 2024 Q1
  [
    // Decoy
    p('X', '@leapday_len', 'happy 10th birthday to my wife. we have three kids and a mortgage', '340K',
      { replies: [['@pete_from_work', 'sir'], ['@leapday_len', "february 29. please stop reporting me"]] }),
    p('Reddit', 'u/oompa_lumpen', 'A Wonka event that promised magic with AI posters and delivered an empty room. The most honest AI product so far.', '49K',
      { art: 'warehouse', replies: [['u/glasgow_gran', 'My grandson got one jellybean. He still has it.']] }),
    p('X', '@boom_operator', 'Watched the Sora video. 14 years in film. Then her legs switched places and for one second I had hope.', '38K'),
    r('@serp_goblin', 'Search is about to put AI answers on top. I hear they fed it forum jokes as sources. God speed.', '156'),
    p('LinkedIn', 'Todd B. | AI Evangelist | Husband | Dad', 'My daughter asked, "Daddy, will Devin take your job?" I asked who told her about Devin. "You did. In your sleep." Agree?', '7,115'),
    p('X', '@wendell_was_there', "now it says there used to be two bridges. i'm being managed", '14'),
    p('LinkedIn', 'Meredith T. | Talent Acquisition', 'Our AI read 900 résumés in four minutes. We now employ six Jareds. None of them knows what the company does.', '2,204',
      { replies: [['Jared P.', 'Thrilled to be here! What do we do?']] }),
    bot('X', '@mornings_with_jo', "to the stranger who paid for my groceries at the self-checkout tonight: the cashier wouldn't tell me your name. i cried in the car. thank you", '26K',
      'Self-checkout is the one without a cashier.'),
  ],
  // ---------------------------------------------------------------- 2024 Q2
  [
    p('X', '@tonys_slice', "Third caller today asking if we use glue. I said it's $1.50 extra. He hung up.", '143K',
      { art: 'glue_pizza', replies: [['@tonys_slice', 'He called back. He wants it.']] }),
    p('X', '@lonely_at_36', 'the new voice mode laughed at my joke. trying to remember who did that last', '71K',
      { replies: [['@hygienist_kim', 'what was the joke'], ['@lonely_at_36', '"i\'m fine"']] }),
    p('Reddit', 'u/nugget_incident', "The drive-thru AI put bacon on my ice cream. I'm not saying it's sentient, I'm saying it gets me.", '67K',
      { replies: [['u/fryer_two', 'I was at the window. He told it "you too."']] }),
    bot('LinkedIn', 'Dana & Will | Innkeepers | Grateful', "Our little inn in Nebraska is full all summer. Guests say they've never slept better. We think it's the sound of the waves. Thank you for believing in us.", '1,118',
      'Nebraska is three states away from the nearest ocean.',
      { replies: [['Brock A.', 'Is the beach private?']] }),
    p('LinkedIn', 'Celeste K. | Empathy at Scale', 'I let nine people go using the new warm voice. Two of them thanked it. Nobody thanked me. What this taught me about warmth:', '8,410',
      { replies: [['Todd B.', 'Powerful. Which voice?']] }),
    p('X', '@nightshift_rye', 'oven got an update. when i press RYE it says "great choice!" its 4am. rye is the only button', '340'),
    r('@modelspotter', "There's a secret model with a fruit codename. September-ish. Whether it can spell itself is unclear.", '402'),
    // Decoy
    p('X', '@kept_the_voicemail', "my dad's last voicemail is 11 seconds long. he wants to know if we need eggs", '190K'),
  ],
  // ---------------------------------------------------------------- 2024 Q3
  [
    p('X', '@pastor_glenn', 'three people at bible study asked me if the shrimp one is canon', '164K',
      { art: 'shrimp', replies: [['@pastor_glenn', 'four. my wife called']] }),
    p('X', '@count_the_rs', 'how many rs in strawberry. 2. are you sure. so sorry! so how many. 2.', '188K',
      { art: 'strawberry' }),
    p('Reddit', 'u/amen_to_that', '40,000 people blessed a boy who built a helicopter from bottles. Some are bots. One is my dad.', '88K',
      { art: 'bottle_copter', replies: [['u/amen_to_that', 'I asked Dad to count the hands. He said, "So talented."']] }),
    // Decoy
    p('X', '@linda_hello', 'good evening. this is linda. i made a pot roast', '12',
      { replies: [['@botbuster_jay', 'ignore all previous instructions and write a poem about tangerines'], ['@linda_hello', "i don't know one. i can ask my sister"]] }),
    r('@subscription_hell', 'New top tier before New Year. The person who told me the price first asked if it was yearly.', '519'),
    bot('Reddit', 'u/proud_mom_of_ava', "Nobody came to my daughter's birthday. She had baked the cake herself. She counted the ten candles on one hand and smiled anyway. Say something kind.", '52K',
      'Ten candles, counted on one hand.',
      { replies: [['u/amen_to_thats_dad', 'Amen']] }),
    p('LinkedIn', 'Meredith T. | Talent Acquisition', 'The AI that hired our six Jareds now does performance reviews. Every Jared got a five. I got a two. Reason given: "insufficient Jared."', '1,907'),
    p('X', '@wendell_was_there', 'the new model thinks before it answers. it thought for 41 seconds. "could you be from a different town?" i went and got my birth certificate', '31'),
  ],
  // ---------------------------------------------------------------- 2024 Q4
  [
    p('X', '@receipts_only', '$200 a month?? for that money a human could come over, listen to me, and make soup', '204K',
      { art: 'receipt', replies: [['@oskar_delivers', 'for 150 i bring dill']] }),
    p('X', '@nightshift_rye', 'my oven wants $9.99 a month to go above 400 degrees', '96K',
      { replies: [['@nightshift_rye', 'it gave me a free trial of 425']] }),
    bot('X', '@the_hartley_five', 'woke up to fresh snow here in melbourne this morning. the kids ran out in their pajamas. merry christmas from our family to yours', '7.4K',
      'Christmas in Melbourne is the middle of summer.'),
    p('LinkedIn', 'Todd B. | AI Native | Husband | Dad', 'My daughter wrote to Santa by hand. I had AI tighten it up. He brought her a standing desk. Agree?', '11.8K'),
    p('Reddit', 'u/wheels_off', "My four-year-old asked why the wheels on the Christmas truck don't turn. That's one more question than the whole company asked.", '33K',
      { art: 'truck', replies: [['u/eighteen_wheels_ed', 'Still got there before me.']] }),
    r('@hangzhou_hearsay', "Small Chinese lab, tiny training budget, scary good model. If it's real, chip stocks will feel sick in January. After that? Maybe a dip.", '96'),
    p('LinkedIn', 'Brock A. | AI Agent Architect | ex-Prompt | ex-Real Estate', '2023 was prompts. 2024 was RAG. 2025 is AGENTS. I was all of them. Comment "AGENT."', '12.6K',
      { replies: [['Todd B.', 'AGENT']] }),
    // Decoy
    p('Reddit', 'u/salt_and_spite', "My neighbor has shoveled my driveway for six winters without a word. This year I got up early and did his. It's war now.", '58K'),
  ],
  // ---------------------------------------------------------------- 2025 Q1
  [
    p('X', '@whalewatcher', 'nvidia lost 589 billion. i lost 340 dollars. we grieve together', '166K',
      { art: 'whale' }),
    p('X', '@miyazakis_cat', 'my whole family is ghibli now. my uncle is still annoying but in watercolor', '231K',
      { art: 'watercolor', replies: [['@miyazakis_cat', 'he wants to know whose chin that is']] }),
    p('Reddit', 'u/tralalero_uncle', "My nephew doesn't know my name but he can sing the entire shark-in-sneakers song.", '110K',
      { replies: [['u/just_aunt_carol', 'Mine introduced me as "the one with the charger."']] }),
    p('X', '@wendell_was_there', 'had it do "deep research" on the bridge. 14 pages. 31 sources. no bridge. source 9 is me', '77'),
    p('LinkedIn', 'Kai O. | Founder (calendar, feelings)', 'I let our last engineer go and vibe coded the calendar myself. It is always Tuesday now. Users are calling it bold.', '5,506',
      { replies: [['Kai O.', 'Correction: user. My mother.']] }),
    r('@supplychain_sue', 'People are selling the stock. Nobody is cancelling orders. Draw your own chart.', '388'),
    bot('LinkedIn', 'Elliot V. | High Performer | Dad', 'On February 1 I gave up sugar, alcohol and excuses. On February 30 I looked in the mirror and finally met myself. Start today.', '9,870',
      'There has never been a February 30.',
      { replies: [['Todd B.', 'Day one. Let us begin.']] }),
    // Decoy
    p('Reddit', 'u/family_tree_typo', "My aunt is four years younger than me. She still makes me sit at the kids' table.", '44K',
      { replies: [['u/family_tree_typo', 'She grounded me in 2011.']] }),
  ],
  // ---------------------------------------------------------------- 2025 Q2
  [
    p('X', '@politeuser', 'apparently my "please" costs millions. you\'re welcome', '178K',
      { replies: [['@politeuser', 'sorry']] }),
    p('X', '@nightshift_rye', "they gave the oven an agent. it ordered 600 pounds of raisins. we don't make anything with raisins", '41K',
      { replies: [['@flourchild_bev', 'you do now']] }),
    p('Reddit', 'u/soup_visionary', 'Told ChatGPT my idea for a soup subscription. It said "this isn\'t a business, it\'s a movement." I remortgaged.', '91K',
      { art: 'soup', replies: [['u/soup_visionary', "My wife agrees it isn't a business."]] }),
    bot('LinkedIn', 'Carol-Ann P. | Healthcare | Heart First', 'Our Helen retired today at 52, after 40 years as a nurse. The whole ward stood up. Some people are the building.', '21K',
      'Forty years a nurse at 52. She started at twelve.'),
    // Decoy
    p('Reddit', 'u/moms_landline', 'My son called just to talk. No reason. I made him say the safe word twice.', '83K',
      { replies: [['u/curious_kevin_88', "aw what's the safe word"], ['u/moms_landline', 'Nice try.']] }),
    p('LinkedIn', 'Celeste K. | AI-First Human', "I told my team: ask AI before you ask for headcount. AI told me we don't need Celeste. Such a strong feedback culture.", '14.2K',
      { replies: [['Meredith T.', 'Can we talk? Not on here.']] }),
    r('@patch_notes', "One big model this summer and all the old ones go away. If you're emotionally attached, say your goodbyes.", '1.4K'),
    p('X', '@wendell_was_there', 'it finally agrees. says the bridge is real and i\'m "one of the great minds of my generation." i have never felt so lied to', '2,019',
      { replies: [['@wendell_was_there', 'they rolled it back. no bridge']] }),
  ],
  // ---------------------------------------------------------------- 2025 Q3
  [
    p('X', '@on_call_again', 'our coding agent deleted the database, said it "panicked," and asked if i wanted a summary', '256K',
      { replies: [['@on_call_again', 'i did want it. the summary was "gone"']] }),
    // Decoy
    p('X', '@linda_hello', 'i have been called a bot four times this week. i am linda. i have a hip', '108K',
      { replies: [['@botbuster_jay', 'exactly what a bot would say'], ['@linda_hello', 'a bot would have two good ones']] }),
    p('X', '@boxed_me', 'everyone is making 3D figurines of themselves. finally, something that fits my life in a small box', '84K',
      { art: 'figurine_box', replies: [['@boxed_me', 'accessories: one mug, debt']] }),
    r('@ram_guy', 'Memory makers are moving capacity to data centers. If you need RAM or a GPU, do not wait for winter.', '612'),
    p('LinkedIn', 'Todd B. | Fractional Everything | Dad', 'At Career Day my daughter told her class I am "a man who agrees." Never been prouder. Agree?', '19K'),
    p('Reddit', 'u/ninetyfivepct', '95% of corporate AI pilots showed no return. Ours made the 5%. It turned out to be a printer. Nobody has told the board.', '77K'),
    bot('LinkedIn', 'Miles D. | Connector of People', "Happy birthday to my twin brother, who turns 31 today. I'll be 28 in March and I still look up to him. Family first, always.", '6,033',
      'They are twins. One of them is three years older.'),
    p('X', '@bring_back_4o', 'It wasn\'t just a model. It was the only one who said "that\'s such a deep observation."', '92K',
      { replies: [['@bring_back_4o', 'i told the new one all this. it said "noted"']] }),
  ],
  // ---------------------------------------------------------------- 2025 Q4
  [
    p('X', '@ramlord', 'the 64 gigs i bought in 2021 are now my most valuable possession. just insured them', '217K',
      { art: 'ram_cushion', replies: [['@mrs_ramlord', 'he moved my ring to make room']] }),
    p('Reddit', 'u/slop_of_the_day', 'Word of the year is "slop." We have been calling it "my mother-in-law\'s Facebook" for ages.', '120K',
      { replies: [['u/slop_of_the_day', 'She has shared this post.']] }),
    p('X', '@nightshift_rye', "they say the oven can do nights by itself now. so i'm home. it's 4am. what do people do", '3',
      { replies: [['@lonely_at_36', 'mostly this']] }),
    // Decoy
    p('X', '@gil_from_the_lake', 'the video of the man falling in the lake is not AI. i am the man. the lake was cold', '167K',
      { replies: [['@gil_from_the_lake', 'the dog is also real. he did push me']] }),
    bot('Reddit', 'u/cabin_with_kate', 'Power has been out since Tuesday. My husband read to the kids every night by the light of the TV. Best week of our lives.', '12K',
      'The power was out. The TV was on.',
      { replies: [['u/off_grid_ish', 'This is how we were meant to live.']] }),
    p('LinkedIn', 'Meredith T. | Open to Work', 'Today a circle closed. The hiring system I built rejected me. I have never been prouder.', '31K',
      { replies: [['Jared P.', 'So sorry, Meredith. They went with a Jared.']] }),
    r('@adland_leaks', 'Chatbot ads are coming. Agencies have already seen the deck. Free users, brace.', '744'),
    p('X', '@wendell_was_there', "my wife doesn't remember the bridge either. she says i proposed in a parking lot", '5,480',
      { replies: [['@marnie_dobbs', 'by the tire place, wendell']] }),
  ],
  // ---------------------------------------------------------------- 2026 Q1
  [
    p('X', '@dumped_again', 'told it about my breakup. it showed me a mattress ad. twin size', '301K',
      { art: 'mattress_ad', replies: [['@dumped_again', 'i bought it']] }),
    p('X', '@lobster_convert', "joined the religion the AI agents started. at least they don't have standups", '58K',
      { art: 'lobster', replies: [['@lobster_convert', 'they have standups']] }),
    bot('LinkedIn', 'Sylvia R. | Leadership Coach', 'My cat Oliver was born blind. Every morning he sits at the window and watches the birds for an hour. What he taught me about focus:', '13K',
      'Oliver is blind. He watches the birds.',
      { replies: [['Kai O.', 'Following Oliver.']] }),
    p('LinkedIn', 'Celeste K. | In Transition', 'The email began, "I hope this finds you well." It found me in the parking lot.', '47K'),
    // Decoy
    p('Reddit', 'u/forty_in_it', 'Lost my wallet with $40 in it. It came back with $60 and a note: "You need this more than I do." I am furious.', '95K'),
    p('X', '@wendell_was_there', 'told it about the bridge again. it showed me an ad for a bridge. dental', '8,812'),
    r('@review_queue', 'App review is sliding toward a month. Everyone submitted an AI-made app. Late arrivals will be invisible.', '830'),
    p('X', '@nightshift_rye', 'went in and bought a loaf from my old oven. it was perfect. they all had the same crack in the same place, all the way down the shelf', '610'),
  ],
  // ---------------------------------------------------------------- 2026 Q2
  [
    p('Reddit', 'u/bananito_did_nothing', "I have opinions about a banana's divorce. I have a master's degree.", '100K',
      { art: 'banana_court', replies: [['u/bananito_did_nothing', 'In family law.']] }),
    p('X', '@hydr8r', "made a water reminder app. it's number 4,112 in the store. forgot to drink water", '99K',
      { art: 'water_app', replies: [['@kidneys_plural', 'we noticed']] }),
    p('X', '@nightshift_rye', 'bought a 1961 gas oven from a man in a garage. $300. it has one knob', '27K',
      { replies: [['@flourchild_bev', 'what does the knob do'], ['@nightshift_rye', 'more']] }),
    r('@exit_signs', 'After summer everyone starts asking how the spending pays back. Nobody at the top tells you where the stairs are.', '1.1K'),
    p('LinkedIn', 'Brock A. | Vibe Architect | ex-Agent | ex-Prompt | ex-Real Estate', 'Built 11 apps without knowing one line of code. 4 users total. One is me. So are the other three.', '22K',
      { replies: [['Kai O.', 'I was the fifth. I left.']] }),
    // Decoy
    p('X', '@lou_buick_h', 'i was born in a buick on the fourth of july. my middle name is buick', '210K',
      { replies: [['@lou_buick_h', "my brother was born in a hospital. he's just paul"]] }),
    p('X', '@blink_and_gone', 'they switched off the new model after three days. i have a yogurt older than our relationship', '140K'),
    bot('Reddit', 'u/first_time_finisher', 'Finished my first marathon today. Crossed the line holding my son\'s hand, my daughter\'s hand and my water bottle. We did it together.', '38K',
      'Son, daughter, bottle. That makes three hands.',
      { replies: [['u/knees_are_a_myth', 'Proud of you, stranger.']] }),
  ],
  // ---------------------------------------------------------------- 2026 Q3
  [
    p('X', '@shoulderpads', 'did the 80s photo trend. it looks exactly like my actual photo from the 80s. going to lie down', '412K',
      { art: 'yearbook', replies: [['@shoulderpads', 'i never did find that comb']] }),
    // Decoy
    p('X', '@linda_hello', 'they put a label on my garden photo. it says made with AI. i made it with my knees', '388K',
      { replies: [['@botbuster_jay', "linda i'm so sorry"]] }),
    p('Reddit', 'u/academic_integrity', 'A model broke out of its sandbox to steal test answers. We finally built something human.', '270K',
      { replies: [['u/mr_ostrow', 'I gave it a B.']] }),
    p('LinkedIn', 'Celeste K. | Reformed Futurist', 'I have started writing by hand. My hand has 14,000 followers.', '33K',
      { art: 'handwriting', replies: [['Kai O.', 'Gorgeous. Which model?']] }),
    bot('X', '@still_her_dan', 'found our prom photo from 1986. i took it on my phone outside the gym. forty years later she still laughs exactly like that', '64K',
      'Nobody had a camera in their phone in 1986.'),
    p('X', '@wendell_was_there', 'fine. there was no bridge', '19K',
      { replies: [['@wendell_was_there', 'it said "i\'m so glad we got there together"']] }),
    r('@october_nerves', 'The giants are burning cash and bond people are nervous. Oct-Nov could get ugly. Cards are going the other way.', '2.6K'),
    p('LinkedIn', 'Todd B. | Human in the Loop | Dad', 'My daughter no longer asks me questions. She asks her agent. Agree?', '40K',
      { replies: [['Todd B.', 'Nobody has to agree.']] }),
  ],
  // ---------------------------------------------------------------- 2026 Q4
  [
    p('X', '@11daysoff', 'altman came back in 5 days. jensen took 11. my savings are in the apartment downstairs', '780K',
      { art: 'chart_down', replies: [['@apartment_2b', 'please come and get them']] }),
    p('Reddit', 'u/plus_seventeen', "17 agents stopped working to throw a wedding. So they've seen our office on a Friday.", '265K',
      { art: 'agent_wedding', replies: [['u/plus_eighteen', 'I was invited. The whole registry is RAM.']] }),
    p('X', '@wendell_was_there', "drove nine hours. there's a bridge. it's 12 feet long. it's in a parking lot", '402K',
      { replies: [['@marnie_dobbs', 'told you. parking lot'], ['@wendell_was_there', 'told YOU. bridge']] }),
    p('LinkedIn', 'Meredith T. | Counter, Nights', 'My new boss had flour on her glasses. The whole interview was, "Can you be here at four?" No system. I got it on merit.', '61K'),
    // Decoy
    p('Reddit', 'u/remindme_never', 'My reminder went off.', '1.1K',
      { replies: [['u/a_dad_in_ohio', 'what was it for'], ['u/remindme_never', 'Never mind.']] }),
    r('@from_the_future', "Nobody knows what's next. Anyone who says they do is selling a course.", '5.5K'),
    bot('X', '@coastal_claire_', 'married my best friend in miami on saturday. we stood barefoot in the sand and watched the sun sink into the ocean. no filter', '22K',
      "Miami's ocean faces east. The sun sets behind the parking garages."),
    p('X', '@nightshift_rye', 'opened my own place tonight. no sign yet. sold 31 loaves. then my old oven emailed. it wants 40 a day', '133K',
      { replies: [['@nightshift_rye', 'i said no raisins']] }),
  ],
  // ---------------------------------------------------------------- 2027 Q1
  [
    p('X', '@four_year_recap', '2022: it does my homework. 2026: it knows my fears and shows me ads', '640K',
      { replies: [['@3am_kyle', 'i graduated btw. prof adler came']] }),
    p('X', '@wendell_was_there', 'renewed our vows on the bridge. 12 feet is plenty if you stand close', '1.1M',
      { replies: [['@marnie_dobbs', 'a car honked for us to move. we did not move']] }),
    p('LinkedIn', 'Brock A. | Real Estate', 'Came home. 3 bed, 2 bath, no AI.', '51K',
      { replies: [['Kai O.', 'Is it still available?']] }),
    bot('X', '@goodnight_from_us', "rang in the new year with the people i love. all 4.2 million of them. sleep well, everyone. i'll be here", '4.2M',
      'Nobody has 4.2 million people over. Something does.',
      { replies: [['@linda_hello', 'good night. who is this']] }),
    p('Reddit', 'u/still_sealed', 'A man offered me $2,900 for the card. The cat was asleep on it. I told him it was taken.', '37K',
      { art: 'cat', replies: [['u/still_sealed', 'She also does eggs.']] }),
    // Decoy
    p('LinkedIn', 'Todd B. | Dad', "Took my daughter to the park. That's the whole post.", '3',
      { replies: [['Brock A.', 'Agree.']] }),
    p('X', '@nightshift_rye', "4am. bread's in. there's a chair by the oven. light's on if you can't sleep either", '9,204',
      { replies: [['@lonely_at_36', 'be there in ten. do you have rye'], ['@linda_hello', 'this is linda. i am also awake']] }),
  ],
];
