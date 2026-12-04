'use client';
import { useCallback, useEffect, useState } from 'react';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut, sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase-client';
import { normLayout } from '@/lib/layout';
import Editor from './Editor';
import SectionsPanel from './SectionsPanel';
import { lbl } from '@/lib/admin-labels';

const TABS = [
  { id: 'layout', label: 'الأقسام والترتيب' },
  { id: 'site', label: 'بيانات الموقع و SEO', keys: ['site'] },
  { id: 'hero', label: 'الواجهة الرئيسية', keys: ['hero'] },
  { id: 'about', label: 'من أنا', keys: ['about'] },
  { id: 'skills', label: 'المهارات', keys: ['skills'] },
  { id: 'brands', label: 'البراندات', keys: ['brands'] },
  { id: 'reels', label: 'الريلز', keys: ['reels'] },
  { id: 'designs', label: 'التصاميم', keys: ['designs'] },
  { id: 'strategy', label: 'استراتيجية المحتوى', keys: ['strategy'] },
  { id: 'plan', label: 'خطة المحتوى', keys: ['plan'] },
  { id: 'structure', label: 'هيكلة المحتوى', keys: ['structure'] },
  { id: 'ads', label: 'الإعلانات', keys: ['ads'] },
  { id: 'contact', label: 'التواصل', keys: ['contact'] },
  { id: 'misc', label: 'القائمة والنصوص العامة', keys: ['nav', 'ui', 'footer'] },
];
const ERR = {
  'auth/invalid-credential': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/invalid-email': 'صيغة البريد الإلكتروني غير صحيحة',
  'auth/too-many-requests': 'محاولات كثيرة، حاولي بعد قليل',
  'auth/network-request-failed': 'مشكلة في الاتصال بالإنترنت',
};
const ap = (f, x) => (typeof f === 'function' ? f(x) : f);
const INPUT = 'w-full rounded-xl border border-line bg-white px-4 py-3 text-sm focus:border-navy focus:outline-none';

function Login({ note }) {
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [busy, setBusy] = useState(false), [err, setErr] = useState(note || ''), [info, setInfo] = useState('');
  const go = async (e) => {
    e.preventDefault(); setBusy(true); setErr(''); setInfo('');
    try { await signInWithEmailAndPassword(auth(), email.trim(), pw); }
    catch (x) { setErr(ERR[x.code] || 'تعذر تسجيل الدخول'); }
    finally { setBusy(false); }
  };
  const reset = async () => {
    if (!email.trim()) return setErr('اكتبي البريد الإلكتروني أولًا');
    try { await sendPasswordResetEmail(auth(), email.trim()); setInfo('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك'); setErr(''); }
    catch (x) { setErr(ERR[x.code] || 'تعذر الإرسال'); }
  };
  return (
    <main className="grid min-h-svh place-items-center p-5">
      <form onSubmit={go} className="grid w-full max-w-sm gap-3 rounded-3xl border-2 border-navy bg-white p-6 shadow-[5px_5px_0_0_#ffc72c]">
        <h1 className="text-2xl font-extrabold">لوحة التحكم</h1>
        <p className="text-sm text-navy/60">سجّلي الدخول لإدارة محتوى الموقع</p>
        <input dir="ltr" type="email" required autoComplete="username" placeholder="البريد الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} className={INPUT} />
        <input dir="ltr" type="password" required autoComplete="current-password" placeholder="كلمة المرور" value={pw} onChange={(e) => setPw(e.target.value)} className={INPUT} />
        {err && <p className="text-sm font-bold text-red-700">{err}</p>}
        {info && <p className="text-sm font-bold text-green-700">{info}</p>}
        <button disabled={busy} className="rounded-xl bg-navy px-4 py-3 text-sm font-extrabold text-white disabled:opacity-60">{busy ? 'جارٍ الدخول…' : 'دخول'}</button>
        <button type="button" onClick={reset} className="text-xs font-bold text-navy/60 underline">نسيت كلمة المرور؟</button>
      </form>
    </main>
  );
}

export default function AdminApp() {
  const [user, setUser] = useState(undefined), [data, setData] = useState(null), [note, setNote] = useState('');
  const [tab, setTab] = useState('layout'), [dirty, setDirty] = useState(false), [saving, setSaving] = useState(false), [msg, setMsg] = useState('');
  const token = useCallback(() => auth().currentUser.getIdToken(), []);

  useEffect(() => onAuthStateChanged(auth(), async (u) => {
    setUser(u); setData(null);
    if (!u) return;
    try {
      const r = await fetch('/api/admin/content', { headers: { Authorization: 'Bearer ' + (await u.getIdToken()) }, cache: 'no-store' });
      const j = await r.json();
      if (!r.ok) { setNote(j.error || 'خطأ'); await signOut(auth()); return; }
      j.layout = normLayout(j.layout);
      // لو التصنيفات مش متسجلة في المحتوى، نطلعها من العناصر الحالية عشان مدير التصنيفات يظهر
      for (const [sec, f] of [['reels', 'cat'], ['designs', 'brand']]) {
        if (j[sec] && !Array.isArray(j[sec].categories)) j[sec] = { categories: [...new Set((j[sec].items || []).map((x) => x[f]).filter(Boolean))], ...j[sec] };
      }
      setNote(''); setData(j);
    } catch { setNote('تعذر تحميل المحتوى'); await signOut(auth()); }
  }), []);

  useEffect(() => {
    if (!dirty) return;
    const f = (e) => { e.preventDefault(); e.returnValue = ''; };
    addEventListener('beforeunload', f);
    return () => removeEventListener('beforeunload', f);
  }, [dirty]);

  const edit = (key) => (f) => { setData((d) => ({ ...d, [key]: ap(f, d[key]) })); setDirty(true); setMsg(''); };

  const save = async () => {
    setSaving(true); setMsg('');
    try {
      const r = await fetch('/api/admin/content', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (await token()) }, body: JSON.stringify({ content: data }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'فشل الحفظ');
      setDirty(false); setMsg('تم الحفظ ✓ — يظهر على الموقع خلال ثوانٍ');
    } catch (e) { setMsg('⚠ ' + e.message); }
    finally { setSaving(false); }
  };

  if (user === undefined) return <p className="grid min-h-svh place-items-center text-navy/60">جارٍ التحميل…</p>;
  if (!user) return <Login note={note} />;
  if (!data) return <p className="grid min-h-svh place-items-center text-navy/60">جارٍ تحميل المحتوى…</p>;

  const cur = TABS.find((t) => t.id === tab);
  const ctx = { getToken: token };
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-4">
      <header className="sticky top-0 z-30 -mx-4 mb-4 flex flex-wrap items-center gap-3 border-b border-line bg-cream/95 px-4 py-3 backdrop-blur">
        <h1 className="text-lg font-extrabold">لوحة التحكم</h1>
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${dirty ? 'bg-sun' : 'bg-white text-navy/50'}`}>{dirty ? 'تعديلات غير محفوظة' : 'كل شيء محفوظ'}</span>
        <span className="flex-1 text-xs font-bold text-navy/70">{msg}</span>
        <a href="/" target="_blank" rel="noopener" className="text-xs font-bold underline">عرض الموقع</a>
        <button type="button" onClick={() => signOut(auth())} className="text-xs font-bold text-navy/60 underline">خروج</button>
        <button type="button" onClick={save} disabled={!dirty || saving} className="rounded-xl bg-navy px-5 py-2 text-sm font-extrabold text-white disabled:opacity-40">{saving ? 'جارٍ الحفظ…' : 'حفظ'}</button>
      </header>
      <div className="grid gap-4 md:grid-cols-[200px_minmax(0,1fr)]">
        <nav aria-label="الأقسام" className="flex gap-1.5 overflow-x-auto pb-1 md:grid md:content-start md:overflow-visible">
          {TABS.map((t) => (
            <button key={t.id} type="button" onClick={() => setTab(t.id)} className={`shrink-0 rounded-xl px-3.5 py-2.5 text-start text-sm font-bold transition ${t.id === tab ? 'bg-navy text-white' : 'bg-white hover:bg-sunsoft'}`}>{t.label}</button>
          ))}
        </nav>
        <section className="min-w-0 rounded-2xl border border-line bg-white p-4 md:p-5">
          <h2 className="mb-4 text-xl font-extrabold">{cur.label}</h2>
          {tab === 'layout'
            ? <SectionsPanel layout={data.layout} onChange={(l) => { setData((d) => ({ ...d, layout: l })); setDirty(true); setMsg(''); }} />
            : <div className="grid gap-5">{cur.keys.map((k) => (
                <div key={k}>
                  {cur.keys.length > 1 && <h3 className="mb-2 text-sm font-extrabold text-navy/70">{lbl(k)}</h3>}
                  <Editor k={k} v={data[k]} onChange={edit(k)} ctx={ctx} />
                </div>
              ))}</div>}
        </section>
      </div>
    </div>
  );
}