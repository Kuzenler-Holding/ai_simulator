# Survive the AI Age

A dark-comedy survival game for the browser. It starts on 30 November 2022, the night ChatGPT went live, and ends in early 2027. You sit by a fire on a roof while the city below switches over, and every few weeks somebody turns up with a problem. There are four ways to deal with each one, including pretending that none of this is happening.

## How it plays

- **18 quarters.** Each opens with the real AI headline, then four cards, then your own time and money, then the bills.
- **Your answers bend a line.** Builder, Grifter, Speculator, Human or Bystander: whichever leads decides which storyline and which people find you.
- **Decisions come back.** Cards can appear because of something you did years earlier, and say so.
- **Endings are assembled.** Eight ways to finish and four ways to go under set the frame. Your name, money, work, fame, friends and the things people still bring up are put together from the run.
- **It is over** when your cash drops below zero or your sanity reaches it. Living at home, two family ultimatums also do it.

Saves are kept in the browser. Keyboard: 1 to 4 to answer, arrows to move, Enter to continue.

## Run it

```
npm install
npm run dev        # play while editing
npm run build      # one self-contained file: dist/index.html
npm run simulate   # bots play 8,400 games and print balance and ending statistics
node scripts/playthrough.mjs http://localhost:4173 shots   # plays whole runs in Chrome (after npm run preview)
```

## Where things are

| | |
|---|---|
| `src/data/events*.ts` | 211 cards: dated news, five storylines, echoes of earlier decisions, everyday life |
| `src/data/market.ts` | Real quarter-end prices and headlines |
| `src/data/lives.ts` | How an ending is assembled |
| `src/store/engine.ts` | Every rule, and all balance numbers in `TUNING` |
| `src/components/Scene.tsx` | The camp. Fire is sanity, crates are cash, windows are the years |
| `docs/SOURCES.md` | What is true and what is made up |

All characters, companies without a real name and social posts are fictional.
