const signedOut = 'Your sign-in has expired. Your work is still here: open this page in a new tab, sign in, then come back and save again.';

/** Every staff request goes through here, so an expired sign-in or a lost connection reads the same everywhere. */
export async function staffRequest(url: string, init?: RequestInit) {
  let response: Response;
  try {
    // Cloudflare answers an expired sign-in with a redirect to its login page.
    response = await fetch(url, { ...init, redirect: 'manual' });
  } catch {
    throw new Error('The website could not be reached. Your work is still here. Check your connection and try again.');
  }
  if (response.type === 'opaqueredirect' || response.status === 403) throw new Error(signedOut);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Something went wrong. Your work is still here. Try again.');
  return data;
}

const limit = 1_000_000; // server/blog.ts refuses anything larger

/** Shrinks a photo to web size. Redrawing it also removes hidden details such as where it was taken. */
async function preparePhoto(file: File): Promise<Blob> {
  let bitmap: ImageBitmap;
  try { bitmap = await createImageBitmap(file); } catch { throw new Error('This file could not be opened as a photo. Choose a JPEG, PNG, or WebP. iPhone HEIC photos need to be exported as JPEG first.'); }
  try {
    for (const [longest, quality] of [[2000, .86], [1600, .82], [1280, .78], [1000, .7]]) {
      const scale = Math.min(1, longest / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d')!;
      const encode = (type: string) => new Promise<Blob | null>(resolve => canvas.toBlob(resolve, type, quality));
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      let blob = await encode('image/webp');
      if (blob?.type !== 'image/webp') { // Safari cannot write WebP
        context.globalCompositeOperation = 'destination-over';
        context.fillStyle = '#fff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        blob = await encode('image/jpeg');
      }
      if (blob && blob.size <= limit) return blob;
    }
  } finally { bitmap.close(); }
  throw new Error('This photo could not be made small enough for the website. Choose another one.');
}

export async function uploadPhoto(file: File): Promise<string> {
  const photo = await preparePhoto(file);
  const { url } = await staffRequest('/api/blog/admin/media', { method: 'POST', headers: { 'Content-Type': photo.type }, body: photo });
  return url;
}

export const toSlug = (title: string) => title.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 120).replace(/^-|-$/g, '');
