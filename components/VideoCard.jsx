'use client';
import {useState} from 'react';import Img from './ui/Img';import Icon from './ui/Icon';
// Click-to-play: nothing heavy loads until play is pressed (keeps LCP/INP clean).
export default function VideoCard({v,ui,sizes}){const [on,setOn]=useState(false),[busy,setBusy]=useState(false);
return(<figure className="group"><div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-line bg-navy">
{on?<video src={v.src} poster={v.poster} autoPlay controls playsInline preload="auto" onPlaying={()=>setBusy(false)} onWaiting={()=>setBusy(true)} onEnded={()=>setOn(false)} onError={()=>{setOn(false);setBusy(false)}} className="absolute inset-0 h-full w-full bg-black object-cover"/>:<>
<Img src={v.poster} alt={v.title} fill loading="lazy" sizes={sizes} className="object-cover transition duration-700 group-hover:scale-105"/>
{v.tag&&<span className="absolute start-2.5 top-2.5 rounded-md bg-navy/85 px-2 py-1 text-[9px] font-extrabold tracking-widest text-white">{v.tag}</span>}
<button type="button" onClick={()=>{setOn(true);setBusy(true)}} aria-label={`${ui.play}: ${v.title}`} className="absolute inset-0 grid place-items-center"><span className="grid h-12 w-12 place-items-center rounded-full bg-sun text-navy shadow-lg ring-4 ring-white/40 transition duration-300 group-hover:scale-110"><Icon n="play" className="ms-0.5 h-5 w-5"/></span></button></>}
{on&&busy&&<span aria-hidden className="pointer-events-none absolute inset-0 m-auto h-10 w-10 animate-spin rounded-full border-[3px] border-white/30 border-t-sun"/>}</div>
{v.views?<figcaption className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-mute"><Icon n="eye" className="h-3.5 w-3.5"/>{v.views} {ui.views}<span className="sr-only"> — {v.title}</span></figcaption>:<figcaption className="sr-only">{v.title}</figcaption>}</figure>)}
