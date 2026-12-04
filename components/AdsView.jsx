"use client";

const Stat = ({ v, l }) => (
  <div className="rounded-2xl border border-line bg-white p-4">
    <dd className="text-2xl font-extrabold leading-none sm:text-3xl">{v}</dd>
    <dt className="mt-1.5 text-xs text-mute">{l}</dt>
  </div>
);

const Shots = ({ list, label }) => (
  <div className="grid gap-3 sm:grid-cols-2">
    {list.map((i, k) => (
      <a key={i.img} href={i.img} target="_blank" rel="noopener" aria-label={i.title || `${label} ${k + 1}`} className="block overflow-hidden rounded-xl border border-line bg-white">
        <img src={i.img} alt={i.title || `${label} ${k + 1}`} loading="lazy" className="block h-auto w-full" />
      </a>
    ))}
  </div>
);
export default function AdsView({ ads }) {
  const L = ads.labels || {},
    cur = ads.currency,
    fmt = (n) => Number(n || 0).toLocaleString("en-US");
  const total = ads.sets.reduce((s, x) => s + x.perDay * x.days, 0);
  const days = Math.max(0, ...ads.sets.map((s) => s.days));

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">
      <header className="relative overflow-hidden rounded-2xl p-5 text-white md:p-7" style={{ background: `linear-gradient(135deg,${ads.accent},${ads.accent2})` }}>
        <div aria-hidden className="absolute -end-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
        <p className="text-[11px] font-extrabold tracking-[.25em] text-white/70">{ads.title.toUpperCase()}</p>
        <h4 className="mt-1 break-words text-2xl font-extrabold sm:text-3xl md:text-4xl">{ads.brand}</h4>
        <p className="mt-2 text-sm text-white/80">{cur} {fmt(total)} · {ads.sets.length} {L.sets} · {days} {L.day}</p>
      </header>

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat v={fmt(total)} l={`${L.budget} (${cur})`} />
        <Stat v={ads.sets.length} l={L.sets} />
        <Stat v={fmt(ads.sets[0]?.perDay)} l={`${L.perDay} (${cur})`} />
        <Stat v={days} l={L.duration} />
      </dl>

      <section className="min-w-0">
        <p className="label mb-2">{L.overview}</p>
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[560px] text-start text-xs">
            <thead className="bg-navy text-white">
              <tr>
                {[L.sets, L.audience, L.objective, L.daily, L.duration, L.total].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-start text-[10px] font-extrabold uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ads.sets.map((s) => (
                <tr key={s.n} className="border-t border-line">
                  <td className="px-3 py-2.5 font-extrabold">#{s.n}</td>
                  <td className="px-3 py-2.5">{s.audience}</td>
                  <td className="px-3 py-2.5">{s.objective}</td>
                  <td className="px-3 py-2.5">{fmt(s.perDay)}</td>
                  <td className="px-3 py-2.5">{s.days}</td>
                  <td className="px-3 py-2.5 font-extrabold">{fmt(s.perDay * s.days)}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-navy bg-sunsoft/60 font-extrabold">
                <td className="px-3 py-2.5" colSpan={5}>{L.total} ({cur})</td>
                <td className="px-3 py-2.5">{fmt(total)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="min-w-0">
        <p className="label mb-2">{L.adsets}</p>
        <ul className="grid gap-4">
          {ads.sets.map((s) => (
            <li key={s.n} className="rounded-2xl border border-line bg-white p-4 md:p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white" style={{ background: ads.accent }}>
                  <b className="text-lg">{s.n}</b>
                </span>
                <div className="min-w-0">
                  <h5 className="text-base font-extrabold">Ad set {s.n} · {s.audience}</h5>
                  <p className="text-xs text-mute">{s.objective}</p>
                </div>
                <span className="ms-auto rounded-full bg-sun px-3 py-1 text-[11px] font-extrabold">{cur} {fmt(s.perDay * s.days)}</span>
              </div>
              {s.shotList?.length > 0 && <div className="mt-4"><Shots list={s.shotList} label={L.preview || "Screenshot"} /></div>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
