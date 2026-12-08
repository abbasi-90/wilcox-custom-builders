import { img } from "../images";
import Reveal from "./Reveal";
import { Blueprint, Contours, Crosses, Parallax } from "./Graphics";

/** Explore — cloned from ivoryhomes.com "step-grid": big headline over a hairline-bordered grid of numbered cards. */
const STEPS = [
  {
    n: "01",
    label: "New Custom Homes",
    img: 1,
    title: "Building from the ground up",
    text: "Mountain and metro homes built to your design, with the same hands-on team from first footing to final walkthrough.",
    cta: "Explore custom homes",
    href: "https://www.wilcoxcustombuilders.com/winter-park-duplex",
  },
  {
    n: "02",
    label: "Remodels & Additions",
    img: 19,
    title: "Reimagining what you have",
    text: "Master suite additions, pop-tops and whole-home renovations — complex structural work, executed with care.",
    cta: "Explore remodels",
    href: "https://www.wilcoxcustombuilders.com/hilltop-master-suite-addition",
  },
  {
    n: "03",
    label: "Historic Preservation",
    img: 25,
    title: "Honoring the original",
    text: "Careful restoration of Denver’s character homes, from Bonnie Brae to Country Club, preserving what makes them special.",
    cta: "Explore preservation",
    href: "https://www.wilcoxcustombuilders.com/bonnie-brae-historical-preservation",
  },
  {
    n: "04",
    label: "Winter Park Development",
    img: 16,
    title: "Homes at the base of the resort",
    text: "For-sale development projects at the base of Winter Park Resort, including the 125 Cedar Drive pre-sale.",
    cta: "View 125 Cedar Drive",
    href: "https://www.wilcoxcustombuilders.com/125-cedar-drive-presale",
  },
];

export default function Explore() {
  return (
    <section id="explore" className="relative overflow-hidden border-b border-ink bg-paper pb-[clamp(72px,9vw,130px)] pt-[clamp(72px,9vw,130px)]">
      {/* background line-work */}
      <Parallax speed={0.06}>
        <Blueprint className="absolute -right-[8%] top-0 h-[560px] w-[70%] text-brand/[0.09] [mask-image:linear-gradient(to_bottom_left,black,transparent_75%)]" />
        <Contours lines={9} seed={2} className="absolute inset-x-0 bottom-0 h-[44%] text-brand/[0.08]" />
        <div className="absolute inset-0 text-brand/20">
          <Crosses />
        </div>
      </Parallax>

      <div className="relative mx-auto max-w-[1360px] px-6 md:px-12">
        <div className="mb-16 flex flex-col items-start gap-5">
          <Reveal>
            <p className="eyebrow text-grey">Explore</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display max-w-[16ch] text-[clamp(38px,5.4vw,84px)] text-ink">Choose the kind of project you’re dreaming of.</h2>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4 [&>*]:border-b [&>*]:border-r [&>*]:border-line">
            {STEPS.map((s) => (
              <article
                key={s.n}
                className="group flex h-full flex-col bg-white px-8 py-9 transition-[transform,box-shadow] duration-[280ms] hover:z-10 hover:-translate-y-1 hover:shadow-[0_22px_40px_-18px_rgba(43,41,44,0.35)]"
              >
                <span className="block text-[14px] font-medium uppercase tracking-[0.14em] text-brand">
                  {s.n} {s.label}
                </span>
                <div className="relative my-6 h-[180px] overflow-hidden">
                  <img
                    src={img(s.img, 1000)}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                  />
                </div>
                <h3 className="text-[22px] font-medium leading-snug text-ink">{s.title}</h3>
                <p className="mb-6 mt-2.5 text-[15px] font-normal leading-[1.6] text-grey">{s.text}</p>
                <div className="mt-auto">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-brand px-[26px] py-3.5 text-[14px] font-medium text-white transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-deep"
                  >
                    {s.cta}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
