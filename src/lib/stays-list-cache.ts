import { PropertyListItemDTO } from "@/app/@types";

// Dated stays lists, kept for the browser session so coming back from a
// property page shows the right prices straight away. A short TTL keeps
// availability reasonably fresh.
const TTL_MS = 5 * 60 * 1000;
const MAX_ENTRIES = 20;

const cache = new Map<
  string,
  { at: number; properties: PropertyListItemDTO[] }
>();

export const staysListKey = (
  checkIn: string,
  checkOut: string,
  guests: number,
) => `${checkIn}|${checkOut}|${guests}`;

export function getCachedList(key: string): PropertyListItemDTO[] | null {
  const hit = cache.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > TTL_MS) {
    cache.delete(key);
    return null;
  }
  return hit.properties;
}

export function setCachedList(key: string, properties: PropertyListItemDTO[]) {
  if (cache.size >= MAX_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
  cache.set(key, { at: Date.now(), properties });
}
