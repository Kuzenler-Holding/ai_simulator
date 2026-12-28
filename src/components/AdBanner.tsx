import { useState } from 'react';
import { sfx } from '../lib/audio';

const ADS = [
  { text: 'Tired of ads? Upgrade to the Kidney Plan. You have two.', cta: 'Donate now' },
  { text: 'You seem lonely at this hour. 40% off scented candles for one.', cta: 'Light up' },
  { text: 'Your chat about your ex has been sponsored by GoFish Insurance.', cta: 'Get a quote' },
  { text: 'Doctors hate this prompt. Doctors have been replaced by this prompt.', cta: 'See prompt' },
];

/** 2026 without the $200 plan: it covers your own timeline, and the close button would rather not. */
export function AdBanner({ seed }: { seed: number }) {
  const [tries, setTries] = useState(0);
  const ad = ADS[seed % ADS.length];
  if (tries >= 3) return null;
  return (
    <aside aria-label="Fake advertisement" className="ad fixed inset-x-0 bottom-0 z-40 flex min-h-[76px] items-center gap-3 px-4 py-2 text-white md:px-8">
      <p className="flex-1 text-[16px] font-semibold leading-tight md:text-[20px]">{ad.text} <span className="block text-[14px] font-normal">Not a real ad.<span className="max-md:hidden"> It only feels like one.</span></span></p>
      <button className="btn !min-h-11 !px-3 text-[16px]" onClick={() => { sfx.error(); setTries(0); }}>{ad.cta}</button>
      <button aria-label="Close the ad" className="grid size-11 place-items-center text-[26px] font-bold" style={{ order: tries === 1 ? -1 : 0, scale: tries === 2 ? '.6' : '1' }} onClick={() => { sfx.tap(); setTries(tries + 1); }}>×</button>
    </aside>
  );
}
