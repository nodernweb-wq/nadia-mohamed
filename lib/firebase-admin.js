import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

export const hasAdmin = () =>
  !!(process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY);

// يتحمّل أي طريقة لصق للمفتاح في Vercel: بعلامات تنصيص، بـ \n حرفية، أو بأسطر حقيقية
const fixKey = (k = '') => k.trim().replace(/^["']|["']$/g, '').replace(/\\n/g, '\n');

function app() {
  return (
    getApps()[0] ||
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: fixKey(process.env.FIREBASE_PRIVATE_KEY),
      }),
    })
  );
}
export const getDb = () => getFirestore(app());
export const getAdminAuth = () => getAuth(app());