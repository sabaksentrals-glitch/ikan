import type { ShopState } from "./types";

const PREFIX = "photo:";

function photoKey(data: string) {
  let hash = 2166136261;
  const step = Math.max(1, Math.floor(data.length / 80));
  for (let i = 0; i < data.length; i += step) {
    hash ^= data.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  hash ^= data.length;
  return "ph" + (hash >>> 0).toString(16) + data.length.toString(16);
}

function walk(value: unknown, onString: (value: string) => string): unknown {
  if (typeof value === "string") return onString(value);
  if (Array.isArray(value)) return value.map((item) => walk(item, onString));
  if (value && typeof value === "object") {
    const next: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      next[key] = walk(item, onString);
    }
    return next;
  }
  return value;
}

export function detachPhotos(shop: ShopState): { slim: ShopState; photos: { id: string; data: string }[] } {
  const photos: { id: string; data: string }[] = [];
  const seen = new Set<string>();
  const slim = walk(shop, (value) => {
    if (!value.startsWith("data:image/")) return value;
    const id = photoKey(value);
    if (!seen.has(id)) {
      seen.add(id);
      photos.push({ id, data: value });
    }
    return PREFIX + id;
  }) as ShopState;
  return { slim, photos };
}

export function attachPhotos(shop: ShopState, map: Record<string, string>): ShopState {
  return walk(shop, (value) => {
    if (value.startsWith(PREFIX)) return map[value.slice(PREFIX.length)] || value;
    return value;
  }) as ShopState;
}

export function saveLocalPhotos(photos: { id: string; data: string }[]) {
  if (typeof window === "undefined") return;
  for (const row of photos) {
    try {
      localStorage.setItem("ikanin.photo." + row.id, row.data);
    } catch {
      /* kuota penuh: foto tetap diunggah ke Neon */
    }
  }
}

export function loadLocalPhotoMap(): Record<string, string> {
  const map: Record<string, string> = {};
  if (typeof window === "undefined") return map;
  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i);
    if (!key?.startsWith("ikanin.photo.")) continue;
    const data = localStorage.getItem(key);
    if (data) map[key.slice("ikanin.photo.".length)] = data;
  }
  return map;
}
