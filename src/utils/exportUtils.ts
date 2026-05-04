import { db, auth } from '@/src/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function recordExport(photoId: string, format: string, quality: string) {
  if (!auth.currentUser) return;
  try {
    await addDoc(collection(db, 'exports'), {
      photoId,
      format,
      quality,
      userId: auth.currentUser.uid,
      downloadedAt: serverTimestamp(),
    });
  } catch (err) {
    console.error("Export recording failed:", err);
  }
}

export function downloadBlob(blob: string, filename: string) {
  const link = document.createElement('a');
  link.href = blob;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
