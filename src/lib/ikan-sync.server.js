// @ts-nocheck
// One-way sync: shop_state (aplikasi lama) → ikan_state (aplikasi baru).
// Never writes, locks, or deletes shop_state / shop_state_revisions / shop_photos.
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const SHOP_ID = "sidiq";
const LISTS = [
  "products",
  "ponds",
  "sales",
  "batches",
  "losses",
  "stock_logs",
  "officers",
  "customers",
  "deposits",
  "expenses",
  "loss_reasons",
  "trash",
];
const SETTINGS = [
  "price_breaks",
  "pj_fee_rate_rp",
  "pj_fee_per_kg",
  "pj_fee_paid",
  "fee_marks",
  "backup_cadence",
  "backup_hour",
  "backup_last_run",
  "backup_folder",
  "backup_folder_id",
  "backup_targets",
  "backup_local_last",
];
const META = new Set([
  "shop_hash",
  "synced_from_shop_at",
  "app_updated_at",
  "origin",
  "deleted_at",
  "deleted_by",
  "delete_source",
]);

export function hashPin(pin) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(String(pin), salt, 32).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

export function verifyPin(pin, stored) {
  const parts = String(stored || "").split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const next = scryptSync(String(pin), parts[1], 32);
  const prev = Buffer.from(parts[2], "hex");
  if (next.length !== prev.length) return false;
  return timingSafeEqual(next, prev);
}

function photoKey(value) {
  const raw = String(value || "");
  if (raw.startsWith("photo:")) return "shop:" + raw.slice(6);
  if (raw.startsWith("/api/photos/")) return "api:" + raw.slice(12);
  return raw;
}

function normalize(record) {
  const copy = JSON.parse(JSON.stringify(record || {}));
  for (const key of META) delete copy[key];
  delete copy.revision;
  delete copy.delete_pin;
  if (copy.photo) copy.photo = photoKey(copy.photo);
  if (Array.isArray(copy.photos)) copy.photos = copy.photos.map(photoKey).sort();
  if (Array.isArray(copy.items)) {
    copy.items = copy.items.map((item) => {
      const next = { ...item };
      delete next.line_id;
      delete next.allocations;
      return next;
    });
  }
  return copy;
}

function stable(value) {
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value)
      .sort()
      .map((key) => JSON.stringify(key) + ":" + stable(value[key]))
      .join(",")}}`;
  }
  return JSON.stringify(value);
}

function digest(record) {
  return createHash("sha256").update(stable(normalize(record))).digest("hex");
}

function parsePayload(value) {
  if (!value) return {};
  return typeof value === "string" ? JSON.parse(value) : value;
}

function asDate(value) {
  if (!value) return 0;
  const time = Date.parse(value);
  return Number.isFinite(time) ? time : 0;
}

function shopStamp(record, revisionAt) {
  return (
    asDate(record?.updated_at) ||
    asDate(record?.edited_at) ||
    asDate(revisionAt) ||
    asDate(record?.created_at) ||
    asDate(record?.recorded_at) ||
    asDate(record?.at) ||
    0
  );
}

function mapPhoto(value, photoMap) {
  const raw = String(value || "");
  if (raw.startsWith("photo:")) return photoMap.get(raw.slice(6)) || "";
  return raw;
}

function remapRecord(record, photoMap) {
  const next = JSON.parse(JSON.stringify(record));
  if (next.photo) next.photo = mapPhoto(next.photo, photoMap) || next.photo;
  if (Array.isArray(next.photos)) {
    next.photos = next.photos.map((photo) => mapPhoto(photo, photoMap) || photo).filter(Boolean);
  }
  return next;
}

function preserveSaleLines(incoming, previous) {
  if (!previous?.items || !incoming.items) return incoming;
  incoming.items = incoming.items.map((item, index) => {
    const match =
      previous.items.find(
        (row) => row.product_id === item.product_id && row.pond_id === item.pond_id && row.grams === item.grams,
      ) || previous.items[index];
    if (!match) return item;
    return {
      ...item,
      line_id: item.line_id || match.line_id,
      allocations: item.allocations?.length ? item.allocations : match.allocations,
    };
  });
  if (previous.revision) incoming.revision = previous.revision;
  return incoming;
}

export function reconcileRemaining(previousIkan, shopSource, merged) {
  const shopRemain = new Map((shopSource.batches || []).map((batch) => [batch.id, Number(batch.remaining_grams) || 0]));
  const shopSales = new Set((shopSource.sales || []).map((sale) => sale.id));
  const shopLosses = new Set((shopSource.losses || []).map((loss) => loss.id));
  for (const batch of merged.batches || []) {
    if (batch.deleted_at) continue;
    const ikanOnly = batch.origin === "ikan" && !shopRemain.has(batch.id);
    if (ikanOnly) continue;
    if (!shopRemain.has(batch.id)) continue;
    let remain = shopRemain.get(batch.id);
    for (const sale of merged.sales || []) {
      if (sale.deleted_at || shopSales.has(sale.id)) continue;
      for (const item of sale.items || []) {
        for (const allocation of item.allocations || []) {
          if (allocation.batch_id === batch.id) remain -= Number(allocation.grams) || 0;
        }
      }
    }
    batch.remaining_grams = Math.max(0, remain);
  }
  const extraLosses = (merged.losses || []).filter((loss) => !loss.deleted_at && !shopLosses.has(loss.id));
  for (const loss of extraLosses) {
    let left = Number(loss.grams) || 0;
    const pool = (merged.batches || [])
      .filter(
        (batch) =>
          !batch.deleted_at &&
          batch.product_id === loss.product_id &&
          (batch.pond_id || "pond-1") === (loss.pond_id || "pond-1"),
      )
      .sort((a, b) => String(a.received_on).localeCompare(String(b.received_on)) || String(a.id).localeCompare(String(b.id)));
    for (const batch of pool) {
      const take = Math.min(left, Number(batch.remaining_grams) || 0);
      batch.remaining_grams -= take;
      left -= take;
      if (!left) break;
    }
  }
  return merged;
}

function changeIndex(revisions) {
  const seen = new Map();
  const last = new Map();
  for (const revision of revisions) {
    const payload = parsePayload(revision.payload);
    for (const key of LISTS) {
      for (const record of payload[key] || []) {
        if (!record?.id) continue;
        const hash = digest(record);
        const slot = key + ":" + record.id;
        if (seen.get(slot) === hash) continue;
        seen.set(slot, hash);
        last.set(slot, revision.saved_at);
      }
    }
  }
  return last;
}

function everSeen(revisions) {
  const ids = new Map(LISTS.map((key) => [key, new Set()]));
  for (const revision of revisions) {
    const payload = parsePayload(revision.payload);
    for (const key of LISTS) {
      for (const record of payload[key] || []) if (record?.id) ids.get(key).add(record.id);
    }
  }
  return ids;
}

export function mergeShops(ikan, shop, { revisionTimes, seenIds, photoMap, now }) {
  const summary = {};
  const overwritten = [];
  const next = { ...ikan };
  for (const key of LISTS) {
    const current = new Map((ikan[key] || []).map((record) => [record.id, record]));
    const incoming = shop[key] || [];
    const incomingIds = new Set(incoming.map((record) => record.id).filter(Boolean));
    const stats = { added: 0, updated: 0, skipped: 0, hidden: 0 };
    const merged = [];
    for (const source of incoming) {
      if (!source?.id) continue;
      const previous = current.get(source.id);
      const hash = digest(source);
      const shopAt = shopStamp(source, revisionTimes.get(key + ":" + source.id));
      if (previous && (previous.shop_hash === hash || digest(previous) === hash)) {
        const kept = { ...previous, shop_hash: hash, origin: previous.origin || "shop" };
        if (kept.deleted_at && kept.delete_source === "aplikasi lama") {
          delete kept.deleted_at;
          delete kept.deleted_by;
          delete kept.delete_source;
          delete kept.undeleted_at;
          stats.updated += 1;
        } else stats.skipped += 1;
        merged.push(kept);
        continue;
      }
      const ikanAt = asDate(previous?.app_updated_at);
      if (previous && ikanAt && ikanAt > shopAt) {
        stats.skipped += 1;
        merged.push(previous);
        continue;
      }
      let record = remapRecord(source, photoMap);
      record.shop_hash = hash;
      record.synced_from_shop_at = now;
      record.origin = "shop";
      delete record.deleted_at;
      delete record.deleted_by;
      delete record.delete_source;
      delete record.undeleted_at;
      if (key === "sales") record = preserveSaleLines(record, previous);
      if (previous) {
        overwritten.push({ list: key, id: source.id, previous });
        stats.updated += 1;
      } else stats.added += 1;
      merged.push(record);
    }
    for (const record of current.values()) {
      if (incomingIds.has(record.id)) continue;
      const fromShop = record.origin === "shop" || record.shop_hash || seenIds.get(key)?.has(record.id);
      const madeHere = record.origin === "ikan" || (record.app_updated_at && !record.shop_hash && !seenIds.get(key)?.has(record.id));
      const keptLocal = record.undeleted_at && asDate(record.undeleted_at) >= asDate(record.synced_from_shop_at);
      if (fromShop && !madeHere && !record.deleted_at && !keptLocal) {
        merged.push({
          ...record,
          deleted_at: now,
          deleted_by: "aplikasi lama",
          delete_source: "aplikasi lama",
        });
        stats.hidden += 1;
      } else merged.push(record);
    }
    next[key] = merged;
    summary[key] = stats;
  }
  const settingsAt = asDate(shop.updated_at) || Math.max(0, ...[...revisionTimes.values()].map((value) => asDate(value)));
  if (!asDate(next.settings_synced_at) || settingsAt >= asDate(next.settings_synced_at)) {
    for (const key of SETTINGS) if (shop[key] !== undefined) next[key] = shop[key];
    if (shop.delete_pin && !String(shop.delete_pin).startsWith("scrypt$")) {
      next.delete_pin_hash = hashPin(shop.delete_pin);
      delete next.delete_pin;
    }
    next.settings_synced_at = now;
    summary.settings = { added: 0, updated: 1, skipped: 0, hidden: 0 };
  } else summary.settings = { added: 0, updated: 0, skipped: 1, hidden: 0 };
  delete next.delete_pin;
  const before = (ikan.batches || []).reduce((sum, batch) => sum + (Number(batch.remaining_grams) || 0), 0);
  reconcileRemaining(ikan, shop, next);
  const after = (next.batches || []).reduce((sum, batch) => sum + (Number(batch.remaining_grams) || 0), 0);
  summary.stock_grams = { before, after };
  next.sync_status = {
    at: now,
    summary,
    active: true,
    message: "Data dari aplikasi lama masuk sendiri tiap 5 menit. Catat penjualan hanya di aplikasi ini.",
  };
  return { shop: next, summary, overwritten };
}

async function photoMapFor(client) {
  const { rows } = await client.query("SELECT id, data FROM shop_photos");
  const map = new Map();
  for (const row of rows) {
    const match = String(row.data || "").match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/);
    if (!match) continue;
    const bytes = Buffer.from(match[2], "base64");
    if (!bytes.length) continue;
    const id = createHash("sha256").update(bytes).digest("hex");
    await client.query(
      "INSERT INTO ikan_photos(id, mime, data) VALUES($1,$2,$3) ON CONFLICT(id) DO NOTHING",
      [id, match[1], bytes],
    );
    map.set(row.id, "/api/photos/" + id);
  }
  return map;
}

export async function ensureSyncTables(client) {
  await client.query(
    `CREATE TABLE IF NOT EXISTS ikan_state_backup_20261004 (
      id integer PRIMARY KEY,
      payload jsonb NOT NULL,
      revision integer NOT NULL,
      backed_up_at timestamptz NOT NULL DEFAULT now()
    )`,
  );
  await client.query(
    `CREATE TABLE IF NOT EXISTS ikan_sync_log (
      id bigserial PRIMARY KEY,
      at timestamptz NOT NULL DEFAULT now(),
      summary jsonb NOT NULL,
      overwritten jsonb NOT NULL DEFAULT '[]'::jsonb
    )`,
  );
  await client.query(
    `CREATE TABLE IF NOT EXISTS ikan_sync_meta (
      id integer PRIMARY KEY CHECK (id = 1),
      last_at timestamptz,
      last_shop_saved_at timestamptz,
      last_summary jsonb
    )`,
  );
  await client.query(
    `CREATE TABLE IF NOT EXISTS ikan_backups (
      id bigserial PRIMARY KEY,
      backup_date date NOT NULL,
      kind text NOT NULL,
      filename text NOT NULL,
      body bytea NOT NULL,
      saved_at timestamptz NOT NULL DEFAULT now()
    )`,
  );
  await client.query(
    `INSERT INTO ikan_state_backup_20261004 (id, payload, revision)
     SELECT id, payload, revision FROM ikan_state
     ON CONFLICT (id) DO NOTHING`,
  );
}

export async function runSync(client, { dry = false } = {}) {
  await client.query("BEGIN");
  try {
    const locked = await client.query("SELECT pg_try_advisory_xact_lock(864201) AS ok");
    if (!locked.rows[0]?.ok) {
      await client.query("ROLLBACK");
      return { skipped: true, reason: "sinkron lain sedang berjalan" };
    }
    await ensureSyncTables(client);
    const shopRow = await client.query("SELECT payload, updated_at FROM shop_state WHERE id=$1", [SHOP_ID]);
    if (!shopRow.rows[0]) throw new Error("shop_state tidak ditemukan.");
    const ikanRow = await client.query("SELECT payload, revision FROM ikan_state WHERE id=1 FOR UPDATE");
    const revisions = await client.query(
      "SELECT payload, saved_at FROM shop_state_revisions WHERE shop_id=$1 ORDER BY saved_at ASC",
      [SHOP_ID],
    );
    const shop = parsePayload(shopRow.rows[0].payload);
    const ikan = parsePayload(ikanRow.rows[0].payload);
    const photoMap = dry ? new Map() : await photoMapFor(client);
    if (dry) {
      const existing = await client.query("SELECT id FROM shop_photos");
      for (const row of existing.rows) photoMap.set(row.id, "photo:" + row.id);
    }
    const now = new Date().toISOString();
    const merged = mergeShops(ikan, shop, {
      revisionTimes: changeIndex(revisions.rows),
      seenIds: everSeen(revisions.rows),
      photoMap,
      now,
    });
    const newestRevision = revisions.rows.at(-1)?.saved_at;
    const markerMs = Math.max(
      new Date(shopRow.rows[0].updated_at || 0).getTime(),
      newestRevision ? new Date(newestRevision).getTime() : 0,
    );
    const marker = new Date(markerMs || Date.now()).toISOString();
    const revision = (Number(ikanRow.rows[0].revision) || 0) + 1;
    const stockMoved = (merged.summary.stock_grams?.before || 0) !== (merged.summary.stock_grams?.after || 0);
    const changed =
      stockMoved ||
      Object.values(merged.summary).some((row) => row && ((row.added || 0) + (row.updated || 0) + (row.hidden || 0)) > 0);
    if (!dry && changed) {
      await client.query("UPDATE ikan_state SET payload=$1::jsonb, revision=$2 WHERE id=1", [
        JSON.stringify(merged.shop),
        revision,
      ]);
      await client.query("INSERT INTO ikan_sync_log(summary, overwritten) VALUES($1::jsonb,$2::jsonb)", [
        JSON.stringify(merged.summary),
        JSON.stringify(merged.overwritten),
      ]);
      await client.query(
        `INSERT INTO ikan_sync_meta(id, last_at, last_shop_saved_at, last_summary)
         VALUES(1, now(), $1, $2::jsonb)
         ON CONFLICT(id) DO UPDATE
         SET last_at=now(), last_shop_saved_at=$1, last_summary=$2::jsonb`,
        [marker, JSON.stringify(merged.summary)],
      );
      await client.query("COMMIT");
    } else if (!dry) {
      await client.query(
        `INSERT INTO ikan_sync_meta(id, last_at, last_shop_saved_at, last_summary)
         VALUES(1, now(), $1, $2::jsonb)
         ON CONFLICT(id) DO UPDATE
         SET last_at=now(), last_shop_saved_at=$1, last_summary=$2::jsonb`,
        [marker, JSON.stringify(merged.summary)],
      );
      await client.query("COMMIT");
    } else {
      await client.query("ROLLBACK");
    }
    return { ok: true, dry, revision, summary: merged.summary };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  }
}

export async function syncIfDue(client) {
  await ensureSyncTables(client);
  const meta = await client.query("SELECT last_at, last_shop_saved_at FROM ikan_sync_meta WHERE id=1");
  const shop = await client.query("SELECT updated_at FROM shop_state WHERE id=$1", [SHOP_ID]);
  const rev = await client.query("SELECT max(saved_at) AS saved_at FROM shop_state_revisions WHERE shop_id=$1", [SHOP_ID]);
  const last = meta.rows[0];
  const shopAt = shop.rows[0]?.updated_at ? new Date(shop.rows[0].updated_at).getTime() : 0;
  const revAt = rev.rows[0]?.saved_at ? new Date(rev.rows[0].saved_at).getTime() : 0;
  const marker = Math.max(shopAt, revAt);
  const age = last?.last_at ? Date.now() - new Date(last.last_at).getTime() : Infinity;
  const seen = last?.last_shop_saved_at ? new Date(last.last_shop_saved_at).getTime() : 0;
  if (age < 5 * 60 * 1000 && !(marker > seen)) return { skipped: true };
  return runSync(client);
}
