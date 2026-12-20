import { dbSource, getSql } from "@/lib/db";
import { mergeShopCopies, stripDemo } from "./engine";
import { asShop, KASIR_NEON_HOST, KASIR_NEON_PROJECT, SHOP_ID } from "./shop-shape";
import type { ShopState } from "./types";

export { asShop, SHOP_ID };

let readySql: Awaited<ReturnType<typeof getSql>> | null = null;

export async function ensureShopTables() {
  if (readySql) return readySql;
  const sql = await getSql();
  await sql`
    create table if not exists shop_state (
      id text primary key,
      payload text not null,
      updated_at timestamptz not null default now()
    )
  `;
  await sql`
    create table if not exists shop_photos (
      id text primary key,
      data text not null,
      updated_at timestamptz not null default now()
    )
  `;
  await sql`
    create table if not exists shop_backups (
      id bigserial primary key,
      shop_id text not null,
      backup_date date not null,
      payload text not null,
      photo_count integer not null default 0,
      saved_at timestamptz not null default now(),
      unique (shop_id, backup_date)
    )
  `;
  await sql`
    create table if not exists shop_state_revisions (
      id bigserial primary key,
      shop_id text not null,
      payload text not null,
      saved_at timestamptz not null default now()
    )
  `;
  readySql = sql;
  return sql;
}

async function snapshotDaily(sql: Awaited<ReturnType<typeof getSql>>, payload: string) {
  const photos = await sql.query<{ c: number }>("select count(*)::int as c from shop_photos");
  await sql.query(
    `insert into shop_backups (shop_id, backup_date, payload, photo_count)
     values ($1, (now() at time zone 'Asia/Jakarta')::date, $2, $3)
     on conflict (shop_id, backup_date) do update
     set payload = excluded.payload, photo_count = excluded.photo_count, saved_at = now()`,
    [SHOP_ID, payload, photos[0]?.c || 0],
  );
  await sql.query(
    `delete from shop_backups
     where shop_id = $1
       and backup_date < (now() at time zone 'Asia/Jakarta')::date - 90`,
    [SHOP_ID],
  );
}

export async function writePhotos(rows: { id: string; data: string }[]) {
  const sql = await ensureShopTables();
  for (const row of rows) {
    await sql.query(
      `insert into shop_photos (id, data, updated_at)
       values ($1, $2, now())
       on conflict (id) do update set data = excluded.data, updated_at = now()`,
      [row.id, row.data],
    );
  }
  return { ok: true as const, source: dbSource, n: rows.length };
}

export async function writeShop(shop: ShopState) {
  const incoming = stripDemo(shop);
  const sql = await ensureShopTables();
  const current = await sql.query<{ payload: string }>("select payload from shop_state where id = $1 limit 1", [SHOP_ID]);
  let clean = incoming;
  if (current[0]?.payload) {
    const prev = asShop(JSON.parse(current[0].payload));
    if (prev) clean = mergeShopCopies([prev, incoming]);
  }
  const payload = JSON.stringify(clean);
  const info = await sql.query<{ updated_at: string }>(
    `insert into shop_state (id, payload, updated_at)
     values ($1, $2, now())
     on conflict (id) do update set payload = excluded.payload, updated_at = now()
     returning updated_at::text as updated_at`,
    [SHOP_ID, payload],
  );
  void keepHistory(sql, current[0]?.payload || "", payload);
  return {
    ok: true as const,
    source: dbSource,
    project: KASIR_NEON_PROJECT,
    host: KASIR_NEON_HOST,
    updated_at: info[0]?.updated_at || null,
    bytes: payload.length,
  };
}

async function keepHistory(sql: Awaited<ReturnType<typeof getSql>>, previous: string, payload: string) {
  try {
    if (previous) {
      await sql.query("insert into shop_state_revisions (shop_id, payload) values ($1, $2)", [SHOP_ID, previous]);
      await sql.query(
        `delete from shop_state_revisions
         where id in (
           select id from (
             select id, row_number() over (order by saved_at desc) as rn
             from shop_state_revisions where shop_id = $1
           ) ranked where rn > 80
         )`,
        [SHOP_ID],
      );
    }
    await snapshotDaily(sql, payload);
  } catch {
    /* cadangan tidak boleh menahan simpan */
  }
}

export async function readShop() {
  const sql = await ensureShopTables();
  const rows = await sql.query<{ payload: string }>("select payload from shop_state where id = $1 limit 1", [SHOP_ID]);
  const parsed = rows[0]?.payload ? asShop(JSON.parse(rows[0].payload)) : null;
  return parsed ? stripDemo(parsed) : null;
}

export async function readDbInfo() {
  const sql = await ensureShopTables();
  const rows = await sql.query<{ updated_at: string; n: number }>(
    "select updated_at::text as updated_at, length(payload) as n from shop_state where id = $1 limit 1",
    [SHOP_ID],
  );
  const photos = await sql.query<{ c: number }>("select count(*)::int as c from shop_photos");
  const backups = await sql.query<{ c: number; last: string | null }>(
    "select count(*)::int as c, max(backup_date)::text as last from shop_backups where shop_id = $1",
    [SHOP_ID],
  );
  return {
    source: dbSource,
    neon: dbSource === "neon",
    project: KASIR_NEON_PROJECT,
    host: KASIR_NEON_HOST,
    updated_at: rows[0]?.updated_at || null,
    bytes: rows[0]?.n || 0,
    photos: photos[0]?.c || 0,
    backups: backups[0]?.c || 0,
    last_backup: backups[0]?.last || null,
  };
}
