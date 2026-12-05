// نسبة عرض/ارتفاع آمنة: لو القيمة فاضية أو غلط أو متطرفة (صورة طويلة جدًا) بنرجّع قيمة معقولة بدل كارت أبيض بطول الصفحة.
export const safeRatio = (v, min = 0.45, max = 2.2, dflt = '4/5') => {
  const m = String(v || '').match(/^\s*([\d.]+)\s*\/\s*([\d.]+)\s*$/);
  const r = m ? parseFloat(m[1]) / parseFloat(m[2]) : NaN;
  if (!isFinite(r) || r <= 0) return dflt;
  return String(Math.min(max, Math.max(min, r)));
};
