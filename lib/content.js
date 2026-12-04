import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { CONTENT } from '@/data/site';
import { hasAdmin, getDb } from './firebase-admin';
import { publicView } from './content-utils';
import { ADS_STRATEGY } from '@/data/ads-strategy';

// قراءة واحدة فقط من Firestore (مستند واحد) — وبتتخزن في الكاش لحد ما العميلة تحفظ من الداشبورد.
// لو Firebase مش مضبوط (مثلًا على جهازك قبل الإعداد) بيرجع للمحتوى الافتراضي من data/site.js.
// ترقية المحتوى المحفوظ في Firestore بدون ما نمسح أي حاجة: بنضيف تاب "Ads strategy" لو مش موجود.
const OLD_ADS_TEXT = 'Meta Ads testing plan: audiences, budget and funnel strategy.';
const migrate = (c) => {
  for (const k of c.strategy?.cards || []) {
    const st = k?.modal?.strategy;
    if (st && !st.adsStrategy) {
      st.adsStrategy = ADS_STRATEGY;
      st.tabs = { ...st.tabs, adsStrategy: 'Ads strategy' };
    }
  }
  if (c.ads?.text === OLD_ADS_TEXT) c.ads.text = 'Meta Ads testing plan: budget, audiences and ad set setup.';
  return c;
};

export const readRaw = async () => {
  if (!hasAdmin()) return CONTENT;
  const s = await getDb().doc('site/content').get();
  return s.exists ? migrate({ ...CONTENT, ...JSON.parse(s.data().json) }) : CONTENT;
};
// مفتاح الكاش مرتبط بنسخة النشر: كل نشر جديد على Vercel بيقرأ المحتوى من جديد (قراءة واحدة)،
// وأثناء التطوير على جهازك مفيش كاش خالص، فتعديلات data/site.js بتظهر فورًا.
const ver = process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || 'local';
const cached = process.env.NODE_ENV === 'production'
  ? unstable_cache(readRaw, ['site-content', ver], { tags: ['content'] })
  : readRaw;
export const getContent = cache(async () => publicView(await cached()));