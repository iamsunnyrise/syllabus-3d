// Bounded in-memory image decoder & Service Worker cache warmer.
// Keeps decoded HTMLImageElement instances alive (up to MAX_DECODED_CACHE)
// so Next/Prev card switches paint with zero decode or network flicker.

const MAX_DECODED_CACHE = 160;
const decodedImages = new Map<string, HTMLImageElement>();
const warmedSwUrls = new Set<string>();

function isSaveDataEnabled(): boolean {
  try {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    return Boolean(conn?.saveData);
  } catch {
    return false;
  }
}

export function preloadImages(
  urls: Array<string | undefined | null>,
  options: { priority?: 'high' | 'low'; warmSw?: boolean; force?: boolean } = {}
): void {
  if (typeof window === 'undefined') return;
  const { priority = 'low', warmSw = true, force = false } = options;
  if (!force && isSaveDataEnabled()) return;

  const unique = Array.from(
    new Set(urls.filter((u): u is string => typeof u === 'string' && u.length > 0))
  );
  if (unique.length === 0) return;

  const newForSw: string[] = [];

  for (const url of unique) {
    if (decodedImages.has(url)) {
      // Refresh LRU position
      const existing = decodedImages.get(url)!;
      decodedImages.delete(url);
      decodedImages.set(url, existing);
    } else {
      const img = new Image();
      img.decoding = 'async';
      try {
        (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = priority;
      } catch {}
      img.src = url;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
      decodedImages.set(url, img);

      if (decodedImages.size > MAX_DECODED_CACHE) {
        const oldestKey = decodedImages.keys().next().value;
        if (oldestKey !== undefined) {
          decodedImages.delete(oldestKey);
        }
      }
    }

    if (warmSw && !warmedSwUrls.has(url) && url.startsWith('/')) {
      warmedSwUrls.add(url);
      newForSw.push(url);
    }
  }

  if (newForSw.length > 0 && 'serviceWorker' in navigator && navigator.serviceWorker.controller) {
    try {
      navigator.serviceWorker.controller.postMessage({
        type: 'CACHE_URLS',
        urls: newForSw
      });
    } catch {}
  }
}

export const HIGH_FETCH_PRIORITY_ATTR = {
  fetchpriority: 'high'
} as unknown as Record<string, string>;
