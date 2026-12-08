import { useRef, type CSSProperties, type ReactNode } from "react";
import { useInView, useScrollFrame } from "../hooks";

/* Architectural line-work used as section backgrounds.
   Everything is drawn with hairline strokes — roof lines, framing, survey grids,
   topographic contours and the Winter Park ridge line. No boxes, no arches. */

type GProps = { className?: string; style?: CSSProperties };

/** Wrapper that drifts its content vertically while the page scrolls (parallax). */
export function Parallax({
  children,
  speed = 0.1,
  className = "",
  style,
}: { children: ReactNode; speed?: number } & GProps) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const parent = el.parentElement;
    if (!parent) return;
    const r = parent.getBoundingClientRect();
    const center = r.top + r.height / 2 - window.innerHeight / 2;
    el.style.transform = `translate3d(0, ${(-center * speed).toFixed(1)}px, 0)`;
  });
  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 ${className}`} style={style} aria-hidden>
      {children}
    </div>
  );
}

function Draw({ children, className = "", style }: { children: ReactNode } & GProps) {
  const [ref, inView] = useInView<HTMLDivElement>(0.05, "0px");
  return (
    <div ref={ref} className={`draw ${inView ? "in" : ""} ${className}`} style={style} aria-hidden>
      {children}
    </div>
  );
}

/** Long swooping roofline + post — echoes the Wilcox logo mark. */
export function RoofLine({ className = "", style }: GProps) {
  return (
    <Draw className={`pointer-events-none ${className}`} style={style}>
      <svg viewBox="0 0 1600 640" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        <path pathLength={1} d="M40 470 C 240 360 420 180 560 40 C 820 220 1240 360 1580 420" />
        <path pathLength={1} d="M52 486 C 260 370 440 200 560 62 C 840 236 1250 372 1570 424" opacity=".55" />
        <path pathLength={1} d="M360 250 L360 120 L440 120 L440 190" />
        <path pathLength={1} d="M376 130 L376 240 M424 130 L424 200" opacity=".5" />
        <path pathLength={1} d="M1040 270 L1050 600" />
        <path pathLength={1} d="M120 600 L1560 600" opacity=".4" />
        <path pathLength={1} d="M120 590 L120 610 M1560 590 L1560 610 M820 590 L820 610" opacity=".6" />
      </svg>
    </Draw>
  );
}

/** Survey / blueprint grid with dimension lines and registration crosses. */
export function Blueprint({ className = "", style }: GProps) {
  const lines: ReactNode[] = [];
  for (let i = 0; i <= 12; i++) {
    lines.push(<path key={`v${i}`} pathLength={1} d={`M${i * 100} 0 L${i * 100} 700`} opacity={i % 4 === 0 ? 0.9 : 0.35} />);
  }
  for (let j = 0; j <= 7; j++) {
    lines.push(<path key={`h${j}`} pathLength={1} d={`M0 ${j * 100} L1200 ${j * 100}`} opacity={j % 4 === 0 ? 0.9 : 0.35} />);
  }
  return (
    <Draw className={`pointer-events-none ${className}`} style={style}>
      <svg viewBox="0 0 1200 700" fill="none" stroke="currentColor" strokeWidth="1" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        {lines}
        {/* dimension line */}
        <path pathLength={1} d="M200 640 L900 640 M200 628 L200 652 M900 628 L900 652 M214 646 L200 640 L214 634 M886 646 L900 640 L886 634" strokeWidth="1.4" />
        {/* registration crosses */}
        <path pathLength={1} d="M300 190 L300 230 M280 210 L320 210 M1000 390 L1000 430 M980 410 L1020 410" strokeWidth="1.4" />
        {/* diagonal plan lines */}
        <path pathLength={1} d="M100 560 L500 160 L700 160 L1100 560" strokeWidth="1.6" opacity=".7" />
      </svg>
    </Draw>
  );
}

/** Topographic contour lines — Colorado terrain. */
export function Contours({ className = "", style, lines = 14, seed = 0 }: GProps & { lines?: number; seed?: number }) {
  const paths: ReactNode[] = [];
  const W = 1600;
  const H = 800;
  for (let k = 0; k < lines; k++) {
    let d = "";
    for (let x = 0; x <= W; x += 40) {
      const y =
        (H * (k + 1)) / (lines + 1) +
        Math.sin(x * 0.0038 + k * 0.55 + seed) * 46 +
        Math.sin(x * 0.0105 + k * 1.2 + seed * 2) * 16;
      d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)} `;
    }
    paths.push(<path key={k} pathLength={1} d={d} opacity={k % 4 === 0 ? 0.95 : 0.45} />);
  }
  return (
    <Draw className={`pointer-events-none ${className}`} style={style}>
      <svg viewBox={`0 0 ${W} ${H}`} fill="none" stroke="currentColor" strokeWidth="1.1" className="h-full w-full" preserveAspectRatio="none">
        {paths}
      </svg>
    </Draw>
  );
}

/** Layered mountain ridge line (Winter Park skyline). */
export function Ridge({ className = "", style }: GProps) {
  const layers = [
    "0,300 120,210 200,250 330,120 420,190 520,90 640,220 730,160 860,260 980,140 1100,230 1220,170 1340,280 1440,230 1600,300",
    "0,340 90,280 210,320 360,220 470,290 600,200 700,280 840,230 960,310 1090,240 1230,300 1380,250 1500,320 1600,340",
    "0,380 160,330 260,360 400,300 540,350 690,310 800,360 950,320 1080,370 1260,330 1400,372 1600,370",
  ];
  return (
    <Draw className={`pointer-events-none ${className}`} style={style}>
      <svg viewBox="0 0 1600 420" fill="none" stroke="currentColor" strokeWidth="1.3" className="h-full w-full" preserveAspectRatio="none">
        {layers.map((d, i) => (
          <polyline key={i} pathLength={1} points={d} opacity={1 - i * 0.28} />
        ))}
      </svg>
    </Draw>
  );
}

/** Gable roof truss drawing. */
export function Truss({ className = "", style }: GProps) {
  return (
    <Draw className={`pointer-events-none ${className}`} style={style}>
      <svg viewBox="0 0 700 360" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
        <path pathLength={1} d="M20 320 L680 320" />
        <path pathLength={1} d="M20 320 L350 50 L680 320" />
        <path pathLength={1} d="M350 50 L350 320" />
        <path pathLength={1} d="M350 320 L185 185 M350 320 L515 185" />
        <path pathLength={1} d="M185 185 L185 320 M515 185 L515 320" opacity=".5" />
        <path pathLength={1} d="M20 345 L680 345 M20 335 L20 355 M680 335 L680 355 M350 335 L350 355" opacity=".6" />
        <path pathLength={1} d="M14 308 L6 320 M686 308 L694 320" opacity=".6" />
      </svg>
    </Draw>
  );
}

/** Scattered registration crosses — subtle detail layer. */
export function Crosses({ className = "", style }: GProps) {
  const pts = [
    [60, 80],
    [300, 260],
    [520, 60],
    [760, 220],
    [980, 90],
    [1180, 300],
    [200, 440],
    [640, 420],
    [1040, 480],
  ];
  return (
    <svg viewBox="0 0 1300 560" fill="none" stroke="currentColor" strokeWidth="1.2" className={`pointer-events-none h-full w-full ${className}`} style={style} aria-hidden preserveAspectRatio="xMidYMid slice">
      {pts.map(([x, y], i) => (
        <path key={i} d={`M${x - 9} ${y} L${x + 9} ${y} M${x} ${y - 9} L${x} ${y + 9}`} />
      ))}
    </svg>
  );
}
