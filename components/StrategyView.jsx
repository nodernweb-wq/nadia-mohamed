'use client';
import {useState} from 'react';
import Img from './ui/Img';

const KV = ({rows}) => (
  <dl className="grid gap-2 text-[13px]">
    {rows.map(([k, v]) => (
      <div key={k} className="grid gap-1 border-b border-line/70 pb-2 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-3">
        <dt className="font-bold text-mute">{k}</dt>
        <dd className="min-w-0 break-words font-semibold leading-6">{v}</dd>
      </div>
    ))}
  </dl>
);
const Box = ({title, children, className = ''}) => (
  <section className={`min-w-0 rounded-2xl border border-line bg-white p-4 md:p-5 ${className}`}>
    {title && <p className="label mb-3">{title}</p>}
    {children}
  </section>
);
const Tag = ({children}) => <li className="rounded-lg bg-navy px-2.5 py-1 text-[11px] font-bold text-white">{children}</li>;
const Num = ({n, c}) => <b className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm text-white" style={{background: c}}>{n}</b>;

function Brief({s, L}) {
  const b = s.brief;
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2">
      <Box title={L.overview}><KV rows={b.overview} /></Box>
      <Box title={L.positioning}><KV rows={b.positioning} /></Box>
      <Box title={L.brand}><KV rows={b.brand} /></Box>
      <Box title={L.visual}><KV rows={b.visual} /></Box>
      <Box title={L.channels}><KV rows={b.channels} /></Box>
      <Box title={L.campaigns}>
        <ul className="grid gap-3">{b.campaigns.map((c, i) => (
          <li key={c.name} className="flex gap-3"><Num n={i + 1} c={s.accent} /><div className="min-w-0"><h5 className="text-sm font-extrabold">{c.name}</h5><p className="mt-1 text-[13px] leading-6 text-navy/80">{c.text}</p></div></li>
        ))}</ul>
      </Box>
    </div>
  );
}

function Market({s, L}) {
  const m = s.market;
  return (
    <div className="grid min-w-0 gap-4">
      <ul className="grid gap-4 md:grid-cols-3">
        {m.competitors.map(c => (
          <li key={c.name} className="flex min-w-0 flex-col rounded-2xl border bg-white p-4 md:p-5" style={{borderColor: c.self ? s.accent : undefined, borderWidth: c.self ? 2 : 1}}>
            {c.self && <span className="mb-2 w-fit rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white" style={{background: s.accent}}>{L.you.toUpperCase()}</span>}
            <h5 className="text-lg font-extrabold">{c.name}</h5>
            <p className="text-xs font-bold text-mute">{c.role}</p>
            <p className="mt-3 text-[13px] leading-6 text-navy/85">{c.positioning}</p>
            <p className="label mb-1.5 mt-4 !text-[10px]">{L.strengths}</p>
            <ul className="grid gap-2 text-[13px] leading-6">{c.strengths.map(([k, v]) => <li key={k}><b>{k}: </b>{v}</li>)}</ul>
            {c.focus && <><p className="label mb-1.5 mt-4 !text-[10px]">{L.focus}</p><p className="text-[13px] leading-6">{c.focus}</p></>}
          </li>
        ))}
      </ul>
      <section className="min-w-0">
        <p className="label mb-2">{L.comparison}</p>
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[520px] text-xs">
            <thead className="bg-navy text-white"><tr>{m.table.head.map(h => <th key={h} className="px-3 py-2.5 text-start text-[10px] font-extrabold uppercase tracking-wider">{h}</th>)}</tr></thead>
            <tbody>{m.table.rows.map(r => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className={`px-3 py-2.5 ${i ? '' : 'font-extrabold'}`}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>
      <Box title={m.edgeTitle}>
        <ul className="grid gap-3 md:grid-cols-3">{m.edge.map(([k, v], i) => (
          <li key={k} className="flex gap-3"><Num n={i + 1} c={s.accent} /><div className="min-w-0"><h5 className="text-sm font-extrabold">{k}</h5><p className="mt-1 text-[13px] leading-6 text-navy/80">{v}</p></div></li>
        ))}</ul>
      </Box>
    </div>
  );
}

function Insights({s, L}) {
  return (
    <ul className="grid min-w-0 gap-4">
      {s.insights.map((x, i) => (
        <li key={x.title} className="rounded-2xl border border-line bg-white p-4 md:p-5">
          <div className="flex items-center gap-3"><Num n={i + 1} c={s.accent} /><h5 className="min-w-0 break-words text-base font-extrabold">{x.title}</h5></div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[[L.observation, x.observation, '#9ec9ff'], [L.hidden, x.hidden, '#ffc72c'], [L.solution, x.solution, '#b6e2b8']].map(([k, v, c]) => (
              <div key={k} className="min-w-0 rounded-xl bg-cream p-3.5" style={{borderTop: `4px solid ${c}`}}>
                <p className="label mb-1.5 !text-[10px]">{k}</p><p className="break-words text-[13px] leading-6">{v}</p>
              </div>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Persona({p, s, L}) {
  return (
    <li className="min-w-0 rounded-2xl border border-line bg-white p-4 md:p-5">
      <div className="flex items-center gap-4">
        <span className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full text-2xl font-extrabold text-white" style={{background: s.accent}}>
          {p.name[0]}
          <Img src={p.photo} alt={p.name} fill loading="lazy" sizes="80px" className="rounded-full object-cover" />
        </span>
        <div className="min-w-0"><h5 className="break-words text-xl font-extrabold">{p.name}</h5><ul className="mt-2 flex flex-wrap gap-1.5">{p.platforms.map(x => <Tag key={x}>{x}</Tag>)}</ul></div>
      </div>
      <div className="mt-4"><KV rows={p.facts} /></div>
      {[[L.interests, p.interests], [L.goals, p.goals], [L.challenges, p.challenges], [L.behavior, p.behavior], [L.habits, p.habits]].map(([t, r]) => (
        <div key={t} className="mt-5"><p className="label mb-2">{t}</p><KV rows={r} /></div>
      ))}
    </li>
  );
}
const Personas = ({s, L}) => <ul className="grid min-w-0 items-start gap-4 lg:grid-cols-2">{s.personas.map(p => <Persona key={p.name} p={p} s={s} L={L} />)}</ul>;

function Content({s, L}) {
  const c = s.content, f = c.frequency;
  return (
    <div className="grid min-w-0 gap-5">
      <section className="min-w-0">
        <p className="label mb-1">{L.types}</p><p className="mb-3 text-xs leading-6 text-mute">{c.intro}</p>
        <ul className="grid gap-3 md:grid-cols-3">{c.types.map(t => (
          <li key={t.name} className="min-w-0 rounded-2xl border border-line bg-white p-4" style={{borderTop: `5px solid ${s.accent}`}}>
            <h5 className="text-base font-extrabold">{t.name}</h5>
            <p className="label mb-1 mt-3 !text-[10px]">{L.objective}</p><p className="text-[13px] leading-6">{t.objective}</p>
            <p className="label mb-1 mt-3 !text-[10px]">{L.idea}</p><p className="text-[13px] leading-6">{t.idea}</p>
          </li>
        ))}</ul>
      </section>
      <section className="min-w-0">
        <p className="label mb-2">{L.channelsExec}</p>
        <ul className="grid gap-3 md:grid-cols-2">{c.platforms.map(p => (
          <li key={p.name} className="min-w-0 rounded-2xl border border-line bg-white p-4"><h5 className="text-base font-extrabold">{p.name}</h5><p className="text-xs font-bold text-mute">{p.sub}</p><p className="mt-2 text-[13px] leading-6">{p.text}</p></li>
        ))}</ul>
      </section>
      <Box title={L.frequency}>
        <p className="text-2xl font-extrabold">{f.headline}</p><p className="mt-1 text-[13px] text-mute">{f.text}</p>
        <div className="mt-3"><KV rows={f.weeks} /></div>
        <p className="mt-3 text-xs leading-6 text-mute">{f.note}</p>
      </Box>
      <section className="min-w-0">
        <p className="label mb-2">{L.fiveQ}</p>
        <ul className="grid gap-3 md:grid-cols-2">{c.questions.map(q => (
          <li key={q.q} className="min-w-0 rounded-2xl border border-line bg-white p-4">
            <h5 className="text-lg font-extrabold" style={{color: s.accent}}>{q.q}</h5>
            <p className="mt-1 text-[13px] font-bold leading-6">{q.a}</p><p className="mt-2 text-[13px] leading-6 text-navy/80">{q.s}</p>
          </li>
        ))}</ul>
      </section>
      <Box title={L.checklist}><KV rows={c.checklist} /></Box>
    </div>
  );
}

function Ideas({s, L}) {
  return (
    <ul className="grid min-w-0 gap-4">{s.ideas.map((x, i) => (
      <li key={x.title} className="rounded-2xl border border-line bg-white p-4 md:p-5">
        <div className="flex flex-wrap items-center gap-2"><Num n={i + 1} c={s.accent} /><span className="rounded-full bg-sun px-3 py-1 text-[11px] font-extrabold tracking-wider">{x.kind.toUpperCase()}</span></div>
        <h5 className="mt-3 break-words text-lg font-extrabold">{x.title}</h5>
        <p className="label mb-1 mt-3 !text-[10px]">{L.visualConcept}</p><p className="text-[13px] leading-7">{x.visual}</p>
        <p className="label mb-1 mt-3 !text-[10px]">{x.extra[0]}</p><p className="text-[13px] leading-7">{x.extra[1]}</p>
        <p className="label mb-1 mt-3 !text-[10px]">{L.objective}</p><p className="text-[13px] font-semibold leading-7">{x.objective}</p>
      </li>
    ))}</ul>
  );
}

function AdsStrategy({s}) {
  const a = s.adsStrategy;
  if (!a) return null;
  const L = a.labels || {};
  return (
    <div className="grid min-w-0 gap-5">
      <section className="min-w-0">
        <p className="label mb-2">{L.funnel}</p>
        <ul className="grid gap-3 md:grid-cols-3">
          {a.stages.map(st => (
            <li key={st.id || st.label} className="flex min-w-0 flex-col rounded-2xl border border-line bg-white p-4" style={{borderTop: `5px solid ${st.color}`}}>
              <h5 className="text-base font-extrabold">{st.label}</h5>
              <ul className="mt-2 grid gap-2 text-[13px] leading-6 text-navy/85">
                {st.points.map(p => (
                  <li key={p} className="flex gap-2"><i aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{background: st.color}} /><span className="min-w-0 break-words">{p}</span></li>
                ))}
              </ul>
              <div className="mt-auto pt-3">
                <p className="label mb-1.5 !text-[10px]">{L.kpis}</p>
                <ul className="flex flex-wrap gap-1.5">{st.kpis.map(k => <li key={k} className="rounded-lg border border-line bg-cream px-2.5 py-1 text-[11px] font-semibold">{k}</li>)}</ul>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="min-w-0">
        <p className="label mb-2">{L.pillars}</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {a.pillars.map((p, i) => (
            <li key={p.name} className="flex gap-3 rounded-2xl border border-line bg-white p-4"><Num n={i + 1} c={s.accent} /><div className="min-w-0"><h5 className="text-sm font-extrabold">{p.name}</h5><p className="mt-1 text-[13px] leading-6 text-navy/80">{p.text}</p></div></li>
          ))}
        </ul>
      </section>
      <section className="min-w-0">
        <p className="label mb-2">{L.channels}</p>
        <ul className="flex flex-wrap gap-2">{a.channels.map(c => <Tag key={c}>{c}</Tag>)}</ul>
      </section>
    </div>
  );
}

const VIEWS = {brief: Brief, market: Market, insights: Insights, personas: Personas, content: Content, ideas: Ideas, adsStrategy: AdsStrategy};
export default function StrategyView({strategy: s}) {
  const keys = Object.keys(s.tabs), [t, setT] = useState(keys[0]), V = VIEWS[t], L = s.labels;
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5">
      <header className="relative overflow-hidden rounded-2xl p-5 text-white md:p-7" style={{background: `linear-gradient(135deg,${s.accent},${s.accent2})`}}>
        <div aria-hidden className="absolute -end-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
        <p className="text-[11px] font-extrabold tracking-[.25em] text-white/70">{s.title.toUpperCase()}</p>
        <h4 className="mt-1 break-words text-2xl font-extrabold sm:text-3xl md:text-4xl">{s.brand}</h4>
        <p className="mt-2 text-sm text-white/80">Hotline {s.hotline}</p>
      </header>
      <div role="tablist" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {keys.map(k => <button key={k} role="tab" type="button" aria-selected={k === t} onClick={() => setT(k)} className={`shrink-0 rounded-full border-2 px-4 py-2 text-xs font-extrabold tracking-wider transition duration-300 ${k === t ? 'border-navy bg-navy text-white' : 'border-navy/20 bg-white hover:border-sun hover:bg-sunsoft'}`}>{s.tabs[k].toUpperCase()}</button>)}
      </div>
      <div key={t} className="tab-in min-w-0"><V s={s} L={L} /></div>
    </div>
  );
}
