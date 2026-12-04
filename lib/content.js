import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { CONTENT } from '@/data/site';
import { hasAdmin, getDb } from './firebase-admin';
import { publicView } from './content-utils';

// قراءة واحدة فقط من Firestore (مستند واحد) — وبتتخزن في الكاش لحد ما العميلة تحفظ من الداشبورد.
// لو Firebase مش مضبوط (مثلًا على جهازك قبل الإعداد) بيرجع للمحتوى الافتراضي من data/site.js.
export const readRaw = async () => {
  if (!hasAdmin()) return CONTENT;
  const s = await getDb().doc('site/content').get();
  return s.exists ? { ...CONTENT, ...JSON.parse(s.data().json) } : CONTENT;
};
// مفتاح الكاش مرتبط بنسخة النشر: كل نشر جديد على Vercel بيقرأ المحتوى من جديد (قراءة واحدة)،
// وأثناء التطوير على جهازك مفيش كاش خالص، فتعديلات data/site.js بتظهر فورًا.
const ver = process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || 'local';
const cached = process.env.NODE_ENV === 'production'
  ? unstable_cache(readRaw, ['site-content', ver], { tags: ['content'] })
  : readRaw;
export const getContent = cache(async () => publicView(await cached()));