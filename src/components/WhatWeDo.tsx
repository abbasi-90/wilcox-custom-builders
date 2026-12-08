import { useRef, useState } from "react";
import { img } from "../images";
import Reveal from "./Reveal";
import { Contours, Parallax, RoofLine } from "./Graphics";

/** What we do — cloned from themfi.ca: two toggle headings split by a spinning mark, over a draggable slide carousel (media swaps on hover). */
type Slide = { title: string; text: string; a: number; b: number };

const DATA: Record<"what" | "how", Slide[]> = {
  what: [
    {
      title: "Custom Home Building",
      text: "Ground-up luxury homes in the Denver Metro and Winter Park, built on close collaboration with owners, architects and designers.",
      a: 1,
      b: 5,
    },
    {
      title: "Remodels & Additions",
      text: "Whole-home renovations, master suite additions and pop-tops — including complex structural modifications on $2M+ remodels.",
      a: 19,
      b: 14,
    },
    {
      title: "Historic Preservation",
      text: "Respectful restoration of character homes, from Bonnie Brae to Country Club Revival, keeping what makes them special.",
      a: 25,
      b: 3,
    },
    {
      title: "Development & Pre-sale",
      text: "For-sale development projects at the base of Winter Park Resort, from acquisition to sale — currently 125 Cedar Drive.",
      a: 16,
      b: 11,
    },
  ],
  how: [
    {
      title: "Collaboration",
      text: "We select team members who will work well together — owner, designers, contractor & subcontractors — and build trusting relationships.",
      a: 4,
      b: 8,
    },
    {
      title: "Hands-on Supervision",
      text: "Our supervisors are on your project daily, making sure every detail is accounted for and keeping team morale up.",
      a: 15,
      b: 17,
    },
    {
      title: "Budget & Schedule",
      text: "A detailed spreadsheet schedule and budget is shared before work begins, then managed with constant communication.",
      a: 9,
      b: 10,
    },
    {
      title: "Lasting Relationships",
      text: "Deep, trusting relationships with clients and subcontractors — which is why so many clients return for a second project.",
      a: 28,
      b: 29,
    },
  ],
};

function Mark() {
  return (
    <svg viewBox="0 0 48 48" className="h-[clamp(34px,3.6vw,54px)] w-[clamp(34px,3.6vw,54px)] text-brand" style={{ animation: "spin-slow 14s linear infinite" }} fill="none" stroke="currentColor" strokeWidth="1.5">
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} transform={`rotate(${i * 45} 24 24)`} d="M24 24 C 20 16 20 8 24 2 C 28 8 28 16 24 24" />
      ))}
    </svg>
  );
}

export default function WhatWeDo() {
  const [tab, setTab] = useState<"what" | "how">("what");
  const scroller = useRef<HTMLUListElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    drag.current = { down: true, x: e.clientX, left: scroller.current!.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) d.moved = true;
    scroller.current!.scrollLeft = d.left - dx;
  };
  const onUp = () => (drag.current.down = false);
  const by = (dir: number) => scroller.current?.scrollBy({ left: dir * Math.min(520, window.innerWidth * 0.8), behavior: "smooth" });

  const T = (k: "what" | "how", label: string) => (
    <button
      onClick={() => {
        setTab(k);
        scroller.current?.scrollTo({ left: 0 });
      }}
      className={`display relative whitespace-nowrap text-[clamp(32px,4.6vw,72px)] font-light transition-opacity duration-500 ${tab === k ? "opacity-100" : "opacity-40 hover:opacity-70"}`}
    >
      {label}
      <span className={`absolute inset-x-0 bottom-0 h-px origin-left bg-current transition-transform duration-700 ${tab === k ? "scale-x-100" : "scale-x-0"}`} />
    </button>
  );

  return (
    <section id="what" className="relative overflow-hidden bg-paper py-[clamp(80px,10vw,150px)] text-ink">
      <Parallax speed={0.07}>
        <RoofLine className="absolute -left-[5%] top-[2%] h-[520px] w-[1100px] text-brand/[0.1]" />
        <Contours lines={8} seed={9} className="absolute inset-x-0 bottom-0 h-[40%] text-brand/[0.07]" />
      </Parallax>

      <div className="relative">
        <Reveal className="mb-14 flex items-center justify-center gap-[clamp(14px,3vw,48px)] px-6">
          {T("what", "What we do")}
          <Mark />
          {T("how", "How we do it")}
        </Reveal>

        <Reveal delay={0.1}>
          <ul
            ref={scroller}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerLeave={onUp}
            className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-[clamp(20px,2.4vw,40px)] overflow-x-auto px-6 active:cursor-grabbing md:px-12"
          >
            {DATA[tab].map((s, i) => (
              <li
                key={tab + s.title}
                className="group w-[min(82vw,440px)] shrink-0 snap-start select-none"
                style={{ animation: `fade-up 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s both` }}
              >
                <div className="relative mb-6 aspect-[4/5] overflow-hidden bg-sand">
                  <img src={img(s.a, 1000)} alt={s.title} draggable={false} className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-0" />
                  <img src={img(s.b, 1000)} alt="" draggable={false} className="absolute inset-0 h-full w-full scale-[1.04] object-cover opacity-0 transition-[opacity,transform] duration-700 group-hover:scale-100 group-hover:opacity-100" />
                  <span className="absolute left-5 top-5 text-[12px] font-medium uppercase tracking-[0.2em] text-white mix-blend-difference">0{i + 1}</span>
                </div>
                <h3 className="display mb-3 text-[clamp(26px,2.4vw,36px)]">{s.title}</h3>
                <p className="max-w-[40ch] text-[15px] leading-[1.7] text-grey">{s.text}</p>
              </li>
            ))}
            <li className="w-2 shrink-0" aria-hidden />
          </ul>
        </Reveal>

        <div className="mt-12 flex justify-center gap-4">
          {[-1, 1].map((d) => (
            <button
              key={d}
              onClick={() => by(d)}
              aria-label={d < 0 ? "Previous" : "Next"}
              className="btn-fill !px-6 !py-3 text-brand"
            >
              {d < 0 ? "←" : "→"}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
