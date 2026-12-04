export default function SecHead({id,label,title,sub,center=false,dark=false}){return(
<div className={`reveal mb-7 ${center?'text-center':''}`}>
{label&&<p className={`label mb-1.5 ${dark?'!text-sun':''}`}>{label}</p>}
<h2 id={id} className={`title ${dark?'is-dark':''}`}>{title[0]}<span className="hl">{title[1]}</span>{title[2]}</h2>
{sub&&<p className={`mt-3 max-w-xs text-[15px] leading-7 md:max-w-xl md:text-base ${dark?'text-white/70':'text-mute'}`}>{sub}</p>}
</div>)}
