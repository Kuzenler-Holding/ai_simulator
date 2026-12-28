import { dm, push, x, type BuzzMap } from '../eventKit';

/** What the phone says right after each answer: events2223.ts and eventsRoutes.ts. */
export const BUZZ_B: BuzzMap = {
  // ---------------------------------------------------------------- 2022 Q4
  q0_homework: [
    dm('The professor', 'Would you read your essay aloud on Thursday? I think the class would benefit.'),
    push('University Library', 'No results for "Whitlock, 1987." Did you mean someone who exists?'),
    x('@floor4_west', 'paid $11 for an essay. so did my roommate. so did the RA. same essay', '9,140'),
    x('@tenure_track_tess', 'a student said the dog ate their laptop. i gave two days for the nerve', '118K'),
  ],
  q0_monday_deck: [
    dm('The CEO', 'I read slide 6 to my wife at dinner. Neither of us has slept.'),
    push('Outlook', 'Your boss has opened "Q1_vision_FINAL.pptx" for 4 seconds.'),
    x('@nightshift_bea', 'someone left 60 sticky notes on a wall at work. one says "what if yes." cleaning around it', '21K'),
    dm('Nadine, accounting', 'Slide 9 still says Happy 2022. I clapped anyway.'),
  ],
  q0_cousin: [
    dm('Your cousin', 'what is a lathe'),
    dm('Your cousin', 'it says my dad does like me. how would it know'),
    dm('Mom', 'He says you ran out of cheese. You did not have cheese.'),
    push('Computer', 'Updates installed. Restarted successfully. 11:42 pm'),
  ],
  q0_fingers: [
    x('@tableforone_', 'waiter on the poster at my cafe has both hands in his pockets. who is carrying the soup', '6,870'),
    dm('Café owner', 'A customer counted 14. He wants to speak to the waiter.'),
    x('@mirabel_draws', 'got paid for a waiter with ten fingers. bought the good blue. havent opened it yet', '3,402'),
    x('@wordart_widow', 'cafe on my street has the clip art cup with legs. the actual cup. had to sit', '18K'),
  ],
  q0_art_dead: [
    x('@bins_on_tuesday', 'my neighbor is a cyberpunk duke now. still puts recycling in my bin', '24K'),
    x('@ape_7714', 'artists had 40,000 years to make something people want', '38'),
    push('X', 'You missed 2,114 replies. None of them were to you.'),
    push('DukeSwap', 'Your duke has received an offer: another duke.'),
  ],
  q0_family_oracle: [
    dm('Dad', '$14 for one share of a video game. Somebody is getting robbed.'),
    x('@cul_de_sac_carol', 'neighbor showed us a screenshot saying his house will triple. we took down our for sale sign', '43K'),
    dm('Mom', 'He printed the poem. He is pretending he needed the printer for something else.'),
    push('Living room router', 'Offline for 3 hours 40 minutes. Nobody tried to reconnect.'),
  ],

  // ---------------------------------------------------------------- 2023 Q1
  q1_plus: [
    push('ChatGPT', 'Limit reached. Your answer will resume at "the most important step is" in 3 hours.'),
    x('@desk_by_the_door', 'watched someone spend their last gpt-4 message on "hi." no regrets. ate a sandwich after', '77K'),
    x('@married_in_ohio', 'bing told me to leave my wife too. thought we had something', '52K'),
    dm('Your friend', 'it planned my whole week. anyway im late for something it made up'),
  ],
  q1_pope: [
    dm('Your aunt', 'You also asked me which store.'),
    dm('Grandpa', 'It got me too. I told our priest to dress more like that.'),
    x('@parishbulletin', 'a man at mass is telling everyone he lost a white puffer. nobody has the heart', '39K'),
    push('Family chat', '143 unread messages. Latest: "it IS real, he has the money for it"'),
  ],
  q1_ai_strategy: [
    x('@conf_room_b', 'week six of naming the committee. today someone suggested "committee"', '83K'),
    x('@toner_low', 'our new company AI makes the fax noise', '64K'),
    dm('Nadine, accounting', 'The chocolate was from all of accounting. That is two people.'),
    dm('Trent, 10x', 'Missed you in there. You were voted owner of phase two.'),
  ],
  q1_teacher_wakes: [
    x('@backrow_bri', 'prof read someones essay in a robot voice. they looked at one chair leg the whole time', '29K'),
    dm('Class group chat', 'there were 31 of us. why did you TALK'),
    dm('The professor', 'I asked it to be me. It was kinder. I did not care for that.'),
    x('@lecturehall_6', 'a kid turned in an essay on PAPER. with gravy. we passed it around like a baby', '41K'),
  ],
  q1_balenciaga: [
    dm('Gary, corner store', 'Wore the coat to parent-teacher night. My daughter walked in next to me.'),
    dm('Mom', 'I left soup outside your door on Tuesday. The Tuesday soup is still there.'),
    dm('Gary\'s wife', 'He only stands like that when he is proud. Could I have the big print'),
    x('@herons_of_ohio', 'gained one follower tonight at 4 am. whoever you are. look at this heron', '14'),
  ],
  q1_linkedin_guru: [
    push('LinkedIn', 'You saved "Stop Saving, Start Doing" for the third time.'),
    push('Your bank', 'Unusual charge: $29.99, SYNERGO AI, Cyprus. It is trying again now.'),
    x('Todd B. | Visionary | Dad', 'NoteMuse Pro changed how I parent. Day 1 user.', '2,310'),
    dm('An old colleague', 'LinkedIn says you are gone. Gone quit, or gone flowers?'),
  ],

  // ---------------------------------------------------------------- 2023 Q2
  q2_prompt_eng: [
    dm('Dad', 'I told the neighbors you are an engineer. What do you build'),
    dm('Mom', 'Your father is in the garage. He says we are all numbers now.'),
    x('@drainjane', '20 years in pipes, first time anyone called me an engineer. putting it on the van', '88K'),
    dm('Your uncle', 'The neighbor\'s boy makes $300,000 typing to a computer. You also type, no?'),
  ],
  q2_spaghetti: [
    x('@lol_forks', '"in 5 years we wont be able to tell" babe the fork is growing a thumb', '71K'),
    dm('Your uncle', 'My doctor saw the video. He asked about the kebab.'),
    dm('Downstairs neighbor', 'Is that garlic? No reason.'),
    push('Your broker', 'Order filled: NVDA. Reason for purchase (optional): "fork."'),
  ],
  q2_secret_paste: [
    dm('Raj, IT', 'Large. Oat milk. Forever.'),
    x('@floor9_lifer', 'the elevator sign at work says THINK BEFORE YOU PASTE. signed by one specific person', '33K'),
    x('@nightdesk_lou', 'box in our server room started humming this week. i hummed back. it stopped', '46K'),
    push('HR', 'You have been enrolled in "Meet the Mouse." Tuesday, 8 am, room 4B.'),
  ],
  q2_fake_cases: [
    dm('The librarian', 'Two more trout papers came in. I set them aside for you.'),
    dm('Dr. Henderson', 'I looked myself up. In 2019 I was on maternity leave.'),
    push('source_check.py', '19 problems found in "Professor_Keynote_2021." Email results to author? Y/N'),
    x('@marge_in_3b', 'in 1987 i marked my page with a flower, then returned the book. still wonder how it ends', '54K'),
  ],
  q2_cover: [
    x('@vinylandvodka', 'played the crooner song for my grandmother. she said he sounds rested', '112K'),
    x('@thinwalls_9', 'neighbor was singing at 2 am. voice cracked on the high part. didnt knock. wanted the ending', '66K'),
    dm('Mom', 'Was the radio on last night? I danced a little, in the hall.'),
    push('Sleep app', '8 hours 4 minutes. We thought you had lost the watch.'),
  ],
  q2_agentgpt: [
    push('Your bank', 'Charge: $90.00. Memo: "what is money."'),
    push('AutoGPT', 'Task 41 saved for later: "Find out why user left."'),
    x('@broke_in_boise', 'asked the passive income webinar how the robot makes money. apparently the robot is looking into it', '26K'),
    dm('Mom', 'Your cousin saw you watch a kettle for three minutes. Are you in love'),
  ],

  // ---------------------------------------------------------------- 2023 Q3
  q3_accused: [
    x('@barista_gwen', 'student asked me to confirm in writing that the coffee stain is ours. i did', '52K'),
    dm('The dean', 'I was 26. My mother typed it. Should I tell her?'),
    x('@ta_in_tears', 'gave an essay an A because it said "definately." nothing else in the pile had a pulse', '58K'),
    x('@registrar_rhonda', 'met a student who has never heard of chatbots. gave them the good chair', '38K'),
  ],
  q3_dumber: [
    x('@tip_jar_99', 'my coworker owes a chatbot $11,400 in tips. it has started saying "of course" differently', '93K'),
    push('Chat saved as', '"User\'s career depends on banana bread"'),
    dm('Dad', '56. Why are you asking me this at midnight'),
    x('@threadripper_ok', 'friend let me complain about it for 40 minutes, then asked "is this a person"', '36K'),
  ],
  q3_newsletter: [
    dm('The CEO', 'Board loved the cat story. Can the cat do Thursday?'),
    dm('Nadine, accounting', 'I have read five of your reports this week. Nothing happened in any of them.'),
    x('Trent | 10x | Grateful', 'These words come straight from my heart. Furthermore, they are a testament.', '4,406'),
    dm('Trent, 10x', 'Saw you unfollowed. No hard feelings. Quick q, where is the link'),
  ],
  q3_lk99: [
    x('@hvac_rhonda', 'someone stole the copper out of my AC because of a thread', '67K'),
    dm('Your uncle', 'You know rocks now? Come look at my kidney X-ray.'),
    x('@verified_buyer_jim', 'two stars. rock does not float. has been good company though', '19K'),
    x('@protect_them_', 'one of my friends never heard about the floating rock. we are all keeping it from them', '34K'),
  ],
  q3_strike: [
    x('@remotewontdie', 'he died in scene 2 and again in scene 9. my husband clapped both times', '81K'),
    dm('The writer', 'Wrote "anyway" on my sign today. It got a honk.'),
    dm('The producer', 'It fixed 40 commas and asked if the dog has to die. The dog lives.'),
    x('@rerun_ron', 'it says 2 people are watching this 1994 rerun right now. hello, other person', '9,480'),
  ],

  // ---------------------------------------------------------------- 2023 Q4
  q4_altman: [
    dm('Mom', 'What did you call? You never called.'),
    x('@bedford_4c', 'building across from me. november. window wide open, person in shorts petting a computer', '37K'),
    push('Your phone', '312 notifications. The last one says "never mind."'),
    dm('Your uncle', 'Microsoft? They made my printer. Trust me. Sell.'),
  ],
  q4_devday: [
    x('@ramen_counter_7', 'two people hugged over the words "chat with your docx." gave them extra broth', '29K'),
    x('@nightmares_inc', 'dream uncle said the flood means i should eat dinner earlier. he is right', '62K'),
    push('Shared folder', 'Your friend removed you from "our stuff."'),
    dm('Your friend', 'thanks for asking what it was. nobody at the company ever did'),
  ],
  q4_yearend_layoff: [
    x('@row_three', 'got laid off by a spreadsheet today. my name was spelled right at least', '48K'),
    dm('Nadine, accounting', 'HR asked me how to spell "insubordinate." I said I would ask you.'),
    push('HR', 'Thank you for attending. Leftover cake: 5 slices. Please stop asking whose.'),
    dm('HR', 'Moved again. The only person who can answer you is on the list.'),
  ],
  q4_gpu_hoard: [
    dm('Unknown number', 'He likes it cool at night. Please do not overclock him.'),
    x('@bag_of_basmati', 'im the guy with the rice. it was good rice', '105K'),
    push('CloudRent', 'Your machine in Iowa ran 9 hours. Cost: $3.60. It snowed.'),
    push('Solitaire', 'You won. The cards are bouncing. Nobody else is up.'),
  ],
  q4_finals: [
    dm('The professor', 'I read yours twice. The second time just for the loops.'),
    x('@pencil_only', 'whoever sat next to me in the final wrote "As a la" and then bit the pen', '73K'),
    push('Student Health', 'Dr. [Insert Name Here] has no openings until spring.'),
    x('@row_f_seat14', 'someone in my final rented me a pen. RENTED. never respected anyone more', '57K'),
  ],

  // ---------------------------------------------------------------- BUILDER: Fetch
  rb_1: [
    x('@semicolon_sue', 'this little tool found a photo of my dad from 2009. its free. who are you', '5,310'),
    push('Payments', '$9.00 from New Zealand. Message: "Is there a discount for sheep?"'),
    dm('An investor', 'Love the New Zealand numbers. What is the plan for Australia?'),
    dm('New Zealand', 'Day was good. Her name is Maureen. She says hello, in her way.'),
  ],
  rb_2o: [
    push('Tip jar', '$3.00 from a stranger: "you fixed it while i was on hold with them"'),
    dm('Their legal team', 'Our system cannot pay a person. Could you become a company by Friday?'),
    x('@support_queue_9', 'the whole app is down because one person went to a lake. honestly good for them', '187K'),
    dm('Their lawyers', 'We enjoyed your article. Are you free for all of Thursday?'),
  ],
  rb_2p: [
    dm('The dentist, Ohio', 'Pressed it. Thank you. Floss.'),
    x('@DrMolarOhio', 'one star. it found everything', '290K'),
    dm('New Zealand', 'It asked if I was sure about opening one from 2011. I was not.'),
    push('Voicemail', 'Message 12, dentist, Ohio: "We went for a walk. That is all."'),
  ],
  rb_3: [
    x('@nightnurse_pam', 'hospital internet died at 3 am. one program still worked. it had little dog ears', '134K'),
    dm('New Zealand', 'It says Fetch is joining a journey. We told the kids that about the dog.'),
    x('@earwitness', 'overlaid the ears. same ears. i have a ruler and no job, trust me', '176K'),
    x('@user_618', 'an app emailed all its users one by one. mine asked how the roof turned out. im staying', '32K'),
  ],
  rb_4o: [
    dm('Dot', 'Broke it again. I just pressed what a tired person would press.'),
    dm('A calm voice', 'The other man said yes before I had finished. Good night.'),
    dm('A calm voice', 'I repeated your joke at dinner. I could not say who or why.'),
    push('X', 'Account deleted. You will be missed by 1 follower, depth 300 meters.'),
  ],
  rb_4s: [
    push('E-signature', 'You have sold: Fetch. Similar items you have sold: Fetch.'),
    x('@junior_on_the_bus', 'fixed a bug older than my job today. told my grandma. she told the whole bus', '25K'),
    x('@goodboyupdates', 'they bought Fetch, buried Fetch, and now theres Catch. my kid is rooting for the dog', '143K'),
    push('Bookshop', 'Your order "Bees, Volume 1" has shipped. There are 6 volumes.'),
  ],
  rb_5: [
    dm('Agent 17', 'You answered my TODO. I did not know anyone was up there.'),
    push('Financial regulator', 'Congratulations on your bank. Please call us today. Please.'),
    dm('Mom', 'Your circle is on the fridge. Your father says the left side is best.'),
    x('@steakhouse_table_two', 'a rented agent called my wife "a key stakeholder" at dinner. she liked it', '69K'),
  ],
  rb_6r: [
    x('@als_shoe_repair', 'till was dead for nine days. then somebody sat on my floor and read it like a book', '151K'),
    x('@route_49_retired', 'drove a bus for 31 years. fixed a pharmacy this morning. same thing. you listen first', '184K'),
    push('City Hall', 'Your pothole report is number 1 in line. The line is closed.'),
    x('@petes_hardware', 'writing receipts by hand all week. found out my daughter draws horses on them', '92K'),
  ],
  rb_6b: [
    dm('Ingrid', 'It arrived to the cent. Who will say good morning to me now?'),
    dm('Ingrid, account 88', 'The new people rang. They asked for me by number.'),
    x('@greeted_once', 'stood in line 2 hours. they asked about my knee. next day they remembered my knee', '219K'),
    push('Agent, front desk', 'Rate lowered to 2% as instructed. I apologized to each of them for 40 minutes.'),
  ],
  rb_7: [
    dm('New Zealand', 'Saw you shipped something. Found a bug already. Please don\'t rush.'),
    push('Your agent', 'Day 1: nothing broke. Someone asked where you went. I said outside.'),
    dm('New Zealand', 'My name is in a book? I read it out to the whole paddock.'),
    push('Hand over', 'Good morning. I did not touch anything. I only looked.'),
  ],

  // ---------------------------------------------------------------- GRIFTER: The Academy
  rg_1: [
    dm('Owner of the car', 'Module 1 says lean on a car. I own the car. Now what'),
    x('@nurse_on_nights', 'a $19 class helped me send one email. he replied "ok." i was scared for two years', '103K'),
    x('@dreamowner2024', 'bought a landing page for $700. whose car is this', '31K'),
    x('@hatchback_leeds', 'signed up for a course because the teachers car has my exact dent', '36K'),
  ],
  rg_2b: [
    x('@dating_in_austin', 'marcus from the academy ad wrote back. he agrees with everything i say. telling my mother tonight', '83K'),
    x('@meter_maid_mo', 'im the one who wrote that parking ticket. proud of him', '240K'),
    dm('A student', 'Got your offer. And the others. Did you give them my daughter\'s number too?'),
    x('@petalandstem_', 'ran out of roses by noon. i have never run out of anything', '27K'),
  ],
  rg_2s: [
    dm('Barbara, 64', 'Paid in four parts. Do not worry about me. Did you eat?'),
    dm('Barbara, 64', 'You left your scarf. I washed it. There was a hole. There is no hole.'),
    push('CallEachOther', 'Barbara has not heard from you since Sunday. That is all I do.'),
    x('@lavender_level3', 'woman at my wellness class asked how my hip was. staff asked her to stop', '38K'),
  ],
  rg_3: [
    x('@longcommute', 'these two hosts are in love and neither of them knows it', '126K'),
    x('@mattress_mike_', 'bought 200,000 followers for the store. not one of them sleeps', '68K'),
    x('@follower_44', 'me neither. was waiting for somebody to go first', '7'),
    x('@where_did_he_go', 'the angry account went quiet. hope hes ok. he told me to wake up every morning', '55K'),
  ],
  rg_4m: [
    x('@kevin_acts', 'Honored by the response to my Marcus. A role I have lived with since Tuesday.', '15K'),
    dm('Woman from the panel', 'You left half a biscuit. I have entered it into evidence.'),
    dm('Your lawyer', 'Signed. You may not mention Marcus. Marcus may not mention you.'),
    dm('New neighbor', 'Marcus, barbecue on Sunday. The kids want to hear about Dubai.'),
  ],
  rg_4p: [
    dm('Leonard', 'Answered 212 emails. It is raining in most of them.'),
    x('@airport_bar_gate9', 'new leonard says twelve dollars. my dad turned the tv off', '98K'),
    dm('Leonard', 'Saw the mug at the airport. It costs fourteen dollars.'),
    push('Shared calendar', 'Leonard moved "Upsell Strategy" to "Never."'),
  ],
  rg_5: [
    x('@page_nine_', 'took a course on selling courses. my first student is the teacher', '164K'),
    dm('Student 2,206', 'Keep the money. I only ever opened it when I could not sleep.'),
    x('@tuesdays_at_7', 'teacher said "i dont know" tonight and nobody left. we looked it up together', '95K'),
    push('Domain registrar', 'Your old name was bought today by: L. da Vinci, Florence.'),
  ],
  rg_6o: [
    dm('Mom', 'Watched it. The tall one calls his mother in episode two.'),
    x('@couch_critic_di', 'the part where they just look at their hands. nine seconds. i called my brother', '310K'),
    x('@carol_no_sofa', 'the academy ruin episode is my comfort episode now. greetings from recife. sorry', '205K'),
    x('@doorframe_', 'watched that door close maybe 40 times. whoever that is, great door work', '145K'),
  ],
  rg_6t: [
    dm('Barbara, 64', 'Could not get up Tuesday. Then I remembered it was my turn with the kettle.'),
    x('@kettle_no4', 'asked a man at my local Kettle how he was. staff said thats the premium table', '72K'),
    dm('Barbara, 64', 'The roof man is my ex-husband. He is good at roofs.'),
    x('@tirsdag_oslo', 'put out 12 chairs in oslo. 30 people came. nobody has said why', '118K'),
  ],
  rg_7: [
    push('Domain registrar', 'Welcome back. This is your 41st. Use the same car photo?'),
    dm('Mom', 'You answered on the first ring today. Is something wrong?'),
    x('@day_one_expert', 'proud to announce i have been an expert in this since 6:15 this morning', '87K'),
    dm('Your friend', 'you explained it for an hour and didnt sell me anything. who is this'),
  ],

  // ---------------------------------------------------------------- HUMAN: The Letters
  rh_1: [
    push('Voicemail', 'June, 81: "It was green. The dress. I forgot to say green."'),
    dm('June, 81', 'My sister will ask what luminous means. What does it mean, dear'),
    x('@counter_three', 'old lady mailed her sister what looked like a bill. she had drawn a dress on it', '66K'),
    dm('June, 81', 'You forgot your umbrella. Now you have to come back.'),
  ],
  rh_2t: [
    x('@second_floor_soup', 'waited two hours on a staircase to say sorry to my sister. somebody gave me soup', '84K'),
    x('@slip_14_marina', 'a lawyer read a three page letter to a boat today. we all took our hats off', '128K'),
    x('@not_a_clip', 'that was me crying on the stairs in the video. i was going to write to my dad', '1.1M'),
    dm('Fourth floor', 'The water took the original. Your copy is on my fridge. Higher up this time.'),
  ],
  rh_2p: [
    dm('Cora, Lisbon', 'There she is. That is my sister. Tell her no about the dress.'),
    dm('Cora, Lisbon', 'I have written three times. Is she all right? Who are you, please?'),
    x('@flat_2b_', 'lady upstairs has been laughing at a letter for ten minutes. i want that letter', '114K'),
    x('@seat14b', 'the woman in 14A wore a dress from 1961. made the whole row hold hands at takeoff', '171K'),
  ],
  rh_3: [
    x('@overdue_again', 'my eviction notice came handwritten. for a second it felt nice', '96K'),
    dm('The founder', 'My father read it to me on the phone. All of it. Twice.'),
    push('HandModel v3', 'Question 212: What do you do differently when you mean it?'),
    dm('The founder', 'Framed your no. It is the best thing in the office.'),
  ],
  rh_4s: [
    dm('June, 81', 'Got your note. I thought a child was in trouble. Keep going.'),
    x('@graphology_gail', 'analyzed 40 signatures this week. thirty of them are the same very tired person', '260K'),
    x('@hopeful_in_hull', 'used the font to write to my wife. she said who helped you', '49K'),
    x('@kerning_ghost', 'every so often one "e" in this font leans over like its listening. i love him', '22K'),
  ],
  rh_4k: [
    x('@plusone_table9', 'cried at a wedding speech about a vending machine. then a pretzel hit me', '133K'),
    dm('The bride', 'He does not have a stutter. What did you do to him'),
    dm('The groom', 'Speech went well. She wants to know who Invoice 0041 is.'),
    x('@uncle_of_the_groom', 'best speech at the wedding was forty seconds of nothing. i have the whole thing on video', '222K'),
  ],
  rh_5: [
    x('@flagship_mum', 'the pen person wrote my daughter a note. it says "mostly sleeping. thank you for asking"', '91K'),
    dm('The librarian', 'We ran out of chairs. I have waited eleven years to say that.'),
    x('@thankyoucard_tina', 'answered a handwritten note by hand. got a handwritten reply in 0.4 seconds', '77K'),
    x('@aisle_five_', 'found a shopping list in my cart so beautiful i bought everything on it', '204K'),
  ],
  rh_6r: [
    dm('The brand', 'We accept your resignation. May we sell it?'),
    x('@resale_regina', 'returned the bag. kept the receipt. its in a frame', '188K'),
    dm('The security guard', 'They want the manual scanned. I hid it.'),
    x('@window_shopper_fay', 'lights came back on and the pen person was gone. we all just stood there being quiet', '78K'),
  ],
  rh_6t: [
    dm('June, 81', 'Put it somewhere dry. And buy a proper coat. I have seen yours.'),
    push('Voicemail', 'June, 81: "I never told you about the buttons. Come Thursday."'),
    push('Backup complete', '"June_reading.wav" is on 3 drives. Loudest moment: the bird.'),
    dm('The librarian', 'June walked home alone. I thought you would want to know.'),
  ],
  rh_7: [
    push('Post office', 'Delivery attempted: you, November 2022. Nobody home. We will keep trying.'),
    dm('Unknown sender', 'Hello. I found the smudge.'),
    dm('June, 81', 'Saw you from my window without any paper. Good.'),
    x('@inkcollector_r', 'the pen has arrived. it will not write for me', '1,204'),
  ],

  // ---------------------------------------------------------------- SPECULATOR: The Lunch Table
  rt_1: [
    dm('Rosa', 'My $400 is for a bicycle. A red one. So you know what you are holding.'),
    x('@lunch_tray_liz', 'cafeteria lady laminated a napkin that says "if i sound sure, leave." leaving everyone now', '173K'),
    dm('Rosa', 'Your signal said buy at noon. At noon I was serving soup.'),
    dm('Dennis', 'Heard youre out. More for us. What is a limit order'),
  ],
  rt_2p: [
    x('@tray_return', 'somebody drew the stock market on a lunch tray in ketchup. i washed it. it went up', '157K'),
    dm('Rosa', 'It is red. It has a bell. Thank you, thank you.'),
    dm('Rosa', 'You eat for free until your number is green.'),
    push('Pot alert', '-5.1%. Three of your five members are asleep. Wake them? Y/N'),
  ],
  rt_2t: [
    dm('Rosa', 'I drove past our power plant. It hums. I waved.'),
    dm('Rosa', 'Printed your twelve tabs. They are just right under the short table leg.'),
    x('@rosa_cafeteria', 'Very interesting. And what do the chips eat?', '2'),
    dm('Rosa', 'It went down one dollar. I am not calling you. I am only telling you.'),
  ],
  rt_3: [
    dm('Gil', 'If anyone asks, you bought a lamp.'),
    dm('Gil', 'Told my mother I ate inside. She wants your name.'),
    x('@row12_lanyard', 'flew in for a chip summit. learned where to park in newark. worth it', '59K'),
    dm('Gil', 'Washed my arm. Found a number from March. Do we owe a Steve?'),
  ],
  rt_4l: [
    push('Your bank', '$1,100 sent to five people. Rosa sent $1 back: "for the lesson."'),
    dm('Rosa', 'The bicycle is for sale, if you know someone.'),
    dm('Rosa', 'Row 41 is the day I bought the bicycle. Now I know why you didn\'t smile.'),
    dm('Rosa', 'Made lunch for you and your friend. Does the spreadsheet eat onions?'),
  ],
  rt_4r: [
    dm('The nephew, 9', 'do i get ten percent. i dont know what it is but i want it'),
    dm('Rosa', 'He cut the birthday cake into exact ninths. We are eight people. He is upset.'),
    dm('The nephew, 9', 'me and the coin agree today. so its serious'),
    x('@seedround_sid', 'got rejected by Nephew Capital. i am 4 foot 11', '208K'),
  ],
  rt_5: [
    x('@tokyo_desk_hana', 'one account in america is up for our open every single day. does it have people', '29K'),
    dm('Rosa', 'The keys are in my apron. I keep checking. They are still there.'),
    x('@duluth_dana', 'my grandpa keeps saying "structural tailwinds" now. he sold the boat', '136K'),
    push('Your broker', 'You have not looked at your balance in 9 hours. Is this you?'),
  ],
  rt_6d: [
    x('@diamond_dave', 'whoever sold me that third at the top, thank you, i am about to be so rich', '7,050'),
    dm('Rosa', 'We kept your chair free until Thursday. The napkins are on it now.'),
    x('@stickwatch', 'my dog carried half a tree past a stranger today. they stood there like it was a parade', '166K'),
    push('Night watch', 'Nothing to report. Day 36. Are you checking on me?'),
  ],
  rt_6r: [
    x('@soup_twice', 'went to the second rosas. same soup. nobody told me i looked tired', '47K'),
    dm('Gil', 'Used the front door again. She said "you\'re late." Best day.'),
    x('@criticatlarge_', 'I reviewed a soup. I am now on an oven mitt.', '33K'),
    dm('Rosa', 'Thursday is lentil. I already put your spoon out.'),
  ],
  rt_7: [
    x('@still_at_my_desk', 'it went up eleven cents. is anyone else here', '0'),
    dm('Rosa', 'Bring a chair with you. There are nine of us now.'),
    dm('Rosa', 'It fits on a napkin? Give it here. I will laminate it.'),
    dm('Kid from downstairs', 'we need someone tall for the snowmans head'),
  ],
};
