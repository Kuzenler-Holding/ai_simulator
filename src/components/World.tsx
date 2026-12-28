import { memo, useEffect, useMemo, useRef } from 'react';
import { MARKET } from '../data/market';
import { ROUTES } from '../data/routes';
import type { RouteId } from '../types/game';

interface Props { qi: number; route: RouteId | null; /** changes whenever the Core should react */ pulse: number; menu?: boolean }

const SIGNS = [
  ['ASK ME ANYTHING', 'HANDS: 6 FINGERS'], ['50 SECRET PROMPTS', 'AI WILL NOT REPLACE YOU*'], ['NOW WITH ✦ AI ✦', 'TWO R\'S'],
  ['AGENTS HIRING AGENTS', 'NO HUMANS NEEDED'], ['KIDNEY PLAN: AD-FREE', 'SKIP AD IN 15'],
];
const ERA_INDEX = { classic_2022: 0, hype_2023: 1, purple_2024: 2, agent_2025: 3, slop_ad_2026: 4 } as const;

function seeded(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

/** Full-screen backdrop: the AI Core hangs over a city that grows with every quarter. */
export const World = memo(function World({ qi, route, pulse, menu = false }: Props) {
  const era = ERA_INDEX[MARKET[qi].eraTheme];
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true"
      style={{ background: `radial-gradient(75% 62% at ${menu ? 60 : 20}% 36%, var(--mid), transparent), linear-gradient(var(--deep), color-mix(in srgb, var(--mid) 55%, var(--deep)) 75%, var(--deep))`, transition: 'background 1s' }}>
      <Core qi={qi} era={era} route={route} pulse={pulse} menu={menu} />
      <Skyline qi={qi} era={era} />
    </div>
  );
});

function Core({ qi, era, route, pulse, menu }: { qi: number; era: number; route: RouteId | null; pulse: number; menu: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const kick = useRef(0);
  useEffect(() => { kick.current = 1; }, [pulse]);
  useEffect(() => {
    const cv = ref.current!;
    const g = cv.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = 500 + qi * 45;
    const pts = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.399963;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue('--accent').trim();
    const hot = route ? ROUTES[route].color : css.getPropertyValue('--hot').trim();
    let frame = 0, last = 0;
    const draw = (t: number) => {
      if (!still) frame = requestAnimationFrame(draw);
      if (t - last < 32 && !still) return;
      last = t;
      const dpr = Math.min(devicePixelRatio, 1.5);
      const w = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      kick.current *= 0.94;
      const R = Math.min(w * 0.42, h * (0.13 + qi * 0.0165)) * (1 + kick.current * 0.12);
      const cx = w >= 1024 ? w * (menu ? 0.6 : 0.165) : w * 0.5, cy = h * (w >= 1024 ? 0.36 : 0.3);
      const rot = t * 0.00012 * (1 + era * 0.35);
      const glow = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.5);
      glow.addColorStop(0, accent + '66'); glow.addColorStop(0.55, accent + '22'); glow.addColorStop(1, accent + '00');
      g.fillStyle = glow;
      g.fillRect(cx - R * 1.5, cy - R * 1.5, R * 3, R * 3);
      // rings: one more per era
      g.lineWidth = 1.4;
      for (let i = 0; i <= era; i++) {
        g.strokeStyle = i % 2 ? hot : accent;
        g.globalAlpha = 0.55;
        g.beginPath();
        g.ellipse(cx, cy, R * (1.18 + i * 0.13), R * (0.22 + i * 0.05), -0.35 + i * 0.32, rot * 9 + i, rot * 9 + i + 4.6);
        g.stroke();
      }
      const sin = Math.sin(rot * 6), cos = Math.cos(rot * 6);
      for (let i = 0; i < pts.length; i++) {
        const [x, y, z] = pts[i];
        const wob = 1 + Math.sin(t * 0.0016 + i * 0.7) * (0.012 + era * 0.008) + kick.current * 0.2 * ((i * 37) % 10) / 10;
        const X = (x * cos - z * sin) * wob, Z = x * sin + z * cos;
        g.globalAlpha = 0.18 + (Z + 1) * 0.4;
        g.fillStyle = i % 11 === 0 ? hot : accent;
        const s = 1 + (Z + 1) * 1.1;
        g.fillRect(cx + X * R, cy + y * wob * R, s, s);
      }
      // the pupil: it looks at you more directly every year
      g.globalAlpha = 0.9;
      g.fillStyle = hot;
      g.beginPath();
      g.ellipse(cx + Math.sin(t * 0.0005) * R * 0.12 * (1 - era / 6), cy + R * 0.06, R * 0.07, R * (0.1 + era * 0.035), 0, 0, 7);
      g.fill();
      g.globalAlpha = 1;
    };
    draw(performance.now());
    return () => cancelAnimationFrame(frame);
  }, [qi, era, route, menu]);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

function Skyline({ qi, era }: { qi: number; era: number }) {
  const layers = useMemo(() => [0, 1, 2].map((d) => {
    const rnd = seeded(91 + d * 57);
    const out: { x: number; w: number; h: number; roof: number; lit: number[] }[] = [];
    let x = -20;
    while (x < 1620) {
      const w = 34 + rnd() * (34 + d * 26);
      const base = [230, 175, 110][d] + rnd() * [170, 150, 90][d];
      const grow = 1 + (qi / 17) * (rnd() < 0.35 ? 0.95 : 0.25);
      out.push({ x, w, h: base * grow, roof: Math.floor(rnd() * 4), lit: Array.from({ length: d === 0 ? 0 : 16 }, () => rnd()) });
      x += w + (rnd() < 0.2 ? 12 : 1);
    }
    return out;
  }), [qi]);
  const signs = SIGNS[era];
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
      <defs>
        {[0, 1, 2].map((d) => (
          <linearGradient key={d} id={`b${d}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={`color-mix(in srgb, var(--glow) ${[48, 26, 10][d]}%, var(--deep))`} />
            <stop offset="1" stopColor={`color-mix(in srgb, var(--mid) ${[70, 40, 12][d]}%, var(--deep))`} />
          </linearGradient>
        ))}
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--glow)" stopOpacity="0" /><stop offset="1" stopColor="var(--glow)" stopOpacity=".5" /></linearGradient>
      </defs>
      {layers.map((bs, d) => (
        <g key={d}>
          {bs.map((b, i) => {
            const y = 900 - b.h - (2 - d) * 40;
            return (
              <g key={i}>
                <path fill={`url(#b${d})`} d={b.roof === 0 ? `M${b.x} 900V${y + 24}L${b.x + b.w * 0.4} ${y}H${b.x + b.w}V900z` : b.roof === 1 ? `M${b.x} 900V${y}h${b.w}V900z` : `M${b.x} 900V${y + 14}h${b.w * 0.2}V${y}h${b.w * 0.6}v14h${b.w * 0.2}V900z`} />
                <path d={`M${b.x + b.w - 1} ${y + 14}V900`} stroke="var(--accent)" strokeWidth={d + 0.6} opacity={0.14 + d * 0.1} />
                {b.roof === 3 && <path d={`M${b.x + b.w / 2} ${y}v-34`} stroke="var(--accent)" strokeWidth="2" opacity=".6" />}
                {b.lit.map((l, k) => l > 0.5 && <rect key={k} x={b.x + 7 + (k % 3) * ((b.w - 14) / 3)} y={y + 28 + Math.floor(k / 3) * 21} width={(b.w - 20) / 4} height="4" fill={l > 0.88 ? 'var(--hot)' : 'var(--accent)'} opacity={0.25 + l * 0.5} />)}
              </g>
            );
          })}
          <rect y={560} width="1600" height="340" fill="url(#haze)" opacity={[0.5, 0.35, 0.12][d]} />
          {d === 1 && [[1290, 452, 252], [395, 470, 236]].map(([x, y, w], i) => (
            <g key={x} transform={`translate(${x} ${y})`} style={{ font: '700 21px "Chakra Petch"' }}>
              <rect width={w} height="46" fill="var(--deep)" stroke={i ? 'var(--accent)' : 'var(--hot)'} strokeWidth="2.5" /><rect x="5" y="5" width={w - 10} height="36" fill={i ? 'var(--accent)' : 'var(--hot)'} opacity=".14" />
              <text x={w / 2} y="30" textAnchor="middle" fill={i ? 'var(--accent)' : 'var(--hot)'} textLength={signs[i].length > 17 ? w - 24 : undefined} lengthAdjust="spacingAndGlyphs">{signs[i]}</text>
              <path d={`M20 46v90M${w - 20} 46v90`} stroke="var(--line)" strokeWidth="4" />
            </g>
          ))}
        </g>
      ))}
      {Array.from({ length: 2 + era * 2 }, (_, i) => (
        <g key={i} style={{ animation: `fly ${17 + i * 5}s linear -${i * 7}s infinite${i % 2 ? ' reverse' : ''}` }}>
          <path d={`M0 ${430 + ((i * 53) % 210)}h${i % 2 ? 70 : -70}`} stroke={i % 3 ? 'var(--accent)' : 'var(--hot)'} strokeWidth="2" opacity=".4" />
          <rect x="-6" y={427 + ((i * 53) % 210)} width="13" height="5" rx="2" fill="#fff" />
        </g>
      ))}
    </svg>
  );
}
