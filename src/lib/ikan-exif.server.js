// @ts-nocheck
import exifr from "exifr";

const MAX_AGE_MS = 10 * 60 * 1000;
export const PHOTO_TOO_OLD_MESSAGE = "Foto harus diambil langsung dari kamera (maks. 10 menit).";

export function exifTakenAt(parsed) {
  const raw = parsed?.DateTimeOriginal;
  if (!raw) return null;
  const offset = typeof parsed.OffsetTimeOriginal === "string" && /^[+-]\d{2}:\d{2}$/.test(parsed.OffsetTimeOriginal)
    ? parsed.OffsetTimeOriginal
    : "+07:00";
  const text = raw instanceof Date ? "" : String(raw);
  const match = text.match(/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/);
  if (!match) return null;
  const at = Date.parse(`${match[1]}-${match[2]}-${match[3]}T${match[4]}:${match[5]}:${match[6]}${offset}`);
  return Number.isNaN(at) ? null : at;
}

export async function inspectNotaExif(bytes) {
  let taken = null;
  try {
    const parsed = await exifr.parse(bytes, {
      pick: ["DateTimeOriginal", "OffsetTimeOriginal"],
      reviveValues: false,
    });
    taken = exifTakenAt(parsed);
  } catch {
    taken = null;
  }
  if (taken == null) return { exif_missing: true };
  if (Date.now() - taken > MAX_AGE_MS) {
    const error = new Error(PHOTO_TOO_OLD_MESSAGE);
    error.status = 422;
    error.body = { error: "PHOTO_TOO_OLD", message: PHOTO_TOO_OLD_MESSAGE };
    throw error;
  }
  return { exif_missing: false };
}
