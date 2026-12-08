import { useCountUp, useInView } from "../hooks";
import { EMAIL, PHONE } from "../data";
import Reveal from "./Reveal";
import { Blueprint, Parallax, RoofLine } from "./Graphics";

/** Reach — cloned from theluxuryhomeshow.com: "A vision with extraordinary reach" — four platform blocks with counting figures and a running ticker. */
const ITEMS = [
  { platform: "Portfolio", to: 17, suffix: "", label: "Featured projects", sub: "Custom homes, remodels & additions" },
  { platform: "Photo gallery", to: 30, suffix: "+", label: "Project photographs", sub: "Interiors, exteriors & mountain living" },
  { platform: "Experience", to: 9, suffix: "+", label: "Years building", sub: "Since 2017 across Colorado" },
  { platform: "Testimonials", to: 7, suffix: "", label: "Client stories", sub: "Additional references on request" },
];

function Stat({ item, i }: { item: (typeof ITEMS)[number]; i: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const v = useCountUp(item.to, inView, 2400 + i * 200);
  return (
    <div ref={ref} className="reveal-stat relative flex flex-col border-t border-white/20 pb-10 pt-6 md:border-l md:border-t-0 md:px-8 md:pb-4 md:pt-0 md:first:border-l-0 md:first:pl-0">
      <p className="eyebrow mb-10 text-white/60">{item.platform}</p>
      <p className="display flex items-baseline text-[clamp(72px,9vw,150px)] font-light leading-none">
        <span className="tabular-nums">{Math.round(v)}</span>
        <span className="ml-1 text-[0.5em] text-white/60">{item.suffix}</span>
      </p>
      <p className="mt-6 text-[13px] font-medium uppercase tracking-[0.2em]">{item.label}</p>
      <p className="mt-2 max-w-[26ch] text-[14px] leading-relaxed text-white/60">{item.sub}</p>
    </div>
  );
}

export default function Reach() {
  const ticker = `Start your project — ${PHONE} — ${EMAIL} — `;
  return (
    <section id="reach" className="relative overflow-hidden bg-deep pt-[clamp(80px,10vw,150px)] text-white">
      <Parallax speed={0.08}>
        <Blueprint className="absolute inset-0 text-white/[0.05]" />
        <RoofLine className="absolute -right-[10%] top-[6%] h-[560px] w-[1200px] text-white/[0.09]" />
      </Parallax>

      <div className="relative mx-auto max-w-[1500px] px-6 md:px-12">
        <Reveal className="mb-[clamp(50px,7vw,110px)] flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="display max-w-[14ch] text-[clamp(38px,5.4vw,88px)] font-light">
            A reputation with <em className="italic text-white/70">extraordinary</em> reach
          </h2>
          <p className="max-w-[38ch] text-[15px] leading-[1.8] text-white/70">
            Striving to provide the highest level of quality residential construction services and enjoying the process along the way — focusing efforts in the Denver
            Metro and Winter Park, CO areas.
          </p>
        </Reveal>

        <div className="grid gap-0 md:grid-cols-4">
          {ITEMS.map((it, i) => (
            <Stat key={it.label} item={it} i={i} />
          ))}
        </div>
      </div>

      {/* ticker */}
      <a href="#contact" className="group relative mt-[clamp(70px,9vw,140px)] block overflow-hidden border-t border-white/15 py-8">
        <div className="flex w-max whitespace-nowrap" style={{ animation: "marquee 38s linear infinite" }}>
          {[0, 1].map((k) => (
            <span
              key={k}
              className="display px-2 text-[clamp(34px,5vw,80px)] font-light text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_rgba(255,255,255,0.55)] group-hover:text-white"
            >
              {ticker.repeat(3)}
            </span>
          ))}
        </div>
      </a>
    </section>
  );
}
