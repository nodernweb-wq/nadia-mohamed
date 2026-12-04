'use client';
import { useRef, useState } from 'react';
import MediaField from './MediaField';
import { lbl } from '@/lib/admin-labels';
import { uploadFile, videoPoster } from '@/lib/upload';

// محرر عام: بيرسم حقول مناسبة لأي شكل بيانات (نصوص، قوائم، كائنات متداخلة)،
// وفي أي قائمة: إضافة / حذف / نسخ / ترتيب / إخفاء. كل التعديلات functional (آمنة مع الرفع المتزامن).
const MEDIA = { img: 'image', poster: 'image', logo: 'image', photo: 'image', src: 'video', video: 'video', pdf: 'pdf' };
const SKIP = new Set(['_hide', 'id', 'url', 'slug', 'shots']);
const LONG = new Set(['text', 'caption', 'description', 'observation', 'hidden', 'solution', 'visual', 'objective', 'idea', 'positioning', 'focus', 'note', 'budgetNote', 'a', 's', 'quote', 'waMsg', 'sub', 'points', 'intro']);
const TITLE_KEYS = ['name', 'title', 'label', 'tag', 'q', 'audience', 'kind', 'type', 'objective'];
const INPUT = 'w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:border-navy focus:outline-none';
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const ap = (f, x) => (typeof f === 'function' ? f(x) : f);
const blank = (v) => Array.isArray(v) ? [] : isObj(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)])) : typeof v === 'number' ? 0 : typeof v === 'boolean' ? false : '';
const VIDEO = { src: '', poster: '', title: '', tag: '', views: '' };
const IMAGE = { img: '', title: '', ratio: '4/5' };

function newItem(arr, key, parent, path) {
  if (path === 'reels.items') return { ...VIDEO, cat: '' };
  if (path === 'designs.items') return { ...IMAGE, brand: '' };
  if (path === 'brands.items') return { name: '', logo: '' };
  if (key === 'shotList') return { img: '', title: '' };
  if (key === 'items' && parent?.kind === 'video') return { ...VIDEO };
  if (key === 'items' && parent?.kind === 'image') return { ...IMAGE };
  if (arr.length) return blank(arr[arr.length - 1]);
  return '';
}
function itemTitle(o, i) {
  if (!isObj(o)) return String(o || '') || `عنصر ${i + 1}`;
  const k = TITLE_KEYS.find((x) => typeof o[x] === 'string' && o[x]);
  const d = o.day != null ? `يوم ${o.day}` : typeof o.n === 'string' || typeof o.n === 'number' ? `#${o.n}` : '';
  return [d, k ? o[k] : ''].filter(Boolean).join(' · ') || `عنصر ${i + 1}`;
}

const IBtn = ({ children, t, ...p }) => (
  <button type="button" title={t} aria-label={t} {...p} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-white text-xs font-bold hover:bg-sunsoft disabled:opacity-30">{children}</button>
);

function Txt({ v, onChange, long: forceLong, list }) {
  const [long] = useState(() => forceLong || v.includes('\n') || v.length > 80);
  if (list) return <input dir="auto" list={list} value={v} onChange={(e) => onChange(e.target.value)} className={INPUT} />;
  if (!long) return <input dir="auto" value={v} onChange={(e) => onChange(e.target.value)} className={INPUT} />;
  const rows = Math.min(12, Math.max(2, (v.match(/\n/g) || []).length + 1 + Math.floor(v.length / 70)));
  return <textarea dir="auto" rows={rows} value={v} onChange={(e) => onChange(e.target.value)} className={INPUT + ' resize-y leading-6'} />;
}

function Box({ t, children }) {
  return (
    <fieldset className="min-w-0 rounded-xl border border-line bg-cream/50 p-3">
      <legend className="px-1.5 text-xs font-extrabold text-navy/70">{t}</legend>
      {children}
    </fieldset>
  );
}

function Item({ title, hidden, ctrl, children }) {
  const [o, setO] = useState(false);
  return (
    <li className={`rounded-xl border border-line bg-white ${hidden ? 'opacity-60' : ''}`}>
      <div className="flex items-center gap-1.5 p-1.5">
        <button type="button" onClick={() => setO(!o)} className="flex min-w-0 flex-1 items-center gap-2 px-1.5 py-1 text-start">
          <span className="text-xs">{o ? '▾' : '◂'}</span>
          <b className="truncate text-sm">{title}</b>
          {hidden && <span className="shrink-0 rounded-full bg-navy px-2 py-0.5 text-[10px] font-bold text-white">مخفي</span>}
        </button>
        {ctrl}
      </div>
      {o && <div className="border-t border-line p-3">{children}</div>}
    </li>
  );
}

// رفع عدة لوجوهات مرة واحدة: كل ملف = براند جديد (الاسم من اسم الملف ويتعدل بعدين)
function BulkLogos({ upd, ctx }) {
  const ref = useRef(null);
  const [st, setSt] = useState(null), [err, setErr] = useState('');
  const run = async (files) => {
    const queue = [...files];
    if (!queue.length) return;
    const total = queue.length;
    let done = 0, fail = 0;
    setErr(''); setSt(`0/${total}`);
    const worker = async () => {
      while (queue.length) {
        const f = queue.shift();
        try {
          const logo = await uploadFile(f, 'brands', await ctx.getToken());
          const name = f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
          upd((a) => [...a, { name, logo }]);
        } catch { fail++; }
        done++; setSt(`${done}/${total}`);
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    setSt(null);
    if (fail) setErr(`تعذر رفع ${fail} ملف`);
    if (ref.current) ref.current.value = '';
  };
  return (
    <>
      <button type="button" disabled={st !== null} onClick={() => ref.current?.click()} className="w-fit rounded-lg bg-navy px-4 py-2 text-xs font-extrabold text-white disabled:opacity-50">
        {st !== null ? `جارٍ الرفع ${st}` : 'رفع مجموعة لوجوهات'}
      </button>
      <input ref={ref} type="file" multiple accept="image/webp,image/jpeg,image/png" className="hidden" onChange={(e) => run(e.target.files)} />
      {err && <span className="text-xs font-bold text-red-700">{err}</span>}
    </>
  );
}

function ObjList({ v, onChange, k, parent, path, ctx }) {
  const upd = (fn) => onChange((prev) => fn(prev));
  const move = (i, d) => upd((a) => { const b = [...a], j = i + d; if (j < 0 || j >= b.length) return a; [b[i], b[j]] = [b[j], b[i]]; return b; });
  const rm = (i) => { if (confirm('حذف هذا العنصر؟')) upd((a) => a.filter((_, x) => x !== i)); };
  const dup = (i) => upd((a) => [...a.slice(0, i + 1), structuredClone(a[i]), ...a.slice(i + 1)]);
  const hide = (i) => upd((a) => a.map((x, j) => (j === i ? { ...x, _hide: !x._hide } : x)));
  const ch = (i) => (f) => upd((a) => a.map((x, j) => (j === i ? ap(f, x) : x)));
  const catKey = path === 'reels.items' ? 'cat' : path === 'designs.items' ? 'brand' : null;
  const opts = catKey ? [...new Set(v.map((x) => x[catKey]).filter(Boolean))] : [];
  return (
    <div className="grid gap-2">
      {catKey && <datalist id={'dl-' + catKey}>{opts.map((o) => <option key={o} value={o} />)}</datalist>}
      <ul className="grid gap-2">
        {v.map((x, i) => (
          <Item key={i} title={itemTitle(x, i)} hidden={isObj(x) && x._hide}
            ctrl={<>
              <IBtn t="أعلى" onClick={() => move(i, -1)} disabled={i === 0}>↑</IBtn>
              <IBtn t="أسفل" onClick={() => move(i, 1)} disabled={i === v.length - 1}>↓</IBtn>
              <IBtn t="نسخ" onClick={() => dup(i)}>⧉</IBtn>
              <IBtn t={isObj(x) && x._hide ? 'إظهار' : 'إخفاء'} onClick={() => hide(i)}>{isObj(x) && x._hide ? '◌' : '◉'}</IBtn>
              <IBtn t="حذف" onClick={() => rm(i)}>✕</IBtn>
            </>}>
            <Node v={x} onChange={ch(i)} k={k} path={path + '[]'} ctx={ctx} />
          </Item>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => upd((a) => [...a, newItem(a, k, parent, path)])} className="w-fit rounded-lg bg-sun px-4 py-2 text-xs font-extrabold">+ إضافة عنصر</button>
        {path === 'brands.items' && <BulkLogos upd={upd} ctx={ctx} />}
      </div>
    </div>
  );
}

function StrList({ v, onChange, k }) {
  const upd = (fn) => onChange((prev) => fn(prev));
  const fixed = k === 'title';
  const set = (i, s) => upd((a) => a.map((x, j) => (j === i ? s : x)));
  if (fixed) return (
    <div className="grid gap-2 sm:grid-cols-3">{v.map((s, i) => <Txt key={i} v={s} onChange={(x) => set(i, x)} />)}
      <p className="text-[11px] text-navy/50 sm:col-span-3">أجزاء العنوان بالترتيب. اتركي مسافة في آخر الجزء إذا أردتِ فاصلًا بين الأجزاء.</p></div>
  );
  return (
    <div className="grid gap-2">
      {v.map((s, i) => (
        <div key={i} className="flex items-start gap-1.5">
          <div className="min-w-0 flex-1"><Txt v={s} long={LONG.has(k)} onChange={(x) => set(i, x)} /></div>
          <IBtn t="أعلى" disabled={i === 0} onClick={() => upd((a) => { const b = [...a]; [b[i - 1], b[i]] = [b[i], b[i - 1]]; return b; })}>↑</IBtn>
          <IBtn t="أسفل" disabled={i === v.length - 1} onClick={() => upd((a) => { const b = [...a]; [b[i + 1], b[i]] = [b[i], b[i + 1]]; return b; })}>↓</IBtn>
          <IBtn t="حذف" onClick={() => upd((a) => a.filter((_, j) => j !== i))}>✕</IBtn>
        </div>
      ))}
      <button type="button" onClick={() => upd((a) => [...a, ''])} className="w-fit rounded-lg bg-sun px-4 py-2 text-xs font-extrabold">+ إضافة</button>
    </div>
  );
}

// قوائم من صفوف (أزواج أو أعمدة نصية): مثل روابط القائمة وجداول الاستهداف
function Rows({ v, onChange }) {
  const upd = (fn) => onChange((prev) => fn(prev));
  const w = Math.max(...v.map((r) => r.length), 1);
  return (
    <div className="grid gap-2">
      {v.map((r, i) => (
        <div key={i} className="flex items-start gap-1.5">
          <div className="grid min-w-0 flex-1 gap-1.5 sm:[grid-template-columns:repeat(var(--c),minmax(0,1fr))]" style={{ '--c': r.length }}>
            {r.map((c, j) => <Txt key={j} v={c} onChange={(x) => upd((a) => a.map((row, ri) => (ri === i ? row.map((y, ci) => (ci === j ? x : y)) : row)))} />)}
          </div>
          <IBtn t="أعلى" disabled={i === 0} onClick={() => upd((a) => { const b = [...a]; [b[i - 1], b[i]] = [b[i], b[i - 1]]; return b; })}>↑</IBtn>
          <IBtn t="أسفل" disabled={i === v.length - 1} onClick={() => upd((a) => { const b = [...a]; [b[i + 1], b[i]] = [b[i], b[i + 1]]; return b; })}>↓</IBtn>
          <IBtn t="حذف" disabled={v.length < 2} onClick={() => upd((a) => a.filter((_, j) => j !== i))}>✕</IBtn>
        </div>
      ))}
      <button type="button" onClick={() => upd((a) => [...a, Array(w).fill('')])} className="w-fit rounded-lg bg-sun px-4 py-2 text-xs font-extrabold">+ إضافة صف</button>
    </div>
  );
}

function Arr({ v, onChange, k, parent, path, ctx }) {
  const kind = v.length
    ? v.every((x) => typeof x === 'string') ? 'str' : v.every(Array.isArray) ? 'rows' : 'obj'
    : typeof newItem(v, k, parent, path) === 'string' ? 'str' : 'obj';
  if (kind === 'str') return <StrList v={v} onChange={onChange} k={k} />;
  if (kind === 'rows') return <Rows v={v} onChange={onChange} />;
  return <ObjList v={v} onChange={onChange} k={k} parent={parent} path={path} ctx={ctx} />;
}

// مدير التصنيفات: إضافة / إعادة تسمية (العناصر بتتبع الاسم الجديد) / ترتيب / حذف (فقط لو فاضي)
function CatManager({ v, onObj, itemKey, kind, ctx, folder }) {
  const [st, setSt] = useState(null), [err, setErr] = useState(''), refs = useRef({});
  const upd = (fn) => onObj((p) => ({ ...p, categories: fn(p.categories || []) }));
  const used = (p, c) => (p.items || []).filter((i) => i[itemKey] === c).length;
  const rename = (i, nv) => onObj((p) => {
    const old = p.categories[i];
    return { ...p, categories: p.categories.map((c, j) => (j === i ? nv : c)),
      items: old ? (p.items || []).map((x) => (x[itemKey] === old ? { ...x, [itemKey]: nv } : x)) : p.items };
  });
  const ratioOf = (f) => new Promise((res) => {
    const u = URL.createObjectURL(f), im = new Image();
    im.onload = () => { res(`${im.naturalWidth}/${im.naturalHeight}`); URL.revokeObjectURL(u); };
    im.onerror = () => { res('4/5'); URL.revokeObjectURL(u); };
    im.src = u;
  });
  // رفع عدة ملفات مرة واحدة داخل تصنيف: كل ملف = عنصر جديد تابع للتصنيف
  const bulk = async (i, cat, files) => {
    const queue = [...files], total = queue.length;
    if (!total || !cat) return;
    let done = 0, fail = 0;
    setErr(''); setSt({ i, t: `0/${total}` });
    const worker = async () => {
      while (queue.length) {
        const f = queue.shift();
        try {
          const title = f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
          let item;
          if (kind === 'video') {
            const src = await uploadFile(f, folder, await ctx.getToken());
            let poster = '';
            try { poster = await uploadFile(await videoPoster(f), folder, await ctx.getToken()); } catch {}
            item = { src, poster, title, tag: cat.toUpperCase(), views: '', [itemKey]: cat };
          } else {
            const [img, ratio] = [await uploadFile(f, folder, await ctx.getToken()), await ratioOf(f)];
            item = { img, title, ratio, [itemKey]: cat };
          }
          onObj((p) => ({ ...p, items: [...(p.items || []), item] }));
        } catch (e) { fail++; }
        done++; setSt({ i, t: `${done}/${total}` });
      }
    };
    await Promise.all(Array.from({ length: kind === 'video' ? 2 : 3 }, worker));
    setSt(null);
    if (fail) setErr(`تعذر رفع ${fail} ملف (تأكدي من النوع والحجم)`);
    if (refs.current[i]) refs.current[i].value = '';
  };
  const move = (i, d) => upd((a) => { const b = [...a], j = i + d; if (j < 0 || j >= b.length) return a; [b[i], b[j]] = [b[j], b[i]]; return b; });
  const rm = (i) => onObj((p) => {
    const c = p.categories[i], n = c ? used(p, c) : 0;
    if (n) { alert(`في ${n} عنصر داخل هذا التصنيف. انقليهم لتصنيف آخر أولًا.`); return p; }
    return { ...p, categories: p.categories.filter((_, j) => j !== i) };
  });
  return (
    <div className="grid gap-2">
      {v.map((c, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <input dir="auto" value={c} placeholder="اسم التصنيف" onChange={(e) => rename(i, e.target.value)} className={INPUT} />
          <button type="button" disabled={!c || st !== null} onClick={() => refs.current[i]?.click()} className="shrink-0 rounded-lg bg-navy px-3 py-2 text-xs font-bold text-white disabled:opacity-40">
            {st?.i === i ? `جارٍ الرفع ${st.t}` : kind === 'video' ? 'رفع فيديوهات' : 'رفع صور'}
          </button>
          <input ref={(el) => (refs.current[i] = el)} type="file" multiple className="hidden"
            accept={kind === 'video' ? 'video/mp4' : 'image/webp,image/jpeg,image/png'} onChange={(e) => bulk(i, c, e.target.files)} />
          <IBtn t="أعلى" disabled={i === 0} onClick={() => move(i, -1)}>↑</IBtn>
          <IBtn t="أسفل" disabled={i === v.length - 1} onClick={() => move(i, 1)}>↓</IBtn>
          <IBtn t="حذف" onClick={() => rm(i)}>✕</IBtn>
        </div>
      ))}
      {err && <p className="text-xs font-bold text-red-700">{err}</p>}
      <button type="button" onClick={() => upd((a) => [...a, ''])} className="w-fit rounded-lg bg-sun px-4 py-2 text-xs font-extrabold">+ تصنيف جديد</button>
      <p className="text-[11px] text-navy/50">ترتيب التصنيفات هنا هو ترتيب الأزرار في الموقع. زر الرفع جنب كل تصنيف بيضيف الملفات المختارة كعناصر تابعة له (احفظي بعدها). التصنيف الفاضي من عناصر بيختفي تلقائيًا. تغيير الاسم بيتطبق على كل عناصره.</p>
    </div>
  );
}

function Field({ k, v, obj, onChange, onObj, path, ctx }) {
  const t = lbl(k);
  if (typeof v === 'string' && MEDIA[k]) {
    const kind = MEDIA[k];
    const onPoster = kind === 'video' && 'poster' in obj ? (u) => onObj((p) => ({ ...p, poster: u })) : null;
    return <label className="grid gap-1"><span className="text-xs font-bold text-navy/70">{t}</span>
      <MediaField v={v} kind={kind} onChange={onChange} folder={path.split('.')[0].replace(/\[\]/g, '')} getToken={ctx.getToken} onPoster={onPoster} /></label>;
  }
  const cats = ctx.section?.categories;
  if (typeof v === 'string' && (k === 'cat' || k === 'brand') && /^(reels|designs)\.items/.test(path) && Array.isArray(cats))
    return <label className="grid gap-1"><span className="text-xs font-bold text-navy/70">{t}</span>
      <select value={v} onChange={(e) => onChange(e.target.value)} className={INPUT}>
        <option value="">— بدون تصنيف —</option>
        {cats.filter(Boolean).map((c) => <option key={c} value={c}>{c}</option>)}
        {v && !cats.includes(v) && <option value={v}>{v}</option>}
      </select></label>;
  if (typeof v === 'string') return <label className="grid gap-1"><span className="text-xs font-bold text-navy/70">{t}</span>
    <Txt v={v} long={LONG.has(k)} list={k === 'cat' || k === 'brand' ? 'dl-' + k : undefined} onChange={onChange} /></label>;
  if (typeof v === 'number') return <label className="grid gap-1"><span className="text-xs font-bold text-navy/70">{t}</span>
    <input type="number" value={v} onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))} className={INPUT} /></label>;
  if (typeof v === 'boolean') return <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={v} onChange={(e) => onChange(e.target.checked)} />{t}</label>;
  if (Array.isArray(v)) return <Box t={t}><Arr v={v} onChange={onChange} k={k} parent={obj} path={path} ctx={ctx} /></Box>;
  if (isObj(v)) return <Box t={t}><Obj v={v} onChange={onChange} path={path} ctx={ctx} /></Box>;
  return null;
}

function Obj({ v, onChange, path, ctx }) {
  const sys = ['video', 'image', 'plan', 'ads', 'strategy'];
  return (
    <div className="grid gap-3">
      {Object.entries(v).filter(([k]) => !SKIP.has(k) && !(k === 'kind' && sys.includes(v.kind))).map(([k, x]) => (k === 'categories' && /^(reels|designs)$/.test(path) && Array.isArray(x)
        ? <Box key={k} t={lbl(k)}><CatManager v={x} onObj={onChange} itemKey={path === 'reels' ? 'cat' : 'brand'} kind={path === 'reels' ? 'video' : 'image'} folder={path} ctx={ctx} /></Box>
        : <Field key={k} k={k} v={x} obj={v} path={`${path}.${k}`} ctx={ctx} onObj={onChange}
          onChange={(f) => onChange((prev) => ({ ...prev, [k]: ap(f, prev[k]) }))} />))}
    </div>
  );
}

function Node({ v, onChange, k, path, ctx, parent }) {
  if (Array.isArray(v)) return <Arr v={v} onChange={onChange} k={k} parent={parent} path={path} ctx={ctx} />;
  if (isObj(v)) return <Obj v={v} onChange={onChange} path={path} ctx={ctx} />;
  return null;
}

// نقطة الدخول: v = قسم كامل من المحتوى
export default function Editor({ v, onChange, k, ctx }) {
  return <Node v={v} onChange={onChange} k={k} path={k} ctx={{ ...ctx, section: v }} />;
}