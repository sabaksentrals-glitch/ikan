// @ts-nocheck
import { createHash } from "node:crypto";
import { readDataImage, toWebp } from "../lib/ikan-image.server.js";
import { inspectNotaExif } from "../lib/ikan-exif.server.js";
// Store image bytes separately so every dashboard refresh stays small.
// Photos keep working across server instances because they live in PostgreSQL.
export async function persistPhotos(tx, shop) {
  async function save(value) {
    if (!value) return value;
    if (value.startsWith("/api/photos/")) {
      const id = value.slice("/api/photos/".length);
      const { rows } = await tx.query(
        "SELECT id FROM ikan_photos WHERE id=$1",
        [id],
      );
      if (!rows.length)
        throw new Error("Foto lama tidak ditemukan. Ambil foto kembali.");
      return value;
    }
    const webp = await toWebp(readDataImage(value));
    const id = createHash("sha256").update(webp).digest("hex");
    await tx.query(
      "INSERT INTO ikan_photos(id,mime,data) VALUES($1,$2,$3) ON CONFLICT(id) DO NOTHING",
      [id, "image/webp", webp],
    );
    return "/api/photos/" + id;
  }
  // Existing references are checked only for the changed records by callers.
  for (const product of shop.products)
    if (product.photo?.startsWith("data:"))
      product.photo = await save(product.photo);
  for (const entry of shop.sales || []) {
    if ((entry.photos || []).length > 4) {
      const error = new Error("payload_too_large");
      error.status = 413;
      error.body = { error: "payload_too_large" };
      throw error;
    }
    if (entry.photos?.some((p) => String(p).startsWith("data:"))) {
      const next = [];
      const meta = [];
      for (const p of entry.photos) {
        if (!String(p).startsWith("data:")) {
          next.push(p);
          meta.push(null);
          continue;
        }
        const bytes = readDataImage(p);
        const exif = await inspectNotaExif(bytes);
        meta.push({ exif_missing: exif.exif_missing === true });
        const webp = await toWebp(bytes);
        const id = createHash("sha256").update(webp).digest("hex");
        await tx.query(
          "INSERT INTO ikan_photos(id,mime,data) VALUES($1,$2,$3) ON CONFLICT(id) DO NOTHING",
          [id, "image/webp", webp],
        );
        next.push("/api/photos/" + id);
      }
      entry.photos = next;
      entry.photo_meta = meta;
    }
  }
  for (const entry of shop.batches || []) {
    if ((entry.photos || []).length > 4) {
      const error = new Error("payload_too_large");
      error.status = 413;
      error.body = { error: "payload_too_large" };
      throw error;
    }
    if (entry.photos?.some((p) => p.startsWith("data:"))) {
      const next = [];
      for (const p of entry.photos) next.push(await save(p));
      entry.photos = next;
    }
  }
  // Validate references even when an edit contains only existing photos.
  const refs = new Set(
    [
      ...shop.products.map((p) => p.photo),
      ...shop.batches.flatMap((b) => b.photos || []),
      ...shop.sales.flatMap((s) => s.photos || []),
    ].filter((p) => p?.startsWith("/api/photos/")),
  );
  if (refs.size) {
    const { rows } = await tx.query(
      "SELECT id FROM ikan_photos WHERE id = ANY($1::text[])",
      [[...refs].map((p) => p.slice(12))],
    );
    if (rows.length !== refs.size)
      throw new Error("Ada foto yang tidak ditemukan di database.");
  }
  return shop;
}
