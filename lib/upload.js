// رفع مباشر من المتصفح إلى R2 عبر presigned URL.
// الصور بتتضغط قبل الرفع (webp، أقصى 1600px) لتوفير المساحة والباندويدث.

async function compressImage(file) {
  try {
    const bmp = await createImageBitmap(file);
    const s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * s);
    c.height = Math.round(bmp.height * s);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, 'image/webp', 0.82));
    if (blob && blob.size < file.size) return new File([blob], 'img.webp', { type: 'image/webp' });
  } catch {}
  return file;
}

// لقطة من الفيديو تتحول لبوستر webp صغير (720px)
export function videoPoster(file) {
  return new Promise((res, rej) => {
    const v = document.createElement('video');
    const u = URL.createObjectURL(file);
    v.muted = true; v.playsInline = true; v.preload = 'metadata'; v.src = u;
    v.onloadeddata = () => { v.currentTime = Math.min(1, (v.duration || 2) / 2); };
    v.onseeked = () => {
      const s = Math.min(1, 720 / v.videoWidth);
      const c = document.createElement('canvas');
      c.width = Math.round(v.videoWidth * s); c.height = Math.round(v.videoHeight * s);
      c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
      c.toBlob((b) => { URL.revokeObjectURL(u); b ? res(new File([b], 'poster.webp', { type: 'image/webp' })) : rej(new Error('poster')); }, 'image/webp', 0.8);
    };
    v.onerror = () => { URL.revokeObjectURL(u); rej(new Error('poster')); };
  });
}

export async function uploadFile(file, folder, token, onProgress) {
  const f = file.type.startsWith('image/') && file.type !== 'image/gif' ? await compressImage(file) : file;
  const r = await fetch('/api/admin/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify({ folder, type: f.type, size: f.size }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || 'فشل تجهيز الرفع');
  await new Promise((res, rej) => {
    const x = new XMLHttpRequest();
    x.open('PUT', j.uploadUrl);
    Object.entries(j.headers).forEach(([k, v]) => x.setRequestHeader(k, v));
    x.upload.onprogress = (e) => e.lengthComputable && onProgress?.(e.loaded / e.total);
    x.onload = () => (x.status < 300 ? res() : rej(new Error('رفض R2 الملف (' + x.status + ')')));
    x.onerror = () => rej(new Error('فشل الاتصال بـ R2 — راجع إعدادات CORS'));
    x.send(f);
  });
  return j.publicUrl;
}
