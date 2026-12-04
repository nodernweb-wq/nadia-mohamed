import MobileMenu from './MobileMenu';
// زر المنيو لازم يبقى: h-11 w-11 rounded-full bg-white shadow-[3px_3px_0_0_#12204a] (جوه MobileMenu)
export default function Header({c}){return(
<div className="nav-in sticky top-0 z-50 bg-cream/95 shadow-[0_2px_10px_rgba(18,32,74,.04)] backdrop-blur"><div className="relative mx-auto flex h-[var(--nav)] max-w-7xl items-center justify-between gap-4 px-5 lg:px-6">
<a href="#top" aria-label={c.ui.home} className="font-script text-[1.9rem] leading-none text-navy">{c.site.name}</a>
<nav aria-label="Main" className="hidden items-center gap-8 text-sm font-semibold text-navy/70 lg:flex">{c.nav.map(([t,h])=><a key={h} href={h} className="transition hover:text-navy">{t}</a>)}</nav>
<MobileMenu links={c.nav} label={c.ui.menu}/></div></div>)}
