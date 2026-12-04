import SecHead from './ui/SecHead';
const TAG=['bg-sun text-navy','bg-navy text-sun','bg-sun text-navy','bg-navy text-sun'];
export default function Skills({c}){const s=c.skills;return(
<section id="skills" aria-labelledby="skills-h" className="bg-peach"><div className="mx-auto max-w-6xl px-5 py-12 md:py-20"><SecHead id="skills-h" label={s.label} title={s.title}/>
<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{s.items.map((i,k)=><article key={i.n} className="reveal card flex flex-col p-5 hover:-translate-y-1"><div className="mb-1 flex items-start justify-between gap-3"><span className="text-[2.6rem] font-extrabold leading-none text-navy">{i.n}</span><span className={`rounded-full px-3.5 py-1.5 text-[12px] font-extrabold uppercase tracking-wider ${TAG[k%4]}`}>{i.tag}</span></div><p className="text-[14px] leading-6 text-mute">{i.text}</p></article>)}</div>
<div className="reveal mt-8"><p className="label mb-3">{s.videoLabel}</p><ul className="flex flex-wrap gap-x-2 gap-y-2.5">{s.video.map(x=><li key={x} className="chip">{x}</li>)}</ul></div></div></section>)}
