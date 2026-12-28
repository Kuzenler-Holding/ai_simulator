// Kullanım: node scripts/shots.mjs <dosya.html> <çıktı klasörü> ad=preview[@genişlik] ...
import { chromium } from 'playwright-core';
const [html, out, ...list] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const item of list) {
  const [name, rest] = item.split('=');
  const [spec, w] = rest.split('@');
  const p = await b.newPage({ viewport: { width: Number(w ?? 1240), height: w ? 860 : 900 } });
  p.on('pageerror', (e) => console.log(name, 'HATA', e.message));
  await p.goto(`${html}?preview=${spec}`, { waitUntil: 'load' });
  await p.waitForTimeout(1200);
  console.log(name, 'yatay taşma:', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await p.screenshot({ path: `${out}/${name}.png` });
  await p.close();
}
await b.close();
