# Survive the AI Age

A dark-comedy survival game for the browser. It starts on 30 November 2022, the night ChatGPT went live, and ends in early 2027. You sit at a desk in a small room while the city outside the window switches over, and every few weeks somebody turns up with a problem. There are four ways to deal with each one, including pretending that none of this is happening.

## How it plays

- **18 quarters.** Each opens with the real AI headline over a social feed you can like, repost, save or call out as a bot. Then four people come up with a problem, then your own time and money, then the bills.
- **You sit at a computer.** Mail, messages, calls and the news open as windows and you answer with one click. When somebody turns up in person you lean back, and they stand behind the screen. Away from the desk you see yourself.
- **Everybody is a friendly 3D caricature in the light of a screen.** Five faces each, and they react to what the card says and to what you answer. `art/README.md` tells how they are made.
- **Six lives, six rooms, six computers.** Everybody has their own modern screen, except the retiree, who has a beige tube from 2003.
- **An answer is a scene.** Your words, their face, how they take it, what it cost, and then somebody writes, posts or says it to your face.
- **Six people to be.** White Collar, Student, Basement Dweller, Crypto Bro (paid by his followers, starts in debt), Starving Artist (commissions that shrink every quarter) and Retiree (a pension, and every scam on earth).
- **Neither end of a bar is safe.** Empty or overfull, somebody comes to the door about it, and the bars drift back from both ends.
- **People remember.** Trust grows and breaks. Those who trust you keep you steadier, and once per run one of them comes up the stairs when you would have lost.
- **Your room is your life.** Every answer moves your job, your name for yourself or the things around you: a second screen, a leaning mug, a neon sign.
- **Your answers bend a line.** Builder, Grifter, Speculator, Human or Bystander: whichever leads decides which storyline and which people find you.
- **Decisions come back.** Cards can appear because of something you did years earlier, and say so.
- **Endings are assembled.** Eight ways to finish (including burning out into `aegean_tomato`) and seven ways to go under set the frame. Your name, money, work, fame, friends and the things people still bring up are put together from the run.
- **Modes, Codex & Streamer tools.** Classic historic prices, four alternate What If? market twists, a Daily seeded run, a persistent Lives Lived Codex, and Streamer Mode (big keycaps, Copy Poll button, optional 30s chat timer). Four interactive mini-games including the 2025 Q4 RAM shortage haggle.
- **It is over** when your cash drops below zero or your sanity reaches it. Living at home, two family ultimatums also do it.

Saves are kept in the browser. Keyboard: 1 to 4 to answer, arrows to move (1–6 and arrows on character select), Space/Enter in mini-games and to continue.

## Sound

Effects are recordings of real things: keys, doors, paper, whoever is at the door (`art/sound/README.md` lists them and their licences). Nobody has a voice. What people say is typed, and everybody types like themselves. Only the score is synthesized. A slow, futuristic thriller score tightens every year, softens for a life lived by hand, gets busier for a life of trading, and drops out while you hear what you just said. Big headlines interrupt it with a news jingle. Music and effects have their own sliders in the menu.

## Run it

```
npm install
npm run dev        # play while editing
npm run build      # one self-contained file: dist/index.html
npm run simulate   # bots play 16,800 games and print balance and ending statistics
npx tsx scripts/casual.ts 200   # bots that play like distracted people
CHROME=/path/to/chrome node scripts/playthrough.mjs http://localhost:4173 shots   # plays whole runs in Chrome (after npm run preview)
```

## Where things are

| | |
|---|---|
| `src/data/events*.ts` | 361 cards: dated news, five storylines, cards for each character, visits when a bar runs empty or over (with Retiree-specific variants), echoes of earlier decisions, people, everyday life |
| `src/data/buzz/` | What your phone says after each answer |
| `src/data/socialFeed.ts` | 143 posts, with their replies and their bots |
| `src/data/people.ts` | What everybody respects, and what they say at the fire |
| `src/lib/music.ts` | The score |
| `src/data/market.ts` | Real quarter-end prices and headlines |
| `src/data/lives.ts` | How an ending is assembled |
| `src/store/engine.ts` | Every rule, and all balance numbers in `TUNING` |
| `src/data/screen.ts` | Which cards arrive as mail, a message or a call, and what the sender writes |
| `src/data/eventsLives.ts`, `eventsRetiree.ts`, `eventsCast.ts` | What only happens to the retiree, the artist and the crypto bro |
| `src/data/fits.ts` | Which shared cards belong in whose life. Side jobs are reworded per person in `hustles.ts` |
| `src/data/inPerson.ts` | What people say to your face after an answer |
| `src/components/Desk.tsx`, `src/lib/art.ts`, `src/assets/` | Your desk, hands and computer, and the 3D pictures of people and rooms |
| `src/data/faces.ts` | Which face somebody comes in with, read from the words on the card |
| `src/components/Scene.tsx` | Your room. The lamp is sanity, banknotes are cash, `Things.tsx` is what your answers put in it |
| `src/components/Places.tsx` | Weather and mess. `src/data/places.ts` decides place and time of day |
| `src/components/Moments.tsx` | Nineteen days with a picture of their own: the whale, the blue screens, the crash |
| `docs/SOURCES.md` | What is true and what is made up |

All characters, companies without a real name and social posts are fictional.
