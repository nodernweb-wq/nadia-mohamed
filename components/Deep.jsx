import Icon from './ui/Icon';import SecHead from './ui/SecHead';import DocButton from './DocButton';
// tone: 'navy' (strategy) | 'peach' (plan) | 'cream' (structure / ads)
// cards (strategy / plan) = كارت أبيض + أيقونة + OPEN FOLDER. btn (structure / ads) = عنوان + أيقونة بإطار + نص + (stats) + زر.
const BG={navy:'bg-navy text-white',peach:'bg-peach',cream:''};
const ICO={navy:'bg-sun',peach:'bg-aqua',cream:'bg-sun'};
const isName=v=>typeof v==='string'&&v.length>2&&/^[a-z-]+$/i.test(v);
export default function Deep({d,ui,tone='cream'}){const dark=tone==='navy';return(
<section id={d.id} aria-labelledby={d.id+'-h'} className={BG[tone]}><div className="mx-auto max-w-4xl px-5 py-12 md:py-16">
{d.cards&&<><SecHead dark={dark} id={d.id+'-h'} label={d.label} title={d.title}/><ul className="grid gap-3">{d.cards.map(k=><li key={k.name} className="reveal card flex items-center gap-3.5 p-4 text-navy hover:-translate-y-1"><span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-lg font-extrabold ${ICO[tone]}`}>{isName(k.icon)?<Icon n={k.icon}/>:k.icon}</span><div className="min-w-0 flex-1"><b className="block truncate text-lg font-extrabold">{k.name}</b><span className="block truncate text-[13px] text-mute">{k.sub}</span></div><DocButton label={k.btn} modal={k.modal} ui={ui} className="btn shrink-0 !rounded-full !bg-navy !px-4 !py-2.5 !text-xs !text-white"/></li>)}</ul></>}
{d.btn&&<><div className="flex items-start justify-between gap-4"><SecHead id={d.id+'-h'} label={d.label} title={d.title} sub={d.text}/><span className="reveal mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-navy bg-white text-navy shadow-[3px_3px_0_0_#12204a]"><Icon n={d.icon}/></span></div>
{d.stats&&<dl className="grid grid-cols-2 gap-3 md:grid-cols-4">{d.stats.map(s=><div key={s.l} className="reveal card min-h-[108px] p-4"><dd className="text-[1.7rem] font-extrabold leading-[1.1] text-navy">{s.v}</dd><dt className="mt-1 text-[13px] text-mute">{s.l}</dt></div>)}</dl>}
<DocButton label={d.btn} modal={d.modal} link={d.link} ui={ui} className="btn btn-navy mt-6 w-full md:w-auto md:min-w-64"><Icon n="arrow" className="h-4 w-4"/></DocButton></>}
</div></section>)}
