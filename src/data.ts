export const PHONE = "(303) 552 1790";
export const PHONE_HREF = "tel:+13035521790";
export const EMAIL = "tyler@wilcoxcustombuilders.com";
export const ADDRESS = ["3363 S Newcombe St", "Lakewood, CO 80227"];
export const SITE = "https://www.wilcoxcustombuilders.com";

export const PROJECTS = [
  "Eden Prairie Retreat",
  "Country Club Revival",
  "Vasquez Rd Scandinavian",
  "Rendezvous II",
  "Lakewood Residence",
  "Rendezvous I",
  "Winter Park Duplex II",
  "Cherry Hills Village Pool House",
  "Winter Park Duplex I",
  "Belcaro Transformation",
  "Recording Studio Project",
  "Polo Club Addition & Remodel",
  "Hilltop Interior Renovation",
  "Hilltop Master Suite Addition",
  "Platt Park Rehab",
  "Polo Club Pop-Top",
  "Bonnie Brae Historical Preservation",
];

export const NAV = [
  { label: "Projects", href: "#explore" },
  { label: "Testimonials", href: "#stories" },
  { label: "About Us", href: "#story" },
  { label: "Contact", href: "#contact" },
  { label: "125 Cedar Drive", href: `${SITE}/125-cedar-drive-presale`, external: true },
];

export type Testimonial = {
  name: string;
  role: string;
  text: string;
  place?: string;
  img: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "The Provencher’s",
    role: "Homeowners",
    place: "Minnesota developers, Winter Park home",
    img: 1,
    text:
      "Tyler and the Wilcox Custom Builders Team are the real deal!! … Tyler’s style is rooted in being present on the jobsite, immense passion and genuinely caring (for the owner, the project and the subcontractors). Over the course of the project, the natural feelings of apprehension and concern associated with working with someone “for the first time” quickly vanished and were replaced with trust, respect, appreciation and love. Wilcox is a one-of-a-kind sort of guy who has built a one-of-a-kind team.",
  },
  {
    name: "Kate & Luis",
    role: "Homeowners",
    place: "Luxury custom home",
    img: 28,
    text:
      "Working with Wilcox Custom Builders was an exceptional experience that completely defied the standard challenges of luxury custom home building. We were absolutely thrilled when they delivered the Certificate of Occupancy on time and, remarkably, on budget — a feat virtually unheard of in this space. We wholeheartedly recommend Wilcox Custom Builders for their skill, partnership, and unmatched commitment to client satisfaction.",
  },
  {
    name: "Christina",
    role: "Homeowner",
    img: 14,
    text:
      "We’re getting ready to do our second remodel project with Tyler. Tyler delivers what he promises in regard to budget and timeline. He builds deep, trusting relationships with his subs, resulting in a beautiful finished product. He works tirelessly as an advocate for his clients. Finally, his pleasant personality makes it a joy to work with him.",
  },
  {
    name: "Scott",
    role: "Homeowner",
    place: "$2M+ remodel",
    img: 17,
    text:
      "Tyler demonstrated himself to be a capable and detail oriented project leader in the $2M + remodel of our home. The project was extremely complex involving structural modifications and several unusual design features that required a great deal of preparation and diligence. We would recommend him for his attention to detail and follow through.",
  },
  {
    name: "Elisabeth",
    role: "Homeowner",
    img: 10,
    text:
      "Prior to the commencement of work, Tyler shared a spreadsheet schedule and budget for my project. Thanks to his meticulousness the entire project was completed on schedule and on budget. He was in constant communication with me, AND most importantly the quality of work was impeccable. Tyler is an amazing general contractor, but he’s also a genuinely good person.",
  },
  {
    name: "Colleen Johnson",
    role: "In-Site Design Group",
    img: 4,
    text:
      "Working with Wilcox Custom Builders makes my job easy. Tyler’s attention to detail and level of professionalism is unmatched in the industry. Tyler is always focused on what’s best for the client while striving to fully realize the vision of the design team.",
  },
  {
    name: "Jeff & Libby",
    role: "Homeowners",
    img: 20,
    text:
      "Tyler was extremely thoughtful and detailed oriented. His execution of the project was flawless. We truly enjoyed our experience with Wilcox Custom Builders.",
  },
];

export const FAQS = [
  {
    q: "Where do you build?",
    a: "We focus our efforts in the Denver Metro and Winter Park, Colorado areas — custom homes and remodels along the Front Range, plus for-sale development at the base of Winter Park Resort.",
    img: 1,
    cap: "Winter Park · Custom home",
  },
  {
    q: "What kinds of projects do you take on?",
    a: "Ground-up custom homes, whole-home remodels, master suite additions, pop-tops, historic preservation and even a recording studio — 17 featured projects and counting.",
    img: 19,
    cap: "7 Churchill Dr · Interior",
  },
  {
    q: "Who will be on my job site?",
    a: "Our hands-on approach means supervisors Jordan Dominguez & Tommy Byrnes are on your project daily, making sure every detail is accounted for — with Tyler Wilcox involved from start to finish.",
    img: 14,
    cap: "110 Cedar Dr · Kitchen",
  },
  {
    q: "How do you manage budget and schedule?",
    a: "Before work begins, we share a detailed schedule and budget. Quality, schedule, budget and client satisfaction are paramount — and our clients tell us we deliver what we promise.",
    img: 9,
    cap: "3363 S Newcombe · Exterior",
  },
  {
    q: "Do you work with architects and designers?",
    a: "Always. A successful project is delivered via the collaboration of the whole team — owner, designers, contractor & subcontractors. We partner closely to realize the vision of your design team.",
    img: 4,
    cap: "200 N Gaylord · Kitchen",
  },
  {
    q: "Do you build homes for sale?",
    a: "Yes. Alongside custom work, we construct several for-sale development projects at the base of Winter Park Resort — including 125 Cedar Drive, currently in pre-sale.",
    img: 16,
    cap: "117 Cedar Dr · Winter Park",
  },
  {
    q: "How do I start a project?",
    a: `Please reach out anytime — we are excited to hear from you! Call Tyler at ${PHONE} or email ${EMAIL}.`,
    img: 28,
    cap: "3200 Ohio Way · Dusk",
  },
];
