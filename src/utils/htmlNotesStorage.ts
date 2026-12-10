/**
 * IndexedDB storage utility for Topic HTML Notes (.html / .htm files & pasted HTML documents).
 * Preserves full HTML note content without bloating localStorage.
 */

const DB_NAME = 'syllabus3d_html_notes_store';
const STORE_NAME = 'topic_html_notes';
const DB_VERSION = 1;

export interface StoredHtmlNoteRecord {
  id: string;
  htmlContent: string;
  name: string;
  size: number;
  uploadedAt: string;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is not supported in this browser.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error || new Error('Failed to open HTML notes IndexedDB'));
    };
  });
}

/**
 * Saves an HTML note string to IndexedDB.
 */
export async function saveHtmlNoteToStorage(id: string, htmlContent: string, name: string): Promise<string> {
  const db = await openDatabase();
  const byteSize = typeof Blob !== 'undefined' ? new Blob([htmlContent], { type: 'text/html' }).size : htmlContent.length;

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    const record: StoredHtmlNoteRecord = {
      id,
      htmlContent,
      name,
      size: byteSize,
      uploadedAt: new Date().toISOString()
    };

    const req = store.put(record);
    req.onsuccess = () => resolve(id);
    req.onerror = () => reject(req.error || new Error('Failed to save HTML note to storage'));
  });
}

/**
 * Retrieves an HTML note's raw markup from IndexedDB.
 */
export async function getHtmlNoteFromStorage(id: string): Promise<string | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(id);

      req.onsuccess = () => {
        const record = req.result as StoredHtmlNoteRecord | undefined;
        resolve(record?.htmlContent ?? null);
      };
      req.onerror = () => resolve(null);
    });
  } catch (err) {
    console.error('Error reading HTML note from storage:', err);
    return null;
  }
}

/**
 * Deletes an HTML note from IndexedDB.
 */
export async function deleteHtmlNoteFromStorage(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);

      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.error('Error deleting HTML note from storage:', err);
  }
}
