import { useRef } from "react";
import { img, imgRatio } from "../images";
import { clamp, useScrollFrame } from "../hooks";
import { Blueprint, RoofLine } from "./Graphics";
import { PHONE } from "../data";

/**
 * Hero — cloned from konkelectrical.com: a pinned stage where scrolling flies the camera
 * through a corridor of project photographs (3D planes) while headline beats cross-fade.
 */
const STEP = 460; // px between planes along z
// [image index, x (vw from centre), y (vh from centre), width (vw)]
const PLANES: [number, number, number, number][] = [
  [0, -27, -14, 30],
  [7, 28, 16, 27],
  [17, -30, 20, 24],
  [12, 26, -18, 28],
  [28, -24, -6, 30],
  [11, 29, 6, 26],
  [16, -29, 18, 25],
  [5, 25, -16, 28],
  [26, -27, -12, 29],
  [20, 28, 14, 27],
  [4, -28, 16, 26],
  [13, 25, -14, 29],
  [10, -26, -4, 28],
  [23, 29, 12, 25],
  [29, -25, 16, 29],
];

const BEATS = [
  { c: 0.31, eyebrow: "Ground up", title: "Custom homes", text: "High end residential construction, built around how you live — from the Denver Metro to the mountains." },
  { c: 0.5, eyebrow: "Reimagined", title: "Remodels & additions", text: "Master suites, pop-tops and whole-home transformations delivered on schedule and on budget." },
  { c: 0.69, eyebrow: "At the base of the resort", title: "Winter Park", text: "For-sale development projects and mountain homes crafted for the Colorado high country." },
];

export default function Hero({ ready }: { ready: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const planeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const introRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const bgG = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const el = wrap.current;
    if (!el) return;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const total = el.offsetHeight - vh;
    const p = clamp(-el.getBoundingClientRect().top / total);
    const cam = p * (PLANES.length * STEP + 900);
    const mobile = vw < 768;

    PLANES.forEach(([, x, y], i) => {
      const node = planeRefs.current[i];
      if (!node) return;
      const d = i * STEP + 1100 - cam;
      const fadeIn = clamp((3000 - d) / 1000);
      const fadeOut = clamp((d + 120) / 420);
      node.style.opacity = String(Math.min(fadeIn, fadeOut) * clamp(p / 0.06) * 0.95);
      const xx = mobile ? x * 0.55 : x;
      node.style.transform = `translate(-50%,-50%) translate3d(${xx}vw, ${y}vh, ${-d}px)`;
      node.style.visibility = d > 3100 || d < -200 ? "hidden" : "visible";
    });

    const fade = (c: number, hold = 0.05, ramp = 0.05) => clamp(1 - (Math.abs(p - c) - hold) / ramp);
    BEATS.forEach((b, i) => {
      const n = beatRefs.current[i];
      if (!n) return;
      const o = fade(b.c);
      n.style.opacity = String(o);
      n.style.transform = `translate3d(0, ${(1 - o) * 30 * (p < b.c ? 1 : -1)}px, 0)`;
    });
    if (introRef.current) {
      const o = clamp(1 - (p - 0.04) / 0.08);
      introRef.current.style.opacity = String(o);
      introRef.current.style.transform = `translate3d(0, ${-(1 - o) * 60}px, 0)`;
    }
    if (finalRef.current) {
      const o = clamp((p - 0.86) / 0.07);
      finalRef.current.style.opacity = String(o);
      finalRef.current.style.pointerEvents = o > 0.5 ? "auto" : "none";
      finalRef.current.style.transform = `translate3d(0, ${(1 - o) * 40}px, 0)`;
    }
    if (plate.current) plate.current.style.opacity = String(clamp(1 - p / 0.07));
    if (bar.current) bar.current.style.transform = `scaleY(${p})`;
    if (bgG.current) bgG.current.style.transform = `translate3d(0, ${-p * 22}vh, 0)`;
  });

  const line = (children: React.ReactNode, delay: number) => (
    <span className="block overflow-hidden pb-[0.12em]">
      <span
        className="block"
        style={{
          transform: ready ? "none" : "translateY(110%)",
          transition: `transform 1.2s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        }}
      >
        {children}
      </span>
    </span>
  );

  return (
    <div id="hero" ref={wrap} className="relative bg-deep" style={{ height: "640vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden text-white">
        {/* opening plate — same frame the preloader expands into */}
        <div ref={plate} className="absolute inset-0 z-[1]">
          <img src={img(1, 2500)} alt="Mountain home by Wilcox Custom Builders" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* line-work ground behind the flight */}
        <div ref={bgG} className="pointer-events-none absolute inset-x-0 -top-[10vh] z-0 h-[140vh] text-white/[0.09]" aria-hidden>
          <Blueprint className="absolute inset-0" />
          <RoofLine className="absolute left-0 top-[18%] h-[60%] w-full text-white/[0.16]" />
        </div>
        <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]" />

        {/* flight corridor */}
        <div className="absolute inset-0 z-[3]" style={{ perspective: "850px", perspectiveOrigin: "50% 50%" }}>
          {PLANES.map(([i, , , w], k) => (
            <div
              key={k}
              ref={(n) => {
                planeRefs.current[k] = n;
              }}
              className="absolute left-1/2 top-1/2 overflow-hidden"
              style={{ width: `${w * (typeof window !== "undefined" && window.innerWidth < 768 ? 1.5 : 1)}vw`, aspectRatio: `${imgRatio(i)}`, opacity: 0, willChange: "transform, opacity" }}
            >
              <img src={img(i, 1000)} alt="" className="h-full w-full object-cover" draggable={false} />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          ))}
        </div>

        {/* intro headline */}
        <div ref={introRef} className="absolute inset-0 z-[5] flex flex-col items-center justify-center px-6 text-center will-change-transform">
          <p
            className="eyebrow mb-7 text-white/85"
            style={{ opacity: ready ? 1 : 0, transition: "opacity 1.2s ease 0.3s" }}
          >
            Denver Metro &amp; Winter Park, Colorado
          </p>
          <h1 className="display text-[clamp(52px,9.4vw,168px)] font-light text-white" style={{ textShadow: "0 2px 40px rgba(0,0,0,.35)" }}>
            {line("Custom homes", 0.15)}
            {line(
              <>
                <em className="pr-[0.12em] font-light italic text-white/80">and</em>remodels
              </>,
              0.3
            )}
          </h1>
          <p
            className="mt-9 max-w-xl text-[15px] font-light tracking-[0.08em] text-white/90 md:text-[17px]"
            style={{ opacity: ready ? 1 : 0, transition: "opacity 1.2s ease 0.9s" }}
          >
            High end custom home building services
          </p>
        </div>

        {/* beats */}
        {BEATS.map((b, i) => (
          <div
            key={b.title}
            ref={(n) => {
              beatRefs.current[i] = n;
            }}
            className="pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-center px-6 text-center opacity-0"
          >
            <p className="eyebrow mb-5 text-white/80">{b.eyebrow}</p>
            <h2 className="display text-[clamp(44px,7vw,120px)] font-light" style={{ textShadow: "0 2px 40px rgba(0,0,0,.55)" }}>
              {b.title}
            </h2>
            <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-white/90 md:text-[17px]" style={{ textShadow: "0 1px 20px rgba(0,0,0,.6)" }}>
              {b.text}
            </p>
          </div>
        ))}

        {/* final enquiry beat */}
        <div ref={finalRef} className="absolute inset-0 z-[6] flex flex-col items-center justify-center px-6 text-center opacity-0">
          <p className="eyebrow mb-5 text-white/80">Like what you see?</p>
          <h2 className="display text-[clamp(52px,9vw,150px)] font-light">
            Send an
            <br />
            enquiry
          </h2>
          <a href="#contact" className="btn-fill mt-10 text-white">
            Start a conversation · {PHONE}
          </a>
        </div>

        {/* scroll cue + progress */}
        <div
          className="absolute bottom-8 left-1/2 z-[7] flex -translate-x-1/2 flex-col items-center gap-3 text-white/80"
          style={{ opacity: ready ? 1 : 0, transition: "opacity 1s ease 1.4s" }}
        >
          <span className="eyebrow text-[10px]">Scroll</span>
          <span className="block h-10 w-px bg-white/60" style={{ animation: "nudge 2s ease-in-out infinite" }} />
        </div>
        <div className="absolute right-6 top-1/2 z-[7] hidden h-24 w-px -translate-y-1/2 bg-white/20 md:block">
          <div ref={bar} className="h-full w-full origin-top bg-white" style={{ transform: "scaleY(0)" }} />
        </div>
      </div>
    </div>
  );
}
