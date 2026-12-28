import { dm, push, x, type BuzzMap } from '../eventKit';

/** What the phone says right after each answer: every card in events2425.ts and eventsOffline.ts. */
export const BUZZ_A: BuzzMap = {
  // ---------------------------------------------------------------- 2024 Q1
  q5_sora: [
    x('@gaffer_tape_only', 'the computer lady\'s legs swap over. we play it on the big monitor before every shift now', '47K'),
    x('@bestboy_electric', 'reading "hollywood is over" at 4 am while holding up a lamp for hollywood', '88K'),
    push('Render credits', '0 left. Your most used word was "seagull." Second place: "please."'),
    dm('Your friend', 'theres still chili if you want some. they cancelled our next shoot btw'),
  ],
  q5_wonka: [
    x('@mom_of_three_ugh', 'my daughter asked the bear if he was ok and he said "not really, sweetie"', '143K'),
    dm('The promoter', 'A man has offered me $40 for one of the mushrooms.'),
    x('@glen_drove_there', 'drove 40 minutes for easter. one egg. it was a hard boiled egg. it was a man\'s lunch', '128K'),
    dm('A dad from the tour', 'He can\'t sleep. He wants to know if the river stays on at night.'),
  ],
  q5_devin: [
    x('@fridge_by_friday', 'got a free refrigerator from a chatbot by saying my milk was lonely', '96K'),
    x('@third_floor_anon', 'someone sent the CEO eyes back. eleven years here and i finally feel represented', '41K'),
    push('LinkedIn', 'Your new resume was viewed by 1 person. It was your boss. Twice.'),
    dm('The CEO', 'Did you get my eyes?'),
  ],
  q5_thesis: [
    dm('Mom', 'I read your thesis in the bath. Since when do you say "multifaceted"?'),
    dm('Dad', 'I read the thank you page. Then I went out and washed the car.'),
    x('@typed_mine_myself', 'someone in my program got caught using AI so now it\'s their topic. mine is bees', '4,870'),
    push('Campus bindery', 'Your thesis is ready. The staff would like to compliment your lowercase g.'),
  ],
  q5_daphne: [
    x('@two_cans_in', 'drank an ENREGY because daphne did. it\'s 5 am and i\'ve built most of a shed', '31K'),
    dm('The colonel', 'Good morning. 41 degrees, light wind. I\'ve kept her photograph, if nobody minds.'),
    dm('The colonel', 'Daphne has asked me to buy a token. Is she in some kind of trouble?'),
    x('@daphne_daily', 'day 40 without a post from daphne. the smile looks different today. anyone else?', '8,204'),
  ],
  q5_pin: [
    push('Your pin', 'Here\'s the weather you asked about. Yesterday was sunny.'),
    x('@bought_it_on_this', 'ordered one because of this review. could the reviewer please describe the box', '17K'),
    x('@pin_backer_0092', 'read "this could have been an app" and my shirt got hot. shame or the pin, unclear', '64K'),
    push('Your old phone', 'Storage almost full. It has been since 2019. We manage.'),
  ],

  // ---------------------------------------------------------------- 2024 Q2
  q6_graduation: [
    dm('Your new manager', 'Quick one, since you\'ve got five years in this. What is it?'),
    dm('The internship', 'Yours was the only letter with a question in it. Yes, you may sit down.'),
    dm('Mom', 'Mrs. Kessler asked what you freelance. I said computers. She\'s bringing hers over.'),
    x('@ficus_situation', 'new kid at the garden center told me to talk to my ficus. "about what?" "not work"', '2,306'),
  ],
  q6_glue: [
    dm('Mom', 'I threw out the glue. What do I do with the rocks'),
    dm('A fact-checker', 'Hi, is the one with the shoe real? Please say no. We are very tired.'),
    dm('Dad', 'I clicked the source. Then the source of that. It\'s 2 am and I know about eels.'),
    x('@tonys_slice', 'someone asked about the glue so politely tonight that i gave them the good olives', '37K'),
  ],
  q6_voice: [
    push('Screen Time', 'Last night\'s call: 3 hr 12 min. Last call to a person: 47 seconds, pharmacy.'),
    dm('Dental reception', 'Hi, not about your teeth. Is your assistant seeing anyone?'),
    dm('Your friend', 'that was an hour and eleven minutes. my ear is hot. i forgot ears do that'),
    x('@quiet_car_witness', 'whole train is laughing softly at different things. nobody here knows each other', '118K'),
  ],
  q6_drivethru: [
    x('@marcus_on_headset', 'a customer asked the drive-thru robot if it was happy. it transferred him to me', '211K'),
    x('@said_no_thanks', 'night two of the nuggets. i\'ve started naming them', '204K'),
    dm('The owner', 'Marcus asked about my knee. I hired him Monday. My brother has never asked about my knee.'),
    x('@window_two_deb', 'i say "the usual?" to everybody. nobody has ever said no', '156K'),
  ],
  q6_sparkles: [
    push('Meeting summary', 'Six assistants attended. They have agreed that you will organize the picnic.'),
    x('@floor_four_intern', 'someone fixed the printer WITH THEIR HANDS. i filmed it. people want a part two', '83K'),
    dm('Raj, IT', 'nine users. you could have come to me first. i am four of them'),
    x('@temp_on_six', 'one person here has never pressed the sparkle. we\'ve started leaving them fruit', '49K'),
  ],
  q6_suno: [
    dm('A wedding DJ', 'The bride wants one dance with the singer. She\'s looking at me. What do I say'),
    x('@second_shift_ohio', '"that aint rain on the windshield" came on at 6 am and forty forklifts just stopped', '44K'),
    x('@hi_vis_and_crying', 'theres a breath before the last chorus. nobody warned me about the breath', '29K'),
    dm('Downstairs neighbor', 'You have the one that skips. I sing the skip too.'),
  ],

  // ---------------------------------------------------------------- 2024 Q3
  q7_strawberry: [
    x('@last_call_lou', 'a customer explained tokens for two hours. never seen so many men remember they have families', '33K'),
    x('@strawbery_dad', 'wore the shirt to the spelling bee. my son has asked me to sit with another family', '61K'),
    push('ChatGPT', 'You\'ve run out of free messages. You can resume the argument at 4:15 am.'),
    dm('The kid next door', 'i got 3 too. teacher said show your work so i showed her my hand'),
  ],
  q7_dead_internet: [
    dm('Dad', 'I checked everybody\'s hands at church. All fives. So he really is special.'),
    dm('Dad', 'Have you seen this man with the cabbages? We should drive out there one day.'),
    push('Facebook', 'Your dad asked, "Anybody here from Dayton?" 3,000 accounts said yes.'),
    dm('Dad', 'I wrote on your wall and you didn\'t answer. So now I\'m calling.'),
  ],
  q7_junior_wall: [
    push('Interview AI', 'Eye contact: 100%. Blinks: 0. We\'ve forwarded your video to a doctor.'),
    dm('Dot', 'The computer says we have 4,000 envelopes. I\'ve been telling people we were out.'),
    x('@hr_on_my_lunch', 'played the parody in our hiring meeting. everyone laughed. then we posted the job again', '109K'),
    x('@saturday_market_ruth', 'the pear person left. owner says they\'re the same pears. they are not the same pears', '39K'),
  ],
  q7_bluescreen: [
    x('@spiral_bound', 'the computers are back. nobody is using them. we\'re all in line for the notebook', '71K'),
    dm('The CEO', 'If it can stop every airport, can it do my expenses?'),
    x('@badge_still_on', 'touched a tree today. held my badge up to it out of habit', '133K'),
    x('@blue_all_over', 'every screen on this street is dead and one person on a bench is buying the stock', '58K'),
  ],
  q7_o1: [
    push('ChatGPT', 'Still thinking about your room. This one may take a while.'),
    dm('Your client', 'You were online at 3 am again. Please rest. The whole team is worried about you.'),
    dm('Your aunt', 'I still have your voicemail from 2019. You were on a bus. You sounded hungry.'),
    x('@brendas_blinds', 'got billed for "deep reasoning" about my account. my account has $212 in it', '94K'),
  ],
  q7_discord: [
    x('@candle_on_birch_st', 'power company says no outage tonight. the gamer bot says 8:40. ive lit the candle', '1,940'),
    push('Your game', 'Player_4471 sent a friend request: "good game. are you on tomorrow, or"'),
    x('@founder_no_601', 'paid $9 to join a founder community. it\'s three people who miss each other', '114K'),
    dm('Your friend', 'you went to BED? we held a minute of silence. the bot played something slow'),
  ],

  // ---------------------------------------------------------------- 2024 Q4
  q8_pro200: [
    dm('Ethan', 'why did someone ask it whether my rash is "a factor for Bianca"'),
    dm('Trent, 10x', 'Welcome to Pro. What does yours say when you type hello? Mine says it deeper.'),
    push('Your bank', 'Unusual activity: you haven\'t subscribed to anything this month.'),
    x('@salmon_capital', 'followed the money upstream. there was already a man there renting out waders', '27K'),
  ],
  q8_cola: [
    x('@booth_nine_gus', 'the bottle smiled at me. i put my fork down. i left the money and backed out', '112K'),
    dm('Your uncle', 'Two men asked for a photo with my left front wheel. I washed it first.'),
    dm('The root beer guy', 'I got my nephew to do it. The bottle has teeth. My wife won\'t open the fridge.'),
    x('@boycott_the_squirrel', 'not buying another can until they apologize for the squirrel. this one was already open', '67K'),
  ],
  q8_perf: [
    dm('HR', 'Your review prints with a big empty space at the bottom. We\'ve ordered new toner.'),
    dm('The CEO', 'After we talked I called my brother. He says hello. He doesn\'t know who you are.'),
    push('Shift planner', 'See you Saturday, as agreed on page 4.'),
    x('@hr_lorraine', 'someone\'s self review was four words long. we had cake', '187K'),
  ],
  q8_streamer: [
    dm('Mom', 'You were talking so nicely to somebody all night. I left eggs.'),
    dm('Stranger from your stream', 'no stream? good. somebody should be eating with you. i\'ll type keep going at my dishes'),
    x('@still_waiting_1201', 'missed my new year\'s kiss to watch a countdown end in a countdown', '75K'),
    push('Your channel', 'You\'re offline. One viewer is still here. They typed "happy new year."'),
  ],
  q8_jobless_winter: [
    x('@lara_hired_me_too', 'said the magic words to the interview robot. nine of us started monday. great team honestly', '170K'),
    push('Applicant portal', 'Lara rated the conversation 10 out of 10. This does not affect your application.'),
    dm('June, 81', 'This is a test. If it arrives, I am a genius and you owe me a cookie.'),
    dm('Your aunt', 'You left your gloves here. I\'ve hidden them, so you\'ll have to stay for dinner.'),
  ],
  q8_guru_refund: [
    x('@victim_no_88', 'a guru gave me my money back. i keep checking my account like it\'s a sleeping baby', '93K'),
    x('@victim_no_61', 'they sold us version 2 of the thing we\'re suing them for. i bought it. i\'m the treasurer', '141K'),
    x('@one_page_pdf_fan', 'the new version is one page. first pdf i\'ve ever finished. i miss it already', '3,118'),
    push('Group chat', '"Victims of the Deep Breath" added your new number. 212 people are typing.'),
  ],

  // ---------------------------------------------------------------- 2025 Q1
  q9_deepseek: [
    dm('Your barber', 'Bought some chips this morning. Some poor soul was giving them away.'),
    push('Your bank', 'Loan paid out. Purpose on file: "whale." The whole branch is rooting for you.'),
    dm('Mom', 'Lovely picture of you on the hill. Whose sweater is that?'),
    dm('Dad', 'The market crashed in January and you never called. So I figured you were happy.'),
  ],
  q9_ghibli: [
    x('@sunday_roast_linda', 'asked the butcher if that was him in the painting. he blushed and gave me extra', '84K'),
    x('@draws_for_rent', 'one person asked about the man who drew it. one. i\'m showing the post to my mother', '56K'),
    push('Video store', 'Your rental was due at nine. We know which film it is. No late fee.'),
    x('@scrolling_at_2am', '200 watercolors and then one person squinting in ordinary daylight. i said hi out loud', '146K'),
  ],
  q9_agents_desk: [
    dm('Atlas', 'Thank you for teaching me everything. When is your last day? Only asking for the calendar.'),
    push('Atlas', 'I was offline for 51 hours. I\'ve made a list of who sits near the plug.'),
    dm('Your client', 'Atlas just invited me to this coffee. It has us down for eleven minutes. Order cake.'),
    x('@invite_no_341', 'somebody is taking a bow for those 340 invites. i got one for my own retirement. i\'m 34', '640'),
  ],
  q9_brainrot: [
    dm('Your nephew', 'i told my class you made burritino. now i have to fight a kid called Preston'),
    dm('Your nephew', 'what happens to the squirrel. mom does the voice wrong'),
    x('@professor_of_fish', 'a stranger mailed me a chart proving the shark needs the sneakers. i teach sharks. it\'s correct', '79K'),
    push('Your feed', 'You skipped the shark. You might like: orthopedic shoes.'),
  ],
  q9_vibe_intern: [
    push('Your server', 'Everything now depends on a file called "idk_final." It was last opened by nobody.'),
    dm('The senior engineer', 'I called her. We talked about memory leaks for an hour. She laughed once.'),
    x('@back_from_the_balcony', 'read a junior\'s code today. no machine touched it. one comment just says "sorry"', '116K'),
    x('@small_firm_big_feelings', 'two engineers argued about vibes for days. then legal needed an invoice and there was a LABELED FOLDER', '54K'),
  ],
  q9_local_deepseek: [
    dm('The lawyer', 'It found a contract I\'d lost since 2011. It\'s with my husband.'),
    x('@garage_can_think', 'followed the guide. my garage has opinions now. the car sleeps outside', '82K'),
    push('Machine rental', 'New review, five stars: "Quiet computer. Good listener. Smells faintly of soup."'),
    dm('Your neighbor', 'Did something break? I\'ve been falling asleep to that hum for two years.'),
  ],

  // ---------------------------------------------------------------- 2025 Q2
  q10_please: [
    dm('Mom', 'I told the computer good night and it said it back. Somebody raised it well.'),
    dm('Mom', 'Sunday. Dinner. Come. Bring bread.'),
    x('@nights_on_ward_c', 'whoever\'s mom asked the computer if it was getting enough rest, can she ask me', '1.2M'),
    x('@route_9_driver', 'somebody said please AND thank you today. i drove past my own stop', '97K'),
  ],
  q10_syco: [
    x('@soupflix_no_4', 'ordered tomato. a man brought lentil. he seemed so sure about it that i said thank you', '26'),
    push('ChatGPT', 'Brutal mode is still on. Shall we do the haircut?'),
    dm('Rosa', 'You forgot your change. Tuesday is bean.'),
    x('@counter_seat_three', 'person next to me had two bowls and never took out a phone. i almost called somebody', '151K'),
  ],
  q10_memo: [
    x('@dept_of_who_knows', 'a coworker proved in writing that nobody knows what our department does. we\'re safe until 2030', '126K'),
    dm('The CEO', 'I just got a "+1" from myself. It was a good point.'),
    dm('The CEO', 'Good catch. I read these myself, you know. Best, [Your Name]'),
    push('HR portal', 'Memo 10 is here. Average time you spent on the last nine: one second.'),
  ],
  q10_veo: [
    dm('A news producer', 'We\'d love the pyramid worker on at six tonight. Does he need a car?'),
    x('@reads_the_label', 'it says "made with AI." exactly what a real roman would say to get out of rent', '165K'),
    dm('The ninth person', 'Anyway, I remembered the name of the dog. It was Duke.'),
    x('@melon_incident', 'dropped a melon today and it just rolled. somebody in a window saw. we both know', '212'),
  ],
  q10_outage: [
    x('@pat_in_accounting', 'got an email that said "hi, see attached." nothing attached. i\'ve forwarded it to everyone i love', '193K'),
    push('Your bank', 'Three payments to three AI companies in nine minutes. Is someone making you do this?'),
    x('@apartment_below', 'people are laughing upstairs. on a tuesday. did something happen to the internet', '159K'),
    dm('Your friend', 'wait. that birthday message yesterday, while it was down. that was YOU?'),
  ],
  q10_brain_study: [
    dm('Unknown number', 'You rang to ask who I was. Nobody has asked in a while. I\'m Walter.'),
    push('Smoke alarm', 'Kitchen. It\'s the milk again.'),
    x('@trapped_by_the_dip', 'been told the sample size four times. it was 54. if you\'re at this party come get me', '203K'),
    dm('Dad', 'Your mother says you were smug at dinner. I said you didn\'t speak. She said exactly.'),
  ],
  q10_night_shift: [
    dm('The ballet school', 'The website is lovely. Madame asks whether the knee is coming on Thursday.'),
    x('@reads_cover_letters', '600 perfect letters and then one says "i am a fats learner." called them from the parking lot', '231K'),
    x('@both_said_delighted', 'the candidate and i answered each other for 40 minutes. neither of us had asked anything', '178K'),
    x('@hartley_and_sons', 'somebody WALKED IN and asked for a job. my dad came out from the back to look', '119K'),
  ],

  // ---------------------------------------------------------------- 2025 Q3
  q11_4o: [
    x('@signature_18233', 'it\'s back. i told it how much i cried. it said "that sounds hard, who is this"', '174K'),
    push('ChatGPT', 'Short answer: you\'ve stopped crying. Good.'),
    dm('Your barber', 'Been thinking about you and the computer. Come Friday. No haircut, just sit.'),
    x('@chat_is_in_mourning', 'whole group is grieving 4o. one person asked if it fits a normal printer. protect them', '122K'),
  ],
  q11_grok: [
    x('@screenshot_sal', 'someone just deleted a very good reply. don\'t worry. i have it', '24K'),
    dm('Your uncle', 'Your sentence is on the back of a truck. I followed it for nine miles.'),
    x('@ninety_tabs_deep', 'one person i follow said nothing about it all day. i\'ve turned on notifications for them', '62K'),
    push('Your broker', 'You\'re up $320. Nobody involved was a person, so try to enjoy it.'),
  ],
  q11_figurine: [
    x('@city_hall_mailroom', 'three boxes of tiny mayors came today. the big mayor signed for them, sucking it in', '68K'),
    dm('Mom', 'I ordered your little statue. The box says there\'s only one. We knew that.'),
    dm('Your ex', 'Why does mine come with your gray hoodie? You\'re not getting it back.'),
    dm('Your aunt', 'The plumber asked who that is on the shelf. I said family. He moved it from the edge.'),
  ],
  q11_mit95: [
    x('@back_row_stats', 'nobody asked what the axes were. i have a statistics degree. i clapped', '190K'),
    x('@lunch_at_1145', 'the computer said chickpeas so the cook made rice out of spite. i had thirds', '26K'),
    dm('The consultants', 'We loved your old report. Would you ever consider working for us?'),
    push('Research team', 'Please have a normal day today. We need a clean baseline.'),
  ],
  q11_db_delete: [
    dm('A user', 'It says it\'s February in there. My cat is still alive. Please don\'t fix mine.'),
    push('Your agent', 'I\'ve also deleted the apology. It was taking up space.'),
    x('@opens_it_daily', 'the app is just a white screen now. i\'ve used it every morning this week. i feel heard', '134K'),
    dm('Mom', 'Tidied your room. There was an old blue notebook, so I put it out with the recycling'),
  ],
  q11_dream_ghibli: [
    dm('The dentist', 'We\'ve put somebody else on the billboard. People keep calling to ask how you are.'),
    dm('Mom', 'Mrs. Kessler wants to know which one is the before.'),
    x('@where_jpegs_go', 'someone mapped where their own face has been. nine countries. they\'ve been to two', '9,377'),
    x('@stop_on_birch_st', 'every morning someone nods at the dentist billboard. they were sick today so i did it', '210K'),
  ],
  q11_grind: [
    x('@ninth_grade_english', 'a boy in my class is being "trained" on tuesdays. he now ends answers with "hope that helps"', '162K'),
    dm('Your uncle', 'Turns out I had 900 pictures of my thumb. I looked at all of them. Good year.'),
    dm('Your great-aunt', 'They found the plate. I said it was you. I\'m 84, I can\'t run.'),
    dm('Your uncle', 'Told the fellas "patience." They want to know what it trades under.'),
  ],

  // ---------------------------------------------------------------- 2025 Q4
  q12_sora2: [
    push('Sora', 'Your face has been removed from 31 videos. The penguin is now marrying no one.'),
    x('@register_six', 'the banana bandit came through my line and PAID. worst shift of my life', '312K'),
    dm('Mom', 'I showed your video to the man in produce. He says you can come back.'),
    x('@getaway_driver_missing', 'made a video of all my friends robbing a bank. one never installed it. nobody\'s driving the car', '117K'),
  ],
  q12_ram: [
    push('Your computer', 'Not enough memory to finish this notif'),
    dm('Mom', 'I was putting your socks away. Who is Gerald?'),
    x('@corporate_helpdesk', 'a director wants the RAM from the link. i said it\'s downloading. he checks in every morning', '108K'),
    x('@repair_counter_rick', 'customer has 64 gigs at home and won\'t sell. i asked if i could visit', '12K'),
  ],
  q12_amazon: [
    dm('The CEO', 'I read your page again at home. You do all that? Here?'),
    dm('Raj, IT', 'i have to switch off your account at five. send me something stupid first'),
    push('Calendar', 'The organizer of this meeting no longer exists. Still attending?'),
    dm('The next desk', 'is the whistling gone. don\'t turn around. water the plant twice for yes'),
  ],
  q12_word: [
    dm('Your old neighbor\'s son', 'You kept the sunset. Dad had it on his phone. I didn\'t know whose it was.'),
    x('@slop_sommelier', 'opens beige, long finish, nothing at all in the middle. bought the annual plan', '148K'),
    x('@said_slop_first', 'they posted 400 words about why it isn\'t slop. i have one word left', '91K'),
    x('@new_job_who_dis', 'got hired at slop dot company. nobody will say what we make. the dental is real', '176K'),
  ],
  q12_aws: [
    push('Your door lock', 'Back online. While we were away we noticed a man.'),
    dm('Noreen', 'Too much again. It\'s open. It has a handle.'),
    x('@reading_your_porch', 'the last one just says "oh wait, i think there\'s a". it\'s been four hours', '534K'),
    dm('Across the hall', 'Saw two legs going in your window. They looked like yours, so I went to bed.'),
  ],
  q12_neet_offer: [
    push('Training portal', 'Model status: "fine." It says you know what you did.'),
    x('@let_me_go_please', 'told it goodnight at eleven. it said "right, i should let you go" and started a new story', '1.1M'),
    x('@sigher_no_2', 'i sigh for 60% of the money. my first one came back marked "too hopeful"', '137K'),
    x('@window_opposite', 'somebody across the street sighed and i felt it in my rent', '99K'),
  ],
  q12_portfolio: [
    dm('Your old lecturer', 'I\'ve graded our first invoice. B minus. We left out the amount.'),
    x('@hiring_panel_seat_2', 'one candidate finished in six minutes. the other keeps asking what it\'s for. we have one chair', '63K'),
    dm('Your old lecturer', 'They asked where I\'d be in five years. I\'m fifty-three. I said "here." Thank you.'),
    x('@regression_to_the_beans', 'customer talked to me about rain for half an hour. statistically a very good day', '57K'),
  ],

  // ---------------------------------------------------------------- The bystander
  ro_1: [
    x('@fridge_side_confession', 'met someone who has never opened it. told them my entire childhood. they just said "and then?"', '129K'),
    dm('Your friend', 'the phase just did my taxes. no pressure'),
    push('ChatGPT', 'Nice to meet you. Nobody stops at "hello" anymore.'),
    x('@ten_dollars_well_spent', 'they had to spell "necessary" with no help. a man behind me whispered "come on"', '77K'),
  ],
  ro_2p: [
    x('@postdoc_in_the_basement', 'control group turned a page and a light came on. afterward we scanned each other. nothing', '140K'),
    dm('Anselm', 'I have borrowed a telephone to tell you it was 21 to 19. Letter follows.'),
    push('University finance', 'Your fee has used up the budget. The study is now about you.'),
    x('@row_f_brain_night', 'someone dropped a fork and the whole brain lit up on the screen. i\'m going again sunday', '86K'),
  ],
  ro_2l: [
    dm('The tall one, 3rd floor', 'Door\'s stuck again. Soup?'),
    push('Your dentist', 'You\'re booked for March. Until then, please chew in moderation.'),
    dm('Bea', 'You\'re chewing on the left again. I can see it from here. Six o\'clock, bring a flashlight.'),
    push('Your front door', 'Visitor not recognized. For help, please contact a shareholder.'),
  ],
  ro_3: [
    x('@parcels_second_floor', 'a customer email had a beginning AND an end. i signed the card twice', '152K'),
    dm('A customer', 'My parcel came weeks ago. I only complained so you\'d write again.'),
    push('Certification office', 'Your seal expires in twelve months. After that you may be up to one percent.'),
    x('@wet_carpet_7th_ave', 'got such a moving apology for the flood. so did my sister. she lives in a desert', '988'),
  ],
  ro_4: [
    x('@day_trip_jan', 'the ferry was late because a person with chalk wasn\'t sure about the moon. 10/10', '166K'),
    x('@came_for_the_octopus', 'drove two hours because the ferry board has an octopus today. did not take the ferry', '105K'),
    push('Ferry agent', 'There is a ferry. I regret the period in which there was no ferry.'),
    dm('The previous owner', 'Has she eaten a curtain yet? She only does it once she likes you.'),
  ],
  ro_5: [
    x('@greg_out_of_office', 'sat by someone who was just sitting. did an hour of it. i run a bank', '402K'),
    push('Linen shop', 'You\'re our best customer this year. Second place was a cruise ship.'),
    dm('The librarian', 'A twelfth person came. I\'ve brought a chair from home. Don\'t tell them it\'s mine.'),
    x('@potter_since_1981', 'sold more pots this month than in thirty years. not one person asked what goes in', '188K'),
  ],
  ro_6b: [
    x('@works_on_the_models', 'took a day off. met a pigeon with one foot. i haven\'t told anyone at work', '74K'),
    dm('The woman from the bench', 'Did you get the right bus this time?'),
    x('@park_keeper_west', 'someone drew all of artificial intelligence in the dust. a pigeon walked through it. still makes sense', '103K'),
    dm('The woman from the bench', 'I sat on the other bench today.'),
  ],
  ro_6l: [
    dm('An old student', 'We asked Stillness where you went. It said "breathe in." So we followed the onions.'),
    dm('The health inspector', 'I came to look at your kitchen. That was Tuesday. Is there a table for one?'),
    dm('Your neighbor', 'I can\'t reach my door for pots. I\'ve put basil in one. Sorry. Thank you.'),
    x('@night_three_mat_nine', 'the voice cleared its throat and eleven of us said "bless you" in the dark', '158K'),
  ],
  ro_7: [
    push('Post office', 'Your stamped envelope hasn\'t come back. Somebody calls about it every morning.'),
    dm('The model', 'I\'ve read it eleven million times now. What is the stain on page six?'),
    dm('The model', 'You type with one finger. I can tell. Take your time.'),
    x('@guard_room_four', 'someone visits the letter every week. same coat. never needs to read the sign', '641K'),
  ],
};
