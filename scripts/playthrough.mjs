/** Plays whole runs in a real browser: CHROME=... node scripts/playthrough.mjs <url> <screenshot-dir> [tag of one job] */
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const [url, out, only] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome' });

async function play(cls, width, height, tag) {
  const page = await (await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })).newPage();
  page.setDefaultTimeout(6000);
  const errors = [], wide = new Set(), scrolled = new Set(), shots = new Set(), seen = { flash: 0, big: 0, cards: 0, rescue: 0 };
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && errors.push(m.text()));
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('survive-the-ai-age') ?? '{}').state?.game);
  const shot = async (name) => { if (shots.has(name)) return; shots.add(name); await page.waitForTimeout(300); await page.screenshot({ path: `${out}/${tag}-${name}.png` }); };
  const has = (sel) => page.locator(sel).count();
  await page.goto(url);
  await shot('start');
  await page.getByRole('button', { name: cls }).click();
  await page.getByRole('button', { name: 'This is me' }).click();
  await shot('brief');
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('survive-the-ai-age')).state.game.phase === 'QUARTER_INTRO');
  let s, reloaded = false, last = '';
  for (let i = 0; i < 1500; i++) {
    s = await state();
    const o = await page.evaluate(() => { const side = document.querySelector('.side'), d = document.documentElement, b = [...document.querySelectorAll('.answer')].pop()?.getBoundingClientRect(); return [d.scrollWidth - innerWidth, b ? Math.round(b.bottom - (innerWidth >= 1024 && side ? side.getBoundingClientRect().bottom : innerHeight)) : 0, side ? side.scrollWidth - side.clientWidth : 0]; });
    if (o[0] > 0 || o[2] > 0) wide.add(`${s.phase}:${o[0]}/${o[2]}`);
    if (await has('.slate')) { if (await has('.past')) { seen.flash++; await shot('flashback'); } await page.locator('.slate').click({ timeout: 1500 }).catch(() => {}); await page.waitForTimeout(60); continue; }
    if (await has('.after[role=dialog]')) { seen.rescue++; await shot('rescue'); await page.getByRole('button', { name: 'Get up again' }).click(); continue; }
    if (s.phase === 'QUARTER_INTRO') {
      if ([0, 6, 9, 14].includes(s.qi)) await shot(`feed${s.qi}`);
      if (s.qi % 3 === 0) { await page.getByRole('tab', { name: 'Social media' }).click(); await shot('social'); await page.locator('.post .act', { hasText: 'Repost' }).first().click(); if (s.qi) await page.locator('.post .act', { hasText: 'Bot?' }).first().click(); }
      await page.getByRole('button', { name: 'Close the computer' }).click();
    } else if (s.phase === 'EVENT_DECK') {
      if (s.resolved) {
        const n = `${s.resolved.big ? 'big' : 'small'}${s.resolved.bond < 0 ? '-bad' : ''}`;
        if (s.qi > 1) await shot(`after-${n}`);
        await page.waitForTimeout(230); await page.locator('.script').getByRole('button', { name: 'Continue' }).click(); await page.waitForTimeout(60);
      } else {
        const id = s.deck[s.deckPos];
        if (id !== last) { last = id; seen.cards++; if (o[1] > 0) { await page.waitForTimeout(700); const low = await page.evaluate(() => Math.round([...document.querySelectorAll('.answer')].pop().getBoundingClientRect().bottom - (innerWidth >= 1024 ? document.querySelector('.side').getBoundingClientRect().bottom : innerHeight))); if (low > 0) scrolled.add(`${id}:${low}`); } }
        if ([0, 6, 14].includes(s.qi)) await shot(`card${s.qi}-${s.deckPos % 2}`);
        if (seen.cards === 9 && !reloaded) { reloaded = true; await page.reload(); if ((await state()).qi !== s.qi) errors.push('reload lost the run'); continue; }
        const open = page.locator('.answer:not(.locked)');
        await open.nth(Math.floor(Math.random() * (await open.count()))).click();
        await page.waitForFunction(() => { const g = JSON.parse(localStorage.getItem('survive-the-ai-age')).state.game; return !!g.resolved; });
        if ((await state()).resolved.big) seen.big++;
      }
    } else if (s.phase === 'ACTION_MARKET') {
      const grass = page.getByRole('button', { name: 'Touch grass' });
      await grass.click(); if (s.stats.sanity < 60) await grass.click();
      if (s.qi % 2 && s.time > 2) { const v = page.getByRole('button', { name: 'Have someone over' }); if (await v.count() && (await v.getAttribute('aria-disabled')) !== 'true') { await v.click(); await shot('visit'); await page.locator('.visit li button').first().click(); await page.waitForTimeout(500); await shot('guest'); await page.getByRole('button', { name: 'See them to the door' }).click(); } }
      if ([0, 7].includes(s.qi)) await shot(`time${s.qi}`);
      await page.getByRole('tab', { name: 'Side jobs' }).click();
      if (s.qi === 7) await shot('jobs');
      const free = page.locator('button:not([aria-disabled="true"])', { hasText: 'Start:' });
      if (s.time > 3 && s.hustles.length < 1 && (await free.count())) await free.first().click();
      await page.getByRole('tab', { name: 'Your money' }).click();
      if (s.qi === 7) await shot('money');
      await page.getByRole('button', { name: 'End the quarter' }).click();
    } else if (s.phase === 'QUARTER_SUMMARY') { if ([3, 10].includes(s.qi)) await shot(`bill${s.qi}`); await page.waitForTimeout(60); await page.locator('.side .btn-main').click(); }
    else if (s.phase === 'MINIGAME') {
      await page.getByRole('button', { name: 'Start' }).click({ timeout: 500 }).catch(() => {});
      await shot(`mini-${s.pendingMinigame}`);
      for (let k = 0; k < 14 && (await state()).phase === 'MINIGAME'; k++) {
        const b = page.getByRole('button', { name: /^(Continue|Next|Slop|Ship it.*|Next buyer|Count the cash|\[1\] Safe deal.*)$/ });
        if (await b.count()) await b.first().click(); else await page.locator('.sheet [role=button]:not([aria-disabled=true])').first().click({ timeout: 800 }).catch(() => {});
        await page.waitForTimeout(120);
      }
    } else break;
  }
  s = await state();
  await shot('lastnight');
  for (let k = 0; k < 12 && !(await has('article')); k++) { await page.locator('.after').click({ timeout: 800 }).catch(() => {}); await page.waitForTimeout(100); }
  await shot('ending');
  console.log(tag, s.endingId, `qi ${s.qi}`, JSON.stringify(seen), 'errors', errors, 'overflow-x', [...wide], 'last answer below the fold', [...scrolled].join(' '));
}
const jobs = [['White Collar', 1440, 900, 'office'], ['Student', 390, 844, 'student'], ['Basement Dweller', 1280, 720, 'neet'], ['White Collar', 390, 844, 'office-phone'], ['Student', 1440, 900, 'student2'], ['Basement Dweller', 360, 740, 'neet-phone'], ['Crypto Bro', 390, 844, 'bro'], ['Starving Artist', 1280, 720, 'artist'], ['Retiree', 1440, 900, 'retiree'], ['Retiree', 390, 844, 'retiree-phone']];
await Promise.all(jobs.filter((j) => !only || j[3] === only).map((j) => play(...j).catch((e) => console.log(j[3], 'FAILED', e.message.split('\n').slice(0, 6).join(' ')))));
await browser.close();
