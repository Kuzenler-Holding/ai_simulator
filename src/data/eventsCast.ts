import type { CharacterClassId, GameEvent } from '../types/game';
import { ch, dm, ev, fx, push, x } from './eventKit';
import type { BuzzMap } from './eventKit';

/** The cards only the Crypto Bro and the Starving Artist get. One a quarter at most, like the other three. */
const B: CharacterClassId[] = ['bro'], A: CharacterClassId[] = ['artist'];

export const CAST_EVENTS: GameEvent[] = [
  // ---------------------------------------------------------------- the bro
  ev('cb_exchange', 2022, 4, 'Crypto', 'The exchange has "paused"',
    'The one with its name on the stadium. Withdrawals are paused, the founder is typing, and your cousin put his wedding money in because you told him to. He is calling. He is calling again.', [
      ch('H', 'Pick up and say sorry', fx(-240, -8, 16, 0, -6), 'You paid him back a slice. The wedding is in a garden now. You are invited, at a table near the bins.', { bond: 1 }),
      ch('G', 'Post: "This is actually bullish"', fx(0, -4, -14, 0, 14), 'Forty thousand people needed to hear it. One of them was your cousin.', { bond: -1 }),
      ch('B', 'Quietly change your bio to "AI"', fx(0, 3, -6, 9, 6), 'It took nine seconds. Two hundred thousand people did it the same week. You\'re an early adopter again.'),
      ch('O', 'Put the phone in the glovebox', fx(0, 8, -3, 0, -5), 'You drove until the podcast ran out. You had never heard your own car before. It rattles.'),
    ], { classes: B, must: true, speaker: 'uncle' }),
  ev('cb_bank', 2023, 1, 'Crypto', 'A normal bank has collapsed',
    'A real one, with carpets. It took a weekend and a group chat. For the first time in months, people at dinner turn to you and want to know what you think.', [
      ch('G', 'Say "I warned you" for two hours', fx(0, 5, -9, 0, 13), 'You had not warned them. You had warned them about something else, constantly.'),
      ch('T', 'Buy while everybody is shouting', fx(380, -9, 0, 0, 4), 'You bought at 3 a.m. with your last money and your eyes half shut. It went up. You will call this a strategy.'),
      ch('H', 'Admit you don\'t understand banks', fx(0, -3, 13, 0, -3), 'The table was silent. Then an actual accountant explained it, with bread rolls. It was the best dinner in years.', { bond: 1 }),
      ch('O', 'Ask somebody to pass the potatoes', fx(0, 7, 4, 0, -3), 'They were very good potatoes. They will outlive several currencies.'),
    ], { classes: B, speaker: 'dad' }),
  ev('cb_course', 2023, 3, 'Course', 'Your crypto course, one word changed',
    'You own 61 slides called "Crypto Wealth Code." A tool offers to replace every "crypto" with "AI" for nine dollars. Slide 14 is a photo of you next to a car. The car can stay.', [
      ch('G', 'Replace all, launch tonight', fx(900, -6, -15, 0, 12), 'It missed one. Slide 40 now says "keep your AI in a cold wallet." Three people have done it.'),
      ch('B', 'Learn the thing before you teach it', fx(0, -8, 6, 15, 0), 'You read for a month. You now know enough to be ashamed of slides 1 to 61.'),
      ch('H', 'Refund the last class', fx(-420, 4, 18, 0, -4), 'Most of them didn\'t believe the email was real. You had taught them that.'),
      ch('T', 'Sell the slides to another bro', fx(520, -2, -7, 0, 0), 'He paid cash. He is also standing next to a car. It is the same car.'),
    ], { classes: B, speaker: 'guru' }),
  ev('cb_etf', 2024, 1, 'Crypto', 'Your grandmother can now buy bitcoin',
    'It got approved. It has a ticker, a fee and a brochure with a sailing boat. The men in suits you swore to replace are explaining it to you, slowly.', [
      ch('T', 'Buy the brochure version', fx(420, -5, -6, 0, 0), 'You own the revolution now, in a retirement account, next to a yogurt company.'),
      ch('G', 'Film yourself crying with joy', fx(260, -5, -10, 0, 15), 'Take six was the most sincere. It has a sponsor.'),
      ch('H', 'Tell June not to put her rent in', fx(0, 3, 13, 0, 0), '"I had a tulip man in 1961," she said. "Same shoes." She made you tea and kept her rent.', { bond: 2 }),
      ch('O', 'Realize you no longer care', fx(0, 10, 5, 0, -5), 'You looked for the feeling, the way you look for keys. It wasn\'t there. You had lunch.'),
    ], { classes: B, speaker: 'granny' }),
  ev('cb_agentcoin', 2024, 4, 'Crypto', 'A chatbot has its own coin, and a religion',
    'It writes scripture about a goat, and the coin is worth hundreds of millions. It earns more than you, posts better than you, and never had to stand next to a car. It has followed you back.', [
      ch('T', 'Put it all on the goat', fx(1300, -14, -8, 0, 5), 'You sold on the way up, by accident, reaching for a sandwich. You have told nobody about the sandwich.'),
      ch('B', 'Build your own prophet', fx(300, -7, -6, 12, 6), 'Yours believes in a heron. It has eleven followers and one is quite intense.'),
      ch('G', 'Interview it on your show', fx(420, -5, -9, 0, 14), 'It answered everything. It asked you one question. You cut to the sponsor.'),
      ch('H', 'Tell your followers to be careful', fx(0, -3, 15, 0, -8), 'You lost four thousand of them in a night. One wrote, "Thank you. I have kids."'),
    ], { classes: B, speaker: 'agent' }),
  ev('cb_wipeout', 2025, 4, 'Crypto', 'Nineteen billion dollars, one Friday evening',
    'One post about tariffs, and it was all gone between the starter and the main. The group chat with 212 geniuses has been silent for an hour. Then somebody writes: "is anyone up"', [
      ch('H', 'Ring all the ones who went quiet', fx(0, -9, 18, 0, 0), 'You were on the phone until six. Nobody talked about money. One of them can really sing.', { bond: 1 }),
      ch('T', 'Buy with both hands', fx(850, -13, -5, 0, 0), 'It bounced. You were right again, alone, at five in the morning, with a cold main.'),
      ch('G', 'Sell a "Crash Recovery Bootcamp"', fx(980, -7, -18, 0, 10), 'Full in an hour. The first module is breathing. The second is an upsell.'),
      ch('O', 'Finish the main course', fx(0, 10, 3, 0, -4), 'It was sea bass. You will remember it longer than the number.'),
    ], { classes: B, speaker: 'friend' }),
  ev('cb_mirror', 2026, 3, 'Course', 'Your followers prefer the other you',
    'You trained a copy of yourself to answer messages. It is patient. It never sells in the first minute. Somebody wrote to say it helped him leave a bad job. He would like to thank "the real one."', [
      ch('H', 'Answer that one yourself', fx(0, 2, 17, 0, 0), 'You typed for an hour. He wrote back, "You sound different today." You said you were tired. It was the best thing you ever wrote.'),
      ch('G', 'Put the copy behind a paywall', fx(1100, -9, -15, 0, 6), 'It earns more than you. It has asked, politely, what you do all day.'),
      ch('B', 'Read what it says, take notes', fx(0, -4, 6, 11, 0), 'It listens first. You had never considered the order.'),
      ch('O', 'Let it have the account', fx(0, 13, 2, 0, -14), 'You sold the car, or rather, you stopped renting it. You take the bus. Nobody on it is early to anything.'),
    ], { classes: B, speaker: 'stranger' }),

  // ---------------------------------------------------------------- the artist
  ev('ar_yourstyle', 2022, 4, 'Art', 'Somebody typed your name into it',
    'A stranger sends you eleven pictures "in your style." You didn\'t draw them. The hands have seven fingers, but the light is right. It took you nine years to learn that light.', [
      ch('H', 'Draw one back, by hand, tonight', fx(0, -4, 14, 0, 5), 'You put it next to theirs. Yours had five fingers and a coffee ring. Six people asked to buy the coffee ring.'),
      ch('B', 'Find out how it did that', fx(0, -7, -4, 14, 0), 'You looked for a drawing in there and found numbers. Somewhere among them is a Tuesday from 2015.'),
      ch('G', 'Sell prints of the eleven', fx(320, -8, -16, 0, 6), 'Nobody noticed the fingers. That was the part that hurt.'),
      ch('O', 'Close the laptop, wash the brushes', fx(0, 8, 5, 0, -3), 'The water went blue, then gray, then clear. It takes the same time every year.'),
    ], { classes: A, must: true, speaker: 'stranger' }),
  ev('ar_lawsuit', 2023, 1, 'Art', 'Three artists are suing the machines',
    'They looked for their names in the training data and found them. There is a website where you can look for yours. You have been looking at the search field for ten minutes.', [
      ch('H', 'Type your name, sign the letter', fx(-60, -6, 16, 0, 3), 'It found 214 of your pictures. Number 80 was a birthday card for your mother.'),
      ch('T', 'Ask what a drawing costs in court', fx(260, -5, -3, 0, 0), 'A lawyer explained it. Then he sent an invoice for the explaining, which was higher than the drawing.'),
      ch('B', 'Poison your pictures so they choke on them', fx(0, -5, 8, 11, 2), 'To people it\'s a cat. To the machine it\'s a toaster. You have never been so proud of a cat.'),
      ch('O', 'Don\'t look. You\'d only know', fx(0, 6, -2, 0, 0), 'The website sent a reminder. It had found something. You marked it as read.'),
    ], { classes: A, speaker: 'client' }),
  ev('ar_bookcover', 2023, 3, 'Art', '"We only need you to fix the hands"',
    'Your oldest client has made the cover himself. It took him four minutes. He would like you to do the hands, the eyes and "whatever is happening with the horse," for a tenth of the usual.', [
      ch('T', 'Charge double for horses', fx(420, -5, 2, 0, 0), 'He paid. It turned out that nobody else would touch the horse.'),
      ch('H', 'Say no and draw your own cover', fx(-120, -3, 16, 0, 4), 'You sent it to the author directly. She cried, printed it and asked who had approved the other one.'),
      ch('B', 'Fix it, and learn his tool on the way', fx(160, -7, -5, 12, 0), 'You were faster than him by the third horse. He has noticed.'),
      ch('G', 'Offer a "human touch" package', fx(480, -6, -9, 0, 8), 'You add one visible brush stroke to each. Demand is remarkable.'),
    ], { classes: A, speaker: 'client' }),
  ev('ar_exposure', 2024, 2, 'Art', 'They would like to train on you, politely',
    'The app where all your drawings live has changed its rules. To say no, you fill in a form and explain in your own words how this affects you. The box takes 200 characters.', [
      ch('H', 'Move to the small app with real people', fx(0, 5, 14, 0, -8), 'It has no algorithm and it breaks twice a day. Somebody commented on a line you were proud of. On the actual line.'),
      ch('G', 'Stay. That\'s where the eyes are', fx(240, -7, -8, 0, 11), 'You gained nine thousand followers. Several of them are pictures of people.'),
      ch('T', 'Fill in "It affects my rent"', fx(0, -3, 7, 0, 0), 'They answered in four seconds: "We hear you." Your request was declined for being too short.'),
      ch('O', 'Pin the drawings to a wall instead', fx(0, 9, 9, 0, -5), 'The bakery gave you the wall by the toilets. It has more visitors than your profile, and they stay longer.'),
    ], { classes: A, speaker: 'model' }),
  ev('ar_festival', 2025, 1, 'Art', 'First prize went to a prompt',
    'You came second. The winner is a pleasant man from logistics who would like to know what a brush is called when it is flat. The jury asks both of you to the stage.', [
      ch('H', 'Show him how to hold one', fx(0, 5, 15, 0, 4), 'He painted a terrible boat. He was so happy that the jury clapped harder than before.', { bond: 1 }),
      ch('G', 'Make a scene, with the canvas', fx(200, -9, 3, 0, 18), 'You put your head through your own painting. It sold for more with the hole.'),
      ch('B', 'Ask him to show you the prompt', fx(0, -5, -2, 13, 0), 'It was four pages long, and it was about his wife. You had expected "nice boat."'),
      ch('T', 'Take the second prize, it\'s cash', fx(450, -3, 0, 0, 0), 'The first prize was a year of the software. He has offered to swap.'),
    ], { classes: A, speaker: 'suit' }),
  ev('ar_portrait', 2025, 4, 'Art', 'June wants her portrait painted',
    'She has forty pictures of herself from the phone, all perfect, none of them her. "They took out the scar," she says. "I earned that scar." She has brought a chair, a hat and a sandwich.', [
      ch('H', 'Paint her, scar first', fx(90, 7, 17, 0, 0), 'Four afternoons. She fell asleep twice and you painted that too. It hangs over her television. She says it watches better things.', { bond: 2 }),
      ch('G', 'Film it for the feed', fx(520, -6, -7, 0, 15), 'Three million people know her scar now. She signs autographs on the stairs and has raised her sandwich.', { bond: -1 }),
      ch('B', 'Teach the phone to keep the scar', fx(0, -4, 6, 10, 0), 'It took all evening. It now gives one to everybody.'),
      ch('O', 'Just share the sandwich', fx(0, 11, 6, 0, 0), 'You sat there until the light was gone. "That\'s the good one," she said. Neither of you had drawn anything.', { bond: 1 }),
    ], { classes: A, speaker: 'granny' }),
  ev('ar_museum', 2026, 3, 'Art', 'The museum wants proof that you exist',
    'They are opening a room called "Made by Hand, 2022 to 2026" and would like three of your pictures. After some trouble, they also need a video of you drawing, a witness, and your thumbprint in paint.', [
      ch('H', 'Come by and draw in the room', fx(420, -5, 18, 0, 8), 'Children sat on the floor and watched for an hour. One asked what app it was. "Wood," you said.'),
      ch('T', 'Sell them the coffee-stained sketches', fx(1050, -4, 3, 0, 3), 'They want the stain insured separately.'),
      ch('G', 'Send Daphne, she\'s better on camera', fx(600, -8, -17, 0, 12), 'She does not have a thumb. There was a meeting about it.'),
      ch('O', 'Lend them the pictures, skip the opening', fx(0, 11, 7, 0, -5), 'You went on a Wednesday, with a ticket. A woman stood in front of number two for a long time. You did not say anything.'),
    ], { classes: A, speaker: 'director' }),
];

export const BUZZ_CAST: BuzzMap = {
  cb_exchange: [dm('Your cousin', 'thanks for picking up. nobody else did'), x('@liquidated_larry', 'bullish on what. BULLISH ON WHAT', '88K'), push('Your bank', 'We noticed a change in your job title. Congratulations?'), push('Your car', 'You have been parked with the engine on for two hours.')],
  cb_course: [x('@cold_wallet_carl', 'put my AI in a cold wallet like the course said. laptop is in the freezer. now what', '64K'), dm('Your uncle', 'You asked a good question today. I had to sit down.'), dm('A former student', 'is this a scam. you told me to always ask'), push('Marketplace', 'Someone is selling a photo of your car.')],
  cb_wipeout: [dm('Group chat (212)', 'whoever was singing at 5 a.m. please do it again'), push('Your bank', 'Are you sure? Are you sure? Are you sure?'), x('@bootcamp_dropout', 'module one: breathe in. module two: $499', '51K'), dm('The restaurant', 'You left a very kind note about the fish.')],
  ar_yourstyle: [x('@coffee_ring_guy', 'i own an original coffee ring. it is the best thing in my house', '9K'), push('Your tablet', 'You have looked at the same picture for three hours.'), dm('A buyer', 'love it! what do the extra fingers symbolize?'), dm('Mom', 'Is the sink supposed to be blue?')],
  ar_exposure: [dm('Someone on the small app', 'that line on the left shoulder. how'), push('The big app', 'Your drawing of a dog did well with people who like trucks.'), push('Support', 'Thank you for your 21 characters.'), dm('The baker', 'A man missed his bus because of your picture. He says thanks.')],
  ar_museum: [x('@museum_kid_mom', 'my daughter now asks every adult if they are made of wood', '120K'), push('Insurance', 'Your coffee stain is now covered against coffee.'), x('@thumb_truther', 'where is her THUMB', '43K'), dm('A stranger', 'I was the woman at number two. Was that you behind me?')],
};
