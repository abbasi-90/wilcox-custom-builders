import { useEffect, useState } from "react";
import { img } from "../images";
import { TESTIMONIALS } from "../data";
import Reveal from "./Reveal";
import { Contours, Parallax, Ridge } from "./Graphics";

/** Homeowner stories — cloned from verityandcohomes.com: hand-underlined preheading, a tall card + an offset card with quote and outline CTA. */
function Card({ i, className = "", onOpen }: { i: number; className?: string; onOpen: (i: number) => void }) {
  const t = TESTIMONIALS[i];
  return (
    <button onClick={() => onOpen(i)} className={`group relative block w-full text-left ${className}`}>
      <figure className="relative m-0 h-full w-full overflow-hidden">
        <img src={img(t.img, 1500)} alt={t.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        {/* expanding frame */}
        <span className="pointer-events-none absolute inset-6 border border-white/70 opacity-0 transition-[inset,opacity] duration-700 ease-out group-hover:inset-3 group-hover:opacity-100" />
        <figcaption className="absolute inset-x-0 bottom-0 p-7 md:p-9">
          <h3 className="display text-[clamp(30px,3vw,48px)] font-normal text-white">{t.name}</h3>
          <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.2em] text-white/80">{t.place ?? t.role}</p>
        </figcaption>
      </figure>
    </button>
  );
}

export default function HomeownerStories() {
  const [open, setOpen] = useState<number | null>(null);
  const [all, setAll] = useState(false);

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open]);

  const t = open !== null ? TESTIMONIALS[open] : null;

  return (
    <section id="stories" className="relative overflow-hidden bg-brand py-[clamp(80px,10vw,170px)] text-white">
      <Parallax speed={0.07}>
        <Contours lines={11} seed={5} className="absolute inset-x-0 top-0 h-[60%] text-white/[0.07]" />
      </Parallax>
      <Ridge className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] text-white/[0.1]" />

      <div className="relative mx-auto max-w-[1320px] px-6 md:px-12">
        <Reveal className="mb-[clamp(48px,6vw,90px)] flex justify-center">
          <p className="relative inline-block pb-5 text-[clamp(14px,1.2vw,17px)] font-medium uppercase tracking-[0.28em]">
            Homeowner Stories
            <svg viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[10px] w-full" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M2 7 C 40 3, 90 9, 150 5 S 250 8, 298 4" />
            </svg>
          </p>
        </Reveal>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <Card i={0} onOpen={setOpen} className="aspect-[4/5] lg:aspect-[5/6]" />
          </Reveal>
          <div className="flex flex-col lg:col-span-5 lg:col-start-8 lg:pt-[18vh]">
            <Reveal delay={0.12}>
              <Card i={1} onOpen={setOpen} className="aspect-[4/3]" />
            </Reveal>
            <Reveal delay={0.2}>
              <blockquote className="display mt-12 text-[clamp(24px,2.2vw,34px)] font-light italic leading-[1.3] text-white/95">
                “Tyler’s style is rooted in being present on the jobsite, immense passion and genuinely caring — for the owner, the project and the subcontractors.”
              </blockquote>
              <div className="mt-10">
                <button onClick={() => setAll((a) => !a)} className="btn-fill text-white">
                  {all ? "Show less" : "View all"}
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* all stories */}
        <div className={`grid transition-[grid-template-rows] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${all ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <div className="overflow-hidden">
            <ul className="mt-20 grid gap-x-16 border-t border-white/20 md:grid-cols-2">
              {TESTIMONIALS.map((x, i) => (
                <li key={x.name} className="border-b border-white/20">
                  <button onClick={() => setOpen(i)} className="group flex w-full items-baseline justify-between gap-6 py-7 text-left">
                    <span>
                      <span className="display block text-[28px]">{x.name}</span>
                      <span className="mt-1 block text-[12px] uppercase tracking-[0.2em] text-white/60">{x.role}</span>
                    </span>
                    <span className="eyebrow shrink-0 translate-x-0 text-white/70 transition-transform duration-500 group-hover:translate-x-2">Read →</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* story overlay */}
      <div
        className={`fixed inset-0 z-[80] flex items-center justify-center bg-deep/95 px-4 transition-opacity duration-500 ${
          t ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(null)}
      >
        {t && (
          <div className="grid max-h-[88vh] w-full max-w-[1100px] overflow-hidden bg-paper text-ink md:grid-cols-5" onClick={(e) => e.stopPropagation()}>
            <img src={img(t.img, 1000)} alt="" className="hidden h-full w-full object-cover md:col-span-2 md:block" />
            <div className="overflow-y-auto p-8 md:col-span-3 md:p-14">
              <p className="eyebrow mb-6 text-grey">Homeowner story</p>
              <p className="display text-[clamp(20px,1.9vw,28px)] leading-[1.45]">“{t.text}”</p>
              <p className="mt-8 text-[13px] font-medium uppercase tracking-[0.2em]">
                — {t.name} <span className="text-grey">| {t.role}</span>
              </p>
              <button onClick={() => setOpen(null)} className="btn-fill mt-10 text-brand">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
