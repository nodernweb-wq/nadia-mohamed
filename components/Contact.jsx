import Icon from './ui/Icon';
const Row=({href,icon,color,children})=><li><a href={href} className="flex items-center gap-3 py-1.5 text-[15px] text-white transition duration-300 hover:text-sun"><Icon n={icon} className={`h-5 w-5 shrink-0 ${color}`}/>{children}</a></li>;
export default function Contact({c}){const k=c.contact,s=c.site;return(
<section id={k.id} aria-labelledby="contact-h" className="bg-navy text-white"><div className="mx-auto max-w-4xl px-5 pb-6 pt-14">
<h2 id="contact-h" className="reveal text-[2rem] font-extrabold leading-tight tracking-tight text-sun md:text-5xl">{k.title[0]}{k.title[1]}{k.title[2]}</h2><p className="reveal mt-1 text-[13px] text-white/55">{k.text}</p>
<ul className="reveal mt-6 grid gap-1"><Row href={`mailto:${s.email}`} icon="mail" color="text-aqua">{s.email}</Row><Row href={`tel:+${s.whatsapp}`} icon="phone" color="text-sun">{s.phone}</Row></ul>
<div className="reveal mt-5 grid grid-cols-2 gap-3 md:max-w-md"><a href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(k.waMsg)}`} target="_blank" rel="noopener" className="btn btn-sun !py-3.5">{k.btnWa}</a><a href={s.linkedin} target="_blank" rel="noopener noreferrer me" className="btn bg-white !py-3.5 text-navy shadow-[3px_3px_0_0_#ffc72c] hover:-translate-y-0.5">{k.btnIn}</a></div></div></section>)}
