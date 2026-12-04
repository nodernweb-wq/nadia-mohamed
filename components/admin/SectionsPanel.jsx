'use client';
import { SECTION_NAMES, normLayout } from '@/lib/layout';

export default function SectionsPanel({ layout, onChange }) {
  const L = normLayout(layout);
  const mv = (i, d) => {
    const o = [...L.order], j = i + d;
    if (j < 0 || j >= o.length) return;
    [o[i], o[j]] = [o[j], o[i]];
    onChange({ ...L, order: o });
  };
  const tg = (k) => onChange({ ...L, hidden: L.hidden.includes(k) ? L.hidden.filter((x) => x !== k) : [...L.hidden, k] });
  const Btn = ({ children, ...p }) => <button type="button" {...p} className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white text-sm font-bold disabled:opacity-30">{children}</button>;
  return (
    <div className="grid max-w-2xl gap-3">
      <p className="text-sm leading-7 text-navy/70">رتّبي الأقسام بالأسهم، وأخفي أو أظهري أي قسم. الواجهة الرئيسية وقسم التواصل ثابتين. القسم المخفي يختفي من الموقع ومن القائمة.</p>
      <ul className="grid gap-2">
        {L.order.map((k, i) => {
          const off = L.hidden.includes(k);
          return (
            <li key={k} className={`flex items-center gap-2 rounded-xl border border-line bg-white p-2.5 ${off ? 'opacity-60' : ''}`}>
              <b className="grid h-7 w-7 place-items-center rounded-full bg-sun text-xs">{i + 1}</b>
              <span className="flex-1 font-bold">{SECTION_NAMES[k]}</span>
              {off && <span className="rounded-full bg-navy px-2 py-0.5 text-[11px] font-bold text-white">مخفي</span>}
              <Btn onClick={() => mv(i, -1)} disabled={i === 0} aria-label="أعلى">↑</Btn>
              <Btn onClick={() => mv(i, 1)} disabled={i === L.order.length - 1} aria-label="أسفل">↓</Btn>
              <button type="button" onClick={() => tg(k)} className={`h-9 rounded-lg px-3 text-xs font-bold ${off ? 'bg-sun text-navy' : 'border border-line bg-white'}`}>{off ? 'إظهار' : 'إخفاء'}</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
