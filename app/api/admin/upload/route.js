import { AwsClient } from 'aws4fetch';
import { adminOnly } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';
// النوع → [الامتداد، أقصى حجم بالميجا]
const T = { 'image/webp': ['webp', 8], 'image/jpeg': ['jpg', 8], 'image/png': ['png', 8], 'video/mp4': ['mp4', 100], 'application/pdf': ['pdf', 20] };
const err = (m, s = 400) => Response.json({ error: m }, { status: s });

export async function POST(req) {
  const e = await adminOnly(req);
  if (e) return e;
  const { R2_ACCOUNT_ID: acc, R2_ACCESS_KEY_ID: ak, R2_SECRET_ACCESS_KEY: sk, R2_BUCKET: bucket, NEXT_PUBLIC_R2_PUBLIC_URL: pub } = process.env;
  if (!acc || !ak || !sk || !bucket || !pub) return err('إعدادات R2 ناقصة في ملف .env.local', 500);
  let b;
  try { b = await req.json(); } catch { return err('بيانات غير صالحة'); }
  const t = T[b.type];
  if (!t) return err('نوع الملف غير مدعوم (webp / jpg / png / mp4 / pdf)');
  if (!(b.size > 0) || b.size > t[1] * 1024 * 1024) return err(`أقصى حجم لهذا النوع ${t[1]}MB`);
  const folder = String(b.folder || 'misc').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40) || 'misc';
  // اسم فريد = الملف ما بيتغيرش أبدًا، فنقدر نكاشيه لسنة (توفير في الاستهلاك)
  const key = `${folder}/${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}.${t[0]}`;
  const headers = { 'Content-Type': b.type, 'Cache-Control': 'public, max-age=31536000, immutable' };
  const aws = new AwsClient({ accessKeyId: ak, secretAccessKey: sk, service: 's3', region: 'auto' });
  const u = new URL(`https://${acc}.r2.cloudflarestorage.com/${bucket}/${key}`);
  u.searchParams.set('X-Amz-Expires', '900');
  const s = await aws.sign(u.toString(), { method: 'PUT', headers, aws: { signQuery: true } });
  return Response.json({ uploadUrl: s.url, headers, publicUrl: pub.replace(/\/$/, '') + '/' + key });
}
