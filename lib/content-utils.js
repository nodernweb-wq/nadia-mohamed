import { normLayout } from './layout';

export const siteUrl = () =>
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : 'http://localhost:3000');

// أي عنصر مخفي (_hide) أو عنده ملف ناقص (img/src/poster فاضي) بيتشال من الموقع العام
const MEDIA_REQ = ['img', 'src', 'poster'];
const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const bad = (o) => isObj(o) && (o._hide === true || MEDIA_REQ.some((k) => k in o && !o[k]));
export const prune = (v) =>
  Array.isArray(v)
    ? v.filter((x) => !bad(x)).map(prune)
    : isObj(v)
      ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, prune(x)]))
      : v;

export function publicView(c) {
  const data = prune(c);
  const layout = normLayout(c.layout);
  const hidden = new Set(layout.hidden);
  data.layout = layout;
  data.nav = (data.nav || []).filter(([, h]) => !hidden.has(String(h).replace('#', '')));
  data.site = { ...data.site, url: siteUrl() };
  return data;
}
