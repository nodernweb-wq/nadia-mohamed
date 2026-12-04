'use client';
import { useRef, useState } from 'react';
import { uploadFile, videoPoster } from '@/lib/upload';

// حقل ملف: رابط (يتعدل يدويًا) + زر رفع إلى R2 + معاينة.
export default function MediaField({ v, kind, onChange, folder, getToken, onPoster }) {
  const ref = useRef(null);
  const [p, setP] = useState(null);
  const [err, setErr] = useState('');
  const accept = kind === 'video' ? 'video/mp4' : kind === 'pdf' ? 'application/pdf' : 'image/webp,image/jpeg,image/png';

  const pick = async (f) => {
    if (!f) return;
    setErr(''); setP(0);
    try {
      const url = await uploadFile(f, folder, await getToken(), setP);
      onChange(url);
      if (kind === 'video' && onPoster) {
        try { onPoster(await uploadFile(await videoPoster(f), folder, await getToken())); } catch {}
      }
    } catch (e) { setErr(e.message || 'فشل الرفع'); }
    finally { setP(null); if (ref.current) ref.current.value = ''; }
  };

  return (
    <div className="grid gap-1.5">
      <div className="flex items-center gap-2">
        {kind === 'image' && v && <img src={v} alt="" className="h-12 w-12 shrink-0 rounded-lg border border-line bg-white object-cover" onError={(e) => (e.currentTarget.style.visibility = 'hidden')} />}
        <input dir="ltr" value={v} onChange={(e) => onChange(e.target.value)} placeholder="الصقي رابط أو ارفعي ملف" className="min-w-0 flex-1 rounded-lg border border-line bg-white px-3 py-2 text-xs focus:border-navy focus:outline-none" />
        <button type="button" disabled={p !== null} onClick={() => ref.current?.click()} className="shrink-0 rounded-lg bg-navy px-3 py-2 text-xs font-bold text-white disabled:opacity-50">
          {p !== null ? `${Math.round(p * 100)}%` : 'رفع'}
        </button>
        <input ref={ref} type="file" accept={accept} className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
      </div>
      {p !== null && <div className="h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full bg-sun transition-all" style={{ width: `${p * 100}%` }} /></div>}
      {kind === 'video' && v && <a href={v} target="_blank" rel="noopener" className="w-fit text-xs font-bold text-navy/60 underline">معاينة الفيديو</a>}
      {err && <p className="text-xs font-bold text-red-700">{err}</p>}
    </div>
  );
}
