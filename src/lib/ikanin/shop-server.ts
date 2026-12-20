import { createServerFn } from "@tanstack/react-start";
import { attachPhotos } from "./photo-store";
import { stripDemo } from "./engine";
import { asShop } from "./shop-shape";
import type { ShopState } from "./types";

export const loadShopState = createServerFn({ method: "GET" }).handler(async () => {
  const { readShop } = await import("./shop-write");
  return readShop();
});

export const loadShopPhotos = createServerFn({ method: "GET" }).handler(async () => {
  const { ensureShopTables } = await import("./shop-write");
  const sql = await ensureShopTables();
  return sql.query<{ id: string; data: string }>("select id, data from shop_photos");
});

export const loadDbInfo = createServerFn({ method: "GET" }).handler(async () => {
  const { readDbInfo } = await import("./shop-write");
  return readDbInfo();
});

export const saveShopPhotos = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (!Array.isArray(input)) {
      const nested = (input as { data?: unknown })?.data;
      if (!Array.isArray(nested)) throw new Error("Foto tidak valid.");
      input = nested;
    }
    const rows = input as { id?: unknown; data?: unknown }[];
    return rows
      .filter((row) => typeof row?.id === "string" && typeof row?.data === "string" && row.data.startsWith("data:image/"))
      .map((row) => ({ id: String(row.id), data: String(row.data) }));
  })
  .handler(async ({ data }) => {
    const { writePhotos } = await import("./shop-write");
    return writePhotos(data);
  });

export const saveShopState = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const shop = asShop(input) || asShop((input as { data?: unknown })?.data);
    if (!shop) throw new Error("Data toko tidak valid.");
    return stripDemo(shop);
  })
  .handler(async ({ data }) => {
    const { writeShop } = await import("./shop-write");
    return writeShop(data);
  });

export const listShopBackups = createServerFn({ method: "GET" }).handler(async () => {
  const { ensureShopTables, SHOP_ID } = await import("./shop-write");
  const sql = await ensureShopTables();
  return sql.query<{ date: string; saved_at: string; bytes: number; photo_count: number }>(
    `select backup_date::text as date, saved_at::text as saved_at, length(payload) as bytes, photo_count
     from shop_backups where shop_id = $1 order by backup_date desc limit 90`,
    [SHOP_ID],
  );
});

export const restoreShopBackup = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const value =
      typeof input === "string"
        ? input
        : String((input as { data?: unknown; date?: unknown })?.data || (input as { date?: unknown })?.date || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error("Tanggal cadangan tidak valid.");
    return value;
  })
  .handler(async ({ data: date }) => {
    const { ensureShopTables, writeShop, asShop: parseShop, SHOP_ID } = await import("./shop-write");
    const sql = await ensureShopTables();
    const rows = await sql.query<{ payload: string }>(
      "select payload from shop_backups where shop_id = $1 and backup_date = $2::date limit 1",
      [SHOP_ID, date],
    );
    const shop = rows[0]?.payload ? parseShop(JSON.parse(rows[0].payload)) : null;
    if (!shop || !rows[0]?.payload) throw new Error("Cadangan tanggal itu tidak ada.");
    await writeShop(shop);
    const photos = await sql.query<{ id: string; data: string }>("select id, data from shop_photos");
    const map = Object.fromEntries(photos.map((row) => [row.id, row.data]));
    return attachPhotos(stripDemo(shop), map);
  });

export const restorePreviousRevision = createServerFn({ method: "POST" }).handler(async () => {
  const { ensureShopTables, writeShop, asShop: parseShop, SHOP_ID } = await import("./shop-write");
  const sql = await ensureShopTables();
  const rows = await sql.query<{ payload: string; saved_at: string }>(
    "select payload, saved_at::text as saved_at from shop_state_revisions where shop_id = $1 order by saved_at desc limit 1",
    [SHOP_ID],
  );
  const shop = rows[0]?.payload ? parseShop(JSON.parse(rows[0].payload)) : null;
  if (!shop) throw new Error("Belum ada simpanan sebelumnya.");
  await writeShop(shop);
  const photos = await sql.query<{ id: string; data: string }>("select id, data from shop_photos");
  const map = Object.fromEntries(photos.map((row) => [row.id, row.data]));
  return attachPhotos(stripDemo(shop), map);
});
