import { getAdminAuth } from './firebase-admin';

const fail = (s) =>
  Response.json(
    { error: s === 403 ? 'هذا الحساب غير مصرح له بالدخول' : 'الجلسة غير صالحة، سجّلي الدخول من جديد' },
    { status: s },
  );

// يرجّع null لو الطلب من الأدمن، أو Response بالخطأ
export async function adminOnly(req) {
  const h = req.headers.get('authorization') || '';
  const t = h.startsWith('Bearer ') ? h.slice(7) : '';
  if (!t) return fail(401);
  try {
    const d = await getAdminAuth().verifyIdToken(t);
    const ok = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    if (!ok || (d.email || '').toLowerCase() !== ok) return fail(403);
    return null;
  } catch {
    return fail(401);
  }
}
