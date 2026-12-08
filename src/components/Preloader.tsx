import { useEffect, useRef } from "react";
import gsap from "gsap";
import { img, imgRatio } from "../images";

/**
 * Preloader — cloned from oliviaharperhomes.com:
 * 1) letters of the brand name rise out of masks (power3.out, 0.05s stagger)
 * 2) a media window splits the words apart from the first gap (clip-path inset, power4.inOut)
 * 3) the media window grows to fill the viewport, preloader is removed and the hero reveals.
 */
const WORDS = ["Wilcox", "Custom", "Builders"];
const MEDIA = 1; // 151 Cedar Dr — same photo the hero opens on

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const textWrap = useRef<HTMLDivElement>(null);
  const textEl = useRef<HTMLSpanElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    document.body.classList.add("is-loading");
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    let tl: gsap.core.Timeline | null = null;
    let cancelled = false;

    const staggerTime = 0.05;
    const charDuration = 0.5;
    const startDelay = 0.3;
    const splitDelay = 0.6;
    const splitDuration = 1.0;
    const expandDuration = 1.0;
    const textGap = 30;

    const run = () => {
      if (cancelled || !textEl.current || !media.current || !textWrap.current) return;
      const el = textEl.current;
      const mediaEl = media.current;
      textWrap.current.style.visibility = "visible";

      const textRect = el.getBoundingClientRect();
      const textHeight = textRect.height;
      const mediaWidth = textHeight * imgRatio(MEDIA);
      const halfMedia = mediaWidth / 2 + textGap;

      const words = el.querySelectorAll<HTMLElement>(".pl-word");
      const spaces = el.querySelectorAll<HTMLElement>(".pl-space");
      const slot = spaces[0];
      const slotRect = slot.getBoundingClientRect();
      const slotCenterX = slotRect.left + slotRect.width / 2;

      gsap.set(mediaEl, {
        width: mediaWidth,
        height: textHeight,
        left: slotCenterX - mediaWidth / 2,
        top: textRect.top,
        clipPath: "inset(0 50% 0 50%)",
        opacity: 0,
      });
      gsap.set(el.querySelectorAll(".pl-char"), { y: "110%" });
      gsap.set(words, { x: 0 });

      tl = gsap.timeline();
      words.forEach((w) => {
        tl!.to(w.querySelectorAll(".pl-char"), { y: "0%", duration: charDuration, ease: "power3.out", stagger: staggerTime }, startDelay);
      });

      tl.to(mediaEl, { opacity: 1, duration: splitDuration * 0.35, ease: "power2.out" }, `>+${splitDelay}`);
      tl.fromTo(mediaEl, { clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(0 0% 0 0%)", duration: splitDuration, ease: "power4.inOut" }, "<");
      tl.to(words[0], { x: -halfMedia, duration: splitDuration, ease: "power4.inOut" }, "<");
      if (words[1]) tl.to(words[1], { x: halfMedia, duration: splitDuration, ease: "power4.inOut" }, "<");
      if (words[2]) tl.to(words[2], { x: halfMedia, duration: splitDuration, ease: "power4.inOut" }, "<");
      tl.to(slot, { width: 0, duration: splitDuration, ease: "power4.inOut" }, "<");

      // expand to the hero frame (full-bleed, matches the hero opening plate)
      tl.to(
        mediaEl,
        { top: 0, left: 0, width: "100vw", height: "100vh", duration: expandDuration, ease: "power3.inOut" },
        ">+=0.3"
      );
      tl.to(el.parentElement, { opacity: 0, duration: 0.3, ease: "power2.out" }, "<+0.1");
      tl.call(() => {
        document.body.classList.remove("is-loading");
        done.current();
      });
    };

    const image = new Image();
    image.src = img(MEDIA, 1500);
    const ready = Promise.all([
      document.fonts ? document.fonts.load('500 100px "Cormorant Garamond"').catch(() => null) : Promise.resolve(),
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise<void>((res) => {
        if (image.complete) res();
        else {
          image.onload = () => res();
          image.onerror = () => res();
        }
      }),
    ]);
    const safety = setTimeout(() => ready.then(run), 0);

    return () => {
      cancelled = true;
      clearTimeout(safety);
      tl?.kill();
      document.body.classList.remove("is-loading");
    };
  }, []);

  return (
    <div ref={root} className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#f5f5f5]">
      <div
        ref={media}
        className="absolute z-[3] overflow-hidden opacity-0"
        style={{ clipPath: "inset(0 50% 0 50%)", willChange: "clip-path, opacity, top, left, width, height" }}
      >
        <img src={img(MEDIA, 1500)} alt="" className="block h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div ref={textWrap} className="relative z-[2] flex max-w-[92vw] items-center justify-center whitespace-nowrap" style={{ visibility: "hidden" }}>
        <span ref={textEl} className="whitespace-nowrap">
          {WORDS.map((w, wi) => (
            <span key={w} style={{ display: "contents" }}>
              <span className="pl-word inline-block">
                {w.split("").map((ch, ci) => (
                  <span
                    key={ci}
                    className="inline-block overflow-hidden align-top"
                    style={{ fontSize: "clamp(40px, 6vw, 110px)", lineHeight: 1, paddingBottom: "0.25em" }}
                  >
                    <span
                      className="pl-char inline-block"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 500,
                        color: "#1a1a1a",
                        letterSpacing: "0.015em",
                        lineHeight: 1,
                        transform: "translateY(110%)",
                        willChange: "transform",
                      }}
                    >
                      {ch}
                    </span>
                  </span>
                ))}
              </span>
              {wi < WORDS.length - 1 && (
                <span className="pl-space inline-block" style={{ width: "0.45em", fontSize: "clamp(40px, 6vw, 110px)" }} />
              )}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
