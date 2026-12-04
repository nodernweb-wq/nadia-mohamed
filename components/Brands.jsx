'use client';
import { useState } from 'react';
import SecHead from './ui/SecHead';

// شريط براندات مستمر (marquee): اللوجو لو موجود، وإلا اسم البراند.
// بيقف عند hover، ولو الجهاز مفعّل reduced-motion بيبقى شريط عادي قابل للسحب.
function Item({ b }) {
  const [bad, setBad] = useState(false);
  return (
    <li className="mx-2 flex h-16 shrink-0 items-center justify-center rounded-2xl border-2 border-navy bg-white px-6 shadow-[3px_3px_0_0_#12204a] md:mx-3 md:h-20 md:px-8">
      {b.logo && !bad ? (
        <img src={b.logo} alt={b.name} loading="lazy" draggable="false" onError={() => setBad(true)} className="h-9 w-auto max-w-[150px] object-contain md:h-11" />
      ) : (
        <b className="whitespace-nowrap text-[15px] font-extrabold text-navy md:text-lg">{b.name}</b>
      )}
    </li>
  );
}

export default function Brands({ c }) {
  const b = c.brands, list = (b.items || []).filter((x) => x && x.name);
  if (!list.length) return null;
  // نكرر القائمة لحد ما الشريط يملأ الشاشة، وبعدين نكرر الشريط مرتين للّفة اللانهائية
  const row = Array.from({ length: Math.max(1, Math.ceil(8 / list.length)) }).flatMap(() => list);
  const dur = Math.max(24, row.length * 3.5);
  return (
    <section id="brands" aria-labelledby="brands-h" className="py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-5"><SecHead id="brands-h" label={b.label} title={b.title} /></div>
      <div className="marquee mt-2" style={{ '--dur': `${dur}s` }}>
        <div className="marquee-track flex w-max">
          <ul className="flex shrink-0 py-2" aria-label={list.map((x) => x.name).join(', ')}>{row.map((x, i) => <Item key={i} b={x} />)}</ul>
          <ul className="flex shrink-0 py-2" aria-hidden="true">{row.map((x, i) => <Item key={i} b={x} />)}</ul>
        </div>
      </div>
    </section>
  );
}
