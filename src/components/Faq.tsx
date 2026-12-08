import { useRef, useState } from "react";
import { img } from "../images";
import { FAQS } from "../data";
import { clamp, useScrollFrame } from "../hooks";
import Reveal from "./Reveal";
import { Contours, Parallax } from "./Graphics";

/**
 * FAQ — cloned from the "Where we work" block of madegood.space:
 * a sticky photograph on the left, a list of large serif rows on the right; the row crossing the reading line
 * lights up (others sit at 20%), leans in along a gentle bow and swaps the photograph.
 */
export default function Faq() {
  const [cur, setCur] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useScrollFrame(() => {
    const vh = window.innerHeight;
    const line = vh * (window.innerWidth >= 1024 ? 0.5 : 0.62);
    let best = 0;
    let bestD = Infinity;
    rows.current.forEach((r, i) => {
      if (!r) return;
      const b = r.getBoundingClientRect();
      const c = b.top + Math.min(b.height / 2, 90);
      const d = Math.abs(c - line);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
      const lean = clamp(1 - Math.abs(c - line) / (vh * 0.55));
      r.style.setProperty("--lean", lean.toFixed(3));
    });
    setCur((p) => (p === best ? p : best));
  });

  const go = (i: number) => {
    const r = rows.current[i];
    if (!r) return;
    const top = r.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.38;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section id="faq" className="relative bg-paper pb-[clamp(60px,8vw,120px)]">
      <Parallax speed={0.05} className="overflow-hidden">
        <Contours lines={12} seed={14} className="absolute inset-x-0 top-[8%] h-[70%] text-brand/[0.06]" />
      </Parallax>

      <div className="relative mx-auto max-w-[1560px] px-6 md:px-12">
        <Reveal className="flex items-baseline justify-between gap-4 border-t border-line pt-6">
          <h2 className="eyebrow text-ink">Frequently asked questions</h2>
          <p className="eyebrow text-grey">
            0{cur + 1} / 0{FAQS.length}
          </p>
        </Reveal>

        <div className="grid items-start lg:grid-cols-12 lg:gap-x-10">
          {/* sticky photograph */}
          <div className="sticky top-0 z-[1] bg-paper pb-4 pt-24 lg:top-[max(110px,calc(50svh-21vw))] lg:col-span-4 lg:bg-transparent lg:pt-12">
            <div className="relative aspect-[3/2] w-full overflow-hidden bg-sand lg:aspect-[4/5]">
              {FAQS.map((f, i) => (
                <img
                  key={f.q}
                  src={img(f.img, 1500)}
                  alt={f.cap}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-out"
                  style={{ opacity: i === cur ? 1 : 0, transform: i === cur ? "scale(1)" : "scale(1.06)" }}
                />
              ))}
            </div>
            <p className="mt-3 min-h-[2.6em] text-[12px] font-medium uppercase tracking-[0.18em] text-grey">{FAQS[cur].cap}</p>
          </div>

          {/* question list */}
          <ol className="m-0 list-none pb-[18vh] pl-0 pt-[6vh] lg:col-span-7 lg:col-start-6 lg:pb-[26vh] lg:pt-[20vh]">
            {FAQS.map((f, i) => (
              <li
                key={f.q}
                ref={(n) => {
                  rows.current[i] = n;
                }}
                className="mb-[clamp(36px,6vh,72px)] cursor-pointer transition-opacity duration-500 ease-linear"
                style={{ opacity: i === cur ? 1 : 0.2 }}
                onClick={() => go(i)}
              >
                <div style={{ transform: "translateX(calc(var(--lean, 0) * 3.2vw))" }}>
                  <h3 className="display flex items-start gap-[0.12em] text-[clamp(30px,4.3vw,76px)] font-light leading-[1.04] text-ink">
                    <span>{f.q}</span>
                    <sup className="mt-[0.7em] text-[11px] font-medium tracking-[0.18em] text-grey" style={{ fontFamily: "var(--font-body)" }}>
                      0{i + 1}
                    </sup>
                  </h3>
                  <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.75] text-grey md:text-[17px]">{f.a}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
