// ترتيب التصنيفات: حسب القائمة اللي العميلة رتبتها (الفاضية بتتخفي)، وأي تصنيف مستخدم ومش في القائمة بيتضاف في الآخر.
// المكرر بيتشال، وبنتجاهل فرق المسافات الزايدة.
export const ordCats = (order = [], used = []) => {
  const t = (c) => (typeof c === 'string' ? c.trim() : c);
  const u = new Set(used.map(t).filter(Boolean));
  const o = [...new Set(order.map(t).filter(Boolean))];
  return [...o.filter((c) => u.has(c)), ...[...u].filter((c) => !o.includes(c))];
};
