// ترتيب التصنيفات: حسب القائمة اللي العميلة رتبتها (الفاضية بتتخفي)، وأي تصنيف مستخدم ومش في القائمة بيتضاف في الآخر.
export const ordCats = (order = [], used = []) => {
  const u = new Set(used.filter(Boolean));
  return [...order.filter((c) => u.has(c)), ...[...u].filter((c) => !order.includes(c))];
};
