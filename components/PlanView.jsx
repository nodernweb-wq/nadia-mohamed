"use client";
import { useState, useMemo } from "react";
import Img from "./ui/Img";
import VideoCard from "./VideoCard";
const Chip = ({ on, onClick, children }) => (
  <button
    type="button"
    aria-pressed={on}
    onClick={onClick}
    className={`rounded-full border-2 px-3.5 py-1.5 text-[11px] font-extrabold tracking-wider transition duration-300 ${on ? "border-navy bg-navy text-white" : "border-navy/20 bg-white hover:border-sun hover:bg-sunsoft"}`}
  >
    {children}
  </button>
);
function Card({ i, plan, ui }) {
  const L = plan.labels,
    [open, setOpen] = useState(false),
    [cp, setCp] = useState(false),
    T = plan.types[i.type],
    O = plan.objectives[i.objective],
    title = `${T.label} — ${plan.monthLabel} ${i.day}`;
  const copy = () =>
    navigator.clipboard?.writeText(i.caption).then(() => {
      setCp(true);
      setTimeout(() => setCp(false), 1800);
    });
  return (
    <li
      id={`plan-${i.day}`}
      className="scroll-mt-3 rounded-2xl border border-line bg-white p-4 md:p-5"
    >
      <div className="grid gap-4 sm:grid-cols-[160px_1fr] sm:gap-5 lg:grid-cols-[200px_1fr] lg:gap-6">
        <div className="mx-auto w-full max-w-[220px] sm:max-w-none">
          {i.video ? (
            <VideoCard
              v={{
                src: i.video,
                poster: i.img,
                title,
                tag: T.label.toUpperCase(),
              }}
              ui={ui}
              sizes="200px"
            />
          ) : (
            <a
              href={i.img}
              target="_blank"
              rel="noopener"
              aria-label={`${ui.openImage}: ${title}`}
              className="group relative block overflow-hidden rounded-xl border border-line bg-sunsoft/60"
              style={{ aspectRatio: i.ratio }}
            >
              <span className="absolute inset-0 grid place-items-center px-3 text-center text-[11px] font-bold tracking-widest text-mute">
                {L.preview}
              </span>
              <Img
                src={i.img}
                alt={title}
                fill
                loading="lazy"
                sizes="200px"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </a>
          )}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="grid h-14 w-14 shrink-0 place-items-center rounded-xl leading-none text-white"
              style={{ background: plan.accent }}
            >
              <b className="text-xl">{i.day}</b>
              <small className="text-[9px] font-bold tracking-widest">
                {plan.monthShort}
              </small>
            </span>
            <span className="rounded-full border-2 border-navy px-3 py-1 text-[11px] font-extrabold tracking-wider">
              {T.label.toUpperCase()}
            </span>
            <span
              className="rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wider"
              style={{ background: O.color }}
            >
              {O.label.toUpperCase()}
            </span>
          </div>
          <div className="mt-3">
            <p className="label mb-1.5 !text-[10px]">{L.platform}</p>
            <ul className="flex flex-wrap gap-1.5">
              {i.platforms.map((p) => (
                <li
                  key={p}
                  className="rounded-lg bg-navy px-2.5 py-1 text-[11px] font-bold text-white"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-3">
            <p className="label mb-1.5 !text-[10px]">{L.keywords}</p>
            <ul className="flex flex-wrap gap-1.5">
              {i.keywords.map((k) => (
                <li
                  key={k}
                  className="rounded-lg border border-line bg-cream px-2.5 py-1 text-[11px] font-semibold"
                >
                  {k}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4">
            <p className="label mb-1.5 !text-[10px]">{L.caption}</p>
            <p
              className={`whitespace-pre-line text-[13px] leading-7 text-navy/85 ${open ? "" : "line-clamp-4"}`}
            >
              {i.caption}
            </p>
            <div className="mt-2 flex flex-wrap gap-4 text-xs font-bold">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                className="underline-offset-4 hover:underline"
              >
                {open ? L.less : L.more}
              </button>
              <button
                type="button"
                onClick={copy}
                className="text-mute transition hover:text-navy"
              >
                {cp ? L.copied : L.copy}
              </button>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
export default function PlanView({ plan, ui }) {
  const L = plan.labels,
    [t, setT] = useState(""),
    [o, setO] = useState(""),
    total = plan.items.length;
  const count = (k, v) => plan.items.filter((i) => i[k] === v).length,
    types = Object.keys(plan.types).filter((k) => count("type", k)),
    objs = Object.keys(plan.objectives).filter((k) => count("objective", k));
  const list = useMemo(
    () =>
      plan.items.filter(
        (i) => (!t || i.type === t) && (!o || i.objective === o),
      ),
    [plan, t, o],
  );
  const jump = (d) => {
    setT("");
    setO("");
    setTimeout(
      () =>
        document
          .getElementById("plan-" + d)
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      60,
    );
  };
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
      <header
        className="relative overflow-hidden rounded-2xl p-5 text-white md:p-7"
        style={{
          background: `linear-gradient(135deg,${plan.accent},${plan.accent2})`,
        }}
      >
        <div
          aria-hidden
          className="absolute -end-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl"
        />
        <p className="text-[11px] font-extrabold tracking-[.25em] text-white/70">
          {plan.title.toUpperCase()}
        </p>
        <h4 className="mt-1 break-words text-2xl font-extrabold sm:text-3xl md:text-4xl">
          {plan.brand}
        </h4>
        <p className="mt-2 text-sm text-white/80">
          {plan.rangeLabel} · {total} {L.total.toLowerCase()}
        </p>
        {plan.pdf && (
          <a
            href={plan.pdf}
            download
            className="btn mt-4 bg-white !py-2.5 text-navy"
          >
            {L.pdf}
          </a>
        )}
      </header>
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(110px,1fr))] gap-3">
        <div className="rounded-2xl border border-line bg-white p-4">
          <dd className="text-3xl font-extrabold leading-none">{total}</dd>
          <dt className="mt-1.5 text-xs text-mute">{L.total}</dt>
        </div>
        {types.map((k) => (
          <div key={k} className="rounded-2xl border border-line bg-white p-4">
            <dd className="text-3xl font-extrabold leading-none">
              {count("type", k)}
            </dd>
            <dt className="mt-1.5 text-xs text-mute">{plan.types[k].label}</dt>
          </div>
        ))}
      </dl>
      <div className="min-w-0">
        <p className="label mb-2">{L.objective}</p>
        <div
          className="flex h-3 overflow-hidden rounded-full bg-line"
          role="img"
          aria-label={objs
            .map((k) => `${plan.objectives[k].label} ${count("objective", k)}`)
            .join(", ")}
        >
          {objs.map((k) => (
            <span
              key={k}
              style={{
                width: `${(count("objective", k) / total) * 100}%`,
                background: plan.objectives[k].color,
              }}
            />
          ))}
        </div>
        <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-xs">
          {objs.map((k) => (
            <li key={k} className="flex items-center gap-1.5">
              <i
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: plan.objectives[k].color }}
              />
              {plan.objectives[k].label} · {count("objective", k)} (
              {Math.round((count("objective", k) / total) * 100)}%)
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0">
        <p className="label mb-2">{L.schedule}</p>
        <ul className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
          {plan.items.map((i) => (
            <li key={i.day}>
              <button
                type="button"
                onClick={() => jump(i.day)}
                aria-label={`${plan.monthLabel} ${i.day} — ${plan.types[i.type].label}`}
                className="grid h-14 w-12 place-items-center rounded-xl border border-line bg-white text-center leading-none transition duration-300 hover:-translate-y-0.5 hover:border-navy"
                style={{
                  borderBottom: `4px solid ${plan.objectives[i.objective].color}`,
                }}
              >
                <b className="text-base">{i.day}</b>
                <small className="text-[7px] font-bold tracking-wider text-mute">
                  {plan.types[i.type].label.toUpperCase()}
                </small>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2.5">
        <div role="group" aria-label={L.type} className="flex flex-wrap gap-2">
          <Chip on={!t} onClick={() => setT("")}>
            {L.all} ({total})
          </Chip>
          {types.map((k) => (
            <Chip key={k} on={t === k} onClick={() => setT(k)}>
              {plan.types[k].label.toUpperCase()} ({count("type", k)})
            </Chip>
          ))}
        </div>
        <div
          role="group"
          aria-label={L.objective}
          className="flex flex-wrap gap-2"
        >
          <Chip on={!o} onClick={() => setO("")}>
            {L.all}
          </Chip>
          {objs.map((k) => (
            <Chip key={k} on={o === k} onClick={() => setO(k)}>
              {plan.objectives[k].label.toUpperCase()} ({count("objective", k)})
            </Chip>
          ))}
        </div>
      </div>
      <ul
        key={t + o}
        className="tab-in grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4"
      >
        {list.length ? (
          list.map((i) => <Card key={i.day} i={i} plan={plan} ui={ui} />)
        ) : (
          <li className="py-8 text-center text-mute">{L.empty}</li>
        )}
      </ul>
    </div>
  );
}
