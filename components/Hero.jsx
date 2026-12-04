import Img from "./ui/Img";
const d = (s) => ({ "--d": s });
// ارتفاع الهيرو = 100svh − ارتفاع الـ navbar دايمًا. على الموبايل الصورة خلفية كاملة والنص فوقها بتدرّج.
export default function Hero({ c }) {
  const h = c.hero;
  return (
    <header
      id="top"
      className="mx-auto flex h-[calc(100svh-var(--nav))] min-h-[560px] w-full max-w-7xl flex-col lg:px-6 lg:pb-3"
    >
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden lg:grid lg:grid-cols-[1.05fr_.95fr] lg:rounded-[36px] lg:bg-navy lg:text-white">
        {/* الصورة: خلفية كاملة على الموبايل */}
        <div className="absolute inset-0 [container-type:size] lg:relative lg:order-2 lg:min-h-0">
          <span
            className="fade-u absolute start-5 top-4 z-20 inline-flex w-fit -rotate-3 items-center rounded-full bg-sun px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-navy shadow-[2px_2px_0_0_#12204a] lg:start-6 lg:top-6"
            style={d(".2s")}
          >
            {h.status}
          </span>
          <div
            aria-hidden
            className="absolute start-1/2 top-[9cqh] aspect-square w-[min(96cqw,70cqh)] -translate-x-1/2 rounded-full bg-navy lg:hidden"
          />
          <div
            aria-hidden
            className="absolute start-1/2 top-[8cqh] aspect-square w-[min(99cqw,73cqh)] -translate-x-[49%] rounded-full border-[3px] border-sun lg:hidden"
          />
          <div
            aria-hidden
            className="absolute inset-0 hidden bg-[radial-gradient(ellipse_55%_60%_at_50%_52%,rgba(255,199,44,.5),transparent_72%)] lg:block"
          />
          <div className="photo-up absolute inset-x-0 top-[6cqh] h-[min(145cqw,88cqh)] lg:inset-0 lg:top-0 lg:h-auto">
            <Img
              src={h.img}
              alt={h.alt}
              fill
              priority
              fetchPriority="high"
              quality={80}
              sizes="(min-width:1024px) 50vw,100vw"
              className="object-contain object-top lg:object-cover lg:object-[50%_0%]"
            />
          </div>
        </div>

        <div className="relative z-10 mt-auto flex shrink-0 flex-col gap-[clamp(.5rem,1.6svh,.875rem)] bg-gradient-to-b from-transparent via-navy/85 to-navy px-5 pb-6 pt-[clamp(5rem,20svh,9rem)] text-white lg:order-1 lg:mt-0 lg:justify-center lg:gap-6 lg:bg-none lg:p-14">
          <ul className="flex gap-2.5 lg:order-last">
            {h.tools.map((t, i) => (
              <li
                key={t}
                className="fade-u float"
                style={{
                  ...d(`${0.7 + i * 0.1}s`),
                  animationDelay: `${0.7 + i * 0.1}s,${i * 0.3}s`,
                }}
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-navy text-[12px] font-extrabold text-sun shadow-[0_2px_8px_rgba(0,0,0,.35)]">
                  {t}
                </span>
              </li>
            ))}
          </ul>
          <h1
            className="fade-u text-[clamp(1.7rem,min(8.2vw,4.4svh),2.7rem)] font-extrabold leading-[1.1] tracking-tight lg:text-[clamp(2.6rem,4.4vw,4.4rem)]"
            style={d(".35s")}
          >
            <span className="hl-line">{h.title[0]}</span>
            <br />
            {h.title[1]}
          </h1>
          <p
            className="fade-u max-w-sm text-[13px] leading-6 text-white/80 sm:text-sm lg:max-w-lg lg:text-base lg:leading-7"
            style={d(".45s")}
          >
            {h.text}
          </p>
          <ul
            className="fade-u flex flex-wrap gap-1.5 sm:gap-2"
            style={d(".55s")}
          >
            {h.chips.map((x, i) => (
              <li
                key={x}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold sm:text-xs ${i === 0 ? "bg-sun font-extrabold text-navy" : "bg-white/10 text-white/90"}`}
              >
                {x}
              </li>
            ))}
          </ul>
          <p
            className="fade-u font-script text-[1.1rem] text-sun lg:text-2xl"
            style={d(".65s")}
          >
            {h.quote}
          </p>
          <div
            className="fade-u grid grid-cols-2 gap-3 lg:flex"
            style={d(".75s")}
          >
            <a href={h.cta1[1]} className="btn btn-sun">
              {h.cta1[0]}
            </a>
            <a href={h.cta2[1]} className="btn btn-sun">
              {h.cta2[0]}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}