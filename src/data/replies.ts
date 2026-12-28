/** Under a post about you. Nobody in here has the full story, and nobody has asked for it. */
type Reply = [string, string];
export const DRAGGING: Reply[] = [
  ['@palms_by_deb', 'i saw this in their hand in 2019'], ['u/remindme_never', 'they knew. look at the pinky'], ['@3am_kyle', 'at least it wasnt me this time'],
  ['@prof_adler', 'I\'ve graded worse. Not recently.'], ['@lowercase_linda', 'my cat did the same thing but on purpose'], ['@toast_facts', 'and they were eating toast when it happened. classic'],
  ['u/bench_enjoyer', 'everyone calm down, they have a kind face'], ['@neighbor_4b', 'I live below them. There is pacing.'], ['@gravel_dad', 'back in my day you had to ruin your life by hand'],
  ['@actually_greg', 'Actually, this is quite common in owls.'], ['@moth_updates', 'this is the most humane thing i\'ve read all week and i hate it'], ['@soupwitness', 'was there. it was so quiet you could hear the soup'],
  ['u/tax_goblin', 'is this deductible'], ['@tired_nurse_ann', 'reading this on hour 14. thank you. i feel better about everything'],
];
export const CHEERING: Reply[] = [
  ['@palms_by_deb', 'long life line. short temper line. good person'], ['u/remindme_never', 'ok i take back the thing i was about to type'], ['@3am_kyle', 'who gave them the right to be normal'],
  ['@prof_adler', 'Original work. I checked twice.'], ['@lowercase_linda', 'sent this to my sister. we\'re talking again'], ['@toast_facts', 'finally, some good toast'],
  ['u/bench_enjoyer', 'i would sit next to this person'], ['@neighbor_4b', 'I live below them. They hum now.'], ['@gravel_dad', 'showed my son. he looked up for a second'],
  ['@actually_greg', 'Actually, I have nothing to add.'], ['@moth_updates', 'crying in a parking garage, don\'t make it weird'], ['@soupwitness', 'was there. somebody clapped. it was the soup guy'],
  ['u/tax_goblin', 'this one i will allow'], ['@tired_nurse_ann', 'reading this on hour 14. ok. one more hour'],
];
/** Two of them, never the same pair twice in a row */
export const repliesTo = (n: number, bad: boolean): Reply[] => { const p = bad ? DRAGGING : CHEERING; return [p[(n * 5) % p.length], p[(n * 5 + 3) % p.length]]; };
