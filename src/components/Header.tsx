import { useState } from "react";
import { NAV, PHONE, PHONE_HREF } from "../data";
import { useScrollFrame } from "../hooks";
import { logoWhite, logoDark } from "../assets/logos";

export default function Header({ ready }: { ready: boolean }) {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);

  useScrollFrame(() => {
    const hero = document.getElementById("hero");
    const end = hero ? hero.offsetHeight - window.innerHeight - 60 : 0;
    const d = window.scrollY < end + window.innerHeight * 0.0;
    setDark((prev) => (prev === d ? prev : d));
  });

  const text = dark ? "text-white" : "text-ink";
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,backdrop-filter] duration-700 ${
        dark ? "bg-transparent" : "bg-paper/90 backdrop-blur-md"
      } ${ready ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="mx-auto flex max-w-[1560px] items-center justify-between px-6 py-4 md:px-10">
        <a href="#hero" aria-label="Wilcox Custom Builders — home" className="block">
          <img src={dark ? logoWhite : logoDark} alt="Wilcox Custom Builders" className="h-11 w-auto md:h-[52px]" />
        </a>

        <nav className={`hidden items-center gap-9 lg:flex ${text}`}>
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              target={n.external ? "_blank" : undefined}
              rel={n.external ? "noreferrer" : undefined}
              className="group relative py-1 text-[13px] font-medium uppercase tracking-[0.16em]"
            >
              {n.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
          <a href={PHONE_HREF} className={`btn-fill !px-5 !py-2.5 ${text}`}>
            {PHONE}
          </a>
        </nav>

        <button
          className={`flex h-11 w-11 flex-col items-center justify-center gap-[6px] lg:hidden ${text}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <span className={`block h-px w-7 bg-current transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`block h-px w-7 bg-current transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      <div
        className={`fixed inset-0 -z-10 flex flex-col justify-center bg-deep px-8 text-white transition-[clip-path] duration-700 lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul className="space-y-4">
          {NAV.map((n) => (
            <li key={n.label}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                target={n.external ? "_blank" : undefined}
                rel={n.external ? "noreferrer" : undefined}
                className="display text-5xl font-light"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={PHONE_HREF} className="eyebrow mt-10 text-white/70">
          {PHONE}
        </a>
      </div>
    </header>
  );
}
