// Usage: node scripts/shots.mjs <url> <out dir> name=preview[@width] ...
import { chromium } from 'playwright-core';
const [html, out, ...list] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
await Promise.all(list.map(async (item) => {
  const [name, rest] = item.split('=');
  const [spec, w] = rest.split('@');
  const p = await b.newPage({ viewport: { width: Number(w ?? 1440), height: w && w < 600 ? 860 : 900 } });
  p.on('pageerror', (e) => console.log(name, 'ERROR', e.message));
  await p.goto(`${html}?preview=${spec}`, { waitUntil: 'load' });
  await p.waitForTimeout(1200);
  console.log(name, 'overflow-x:', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await p.screenshot({ path: `${out}/${name}.png` });
  await p.close();
}))
await b.close();
