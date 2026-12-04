import Icon from './ui/Icon';import SecHead from './ui/SecHead';
// موبايل: عنوان + نص → My Approach → كوت → التعليم. ديسكتوب: نص+كوت شمال، approach يمين.
const ICON_BG=['bg-sun','bg-navy text-sun','bg-sun'];
export default function About({c}){const a=c.about;return(
<section id="about" aria-labelledby="about-h" className="mx-auto max-w-6xl px-5 py-12 md:py-20"><div className="grid gap-x-16 gap-y-7 lg:grid-cols-2">
<div><SecHead id="about-h" label={a.label} title={a.title}/><p className="reveal card p-5 text-[14px] leading-7 text-navy/85 lg:p-8 lg:text-lg lg:leading-8">{a.text}</p></div>
<div className="lg:row-span-2"><h3 className="reveal mb-4 text-[1.35rem] font-extrabold text-navy">{a.approachTitle}</h3><ul className="grid gap-3">{a.approach.map((x,i)=><li key={x.label} className="reveal card flex gap-4 p-4 hover:-translate-y-1"><span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${ICON_BG[i%3]}`}><Icon n={x.icon}/></span><div><b className="block text-[13px] font-extrabold uppercase tracking-[.08em] text-navy">{x.label}</b><p className="mt-1 text-[13px] leading-6 text-mute">{x.text}</p></div></li>)}</ul></div>
<blockquote className="reveal rounded-[2.75rem] bg-navy px-7 py-9 text-center font-script text-[1.65rem] leading-snug text-sun shadow-[5px_5px_0_0_#ffc72c] lg:self-start lg:text-3xl">{a.quote}</blockquote></div>
<div className="reveal mt-10"><p className="label mb-3">{a.eduLabel}</p><ul className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap">{a.edu.map((x,i)=><li key={x} className={`rounded-full px-4 py-1.5 text-[13px] font-extrabold transition hover:-translate-y-0.5 ${i%2===0?'bg-sun text-navy shadow-[2px_2px_0_0_#12204a]':'bg-navy text-sun shadow-[2px_2px_0_0_#ffc72c]'}`}>{x}</li>)}</ul></div></section>)}
