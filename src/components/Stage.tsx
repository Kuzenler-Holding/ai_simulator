import { motion, useReducedMotion } from 'framer-motion';
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { LAST_QI } from '../data/market';
import { eraOf } from './ui';

export type ModelMood = 'neutral' | 'bored' | 'wide';
interface Props {
  qi: number;
  /** -1 left, 1 right: where the Model looks */
  look?: number;
  mood?: ModelMood;
  /** Ground strip at the bottom, usually the Timeline. The Model rises from behind it. */
  footer?: ReactNode;
  children: ReactNode;
}
interface Disc { x: number; y: number; r: number; eyeY: number; eye: number }

/**
 * Flat field with the Model behind the content.
 * The Model finds its place from an empty element in the content:
 *   <ModelGap/>            it peeks over whatever comes next (the card); `fit` keeps it no wider than that
 *   <div data-model="sun"> it rises out of the bottom of this box
 */
export function Stage({ qi, look = 0, mood = 'neutral', footer, children }: Props) {
  const main = useRef<HTMLDivElement>(null);
  const [disc, setDisc] = useState<Disc | null>(null);
  const still = useReducedMotion();
  const t = Math.min(1, qi / LAST_QI);

  useLayoutEffect(() => { document.documentElement.dataset.era = eraOf(qi); }, [qi]);

  useLayoutEffect(() => {
    const root = main.current!;
    const measure = () => {
      const el = [...root.querySelectorAll<HTMLElement>('[data-model]')].find((n) => n.offsetWidth > 0);
      if (!el) return setDisc(null);
      const a = el.getBoundingClientRect(), b = root.getBoundingClientRect();
      const x = a.left - b.left + a.width / 2, top = a.top - b.top;
      let next: Disc;
      if (el.dataset.model === 'sun') {
        const r = (Math.min(a.width, a.height * 1.5) / 2) * (0.6 + 0.4 * t);
        const y = top + a.height + r * (0.35 - 0.6 * t);
        next = { x, y, r, eyeY: r * 0.58, eye: r * 0.42 };
      } else {
        const h = a.height;
        // Tall enough to be cut by the ground, like a sun, unless it only has to hide behind one portrait.
        const r = el.dataset.fit ? a.width * 0.46 : (b.height - top) * (0.54 + 0.2 * t);
        next = { x, y: top + r, r, eyeY: h * 0.56, eye: h * 0.62 };
      }
      setDisc((d) => (d && Object.keys(next).every((k) => Math.abs(d[k as keyof Disc] - next[k as keyof Disc]) < 0.5) ? d : next));
    };
    measure();
    const size = new ResizeObserver(measure);
    size.observe(root);
    const tree = new MutationObserver(measure);
    tree.observe(root, { childList: true, subtree: true, characterData: true });
    document.fonts?.ready.then(measure);
    return () => { size.disconnect(); tree.disconnect(); };
  }, [t]);

  const lid = mood === 'bored' ? 0.42 : 0;
  const pupil = mood === 'wide' ? 0.34 : 0.48;
  const move = { duration: still ? 0 : 0.45, ease: [0.2, 0.8, 0.2, 1] as const };
  return (
    <div className="flex min-h-dvh flex-col" style={{ '--t': t } as CSSProperties}>
      <div ref={main} className="relative isolate flex flex-1 flex-col overflow-clip">
        {disc && (
          <motion.div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 -z-10 rounded-full bg-(--ink)"
            initial={still ? false : { x: disc.x - disc.r, y: disc.y - disc.r + 60, width: disc.r * 2, height: disc.r * 2 }}
            animate={{ x: disc.x - disc.r, y: disc.y - disc.r, width: disc.r * 2, height: disc.r * 2 }} transition={move}>
            <motion.div className="absolute left-1/2 overflow-hidden rounded-full bg-(--paper)" initial={false}
              animate={{ x: -disc.eye / 2 + look * disc.eye * 0.35, top: disc.eyeY - disc.eye / 2, width: disc.eye, height: disc.eye }} transition={move}>
              <motion.div className="absolute rounded-full bg-(--ink)" initial={false}
                animate={{ left: `${50 - pupil * 50 + look * 20}%`, top: `${50 - pupil * 50 + 12}%`, width: `${pupil * 100}%`, height: `${pupil * 100}%` }} transition={move} />
              <motion.div className="absolute inset-x-0 top-0 bg-(--ink)" initial={false} animate={{ height: `${lid * 100}%` }} transition={move} />
            </motion.div>
          </motion.div>
        )}
        {children}
      </div>
      {footer && <div className="relative bg-(--field-2) transition-colors duration-[400ms]">{footer}</div>}
    </div>
  );
}

/** Room above the card for the Model to look over it. Grows with the quarter. */
export const ModelGap = ({ fit = false, className = '' }: { fit?: boolean; className?: string }) => (
  <div data-model="peek" data-fit={fit || undefined} aria-hidden="true" className={`shrink-0 ${className}`} style={{ height: 'min(calc((5.4 + 5.6 * var(--t)) * 1dvh), calc(7vw + 26px))' }} />
);
