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
const cached = unstable_cache(readRaw, ['site-content'], { tags: ['content'] });
export const getContent = cache(async () => publicView(await cached()));
