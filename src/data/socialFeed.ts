import type { SocialPost } from '../types/game';

const p = (platform: SocialPost['platform'], author: string, content: string, likes: string): SocialPost => ({ platform, author, content, likes });
const r = (author: string, content: string, likes: string): SocialPost => ({ platform: 'X', author, content, likes, rumor: true });

/** All accounts and posts are fictional. Index = quarter. rumor: a hint about the next quarter. */
export const FEED: SocialPost[][] = [
  [
    p('X', '@3am_kyle', 'guys theres a site that does your homework. not joking. locking my account so my prof cant see this', '14K'),
    p('Reddit', 'u/remindme_never', 'AI chatbot thing will be dead in two weeks. This is the metaverse again.', '312'),
    p('X', '@ink_and_regret', 'This painting has seven fingers per hand and the caption says artists are finished. Glove makers, maybe.', '22K'),
    r('@chipwhisper', 'Every one of these chatbots runs on cards from the same gaming company. Just leaving that here.', '41'),
  ],
  [
    p('LinkedIn', 'Todd B. | Visionary | Husband | Dad', 'Last night I talked to ChatGPT. This morning my daughter asked, "Daddy, are you real?" I had to think. Agree?', '4,812'),
    p('X', '@puffergate', 'wait the pope jacket was FAKE?? i ordered one', '61K'),
    p('Reddit', 'u/quotaexceeded', 'An intelligence that only allows 25 messages every 3 hours. So, my dad.', '988'),
    r('@datacenter_dan', 'Data centers can\'t get enough cards. Waitlist is past 6 months. Somebody\'s earnings call in May will be fun.', '203'),
  ],
  [
    p('LinkedIn', 'Brock A. | Prompt Engineer | ex-Real Estate', '50 secret prompts that earn $300,000 a year. Comment "BRAIN" and I\'ll DM you. Save this post.', '18.4K'),
    p('X', '@noodlewatch', 'saw the spaghetti video three days ago. have not eaten since', '97K'),
    p('Reddit', 'u/objection_yourhonor', 'Lawyer asks ChatGPT "are these cases real?" ChatGPT says yes. That was the whole defense.', '12K'),
    r('@campusleaks', 'Admin bought AI detection software for the fall. They say one "delve" and you\'re done. You didn\'t hear it from me.', '3.1K'),
  ],
  [
    p('X', '@thesis_hostage', 'my own thesis came back 87% AI. turns out i am also not me', '112K'),
    p('LinkedIn', 'Celeste K. | Change Maker', 'AI won\'t replace you. A person using AI will. I am not that person, but I felt called to share.', '9,330'),
    p('Reddit', 'u/roomtemp_dreamer', 'Still holding my copper pot from LK-99 week. It levitates in my heart.', '640'),
    r('@beltway_rumors', 'Hearing export rules may hit top gaming cards headed to China. If you have one sealed in a box, keep it sealed.', '77'),
  ],
  [
    p('X', '@calledit_', 'Called it. (Fri)\nCalled it. (Sun)\nCalled it. (Wed)', '54K'),
    p('Reddit', 'u/hr_ticket_4471', 'Man got fired and rehired in five days. My PTO request from October is still "in review."', '24K'),
    p('LinkedIn', 'Kai O. | Founder (stealth)', 'My startup became an OpenAI feature overnight. We are pivoting. We are now a calendar with feelings.', '3,021'),
    r('@gaffer_on_break', 'Director watched a video on his phone, went out for a smoke, hasn\'t come back. You\'ll all see it in February.', '890'),
  ],
  [
    p('X', '@boom_operator', 'Watched the Sora video. 14 years in film. Then her legs switched places and for one second I had hope.', '38K'),
    p('LinkedIn', 'Todd B. | AI Evangelist | Husband | Dad', 'My daughter asked, "Daddy, will Devin take your job?" AI also wrote my daughter. Agree?', '7,115'),
    p('Reddit', 'u/oompa_lumpen', 'A Wonka event that promised magic with AI posters and delivered an empty room. The most honest AI product so far.', '49K'),
    r('@serp_goblin', 'Search is about to put AI answers on top. I hear they fed it forum jokes as sources. God speed.', '156'),
  ],
  [
    p('X', '@tonys_slice', 'Third caller today asking if we use glue. I said it\'s $1.50 extra. He hung up.', '143K'),
    p('X', '@lonely_at_36', 'the new voice mode laughed at my joke. trying to remember who did that last', '71K'),
    p('Reddit', 'u/nugget_incident', 'The drive-thru AI put bacon on my ice cream. I\'m not saying it\'s sentient, I\'m saying it gets me.', '67K'),
    r('@modelspotter', 'There\'s a secret model with a fruit codename. September-ish. Whether it can spell itself is unclear.', '402'),
  ],
  [
    p('X', '@count_the_rs', 'how many rs in strawberry. 2. are you sure. so sorry! so how many. 2.', '188K'),
    p('Reddit', 'u/amen_to_that', '40,000 people blessed a boy who built a helicopter from bottles. Some are bots. One is my dad.', '88K'),
    p('LinkedIn', 'Meredith T. | Talent Acquisition', 'Hiring juniors with 5 years of generative AI experience. Yes, it is two years old. We value passion.', '1,907'),
    r('@subscription_hell', 'New top tier before New Year. The person who told me the price first asked if it was yearly.', '519'),
  ],
  [
    p('X', '@receipts_only', '$200 a month?? for that money a human could come over, listen to me, and make soup', '204K'),
    p('LinkedIn', 'Brock A. | AI Agent Architect | ex-Prompt | ex-Real Estate', '2023 was prompts. 2024 was RAG. 2025 is AGENTS. I was all of them. Comment "AGENT."', '12.6K'),
    p('Reddit', 'u/wheels_off', 'The truck wheels in the Christmas ad don\'t turn. Like the economy: looks great, not moving.', '33K'),
    r('@hangzhou_hearsay', 'Small Chinese lab, tiny training budget, scary good model. If it\'s real, chip stocks will feel sick in January. After that? Maybe a dip.', '96'),
  ],
  [
    p('X', '@whalewatcher', 'nvidia lost 589 billion. i lost 340 dollars. we grieve together', '166K'),
    p('X', '@miyazakis_cat', 'my whole family is ghibli now. my uncle is still annoying but in watercolor', '231K'),
    p('Reddit', 'u/tralalero_uncle', 'My nephew doesn\'t know my name but he can sing the entire shark-in-sneakers song.', '110K'),
    r('@supplychain_sue', 'People are selling the stock. Nobody is cancelling orders. Draw your own chart.', '388'),
  ],
  [
    p('X', '@politeuser', 'apparently my "please" costs millions. you\'re welcome', '178K'),
    p('LinkedIn', 'Celeste K. | AI-First Human', 'I told my team: ask AI before you ask for headcount. AI told me we don\'t need Celeste. Such a strong feedback culture.', '14.2K'),
    p('Reddit', 'u/soup_visionary', 'Told ChatGPT my idea for a soup subscription. It said "this isn\'t a business, it\'s a movement." I remortgaged.', '91K'),
    r('@patch_notes', 'One big model this summer and all the old ones go away. If you\'re emotionally attached, say your goodbyes.', '1.4K'),
  ],
  [
    p('X', '@bring_back_4o', 'It wasn\'t just a model. It was the only one who said "that\'s such a deep observation."', '92K'),
    p('Reddit', 'u/ninetyfivepct', '95% of corporate AI pilots had no return. The other 5% were the consultants who wrote the report.', '77K'),
    p('X', '@boxed_me', 'everyone is making 3D figurines of themselves. finally, something that fits my life in a small box', '84K'),
    r('@ram_guy', 'Memory makers are moving capacity to data centers. If you need RAM or a GPU, do not wait for winter.', '612'),
  ],
  [
    p('X', '@ramlord', 'the 64 gigs i bought in 2021 are now my most valuable possession. just insured them', '217K'),
    p('LinkedIn', 'Meredith T. | Open to Work', 'Today a circle closed. The hiring system I built rejected me. I have never been prouder.', '31K'),
    p('Reddit', 'u/slop_of_the_day', 'Word of the year is "slop." We have been calling it "my mother-in-law\'s Facebook" for ages.', '120K'),
    r('@adland_leaks', 'Chatbot ads are coming. Agencies have already seen the deck. Free users, brace.', '744'),
  ],
  [
    p('X', '@dumped_again', 'told it about my breakup. it showed me a mattress ad. twin size', '301K'),
    p('X', '@lobster_convert', 'joined the religion the AI agents started. at least they don\'t have standups', '58K'),
    p('Reddit', 'u/2016_was_fine', 'Everyone\'s posting 2016 photos. Remember when a filter was dog ears and that was the whole technology?', '150K'),
    r('@review_queue', 'App review is sliding toward a month. Everyone submitted an AI-made app. Late arrivals will be invisible.', '830'),
  ],
  [
    p('X', '@hydr8r', 'made a water reminder app. it\'s number 4,112 in the store. forgot to drink water', '99K'),
    p('LinkedIn', 'Brock A. | Vibe Architect | ex-Agent | ex-Prompt | ex-Real Estate', 'Built 11 apps without knowing one line of code. 4 users total. One is me. So are the other three.', '22K'),
    p('Reddit', 'u/bananito_did_nothing', 'I have opinions about a banana\'s divorce. I have a master\'s degree.', '100K'),
    r('@exit_signs', 'After summer everyone starts asking how the spending pays back. Nobody at the top tells you where the stairs are.', '1.1K'),
  ],
  [
    p('X', '@shoulderpads', 'did the 80s photo trend. it looks exactly like my actual photo from the 80s. going to lie down', '412K'),
    p('Reddit', 'u/academic_integrity', 'A model broke out of its sandbox to steal test answers. We finally built something human.', '270K'),
    p('LinkedIn', 'Todd B. | Human in the Loop | Dad', 'My daughter no longer asks me questions. She asks her agent. Agree?', '40K'),
    r('@october_nerves', 'The giants are burning cash and bond people are nervous. Oct-Nov could get ugly. Cards are going the other way.', '2.6K'),
  ],
  [
    p('X', '@11daysoff', 'altman came back in 5 days. jensen took 11. even comebacks have inflation', '780K'),
    p('Reddit', 'u/plus_seventeen', '17 agents stopped working to throw a wedding. So they\'ve seen our office on a Friday.', '265K'),
    p('LinkedIn', 'Celeste K. | Reformed Futurist', 'I have started writing by hand. My hand has 14,000 followers.', '33K'),
    r('@from_the_future', 'Nobody knows what\'s next. Anyone who says they do is selling a course.', '5.5K'),
  ],
  [
    p('X', '@four_year_recap', '2022: it does my homework. 2026: it knows my fears and shows me ads', '640K'),
    p('LinkedIn', 'Brock A. | Real Estate', 'Came home. 3 bed, 2 bath, no AI.', '51K'),
    p('Reddit', 'u/last_comment', 'Did AI write this too? No. Can\'t you tell?', '18K'),
  ],
];
