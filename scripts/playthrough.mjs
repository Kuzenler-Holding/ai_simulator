/** Plays whole runs in a real browser: node scripts/playthrough.mjs <url> <screenshot-dir> */
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const [url, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome' });

async function play(cls, width, height, tag) {
  const page = await (await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })).newPage();
  page.setDefaultTimeout(4000);
  const errors = [], wide = new Set(), scrolled = new Set(), shots = new Set();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && errors.push(m.text()));
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('survive-the-ai-age') ?? '{}').state?.game);
  const shot = async (name) => { if (shots.has(name)) return; shots.add(name); await page.waitForTimeout(250); await page.screenshot({ path: `${out}/${tag}-${name}.png`, fullPage: true }); };
  await page.goto(url);
  await shot('start');
  await page.getByRole('button', { name: cls }).click();
  let cards = 0, s;
  for (let i = 0; i < 700; i++) {
    s = await state();
    const o = await page.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight]);
    if (o[0] > 0) wide.add(`${s.phase}:${o[0]}`);
    if (s.phase === 'EVENT_DECK' && o[1] > 0) scrolled.add(`${s.deck[s.deckPos]}${s.resolved ? '!' : ''}:${o[1]}`);
    if (s.phase === 'QUARTER_INTRO') { if ([0, 9, 14].includes(s.qi)) await shot(`news${s.qi}`); await page.getByRole('button', { name: 'Live through it' }).click(); }
    else if (s.phase === 'EVENT_DECK') {
      if (s.resolved) { if (s.qi === 5) await shot('result'); await page.waitForTimeout(360); await page.getByRole('button', { name: 'Continue' }).click(); await page.waitForTimeout(150); }
      else {
        if (s.qi === 6 || s.qi === 0 || s.qi === 14) await shot(`card${s.qi}`);
        const open = page.locator('.answer:not(.locked)');
        await open.nth(Math.floor(Math.random() * (await open.count()))).click();
        cards++;
        await page.waitForTimeout(150);
      }
      if (cards === 9 && !s.resolved) { await page.reload(); if ((await state()).qi !== s.qi) errors.push('reload lost the run'); }
    } else if (s.phase === 'ACTION_MARKET') {
      const grass = page.locator('li', { hasText: 'Touch grass' }).getByRole('button');
      await grass.click();
      if (s.stats.sanity < 60) await grass.click();
      const free = page.locator('button:not([aria-disabled="true"])', { hasText: '2 time' });
      if (s.time > 3 && s.hustles.length < 1 && (await free.count())) await free.first().click();
      if (s.qi === 7 || s.qi === 0) await shot(`ledger${s.qi}`);
      await page.getByRole('button', { name: /End the quarter/ }).click();
    } else if (s.phase === 'QUARTER_SUMMARY') { if ([3, 10].includes(s.qi)) await shot(`summary${s.qi}`); await page.locator('.btn-main').click(); }
    else if (s.phase === 'MINIGAME') {
      await page.getByRole('button', { name: 'Start' }).click({ timeout: 500 }).catch(() => {});
      await shot(`mini-${s.pendingMinigame}`);
      for (let k = 0; k < 14 && (await state()).phase === 'MINIGAME'; k++) {
        const b = page.getByRole('button', { name: /^(Continue|Next|Slop|Ship it.*)$/ });
        if (await b.count()) await b.first().click(); else await page.locator('.sheet [role=button]:not([aria-disabled=true])').first().click().catch(() => {});
        await page.waitForTimeout(120);
      }
    } else break;
  }
  s = await state();
  await page.waitForTimeout(500);
  await shot('ending');
  console.log(tag, s.endingId, `qi ${s.qi}`, `${cards} cards`, 'errors', errors, 'overflow-x', [...wide], 'cards that scroll', [...scrolled]);
}
const jobs = [['White Collar', 1440, 900, 'office'], ['Student', 390, 844, 'student'], ['Basement Dweller', 1280, 720, 'neet'], ['White Collar', 390, 844, 'office-phone'], ['Student', 1440, 900, 'student2'], ['Basement Dweller', 390, 844, 'neet-phone']];
await Promise.all(jobs.map((j) => play(...j).catch((e) => console.log(j[3], 'FAILED', e.message.split('\n').slice(0, 4).join(' ')))));
await browser.close();
