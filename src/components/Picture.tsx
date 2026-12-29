import { useEffect, useRef, useState } from 'react';
import { sfx } from '../lib/audio';
import { foley } from '../lib/foley';
import { drawPicture, type Shot } from '../lib/shareCard';

const NAME = 'survive-the-ai-age.png';
/** One moment as a picture to send to somebody. Drawn here, sent nowhere. */
export function Picture({ shot, onClose }: { shot: Shot; onClose(): void }) {
  const [pic, setPic] = useState<{ url: string; blob: Blob } | null>(null), [said, setSaid] = useState(''), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let url = '', gone = false;
    foley.shutter(); box.current?.focus();
    drawPicture(shot).then((blob) => { if (gone) return; url = URL.createObjectURL(blob); setPic({ url, blob }); }, () => setSaid('The camera broke. Try again.'));
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', key);
    return () => { gone = true; window.removeEventListener('keydown', key); if (url) URL.revokeObjectURL(url); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const touch = matchMedia('(pointer: coarse)').matches, file = pic && new File([pic.blob], NAME, { type: 'image/png' }), canShare = touch && !!file && !!navigator.canShare?.({ files: [file] });
  const save = async () => {
    if (!pic || !file) return;
    if (canShare) { await navigator.share({ files: [file] }).catch(() => {}); return; }
    const a = document.createElement('a'); a.href = pic.url; a.download = NAME; a.click();
    setSaid('Not in your downloads? Right-click the picture and save it.');
  };
  const copy = async () => { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': pic!.blob })]); setSaid('Copied. Paste it anywhere.'); sfx.good(); } catch { setSaid('Right-click the picture and copy it.'); } };
  return (
    <div ref={box} tabIndex={-1} className="picture" role="dialog" aria-modal="true" aria-label="Picture" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}>
        {pic ? <img src={pic.url} alt={`${shot.lead}. ${shot.text}`} /> : <p>{said || 'Developing.'}</p>}
        <div className="flex flex-wrap justify-center gap-2">
          <button className="btn btn-main" onClick={save}>{canShare ? 'Share' : 'Save'}</button>
          {!touch && <button className="btn" onClick={copy}>Copy</button>}
          <button className="btn" onClick={onClose}>Back</button>
        </div>
        {pic && <p role="status">{said || (touch ? 'You can also hold the picture to save it.' : '')}</p>}
      </div>
    </div>
  );
}
/** Out of its context a joke about somebody real reads like a claim, so those stay in the game */
export const SAFE = (t: string) => !/openai|chatgpt|gpt-|nvidia|google|gemini|meta\b|microsoft|copilot|apple\b|amazon|aws|anthropic|claude|deepseek|midjourney|disney|ghibli|netflix|hollywood|tesla|elon|musk|altman|huang|zucker|drake|weeknd|sora\b|suno|klarna|duolingo|linkedin|reddit|twitter|tiktok|youtube|spotify|uber|willy wonka|coca|pope|balenciaga|scarlett|marvel|studio g/i.test(t);
