import { BURGER_PLAN } from "./burger-plan.js";
import { ADS_PLAN } from "./ads-plan.js";
import { STRATEGY } from "./strategy-plan.js";
// ════════════════════════════════════════════════════════════════
//  SINGLE SOURCE OF TRUTH — every text, link, list, number and media path of the site lives here.
//  Components contain NO content. (Later: replace lib/content.js to read this shape from a dashboard/DB.)
// ════════════════════════════════════════════════════════════════
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1));
const P = (...a) => encodeURI(a.join("/"));
const vids = (dir, n, m) =>
  seq(n, (i) => ({
    src: P(dir, i + ".mp4"),
    poster: P(dir, i + ".webp"),
    title: `${m.title} ${i}`,
    tag: m.tag || "",
    views: "",
  }));
const imgs = (dir, n, title, ratio = "4/5", more = {}) =>
  seq(n, (i) => ({
    img: P(dir, i + ".webp"),
    title: `${title} ${i}`,
    ratio,
    ...more,
  }));
// Brand → public/brands/<slug>/reels/1.mp4 + 1.webp (poster) · ads/1.webp · content/1.webp   (counts: reels, ads, content)
const brand = (name, slug, reels = 0, ads = 0, content = 0) => ({
  name,
  slug,
  sections: [
    {
      id: "reels",
      label: "Reels",
      kind: "video",
      items: vids(`/brands/${slug}/reels`, reels, {
        title: `${name} reel`,
        tag: name,
      }),
    },
    {
      id: "ads",
      label: "Ads",
      kind: "image",
      items: imgs(`/brands/${slug}/ads`, ads, `${name} ad`),
    },
    {
      id: "content",
      label: "Content",
      kind: "image",
      items: imgs(`/brands/${slug}/content`, content, `${name} content`),
    },
  ],
});
const REEL_SETS = [
  { cat: "UGC", n: 4 },
  { cat: "Brand Stories", n: 4 },
  { cat: "Campaign", n: 4 },
]; // public/reels/<cat>/1.mp4 + 1.webp
const DESIGN_SETS = [
  { brand: "BNB", n: 3 },
  { brand: "Shocks", n: 3 },
  { brand: "Fresh", n: 3 },
  { brand: "Colori", n: 3 },
]; // public/designs/<brand>/1.webp
const REELS = REEL_SETS.flatMap((s) =>
  vids(`/reels/${s.cat}`, s.n, {
    title: `${s.cat} reel`,
    tag: s.cat.toUpperCase(),
  }).map((v) => ({ ...v, cat: s.cat })),
);
const DESIGNS = DESIGN_SETS.flatMap((s) =>
  imgs(`/designs/${s.brand}`, s.n, `${s.brand} design`, "4/5", {
    brand: s.brand,
  }),
);

export const CONTENT = {
  site: {
    lang: "en",
    name: "Nadia Mohamed",
    role: "Digital Marketer & Brand Strategist",
    url:
      process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
        : "http://localhost:3000"),
    email: "nadotantawy20@gmail.com",
    phone: "0115930347", // ← راجع الإيميل والرقم (اتقرأوا من التصميم)
    whatsapp: "20115930347", // ← رقم واتساب بصيغة دولية بدون + (راجعه)
    linkedin: "https://www.linkedin.com/", // ← حط رابط LinkedIn الحقيقي
    country: "",
    title:
      "Nadia Mohamed | Digital Marketer, Brand Strategist & Graphic Designer",
    description:
      "Nadia Mohamed is a digital marketer and brand strategist: content strategy, content plans, Meta ads campaigns, graphic design, UGC and video content that bring real conversions.",
    keywords: [
      "digital marketer",
      "brand strategist",
      "content strategy",
      "content plan",
      "Meta ads",
      "graphic designer",
      "UGC creator",
      "video editor",
      "social media marketing",
      "brand identity",
      "Nadia Mohamed",
      "مسوقة رقمية",
      "استراتيجية محتوى",
      "خطة محتوى",
      "إعلانات ميتا",
      "هوية بصرية",
    ],
  },
  ui: {
    menu: "Menu",
    close: "Close",
    all: "ALL",
    showMore: "SHOW MORE",
    showLess: "SHOW LESS",
    viewWork: "View work",
    play: "Play",
    views: "views",
    empty: "Content coming soon.",
    openImage: "Open full image",
    home: "Nadia Mohamed — home",
  },
  nav: [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Brands", "#brands"],
    ["Reels", "#reels"],
    ["Designs", "#designs"],
    ["Contact", "#contact"],
  ],
  hero: {
    status: "OPEN TO WORK",
    img: "/images/nadia.webp",
    alt: "Nadia Mohamed, digital marketer and brand strategist, holding a tablet",
    title: ["Digital Marketing & ", "Brand Strategy"],
    text: "Content strategy, content plans and ads campaigns that bring real conversions.",
    chips: [
      "Digital Marketer",
      "Brand Strategist",
      "Graphic Designer",
      "UGC Creator",
      "Video Editor",
      "Video Ai",
    ],
    tools: ["Ps", "Ai", "Pr", "Ae"],
    quote: "“Turning Ideas Into Visual Stories.”",
    cta1: ["VIEW MY WORK", "#brands"],
    cta2: ["LET'S TALK", "#contact"],
  },
  about: {
    label: "WHO I AM",
    title: ["About ", "Me", ""],
    text: "I'm Nadia Mohamed, a Graphic Designer and Brand Strategist who combines creative design with marketing thinking to build brands that don't just look good, but perform.",
    approachTitle: "My Approach",
    approach: [
      {
        icon: "target",
        label: "STRATEGY FIRST",
        text: "I start by understanding the brand, audience, market and competitors before developing the creative direction.",
      },
      {
        icon: "sparkle",
        label: "FULL-CIRCLE CREATIVE",
        text: "From concept and scriptwriting to photography, voice-over and final visual execution, I bring ideas together across the entire process.",
      },
      {
        icon: "heart",
        label: "AUTHENTIC IMPACT",
        text: "I combine strategy, emotion and visual communication to create content that communicates clearly and gives brands a distinctive voice.",
      },
    ],
    quote: "“I don't just create assets; I build cohesive brand experiences.”",
    eduLabel: "EDUCATION & CERTIFICATIONS",
    edu: [
      "Bachelor's in Marketing, Cairo University",
      "Digital Marketing Diploma",
      "Branding Diploma",
      "Graphic Design Diploma (Ps & Ai)",
      "AI Career Essentials, ALX",
    ],
  },
  skills: {
    label: "CAPABILITIES",
    title: ["My ", "Skills", ""],
    items: [
      {
        n: "01",
        tag: "STRATEGY",
        text: "Brand Strategy, Market and Competitor Analysis, SWOT Analysis, Content Strategy, Campaign Strategy and Planning.",
      },
      {
        n: "02",
        tag: "CREATIVE",
        text: "Art Direction, Photography Direction, Visual Storytelling, Creative Content and Scripting.",
      },
      {
        n: "03",
        tag: "DESIGN",
        text: "Graphic Design, Visual Identity and Branding, Social Media Design, Print and Textile Design.",
      },
      {
        n: "04",
        tag: "AI & INNOVATION",
        text: "ChatGPT, Gemini, Claude, Copilot, AI Video, AI Voice, AI-powered social media designs.",
      },
    ],
    videoLabel: "VIDEO & UGC PRODUCTION",
    video: [
      "UGC",
      "Reels",
      "Product Videos",
      "Promotional Videos",
      "Advertising Videos",
      "Brand Videos",
      "Motion Graphics",
      "Explainer Videos",
      "Testimonials",
      "BTS",
      "Campaign Content",
    ],
  },
  brands: {
    label: "COLLABORATIONS",
    title: ["Brands I've ", "Worked With", ""],
    items: [
      brand("Waselah", "waselah"),
      brand("By Hanadi", "by-hanadi"),
      brand("Shocks", "shocks"),
      brand("Fresh", "fresh"),
      brand("BNB", "bnb"),
      brand("Colori", "colori"),
      brand("Bull Brand", "bull-brand"),
      brand("Shuthy", "shuthy"),
      brand("Javid Bek", "javid-bek"),
      brand("Dalet Qahwa", "dalet-qahwa"),
      brand("HRX", "hrx"),
      brand("Excellence Blend", "excellence-blend"),
      brand("Edraak", "edraak"),
      brand("Hub Furniture", "hub-furniture"),
    ],
  },
  reels: {
    label: "REELS & VIDEO",
    title: ["My ", "reels", ""],
    sub: "UGC, brand and high-impact campaign videos.",
    pageSize: 4,
    categories: [...REEL_SETS.map((s) => s.cat), "Print"],
    items: REELS,
  },
  designs: {
    label: "DESIGNS",
    title: ["My ", "designs", ""],
    sub: "Social media designs and brand visuals.",
    pageSize: 6,
    categories: [...DESIGN_SETS.map((s) => s.brand), "Print"],
    items: DESIGNS,
  },
  // Deep-dive sections — public/docs/<name>/<n>.webp (pages/screens shown inside the modal)
  strategy: {
    id: "strategy",
    label: "DEEP DIVE",
    title: ["Content ", "Strategy", ""],
    cards: [
      {
        icon: "B",
        name: "Burger",
        sub: "Full brand strategy",
        btn: "OPEN FOLDER",
        modal: {
          kind: "strategy",
          title: "Burger — Content Strategy",
          strategy: STRATEGY,
        },
      },
    ],
  },
  plan: {
    id: "plan",
    label: "EXECUTION",
    title: ["Content ", "Plan", ""],
    cards: [
      {
        icon: "B",
        name: "Burger",
        sub: BURGER_PLAN.rangeLabel,
        btn: "OPEN FOLDER",
        modal: {
          kind: "plan",
          title: "Burger — Content Plan",
          plan: BURGER_PLAN,
        },
      },
    ],
  },
  structure: {
    id: "structure",
    label: "CONTENT STRUCTURE",
    title: ["How I ", "structure", " content"],
    icon: "network",
    text: "The full content structure behind every campaign.",
    btn: "VIEW STRUCTURE",
    modal: {
      title: "How I structure content",
      text: "",
      ratio: "4/3",
      images: imgs("/docs/structure/main", 3, "Content structure", "4/3"),
    },
    link: { href: "https://رابط-العميلة-هنا", label: "افتحي هيكلة المحتوى" },
  },
  ads: {
    id: "ads",
    label: "PAID ADS",
    title: ["Ads built to bring ", "real", " conversations"],
    icon: "chart",
    text: "Meta Ads testing plan: audiences, budget and funnel strategy.",
    stats: [
      { v: "4", l: "Ad Sets" },
      { v: "EGP 8,000", l: "Testing Budget" },
      { v: "EGP 500", l: "Per Ad Set / Day" },
      { v: "4 Days", l: "Test Duration" },
    ],
    btn: "VIEW ADS PLAN",
    modal: { kind: "ads", title: "Burger — Ads plan", ads: ADS_PLAN },
  },
  contact: {
    id: "contact",
    title: ["Let's work ", "together", ""],
    text: "Available for freelance & full-time",
    btnWa: "WHATSAPP",
    btnIn: "LINKEDIN",
    waMsg: "Hi Nadia, I saw your portfolio and I'd like to work together.",
  },
  footer: { rights: "All rights reserved." },
};
