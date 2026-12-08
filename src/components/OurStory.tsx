import { useRef, useState } from "react";
import { img } from "../images";
import { clamp, useScrollFrame } from "../hooks";
import { Blueprint, Parallax, Ridge } from "./Graphics";

/** "What began in …" — cloned from aryabhangybuilders.com: a pinned stage; scroll advances a year-line while photographs stack in on the left. */
const STEPS = [
  {
    k: "2017",
    img: 20,
    d: "Wilcox Custom Builders, LLC is founded in Colorado — a hands-on general contractor with Tyler Wilcox present on the jobsite every day.",
  },
  {
    k: "Denver",
    img: 25,
    d: "Remodels, additions and historic preservation across the Denver Metro — Country Club, Belcaro, Platt Park, Polo Club and Bonnie Brae.",
  },
  {
    k: "Winter Park",
    img: 7,
    d: "Mountain homes and duplexes in Winter Park, built for the high country with the same detail-first, hands-on approach.",
  },
  {
    k: "Development",
    img: 16,
    d: "For-sale development projects at the base of Winter Park Resort, with Julia assisting on acquisition and sale of every project.",
  },
  {
    k: "Today",
    img: 0,
    d: "125 Cedar Drive is in pre-sale — and we’re still doing incredible work and having a great time doing it.",
  },
];

export default function OurStory() {
  const wrap = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  useScrollFrame(() => {
    const el = wrap.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const p = clamp(-el.getBoundingClientRect().top / total);
    const i = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length));
    setIdx((prev) => (prev === i ? prev : i));
    if (line.current) line.current.style.transform = `scaleX(${clamp(p * 1.04)})`;
  });

  return (
    <section id="story" ref={wrap} className="relative bg-white" style={{ height: `${STEPS.length * 85 + 40}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <Parallax speed={0}>
          <Blueprint className="absolute inset-0 text-brand/[0.07]" />
        </Parallax>
        <Ridge className="pointer-events-none absolute inset-x-0 bottom-0 h-[140px] text-brand/[0.12]" />

        <div className="relative mx-auto grid h-full max-w-[1500px] grid-rows-[38vh_1fr] gap-6 px-6 pb-8 pt-24 md:px-12 lg:grid-cols-12 lg:grid-rows-1 lg:gap-14 lg:pb-14 lg:pt-28">
          {/* stacked photographs */}
          <div className="relative lg:col-span-5">
            <div className="relative h-full w-full overflow-hidden bg-sand">
              {STEPS.map((s, i) => (
                <img
                  key={s.k}
                  src={img(s.img, 1500)}
                  alt={s.k}
                  className="absolute inset-0 h-full w-full object-cover transition-[clip-path,transform] duration-[1300ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
                  style={{
                    clipPath: i <= idx ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
                    transform: i < idx ? "scale(1.08)" : "scale(1)",
                    zIndex: i,
                  }}
                />
              ))}
              <span className="absolute bottom-4 left-4 z-10 text-[12px] font-medium uppercase tracking-[0.22em] text-white mix-blend-difference">
                0{idx + 1} / 0{STEPS.length}
              </span>
            </div>
          </div>

          {/* statement + timeline */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pl-8">
            <div>
              <p className="eyebrow mb-4 text-grey lg:mb-6">Est. 2017 · Lakewood, Colorado</p>
              <h2 className="display text-[clamp(26px,3.7vw,62px)] leading-[1.08] text-ink">
                What began in 2017 as a hands-on general contractor has become a name spanning custom homes, remodels and mountain development across Colorado.
              </h2>
            </div>

            <div>
              <p key={idx} className="mb-8 min-h-[4.8em] max-w-[52ch] text-[15px] leading-[1.7] text-grey md:text-[17px]" style={{ animation: "fade-up 0.9s cubic-bezier(0.16,1,0.3,1) both" }}>
                {STEPS[idx].d}
              </p>
              <div className="relative">
                <div className="absolute left-0 right-0 top-[7px] h-px bg-line" />
                <div ref={line} className="absolute left-0 right-0 top-[7px] h-px origin-left bg-brand" style={{ transform: "scaleX(0)" }} />
                <ul className="relative flex justify-between">
                  {STEPS.map((s, i) => (
                    <li key={s.k} className="flex flex-col items-start first:items-start last:items-end">
                      <span className={`block h-[15px] w-[15px] rotate-45 border transition-colors duration-500 ${i <= idx ? "border-brand bg-brand" : "border-line bg-white"}`} />
                      <span className={`display mt-4 text-[clamp(16px,1.8vw,28px)] transition-colors duration-500 ${i === idx ? "text-ink" : "text-grey/50"}`}>{s.k}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
