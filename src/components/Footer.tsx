import { img } from "../images";
import { logoWhite } from "../assets/logos";
import { ADDRESS, EMAIL, NAV, PHONE, PHONE_HREF, PROJECTS, SITE } from "../data";
import { Contours, Ridge } from "./Graphics";

/** Footer — cloned from londonbay.com: 4/8 split. Left: logo, address, "who we are", promo card. Right: titled menu columns, then legal bar. */
const SLUGS: Record<string, string> = {
  "Eden Prairie Retreat": "eden-prairie-retreat",
  "Country Club Revival": "country-club-revival",
  "Vasquez Rd Scandinavian": "rendezvous-ii-copy",
  "Rendezvous II": "rendezvous-copy",
  "Lakewood Residence": "tylerwilcoxcustombuilderscom",
  "Rendezvous I": "cherry-hills-village-pool-house-copy",
  "Winter Park Duplex II": "winter-park-duplex-",
  "Cherry Hills Village Pool House": "cherry-hills-village-pool-house",
  "Winter Park Duplex I": "winter-park-duplex",
  "Belcaro Transformation": "belcaro-project",
  "Recording Studio Project": "recording-studio-project",
  "Polo Club Addition & Remodel": "the-attic-loft",
  "Hilltop Interior Renovation": "hilltop-interior-renovation",
  "Hilltop Master Suite Addition": "hilltop-master-suite-addition",
  "Platt Park Rehab": "platt-park-rehab",
  "Polo Club Pop-Top": "polo-club-remodel",
  "Bonnie Brae Historical Preservation": "bonnie-brae-historical-preservation",
};

const H = ({ children }: { children: string }) => <h4 className="mb-6 text-[13px] font-medium uppercase tracking-[0.2em] text-white">{children}</h4>;
const L = "block py-[5px] text-[15px] leading-snug text-white/65 transition-colors duration-300 hover:text-white";

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-brand text-white">
      <Contours lines={10} seed={21} className="pointer-events-none absolute inset-0 text-white/[0.05]" />
      <Ridge className="pointer-events-none absolute inset-x-0 top-0 h-[120px] -scale-y-100 text-white/[0.07]" />

      <div className="relative mx-auto max-w-[1560px] px-6 pt-[clamp(70px,8vw,120px)] md:px-12">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* left column */}
          <div className="lg:col-span-4">
            <a href="#hero" aria-label="Wilcox Custom Builders">
              <img src={logoWhite} alt="Wilcox Custom Builders" className="h-[84px] w-auto" />
            </a>
            <address className="mt-8 text-[16px] not-italic leading-[1.8] text-white/80">
              {ADDRESS[0]}
              <br />
              {ADDRESS[1]}
              <br />
              Phone:{" "}
              <a href={PHONE_HREF} className="underline-offset-4 hover:underline">
                {PHONE}
              </a>
              <br />
              <a href={`mailto:${EMAIL}`} className="underline-offset-4 hover:underline">
                {EMAIL}
              </a>
            </address>

            <div className="mt-12">
              <h3 className="mb-4 text-[13px] font-medium uppercase tracking-[0.2em]">who we are</h3>
              <p className="max-w-[38ch] text-[15px] leading-[1.8] text-white/70">
                Wilcox Custom Builders is a Colorado leader in high end custom home building — from Denver Metro remodels to mountain homes in Winter Park.
              </p>
              <a href={SITE} target="_blank" rel="noreferrer" className="mt-3 inline-block border-b border-white/50 pb-0.5 text-[15px] hover:border-white">
                Explore a gallery of our work.
              </a>
            </div>

            {/* promo card */}
            <div className="relative mt-12 grid grid-cols-[1fr_120px] items-center gap-6 border border-white/20 p-6">
              <div>
                <h5 className="mb-2 text-[13px] font-medium uppercase tracking-[0.2em]">Start your project</h5>
                <p className="mb-5 text-[14px] leading-relaxed text-white/70">We are excited to hear from you — reach out to Tyler anytime.</p>
                <a href={`mailto:${EMAIL}`} className="btn-fill !px-5 !py-2.5 text-white">
                  Get in touch
                </a>
              </div>
              <img src={img(0, 500)} alt="" className="aspect-[3/4] w-full object-cover" loading="lazy" />
            </div>
          </div>

          {/* right column */}
          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-8 lg:gap-x-8">
            <div className="sm:col-span-2 lg:col-span-4">
              <H>projects</H>
              <ul className="gap-x-8 sm:columns-2">
                {PROJECTS.map((p) => (
                  <li key={p} className="break-inside-avoid">
                    <a className={L} href={`${SITE}/${SLUGS[p]}`} target="_blank" rel="noreferrer">
                      {p}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-2">
              <H>explore</H>
              <ul>
                {NAV.map((n) => (
                  <li key={n.label}>
                    <a className={L} href={n.href} target={n.external ? "_blank" : undefined} rel={n.external ? "noreferrer" : undefined}>
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-2">
              <H>areas served</H>
              <ul className="text-[15px] text-white/65">
                {["Denver Metro", "Lakewood", "Cherry Hills Village", "Winter Park", "Grand County"].map((a) => (
                  <li key={a} className="py-[5px]">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-[clamp(60px,7vw,110px)] flex flex-col items-start justify-between gap-3 border-t border-white/15 py-8 text-[13px] text-white/55 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Wilcox Custom Builders, LLC. All rights reserved.</p>
          <p className="uppercase tracking-[0.18em]">High end custom home building services</p>
        </div>
      </div>
    </footer>
  );
}
