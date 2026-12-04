import { revalidatePath, revalidateTag } from 'next/cache';
import { adminOnly } from '@/lib/admin-auth';
import { getDb } from '@/lib/firebase-admin';
import { readRaw } from '@/lib/content';

export const dynamic = 'force-dynamic';
const REQUIRED = ['site', 'ui', 'nav', 'hero', 'about', 'skills', 'brands', 'reels', 'designs', 'strategy', 'plan', 'structure', 'ads', 'contact', 'footer'];
const bad = (m) => Response.json({ error: m }, { status: 400 });

export async function GET(req) {
  const e = await adminOnly(req);
  if (e) return e;
  return Response.json(await readRaw(), { headers: { 'Cache-Control': 'no-store' } });
}

export async function PUT(req) {
  const e = await adminOnly(req);
  if (e) return e;
  let body;
  try { body = await req.json(); } catch { return bad('بيانات غير صالحة'); }
  const c = body?.content;
  if (!c || typeof c !== 'object' || REQUIRED.some((k) => !(k in c))) return bad('بيانات ناقصة');
  const json = JSON.stringify(c);
  if (Buffer.byteLength(json) > 900000) return bad('حجم المحتوى كبير جدًا');

  const db = getDb(), ref = db.doc('site/content'), prev = await ref.get(), b = db.batch(), at = new Date().toISOString();
  if (prev.exists) b.set(db.doc('site/content_backup'), { json: prev.data().json, at }); // نسخة احتياطية من آخر نسخة
  b.set(ref, { json, at });
  await b.commit();

  revalidateTag('content');
  ['/', '/llms.txt', '/sitemap.xml', '/robots.txt', '/manifest.webmanifest'].forEach((p) => revalidatePath(p));
  return Response.json({ ok: true, bytes: Buffer.byteLength(json) });
}
