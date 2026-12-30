import { useEffect, useRef, type ReactNode } from 'react';
import { sfx } from '../lib/audio';

/** Plain paper panel from the right, used by the feed and the menu. */
export function Drawer({ title, onClose, children }: { title: string; onClose(): void; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    sfx.swipe();
    const before = document.activeElement as HTMLElement | null;
    box.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const f = [...box.current!.querySelectorAll<HTMLElement>('button, a[href], input')], i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0]?.focus(); }
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); before?.focus(); };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#000a]" onClick={onClose}>
      <div ref={box} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-[440px] overflow-y-auto bg-(--paper) p-6 outline-none">
        <div className="mb-5 flex items-center justify-between"><h2 className="text-[34px]">{title}</h2><button className="link px-2 font-bold" onClick={onClose}>Close</button></div>
        {children}
      </div>
    </div>
  );
}
