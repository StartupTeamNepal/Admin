import type { MenuItem } from "../api/MenuItems";
import { getNormalizedImageKey } from "./imageOptimization";

export const MENU_CACHE_STORAGE_KEY = "rms:menu-items:v1";
const STALE_ITEMS_TTL_MS = 24 * 60 * 60 * 1000;
const URL_STABILITY_TTL_MS = 10 * 60 * 1000;

interface StableUrlEntry {
  url: string;
  baseUrl: string;
  savedAt: number;
}

interface PersistedMenuCache {
  apiOrigin: string;
  savedAt: number;
  items: MenuItem[] | null;
  stableUrls: Array<[string, StableUrlEntry]>;
}

let hydrated = false;
let cachedItems: MenuItem[] | null = null;
const stableUrlCache = new Map<string, StableUrlEntry>();
const fallbackUrlMap = new Map<string, string>();

function getApiOrigin(): string {
  return (import.meta.env.VITE_API_URL || "").trim();
}

function hydrateFromStorage(): void {
  if (hydrated) return;
  hydrated = true;

  if (typeof window === "undefined") return;

  try {
    const raw = window.localStorage.getItem(MENU_CACHE_STORAGE_KEY);
    if (!raw) return;

    const parsed = JSON.parse(raw) as Partial<PersistedMenuCache>;
    if (!parsed || typeof parsed !== "object") return;
    if (parsed.apiOrigin !== getApiOrigin()) return;

    const now = Date.now();
    if (
      typeof parsed.savedAt === "number" &&
      now - parsed.savedAt < STALE_ITEMS_TTL_MS &&
      Array.isArray(parsed.items)
    ) {
      cachedItems = parsed.items;
    }

    if (Array.isArray(parsed.stableUrls)) {
      for (const entry of parsed.stableUrls) {
        if (!Array.isArray(entry) || entry.length !== 2) continue;
        const [itemId, data] = entry;
        if (
          typeof itemId === "string" &&
          data &&
          typeof data.url === "string" &&
          typeof data.baseUrl === "string" &&
          typeof data.savedAt === "number" &&
          now - data.savedAt < URL_STABILITY_TTL_MS
        ) {
          stableUrlCache.set(itemId, data);
        }
      }
    }
  } catch {
    // Ignore corrupt cache or storage restrictions
  }
}

function persistToStorage(): void {
  if (typeof window === "undefined") return;

  try {
    const payload: PersistedMenuCache = {
      apiOrigin: getApiOrigin(),
      savedAt: Date.now(),
      items: cachedItems,
      stableUrls: Array.from(stableUrlCache.entries()),
    };
    window.localStorage.setItem(
      MENU_CACHE_STORAGE_KEY,
      JSON.stringify(payload)
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function getCachedMenuItems(): MenuItem[] | null {
  hydrateFromStorage();
  return cachedItems;
}

/**
 * Stores menu items in a persisted SWR cache while keeping presigned image URLs
 * stable for up to 10 minutes so unchanged dishes hit the browser/SW cache.
 */
export function setCachedMenuItems(items: MenuItem[]): MenuItem[] {
  hydrateFromStorage();
  const now = Date.now();

  const stabilized = items.map((item) => {
    const freshUrl = item.imageUrl;
    if (!freshUrl) {
      stableUrlCache.delete(item.id);
      return item;
    }

    const baseUrl = getNormalizedImageKey(freshUrl);
    if (!baseUrl) {
      return item;
    }

    const prev = stableUrlCache.get(item.id);
    if (
      prev &&
      prev.baseUrl === baseUrl &&
      now - prev.savedAt < URL_STABILITY_TTL_MS
    ) {
      if (prev.url !== freshUrl) {
        fallbackUrlMap.set(prev.url, freshUrl);
      }
      return prev.url === freshUrl ? item : { ...item, imageUrl: prev.url };
    }

    stableUrlCache.set(item.id, { url: freshUrl, baseUrl, savedAt: now });
    return item;
  });

  cachedItems = stabilized;
  persistToStorage();
  return stabilized;
}

/**
 * Called when a stabilized/cached image URL fails to load (e.g. expired signature).
 * Drops the cached entry and returns the latest fresh URL from the server if available.
 */
export function getFallbackImageUrl(
  itemId: string,
  failedUrl: string
): string | null {
  hydrateFromStorage();
  stableUrlCache.delete(itemId);

  const freshUrl = fallbackUrlMap.get(failedUrl);
  fallbackUrlMap.delete(failedUrl);

  if (!freshUrl || freshUrl === failedUrl) {
    persistToStorage();
    return null;
  }

  const baseUrl = getNormalizedImageKey(freshUrl);
  if (baseUrl) {
    stableUrlCache.set(itemId, {
      url: freshUrl,
      baseUrl,
      savedAt: Date.now(),
    });
  }

  if (cachedItems) {
    cachedItems = cachedItems.map((item) =>
      item.id === itemId ? { ...item, imageUrl: freshUrl } : item
    );
  }

  persistToStorage();
  return freshUrl;
}

/**
 * Clears the cached menu list after mutations while preserving stableUrlCache
 * so unchanged dish images keep hitting the browser/SW cache on refetch.
 */
export function invalidateMenuItemsCache(): void {
  hydrateFromStorage();
  cachedItems = null;
  persistToStorage();
}
