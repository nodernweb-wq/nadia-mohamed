"use client";
import { useEffect, useRef, useState } from "react";

const IC = {
  about: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
    </>
  ),
  skills: (
    <path d="M12 3l2.4 5.6 6.1.5-4.6 4 1.4 6-5.3-3.2L6.7 19l1.4-6-4.6-4 6.1-.5z" />
  ),
  brands: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18" />
    </>
  ),
  reels: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M10 9l5 3-5 3z" />
    </>
  ),
  designs: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="M21 16l-5-5-9 9" />
    </>
  ),
  strategy: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r=".8" />
    </>
  ),
  plan: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  structure: (
    <>
      <rect x="3" y="3" width="7" height="6" rx="1" />
      <rect x="14" y="3" width="7" height="6" rx="1" />
      <rect x="14" y="15" width="7" height="6" rx="1" />
      <path d="M10 6h4M6.5 9v9H14" />
    </>
  ),
  ads: (
    <path d="M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15 9a4 4 0 010 6M18 6.5a8 8 0 010 11" />
  ),
  contact: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
};

// [key, label, short message: what's here + how to use it]
const S = [
  [
    "about",
    "About me",
    "A quick intro and my way of working. Scroll down for my education.",
  ],
  [
    "skills",
    "Skills",
    "My main skill areas. Video & UGC types are listed below them.",
  ],
  ["brands", "Brands", "Brands I worked with. Tap a brand to open its work."],
  [
    "reels",
    "Reels",
    "Video work with view counts. Use the filters, tap a reel to play it.",
  ],
  [
    "designs",
    "Designs",
    "Social media designs. Filter by brand, tap one to see it larger.",
  ],
  [
    "strategy",
    "Content strategy",
    'A full strategy example. Tap "Open folder" to view it.',
  ],
  [
    "plan",
    "Content plan",
    'A content plan example. Tap "Open folder" to view it.',
  ],
  [
    "structure",
    "Content structure",
    "How I structure content. Tap the button to open it.",
  ],
  [
    "ads",
    "Paid ads",
    "Meta Ads results in numbers. Tap the button for details.",
  ],
  [
    "contact",
    "Contact",
    "Let's work together! Use the buttons below to reach me.",
  ],
];

// بنت بحجاب تركواز (زي صورة العميلة) + سماعة مساعدة
function Girl({ wave }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <path d="M6 64c0-9 9-14 26-14s26 5 26 14z" fill="#12204a" />
      <path
        d="M32 4C17 4 9 15 10 30c.5 9 3 17 5 24 5 3 12 4 17 4s12-1 17-4c2-7 4.5-15 5-24C55 15 47 4 32 4z"
        fill="#4fd0e0"
        stroke="#12204a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M17 53c6 3 24 3 30 0"
        stroke="#2aa9bd"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="32" cy="30" rx="12" ry="14" fill="#f8cfa9" />
      <path
        d="M20.2 25C21 14.5 43 14.5 43.8 25 40 19.5 24 19.5 20.2 25z"
        fill="#fff"
      />
      <path
        d="M24 26.3q3-2 6 0M34 26.3q3-2 6 0"
        stroke="#5a3b2e"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <g className="r-blink">
        <ellipse cx="27" cy="30.5" rx="1.9" ry="2.4" fill="#12204a" />
        <ellipse cx="37" cy="30.5" rx="1.9" ry="2.4" fill="#12204a" />
        <circle cx="27.7" cy="29.6" r=".65" fill="#fff" />
        <circle cx="37.7" cy="29.6" r=".65" fill="#fff" />
      </g>
      <path
        d="M32 32.5q-1 2.5 0 3"
        stroke="#d9a07a"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="23.5" cy="35.5" r="2.3" fill="#ff8fa6" opacity=".55" />
      <circle cx="40.5" cy="35.5" r="2.3" fill="#ff8fa6" opacity=".55" />
      <path d="M28 38.2q4 3.8 8 0z" fill="#c0425f" />
      <path
        d="M11.5 29C11 12 53 12 52.5 29"
        stroke="#12204a"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="8.5" y="26" width="5" height="10" rx="2.5" fill="#12204a" />
      <rect x="50.5" y="26" width="5" height="10" rx="2.5" fill="#12204a" />
      <circle cx="11" cy="31" r="1" fill="#ffc72c" />
      <circle cx="53" cy="31" r="1" fill="#ffc72c" />
      <path
        d="M53 35c0 7-8 9-16.500 8"
        stroke="#12204a"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <circle
        cx="36.5"
        cy="43"
        r="2"
        fill="#ffc72c"
        stroke="#12204a"
        strokeWidth="1.2"
      />
      <g
        className={wave ? "r-wave" : ""}
        style={{ transformOrigin: "54px 60px" }}
      >
        <rect x="50" y="47" width="7" height="14" rx="3.5" fill="#12204a" />
        <circle cx="53.5" cy="46" r="3.6" fill="#f8cfa9" />
      </g>
    </svg>
  );
}

export default function Guide({ ids = {} }) {
  const [open, setOpen] = useState(false),
    [bubble, setBubble] = useState(null),
    [touched, setTouched] = useState(false);
  const root = useRef(null),
    timer = useRef(null),
    openRef = useRef(false),
    seen = useRef(new Set()),
    nav = useRef(false);
  openRef.current = open;
  const say = (b, ms = 9000) => {
    clearTimeout(timer.current);
    setBubble(b);
    if (b && ms) timer.current = setTimeout(() => setBubble(null), ms);
  };

  // رسالة الترحيب: بتوضح إن لازم يضغط عليّا
  useEffect(() => {
    const t = setTimeout(
      () =>
        say(
          {
            greet: true,
            title: "Hi, I'm your guide!",
            text: "Tap me to jump to any section. Or just scroll: I'll explain each section when you get there.",
          },
          14000,
        ),
      1500,
    );
    return () => {
      clearTimeout(t);
      clearTimeout(timer.current);
    };
  }, []);

  // لما الزائر يعمل scroll ويوصل لسكشن: الروبوت يشرحه تلقائيًا (مرة واحدة لكل سكشن)
  useEffect(() => {
    const timers = {},
      els = [];
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          const k = e.target.dataset.gk;
          clearTimeout(timers[k]);
          if (e.isIntersecting)
            timers[k] = setTimeout(() => {
              const s = S.find((x) => x[0] === k);
              if (!s || seen.current.has(k) || openRef.current || nav.current)
                return;
              seen.current.add(k);
              say({ title: s[1], text: s[2] }, 9000);
            }, 700);
        }),
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );
    S.forEach((s) => {
      const el = document.getElementById(ids[s[0]] || s[0]);
      if (el) {
        el.dataset.gk = s[0];
        io.observe(el);
        els.push(el);
      }
    });
    return () => {
      io.disconnect();
      Object.values(timers).forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const out = (e) => {
        if (root.current && !root.current.contains(e.target)) setOpen(false);
      },
      esc = (e) => {
        if (e.key === "Escape") setOpen(false);
      };
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const toggle = () => {
    setBubble(null);
    setTouched(true);
    setOpen((o) => !o);
  };
  const go = ([key, label, msg]) => {
    setOpen(false);
    setBubble(null);
    const el = document.getElementById(ids[key] || key);
    if (!el) {
      say(
        { title: label, text: "Sorry, I could not find this section." },
        5000,
      );
      return;
    }
    nav.current = true;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      nav.current = false;
      seen.current.add(key);
      say({ title: label, text: msg }, 9000);
    };
    window.addEventListener("scrollend", () => setTimeout(show, 150), {
      once: true,
    });
    setTimeout(show, 1300);
  };

  return (
    <div
      ref={root}
      className="fixed right-4 z-40 h-[60px] w-[60px]"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom,0px))" }}
    >
      {open && (
        <div
          className="absolute bottom-[70px] right-0 flex max-h-[calc(100svh-8rem)] w-max flex-col items-end gap-1.5 overflow-y-auto p-1 pe-1.5"
          role="menu"
          aria-label="Jump to a section"
        >
          <p className="guide-pop mb-0.5 rounded-full bg-navy px-3 py-1 text-[11px] font-extrabold text-sun">
            Tap a section to jump there
          </p>
          {S.map((s, i) => (
            <button
              key={s[0]}
              type="button"
              role="menuitem"
              onClick={() => go(s)}
              className="guide-item flex h-9 items-center gap-2 rounded-full border-2 border-navy bg-white ps-1.5 pe-3.5 text-[13px] font-extrabold text-navy shadow-[2px_2px_0_0_#12204a] transition hover:bg-sunsoft focus-visible:bg-sunsoft"
              style={{ animationDelay: `${i * 25}ms` }}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sun">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {IC[s[0]]}
                </svg>
              </span>
              {s[1]}
            </button>
          ))}
        </div>
      )}

      {!open && bubble && (
        <div
          role="status"
          aria-live="polite"
          className="guide-pop absolute bottom-[calc(100%+12px)] right-0 w-[min(260px,calc(100vw-2rem))] rounded-2xl rounded-br-md border-2 border-navy bg-white p-3 pe-8 text-[13px] leading-5 text-navy shadow-[3px_3px_0_0_#12204a]"
        >
          {bubble.title && (
            <b className="mb-0.5 block text-[13px] font-extrabold">
              {bubble.title}
            </b>
          )}
          {bubble.text}
          <button
            type="button"
            onClick={() => say(null)}
            aria-label="Close message"
            className="absolute end-2 top-2 grid h-5 w-5 place-items-center rounded-full text-navy/60 hover:bg-sunsoft hover:text-navy"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}

      {!touched && (
        <>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-sun motion-safe:animate-ping"
          />
          <span
            aria-hidden
            className="guide-pop pointer-events-none absolute right-[68px] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-navy px-3 py-1 text-[11px] font-extrabold text-sun"
          >
            Tap me!
          </span>
        </>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "Close site guide" : "Open site guide"}
        aria-expanded={open}
        aria-haspopup="menu"
        className="guide-in relative z-10 h-[60px] w-[60px] rounded-full border-2 border-navy bg-sun p-1 shadow-[3px_3px_0_0_#12204a] transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        <span className="guide-float block h-full w-full">
          <Girl wave={!!bubble?.greet && !open} />
        </span>
      </button>
    </div>
  );
}
