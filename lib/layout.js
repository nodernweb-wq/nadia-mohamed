// ترتيب وإخفاء الأقسام (يُستخدم في الموقع وفي الداشبورد). Hero و Contact ثابتين.
export const SECTION_KEYS = ['about', 'skills', 'brands', 'reels', 'designs', 'strategy', 'plan', 'structure', 'ads'];
export const SECTION_NAMES = {
  about: 'من أنا',
  skills: 'المهارات',
  brands: 'البراندات',
  reels: 'الريلز',
  designs: 'التصاميم',
  strategy: 'استراتيجية المحتوى',
  plan: 'خطة المحتوى',
  structure: 'هيكلة المحتوى',
  ads: 'الإعلانات',
};
export function normLayout(l) {
  const order = [...new Set((l?.order || []).filter((k) => SECTION_KEYS.includes(k)))];
  SECTION_KEYS.forEach((k) => { if (!order.includes(k)) order.push(k); });
  const hidden = [...new Set((l?.hidden || []).filter((k) => SECTION_KEYS.includes(k)))];
  return { order, hidden };
}
