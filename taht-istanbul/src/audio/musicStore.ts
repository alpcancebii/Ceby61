/**
 * Keeps music the player picked from their own device (menu / match) in IndexedDB,
 * so it plays again on every visit. Nothing leaves the device.
 */
const DB = 'taht-istanbul-audio', STORE = 'tracks';

function open(): Promise<IDBDatabase> {
  return new Promise((res, rej) => {
    if (!('indexedDB' in window)) { rej(new Error('no idb')); return; }
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}

export async function loadCustomTrack(key: string): Promise<{ data: ArrayBuffer; name: string } | null> {
  try {
    const db = await open();
    return await new Promise((res) => {
      const q = db.transaction(STORE, 'readonly').objectStore(STORE).get(key);
      q.onsuccess = () => res(q.result && q.result.data ? q.result : null);
      q.onerror = () => res(null);
    });
  } catch { return null; }
}

export async function saveCustomTrack(key: string, data: ArrayBuffer, name: string): Promise<boolean> {
  try {
    const db = await open();
    return await new Promise((res) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put({ data, name }, key);
      tx.oncomplete = () => res(true); tx.onerror = () => res(false); tx.onabort = () => res(false);
    });
  } catch { return false; }
}

export async function clearCustomTrack(key: string): Promise<void> {
  try {
    const db = await open();
    await new Promise<void>((res) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).delete(key); tx.oncomplete = () => res(); tx.onerror = () => res(); });
  } catch { /* ignore */ }
}
