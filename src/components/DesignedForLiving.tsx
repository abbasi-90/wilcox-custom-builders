import { img } from "../images";
import { logoWhite } from "../assets/logos";
import Reveal from "./Reveal";
import { Parallax, Ridge, Truss } from "./Graphics";

/** Designed for living — cloned from tollbrothers.com: centred headline, four icon call-outs, then a grey feature block (media + copy + CTA). */
const ICON = "h-[30px] w-auto text-brand";
const CALLOUTS = [
  {
    title: ["trusted", "collaboration"],
    text: "A successful project is delivered via the collaboration of every member of the team — owner, designers, contractor & subcontractors.",
    icon: (
      <svg viewBox="0 0 40 28" fill="none" stroke="currentColor" strokeWidth="1.3" className={ICON}>
        <path d="M2 18 L14 6 L26 18 M10 18 L22 6 L38 22 M14 6 L14 26" />
      </svg>
    ),
  },
  {
    title: ["hands-on", "supervision"],
    text: "Supervisors Jordan Dominguez & Tommy Byrnes are on your project daily, making sure every detail is accounted for.",
    icon: (
      <svg viewBox="0 0 40 28" fill="none" stroke="currentColor" strokeWidth="1.3" className={ICON}>
        <path d="M3 22 L37 6 M3 22 L3 26 L37 10 L37 6 M10 19 L10 23 M17 16 L17 20 M24 12.5 L24 16.5 M31 9 L31 13" />
      </svg>
    ),
  },
  {
    title: ["on budget,", "on schedule"],
    text: "Quality, schedule, budget and client satisfaction are paramount. We share a plan up front, then deliver what we promise.",
    icon: (
      <svg viewBox="0 0 40 28" fill="none" stroke="currentColor" strokeWidth="1.3" className={ICON}>
        <path d="M4 15 L15 25 L36 3" />
      </svg>
    ),
  },
  {
    title: ["a great", "client experience"],
    text: "We work to understand your expectations and desires, strive relentlessly to achieve them — and have a great time doing it.",
    icon: (
      <svg viewBox="0 0 40 28" fill="none" stroke="currentColor" strokeWidth="1.3" className={ICON}>
        <path d="M2 14 L20 2 L38 14 M7 11 L7 26 L33 26 L33 11 M16 26 L16 16 L24 16 L24 26" />
      </svg>
    ),
  },
];

export default function DesignedForLiving() {
  return (
    <section id="living" className="relative overflow-hidden bg-white">
      <div className="relative pb-[clamp(70px,8vw,120px)] pt-[clamp(80px,9vw,140px)]">
        <Parallax speed={0.05}>
          <Truss className="absolute -left-[6%] top-[4%] h-[420px] w-[620px] text-brand/[0.1]" />
          <Truss className="absolute -right-[10%] bottom-[6%] h-[360px] w-[540px] -scale-x-100 text-brand/[0.08]" />
        </Parallax>
        <div className="relative mx-auto max-w-[1280px] px-6 md:px-12">
          <Reveal className="text-center">
            <p className="eyebrow mb-4 text-grey">The Wilcox approach</p>
            <h2 className="display text-[clamp(40px,5vw,76px)] text-ink">Designed for Living</h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-14 text-center sm:grid-cols-2 lg:grid-cols-4">
            {CALLOUTS.map((c, i) => (
              <Reveal key={c.title.join("")} delay={i * 0.1}>
                <a href="#story" className="group flex flex-col items-center">
                  <div className="mb-6 flex h-[34px] items-end">{c.icon}</div>
                  <h3 className="mb-4 text-[19px] font-medium uppercase leading-snug tracking-[0.14em] text-ink">
                    {c.title[0]}
                    <br />
                    {c.title[1]}
                  </h3>
                  <p className="mb-6 max-w-[290px] text-[15px] leading-[1.7] text-grey">{c.text}</p>
                  <span className="border-b border-brand pb-0.5 text-[12px] font-medium uppercase tracking-[0.2em] text-brand transition-[letter-spacing] duration-500 group-hover:tracking-[0.3em]">
                    learn more
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* grey feature block */}
      <div className="relative bg-sand">
        <div className="relative mx-auto grid max-w-[1560px] items-stretch lg:grid-cols-12">
          <Reveal className="relative lg:col-span-7">
            <div className="relative h-[56vw] max-h-[720px] min-h-[320px] overflow-hidden lg:h-full">
              <img src={img(29, 2500)} alt="Wilcox living room with fireplace" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-black/25" />
              <img src={logoWhite} alt="" className="absolute left-8 top-8 h-14 w-auto opacity-95 md:left-12 md:top-12 md:h-20" />
            </div>
          </Reveal>
          <div className="relative flex flex-col justify-center px-6 py-14 md:px-14 lg:col-span-5 lg:py-20">
            <Reveal delay={0.1}>
              <p className="eyebrow mb-5 text-grey">Residential construction</p>
              <p className="display mb-6 text-[clamp(28px,2.6vw,42px)] text-ink">Built for how you live, designed to last.</p>
              <p className="mb-10 text-[16px] leading-[1.8] text-grey">
                Wilcox Custom Builders is currently focused on residential construction in Winter Park, Colorado and surrounding areas — including custom home
                builds, as well as construction of several for-sale development projects at the base of Winter Park Resort.
              </p>
              <a
                href="https://www.wilcoxcustombuilders.com/125-cedar-drive-presale"
                target="_blank"
                rel="noreferrer"
                className="btn-fill text-brand"
              >
                Explore 125 Cedar Drive
              </a>
            </Reveal>
          </div>
        </div>
        <Ridge className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] text-brand/[0.12]" />
      </div>
    </section>
  );
}
