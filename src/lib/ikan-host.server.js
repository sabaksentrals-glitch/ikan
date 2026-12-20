// @ts-nocheck
import { createHash, randomBytes } from "node:crypto";
import { getNeonPool } from "./db.ts";
import {
  authenticate,
  cookieToken,
  hashPassword,
  newSession,
  publicUser,
  tokenHash,
} from "../neonapp/auth.js";
import {
  HASH_MIGRATION_ENABLED,
  assertAction,
  assertConfirm,
  clearFails,
  clientIp,
  normalizeQuick,
  peekLimit,
  publicAccount,
  rateKey,
  recordFail,
  shopUnchanged,
  verifyPassword as verifySecret,
  verifyPinValue,
} from "./ikan-guard.server.js";
import { readDataImage, toWebp } from "./ikan-image.server.js";
import { persistPhotos } from "../neonapp/photos.js";
import { addBatch, addPond, setProductActive, upsertProduct } from "../neonapp/shared/shop.js";
import { checkoutSale, deleteSale, emptyShop, resetSales, updateSale } from "../neonapp/shared/transactions.js";
import { syncIfDue, verifyPin, hashPin } from "./ikan-sync.server.js";
import { maybeDailyBackup } from "./ikan-backup.server.js";
import {
  recordLoss,
  updateLoss,
  deleteLoss,
  updateBatch,
  deleteBatch,
  renamePond,
  deletePond,
  movePond,
  setPondProductStock,
  restoreTrash,
  dropTrash,
  settleSaleDebt,
  transferPondStock,
} from "./ikanin/engine.ts";
import {
  accountSchema,
  batchSchema,
  checkoutSchema,
  editSchema,
  loginSchema,
  parse,
  pondSchema,
  productSchema,
} from "../neonapp/shared/validation.js";

function wrap(client) {
  return {
    query: async (sql, params) => {
      const result = await client.query(sql, params);
      return { rows: result.rows };
    },
  };
}

async function locked(fn) {
  const pool = await getNeonPool();
  const client = await pool.connect();
  const tx = wrap(client);
  try {
    await client.query("BEGIN");
    const { rows } = await tx.query("SELECT payload, revision FROM ikan_state WHERE id=1 FOR UPDATE");
    const row = rows[0];
    const shop = typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload;
    const result = await fn(tx, shop, Number(row.revision) || 0);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

function asShop(value) {
  return value && typeof value === "object" ? value : {};
}

function photoRef(value, photos) {
  const raw = String(value || "");
  if (!raw) return "";
  if (raw.startsWith("/api/photos/")) return raw;
  if (raw.startsWith("photo:")) return photos.get(raw.slice(6)) || "";
  if (raw.startsWith("data:image/")) return raw;
  return "";
}

async function savePhoto(tx, value) {
  const raw = String(value || "");
  if (!raw) return "";
  if (!raw.startsWith("data:")) return "";
  const bytes = await toWebp(readDataImage(raw));
  const id = createHash("sha256").update(bytes).digest("hex");
  await tx.query("INSERT INTO ikan_photos(id,mime,data) VALUES($1,$2,$3) ON CONFLICT(id) DO NOTHING", [
    id,
    "image/webp",
    bytes,
  ]);
  return "/api/photos/" + id;
}

async function migrateLegacy(tx) {
  const { rows: stateRows } = await tx.query("SELECT payload FROM shop_state WHERE id=$1", ["sidiq"]);
  if (!stateRows[0]) return emptyShop();
  const legacy = asShop(
    typeof stateRows[0].payload === "string" ? JSON.parse(stateRows[0].payload) : stateRows[0].payload,
  );
  const { rows: photoRows } = await tx.query("SELECT id, data FROM shop_photos");
  const linked = new Map();
  for (const row of photoRows) {
    const ref = await savePhoto(tx, row.data);
    if (ref) linked.set(row.id, ref);
  }
  const products = (legacy.products || []).map((product) => ({
    ...product,
    photo: photoRef(product.photo, linked),
    active: product.active !== false,
    low_stock_grams: Number(product.low_stock_grams) || 0,
    average_grams_each: Number(product.average_grams_each) || 1000,
    price_per_kg_rp: Number(product.price_per_kg_rp) || 0,
  }));
  const ponds = (legacy.ponds || []).map((pond) => ({
    ...pond,
    active: pond.active !== false,
    kind: pond.kind || "biofloc",
  }));
  const batches = [];
  for (const batch of legacy.batches || []) {
    const photos = [];
    for (const photo of batch.photos || []) {
      const ref = photoRef(photo, linked);
      const saved = ref.startsWith("data:") ? await savePhoto(tx, ref) : ref;
      if (saved) photos.push(saved);
    }
    batches.push({ ...batch, photos, pond_id: batch.pond_id || ponds[0]?.id || "pond-1" });
  }
  const gaps = new Map(
    batches.map((batch) => [batch.id, Math.max(0, Number(batch.initial_grams) - Number(batch.remaining_grams))]),
  );
  function reconstructAllocations(item) {
    let left = Number(item.grams) || 0;
    const pool = batches
      .filter((batch) => batch.product_id === item.product_id && (!item.pond_id || batch.pond_id === item.pond_id))
      .sort((a, b) => String(a.received_on).localeCompare(String(b.received_on)));
    const allocations = [];
    for (const batch of pool) {
      const gap = gaps.get(batch.id) || 0;
      const take = Math.min(left, gap);
      if (!take) continue;
      allocations.push({
        batch_id: batch.id,
        grams: take,
        cost_per_kg_rp: Number(batch.cost_per_kg_rp) || 0,
      });
      gaps.set(batch.id, gap - take);
      left -= take;
      if (!left) break;
    }
    return allocations;
  }
  const sales = [];
  for (const sale of legacy.sales || []) {
    const photos = [];
    for (const photo of sale.photos || []) {
      const ref = photoRef(photo, linked);
      const saved = ref.startsWith("data:") ? await savePhoto(tx, ref) : ref;
      if (saved) photos.push(saved);
    }
    sales.push({
      ...sale,
      photos,
      revision: sale.revision || 1,
      items: (sale.items || []).map((item, index) => ({
        ...item,
        line_id: item.line_id || `${sale.id}-${index}`,
        pond_id: item.pond_id || ponds[0]?.id || "pond-1",
        allocations: item.allocations?.length ? item.allocations : reconstructAllocations(item),
      })),
    });
  }
  const users = legacy.users || [];
  const { rows: existingUsers } = await tx.query("SELECT COUNT(*)::int AS count FROM ikan_users");
  if (!existingUsers[0]?.count) {
    for (const user of users) {
      const username = String(user.username || "").trim().toLowerCase();
      const password = String(user.password || "");
      if (!/^[a-z0-9._-]{3,40}$/.test(username) || password.length < 6) continue;
      const role = user.role === "admin" ? "admin" : "cashier";
      await tx.query(
        "INSERT INTO ikan_users(username,display_name,role,password_hash) VALUES($1,$2,$3,$4) ON CONFLICT(username) DO NOTHING",
        [username, String(user.displayName || user.username).slice(0, 80), role, await hashPassword(password)],
      );
    }
  }
  return {
    version: 2,
    products,
    ponds,
    batches,
    sales,
  };
}

let ready;
async function ensureReady() {
  ready ??= (async () => {
    const pool = await getNeonPool();
    const client = await pool.connect();
    const tx = wrap(client);
    try {
      await client.query("BEGIN");
      await client.query(
        `CREATE TABLE IF NOT EXISTS ikan_state (
          id integer PRIMARY KEY CHECK (id = 1),
          payload jsonb NOT NULL,
          revision integer NOT NULL DEFAULT 0
        )`,
      );
      await client.query(
        `CREATE TABLE IF NOT EXISTS ikan_users (
          username text PRIMARY KEY,
          display_name text NOT NULL,
          role text NOT NULL CHECK (role IN ('admin','cashier','staff')),
          password_hash text NOT NULL
        )`,
      );
      await client.query("ALTER TABLE ikan_users DROP CONSTRAINT IF EXISTS ikan_users_role_check");
      await client.query(
        "ALTER TABLE ikan_users ADD CONSTRAINT ikan_users_role_check CHECK (role IN ('admin','cashier','staff'))",
      );
      await client.query(
        `CREATE TABLE IF NOT EXISTS ikan_sessions (
          token_hash text PRIMARY KEY,
          username text NOT NULL REFERENCES ikan_users(username) ON DELETE CASCADE,
          csrf text NOT NULL,
          expires_at bigint NOT NULL
        )`,
      );
      await client.query(
        `CREATE TABLE IF NOT EXISTS ikan_login_limits (
          key text PRIMARY KEY,
          attempts integer NOT NULL,
          until_ms bigint NOT NULL
        )`,
      );
      await client.query(
        `CREATE TABLE IF NOT EXISTS ikan_commands (
          key text PRIMARY KEY,
          username text NOT NULL,
          fingerprint text NOT NULL,
          sale_id text
        )`,
      );
      await client.query(
        `CREATE TABLE IF NOT EXISTS ikan_photos (
          id text PRIMARY KEY,
          mime text NOT NULL,
          data bytea NOT NULL
        )`,
      );
      await tx.query("INSERT INTO ikan_state(id,payload,revision) VALUES(1,$1::jsonb,0) ON CONFLICT(id) DO NOTHING", [
        JSON.stringify(emptyShop()),
      ]);
      const { rows } = await tx.query("SELECT payload, revision FROM ikan_state WHERE id=1 FOR UPDATE");
      const current = typeof rows[0].payload === "string" ? JSON.parse(rows[0].payload) : rows[0].payload;
      const revision = Number(rows[0].revision) || 0;
      if (revision === 0 && !(current.products || []).length) {
        const migrated = await migrateLegacy(tx);
        if ((migrated.products || []).length || (migrated.sales || []).length) {
          await tx.query("UPDATE ikan_state SET payload=$1::jsonb, revision=1 WHERE id=1", [JSON.stringify(migrated)]);
        }
      }
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      ready = null;
      throw error;
    } finally {
      client.release();
    }
  })();
  return ready;
}

ensureReady().catch(() => {});

function visible(list) {
  return (list || []).filter((row) => !row?.deleted_at);
}

async function view(tx, shop, revision, user) {
  const rows =
    user?.role === "admin"
      ? (await tx.query("SELECT username, display_name, role FROM ikan_users ORDER BY username")).rows
      : [];
  const clean = JSON.parse(JSON.stringify(shop));
  delete clean.users;
  delete clean.delete_pin;
  delete clean.delete_pin_hash;
  clean.delete_pin_set = Boolean(shop.delete_pin_hash);
  for (const key of ["products", "ponds", "sales", "batches", "losses", "stock_logs", "officers", "customers", "deposits", "expenses", "loss_reasons"]) {
    const hidden = (clean[key] || []).filter((row) => row?.deleted_at);
    clean[key] = visible(clean[key]);
    clean.archive = [...(clean.archive || []), ...hidden.map((row) => ({ list: key, ...row }))];
  }
  if (user?.role === "cashier") {
    clean.batches = (clean.batches || []).map(({ cost_per_kg_rp, ...batch }) => batch);
    clean.sales = (clean.sales || []).map((sale) => ({
      ...sale,
      items: (sale.items || []).map(({ cost_rp, allocations, ...item }) => item),
    }));
    delete clean.archive;
    delete clean.trash;
  }
  let backups = [];
  if (user?.role === "admin") {
    const listed = await tx.query(
      "SELECT id, backup_date::text AS backup_date, kind, filename, saved_at::text AS saved_at FROM ikan_backups ORDER BY id DESC LIMIT 30",
    );
    backups = listed.rows;
  }
  const meta = await tx.query("SELECT last_at, last_summary FROM ikan_sync_meta WHERE id=1");
  if (meta.rows[0]?.last_at) {
    clean.sync_status = {
      ...(clean.sync_status || {}),
      at: new Date(meta.rows[0].last_at).toISOString(),
      summary: meta.rows[0].last_summary || clean.sync_status?.summary,
      active: clean.sync_status?.active !== false,
    };
  }
  return { shop: { ...clean, ...(user?.role === "admin" ? { users: rows.map(publicAccount) } : {}), backups }, revision, session: user ? publicUser(user) : null };
}

const LISTS = ["products", "ponds", "sales", "batches", "losses", "stock_logs", "officers", "customers", "deposits", "expenses", "loss_reasons", "trash", "cash_deposits"];

function stampChanges(prev, next) {
  const now = new Date().toISOString();
  for (const key of LISTS) {
    const before = new Map((prev[key] || []).map((row) => [row.id, JSON.stringify({ ...row, app_updated_at: undefined })]));
    for (const row of next[key] || []) {
      const old = before.get(row.id);
      const current = JSON.stringify({ ...row, app_updated_at: undefined });
      if (old !== current) {
        row.app_updated_at = now;
        row.updated_at = now;
        if (!row.shop_hash) row.origin = "ikan";
      }
    }
  }
  return next;
}

async function backupSecrets(tx, shop) {
  await tx.query(
    `CREATE TABLE IF NOT EXISTS ikan_secret_backup (
      id bigserial PRIMARY KEY,
      saved_at timestamptz NOT NULL DEFAULT now(),
      users jsonb NOT NULL,
      pin_hash text
    )`,
  );
  const { rows } = await tx.query("SELECT username, role, password_hash FROM ikan_users ORDER BY username");
  await tx.query("INSERT INTO ikan_secret_backup(users, pin_hash) VALUES($1::jsonb,$2)", [
    JSON.stringify(rows),
    shop?.delete_pin_hash || null,
  ]);
}

async function requirePin(tx, shop, pin, user, ip) {
  const key = rateKey("pin", user?.username, ip);
  const gate = peekLimit(key);
  if (gate.blocked) {
    const error = new Error("too_many_attempts");
    error.status = 429;
    error.body = { error: "too_many_attempts", retryAfter: gate.retryAfter };
    throw error;
  }
  const checked = await verifyPinValue(pin, shop.delete_pin_hash);
  if (!checked.ok) {
    recordFail(key);
    throw new Error("PIN salah.");
  }
  clearFails(key);
  if (checked.legacy && HASH_MIGRATION_ENABLED) {
    await backupSecrets(tx, shop);
    shop.delete_pin_hash = hashPin(pin);
    delete shop.delete_pin;
  }
}

let kicking = null;
async function kickSync({ delay = 0 } = {}) {
  if (kicking) return kicking;
  kicking = (async () => {
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    const pool = await getNeonPool();
    const client = await pool.connect();
    try {
      const synced = await syncIfDue(client);
      await maybeDailyBackup(client);
      return synced;
    } catch (error) {
      return { error: error.message };
    } finally {
      client.release();
      kicking = null;
    }
  })();
  return kicking;
}
setInterval(() => {
  kickSync().catch(() => {});
}, 5 * 60 * 1000).unref?.();

let usersKnown = false;

function timing(parts) {
  return parts.map(([name, ms]) => `${name};dur=${Math.max(0, ms).toFixed(1)}`).join(", ");
}

async function sessionNeedsSetup(pool) {
  if (usersKnown) return false;
  const { rows } = await pool.query("SELECT EXISTS(SELECT 1 FROM ikan_users) AS ok");
  const needs = rows[0]?.ok !== true;
  if (!needs) usersKnown = true;
  return needs;
}

async function readSession(request) {
  const started = performance.now();
  const cookieStarted = performance.now();
  const token = cookieToken(webReq(request, {}));
  const cookieMs = performance.now() - cookieStarted;
  const pool = await getNeonPool();
  if (!token) {
    const needsSetup = await sessionNeedsSetup(pool);
    return json(
      { session: null, csrf: "", needsSetup },
      200,
      { "server-timing": timing([["cookie", cookieMs], ["session", 0], ["user", 0], ["total", performance.now() - started]]) },
    );
  }
  const queryStarted = performance.now();
  const { rows } = await pool.query(
    `SELECT s.csrf, s.expires_at, u.username, u.display_name, u.role
     FROM ikan_sessions s
     JOIN ikan_users u USING (username)
     WHERE s.token_hash=$1 AND s.expires_at > (EXTRACT(EPOCH FROM now()) * 1000)`,
    [tokenHash(token)],
  );
  const sessionMs = performance.now() - queryStarted;
  const header = timing([["cookie", cookieMs], ["session", sessionMs], ["user", 0], ["total", performance.now() - started]]);
  const row = rows[0];
  if (!row) return json({ session: null, csrf: "", needsSetup: false }, 200, { "server-timing": header });
  return json(
    { session: publicUser(row), csrf: row.csrf || "", needsSetup: false },
    200,
    { "server-timing": header },
  );
}

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });
}

function sessionCookie(token, secure) {
  const parts = [
    `ikan_session=${encodeURIComponent(token || "")}`,
    "HttpOnly",
    "Path=/",
    "SameSite=Lax",
    token ? "Max-Age=604800" : "Max-Age=0",
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

function webReq(request, body) {
  return {
    method: request.method,
    body: body || {},
    headers: {
      cookie: request.headers.get("cookie") || "",
      "x-csrf-token": request.headers.get("x-csrf-token") || "",
    },
  };
}

export async function ikanApi(request) {
  try {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    const headReq = webReq(request, {});
    const hasCookie = Boolean(cookieToken(headReq));
    if (method !== "GET" && method !== "POST") {
      return json({ error: "Metode tidak didukung." }, 405);
    }
    if (path === "/api/session" && method === "GET" && !hasCookie) {
      return readSession(request);
    }
    if (/^\/api\/actions\/[a-z0-9-]+$/.test(path) && method !== "POST") {
      return json({ error: "Metode tidak didukung." }, 405, { allow: "POST" });
    }
    if ((path === "/api/login" || path === "/api/logout") && method !== "POST") {
      return json({ error: "Metode tidak didukung." }, 405, { allow: "POST" });
    }
    if ((path === "/api/session" || path === "/api/shop" || path === "/api/kasir-log") && method !== "GET") {
      return json({ error: "Metode tidak didukung." }, 405, { allow: "GET" });
    }
    if (path === "/api/session" && method === "GET") return readSession(request);
    if ((path.startsWith("/api/photos/") || path.startsWith("/api/backups/")) && method !== "GET") {
      return json({ error: "Metode tidak didukung." }, 405, { allow: "GET" });
    }
    if (
      !hasCookie &&
      method === "GET" &&
      (path === "/api/shop" || path === "/api/kasir-log" || path.startsWith("/api/photos/") || path.startsWith("/api/backups/"))
    ) {
      return json({ error: "unauthorized" }, 401);
    }
    const known =
      path === "/api/session" ||
      path === "/api/login" ||
      path === "/api/logout" ||
      path === "/api/shop" ||
      path === "/api/kasir-log" ||
      /^\/api\/actions\/[a-z0-9-]+$/.test(path) ||
      /^\/api\/photos\/[a-f0-9]{64}$/.test(path) ||
      /^\/api\/backups\/\d+$/.test(path);
    if (!known) return json({ error: "Alamat API tidak ditemukan." }, 404);
    if (path === "/api/session" && request.method === "GET") return readSession(request);
    const authFast = (path === "/api/login" || path === "/api/logout") && request.method === "POST";
    if (!authFast) await ensureReady();
    if (path !== "/api/session" && !authFast) kickSync({ delay: 400 }).catch(() => {});
    const secure = url.protocol === "https:";
    const body =
      request.method === "GET" || request.method === "HEAD" ? {} : await request.json().catch(() => ({}));
    const req = webReq(request, body);

    if (request.method !== "GET" && request.method !== "HEAD") {
      if (request.headers.get("x-ikan-request") !== "1") {
        return json({ error: "Permintaan formulir tidak valid." }, 403);
      }
    }

    if (path === "/api/login" && request.method === "POST") {
      const started = performance.now();
      const marks = [];
      const input = parse(loginSchema, body);
      const limitKey = rateKey("login", input.username, clientIp(request));
      const limitStarted = performance.now();
      const gate = peekLimit(limitKey);
      marks.push(["limit", performance.now() - limitStarted]);
      const header = () => ({ "server-timing": timing([...marks, ["total", performance.now() - started]]) });
      if (gate.blocked) {
        return json({ error: "too_many_attempts", retryAfter: gate.retryAfter }, 429, {
          "retry-after": String(gate.retryAfter),
          ...header(),
        });
      }
      const pool = await getNeonPool();
      const userStarted = performance.now();
      const found = await pool.query(
        "SELECT username, display_name, role, password_hash FROM ikan_users WHERE username=$1",
        [input.username],
      );
      marks.push(["user", performance.now() - userStarted]);
      const user = found.rows[0];
      const scryptStarted = performance.now();
      const checked = await verifySecret(input.password, user?.password_hash);
      marks.push(["scrypt", performance.now() - scryptStarted]);
      if (!checked.ok || !user) {
        marks.push(["session", 0]);
        recordFail(limitKey);
        return json({ error: "Username atau kata sandi salah." }, 401, header());
      }
      clearFails(limitKey);
      const tx = wrap(pool);
      if (checked.legacy && HASH_MIGRATION_ENABLED) {
        const current = await pool.query("SELECT payload FROM ikan_state WHERE id=1");
        const raw = current.rows[0]?.payload;
        const shop = raw ? (typeof raw === "string" ? JSON.parse(raw) : raw) : emptyShop();
        await backupSecrets(tx, shop);
        await pool.query("UPDATE ikan_users SET password_hash=$1 WHERE username=$2", [
          await hashPassword(input.password),
          user.username,
        ]);
      }
      pool.query("DELETE FROM ikan_sessions WHERE expires_at < $1", [Date.now()]).catch(() => {});
      const token = randomBytes(32).toString("hex");
      const csrf = randomBytes(32).toString("hex");
      const sessionStarted = performance.now();
      await pool.query(
        "INSERT INTO ikan_sessions(token_hash,username,csrf,expires_at) VALUES($1,$2,$3,$4)",
        [tokenHash(token), user.username, csrf, Date.now() + 7 * 86400000],
      );
      marks.push(["session", performance.now() - sessionStarted]);
      const state = await pool.query("SELECT payload, revision FROM ikan_state WHERE id=1");
      const row = state.rows[0];
      const shop = row ? (typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload) : emptyShop();
      const result = await view(tx, shop, Number(row?.revision) || 0, user);
      return json({ ...result, csrf }, 200, { "set-cookie": sessionCookie(token, secure), ...header() });
    }

    if (path === "/api/logout" && request.method === "POST") {
      const started = performance.now();
      const marks = [];
      const header = () => ({ "server-timing": timing([...marks, ["total", performance.now() - started]]) });
      const pool = await getNeonPool();
      const token = cookieToken(req);
      if (!token) {
        marks.push(["session", 0], ["delete", 0]);
        return json({ error: "Sesi berakhir. Silakan masuk kembali." }, 401, header());
      }
      const sessionStarted = performance.now();
      const found = await pool.query(
        `SELECT s.csrf FROM ikan_sessions s WHERE s.token_hash=$1 AND s.expires_at > (EXTRACT(EPOCH FROM now()) * 1000)`,
        [tokenHash(token)],
      );
      marks.push(["session", performance.now() - sessionStarted]);
      const row = found.rows[0];
      if (!row) {
        marks.push(["delete", 0]);
        return json({ error: "Sesi berakhir. Silakan masuk kembali." }, 401, header());
      }
      if (req.headers["x-csrf-token"] !== row.csrf) {
        marks.push(["delete", 0]);
        return json({ error: "Sesi formulir tidak valid. Muat ulang halaman." }, 403, header());
      }
      const deleteStarted = performance.now();
      await pool.query("DELETE FROM ikan_sessions WHERE token_hash=$1", [tokenHash(token)]);
      marks.push(["delete", performance.now() - deleteStarted]);
      return json({ ok: true }, 200, { "set-cookie": sessionCookie("", secure), ...header() });
    }

    if (path === "/api/shop" && request.method === "GET") {
      if (!cookieToken(req)) return json({ error: "unauthorized" }, 401);
      const pool = await getNeonPool();
      const stamp = await pool.query("SELECT revision FROM ikan_state WHERE id=1");
      const revision = Number(stamp.rows[0]?.revision) || 0;
      const etag = shopUnchanged(revision, request.headers.get("if-none-match"), url.searchParams.get("since"));
      if (etag) {
        return new Response(null, { status: 304, headers: { etag, "cache-control": "no-store" } });
      }
      const result = await locked(async (tx, shop, rev) => view(tx, shop, rev, await authenticate(tx, req)));
      return json(result, 200, { etag: `W/"${result.revision}"` });
    }

    if (path === "/api/kasir-log" && request.method === "GET") {
      if (!cookieToken(req)) return json({ error: "unauthorized" }, 401);
      const limit = Math.min(50, Math.max(1, Number(url.searchParams.get("limit")) || 50));
      const result = await locked(async (tx, shop) => {
        const user = await authenticate(tx, req);
        if (user.role !== "admin") {
          const error = new Error("forbidden");
          error.status = 403;
          error.body = { error: "forbidden" };
          throw error;
        }
        const logs = (shop.kasir_logs || []).slice(-limit);
        return { logs };
      });
      return json(result);
    }

    const backupMatch = path.match(/^\/api\/backups\/(\d+)$/);
    if (backupMatch && request.method === "GET") {
      if (!cookieToken(req)) return json({ error: "unauthorized" }, 401);
      const pool = await getNeonPool();
      const client = await pool.connect();
      try {
        const tx = wrap(client);
        const user = await authenticate(tx, req);
        if (user.role !== "admin") return json({ error: "forbidden" }, 403);
        const { rows } = await tx.query("SELECT filename, kind, body FROM ikan_backups WHERE id=$1", [backupMatch[1]]);
        if (!rows[0]) return json({ error: "Alamat API tidak ditemukan." }, 404);
        const type =
          rows[0].kind === "pdf"
            ? "application/pdf"
            : rows[0].kind === "json"
              ? "application/json"
              : "application/vnd.ms-excel";
        return new Response(rows[0].body, {
          headers: {
            "content-type": type,
            "content-disposition": `attachment; filename="${String(rows[0].filename).replaceAll('"', "")}"`,
          },
        });
      } finally {
        client.release();
      }
    }

    const photoMatch = path.match(/^\/api\/photos\/([a-f0-9]{64})$/);
    if (photoMatch && request.method === "GET") {
      if (!cookieToken(req)) return json({ error: "unauthorized" }, 401);
      const pool = await getNeonPool();
      const client = await pool.connect();
      try {
        const tx = wrap(client);
        await authenticate(tx, req);
        const { rows } = await tx.query("SELECT mime,data FROM ikan_photos WHERE id=$1", [photoMatch[1]]);
        if (!rows[0]) return json({ error: "Alamat API tidak ditemukan." }, 404);
        const bytes = rows[0].data;
        return new Response(bytes, {
          headers: { "content-type": rows[0].mime, "cache-control": "private, max-age=86400" },
        });
      } finally {
        client.release();
      }
    }

    const actionMatch = path.match(/^\/api\/actions\/([a-z-]+)$/);
    if (actionMatch && request.method === "POST") {
      const action = actionMatch[1];
      const result = await locked(async (tx, shop, revision) => {
        if (!body || typeof body !== "object") throw new Error("Data formulir kosong.");
        const user = await authenticate(tx, req, { admin: false });
        assertAction(action, user.role);
        assertConfirm(action, body.payload || {});
        if (shop.kasir_open === false && user.role !== "admin") {
          const error = new Error("forbidden");
          error.status = 403;
          error.body = { error: "forbidden" };
          throw error;
        }
        const { payload = {}, expectedRevision, saleRevision, commandKey } = body;
        if (typeof commandKey !== "string" || !/^[a-zA-Z0-9-]{10,100}$/.test(commandKey)) {
          throw new Error("Kunci permintaan tidak valid. Muat ulang halaman.");
        }
        const fingerprint = createHash("sha256")
          .update(action + JSON.stringify(payload))
          .digest("hex");
        const { rows: previousRows } = await tx.query("SELECT * FROM ikan_commands WHERE key=$1", [commandKey]);
        const previousCommand = previousRows[0];
        if (previousCommand) {
          if (previousCommand.username !== user.username || previousCommand.fingerprint !== fingerprint) {
            throw new Error("Kunci permintaan sudah dipakai untuk data berbeda.");
          }
          return { ...(await view(tx, shop, revision, user)), saleId: previousCommand.sale_id };
        }
        if (!["checkout", "edit-sale", "delete-sale"].includes(action) && expectedRevision !== revision) {
          throw Object.assign(new Error("Data toko berubah di perangkat lain. Muat ulang lalu coba lagi."), { status: 409 });
        }
        if (["edit-sale", "delete-sale"].includes(action)) {
          const sale = shop.sales.find((item) => item.id === payload.id);
          if (!sale || sale.revision !== saleRevision) {
            throw Object.assign(new Error("Transaksi sudah berubah atau dihapus. Muat ulang riwayat."), { status: 409 });
          }
        }
        let next = shop;
        let saleId;
        switch (action) {
          case "product":
            next = upsertProduct(shop, parse(productSchema, payload));
            break;
          case "toggle-product": {
            const product = shop.products.find((item) => item.id === payload.id);
            if (!product) throw new Error("Ikan tidak ditemukan.");
            next = setProductActive(shop, product.id, !product.active);
            break;
          }
          case "batch":
            next = addBatch(shop, parse(batchSchema, payload));
            break;
          case "pond":
            next = addPond(shop, parse(pondSchema, payload).name);
            break;
          case "checkout": {
            if (shop.kasir_open === false) throw new Error("Kasir dimatikan. Minta admin menghidupkan kasir.");
            const value = checkoutSale(shop, parse(checkoutSchema, payload), user.display_name);
            next = value.state;
            saleId = value.sale.id;
            break;
          }
          case "edit-sale": {
            const existing = shop.sales.find((item) => item.id === payload.id);
            const patch = parse(editSchema, payload.patch);
            const hadPhone = String(existing?.customer_phone || "").trim();
            const nextPhone = String(patch.customer_phone || "").trim();
            if (hadPhone && !/^[0-9+\-\s]{8,20}$/.test(nextPhone)) {
              throw new Error("Nomor WhatsApp tidak boleh dikosongkan.");
            }
            next = updateSale(shop, payload.id, { ...patch, customer_phone: nextPhone });
            break;
          }
          case "delete-sale":
            await requirePin(tx, shop, payload.pin, user, clientIp(request));
            next = deleteSale(shop, payload.id);
            break;
          case "settle-debt":
            next = settleSaleDebt(shop, payload.id, Boolean(payload.cleared), user.display_name);
            break;
          case "loss":
            next = recordLoss(shop, { ...payload, actor: payload.actor || user.display_name });
            break;
          case "loss-edit":
            next = updateLoss(shop, payload.id, { ...payload, actor: user.display_name });
            break;
          case "loss-delete":
            await requirePin(tx, shop, payload.pin, user, clientIp(request));
            next = deleteLoss(shop, payload.id, user.display_name);
            break;
          case "loss-reason":
            next = structuredClone(shop);
            next.loss_reasons = next.loss_reasons || [];
            if (payload.remove) next.loss_reasons = next.loss_reasons.filter((row) => row.id !== payload.id);
            else if (payload.id) {
              next.loss_reasons = next.loss_reasons.map((row) =>
                row.id === payload.id ? { ...row, label: String(payload.label || row.label).slice(0, 40) } : row,
              );
            } else {
              const label = String(payload.label || "").trim();
              if (label.length < 2) throw new Error("Nama alasan terlalu pendek.");
              next.loss_reasons.push({ id: "alasan-" + Date.now().toString(36), label, active: true });
            }
            break;
          case "officer":
            next = structuredClone(shop);
            next.officers = next.officers || [];
            if (payload.purge) {
              next.officers = next.officers.filter((row) => row.id !== payload.id);
            } else if (payload.remove) {
              next.officers = next.officers.map((row) => (row.id === payload.id ? { ...row, active: false } : row));
            } else if (payload.id && payload.name) {
              next.officers = next.officers.map((row) =>
                row.id === payload.id ? { ...row, name: String(payload.name).trim() } : row,
              );
            } else if (payload.id && typeof payload.active === "boolean") {
              next.officers = next.officers.map((row) => (row.id === payload.id ? { ...row, active: payload.active } : row));
            } else {
              const name = String(payload.name || "").trim();
              if (name.length < 2) throw new Error("Nama penanggung jawab terlalu pendek.");
              next.officers.push({ id: "off-" + Date.now().toString(36), name, active: true });
            }
            if (!next.officers.some((row) => row.active)) throw new Error("Minimal satu penanggung jawab aktif.");
            break;
          case "customer":
            next = structuredClone(shop);
            next.customers = next.customers || [];
            if (payload.remove) next.customers = next.customers.filter((row) => row.id !== payload.id);
            else if (payload.id) {
              next.customers = next.customers.map((row) =>
                row.id === payload.id
                  ? { ...row, name: payload.name, phone: payload.phone || "", note: payload.note || "", updated_at: new Date().toISOString() }
                  : row,
              );
            } else {
              const name = String(payload.name || "").trim();
              if (name.length < 2) throw new Error("Nama pelanggan terlalu pendek.");
              next.customers.unshift({
                id: "cust-" + Date.now().toString(36),
                name,
                phone: String(payload.phone || "").trim(),
                note: String(payload.note || "").trim(),
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
              });
            }
            break;
          case "expense":
            next = structuredClone(shop);
            next.expenses = next.expenses || [];
            if (payload.remove) {
              await requirePin(tx, shop, payload.pin, user, clientIp(request));
              next.expenses = next.expenses.filter((row) => row.id !== payload.id);
            } else if (payload.id) {
              next.expenses = next.expenses.map((row) =>
                row.id === payload.id
                  ? {
                      ...row,
                      title: String(payload.title || row.title).slice(0, 80),
                      amount_rp: Number(payload.amount_rp) || 0,
                      note: String(payload.note || ""),
                      pic_name: String(payload.pic_name || ""),
                      occurred_on: payload.occurred_on || row.occurred_on,
                    }
                  : row,
              );
            } else {
              next.expenses.unshift({
                id: "exp-" + Date.now().toString(36),
                title: String(payload.title || "Pengeluaran").slice(0, 80),
                amount_rp: Number(payload.amount_rp) || 0,
                note: String(payload.note || ""),
                pic_name: String(payload.pic_name || ""),
                actor: user.display_name,
                occurred_on: payload.occurred_on,
                created_at: new Date().toISOString(),
              });
            }
            break;
          case "deposit":
            next = structuredClone(shop);
            next.deposits = next.deposits || [];
            if (payload.remove) {
              await requirePin(tx, shop, payload.pin, user, clientIp(request));
              next.deposits = next.deposits.filter((row) => row.id !== payload.id);
            } else if (payload.id) {
              next.deposits = next.deposits.map((row) =>
                row.id === payload.id
                  ? {
                      ...row,
                      amount_rp: Number(payload.amount_rp) || 0,
                      pic_name: String(payload.pic_name || row.pic_name || ""),
                      note: String(payload.note ?? row.note ?? ""),
                      from: String(payload.from || row.from || ""),
                      to: String(payload.to || row.to || ""),
                      recorded_on: payload.recorded_on || row.recorded_on || "",
                    }
                  : row,
              );
            } else {
              const from = String(payload.from || "").slice(0, 10);
              const to = String(payload.to || "").slice(0, 10);
              if (!from || !to) throw new Error("Isi periode setoran gaji.");
              if (!String(payload.pic_name || "").trim()) throw new Error("Pilih penanggung jawab.");
              next.deposits.unshift({
                id: "dep-" + Date.now().toString(36),
                amount_rp: Number(payload.amount_rp) || 0,
                pic_name: String(payload.pic_name || "").trim(),
                note: String(payload.note || ""),
                actor: user.display_name,
                from,
                to,
                recorded_on: String(payload.recorded_on || "").slice(0, 10),
                created_at: new Date().toISOString(),
              });
            }
            break;
          case "cash-deposit":
            next = structuredClone(shop);
            next.cash_deposits = next.cash_deposits || [];
            if (payload.remove) {
              await requirePin(tx, shop, payload.pin, user, clientIp(request));
              next.cash_deposits = next.cash_deposits.filter((row) => row.id !== payload.id);
            } else if (payload.id) {
              next.cash_deposits = next.cash_deposits.map((row) =>
                row.id === payload.id
                  ? {
                      ...row,
                      amount_rp: Number(payload.amount_rp) || 0,
                      from_name: String(payload.from_name || ""),
                      to_name: String(payload.to_name || ""),
                      note: String(payload.note || ""),
                      occurred_on: String(payload.occurred_on || row.occurred_on || "").slice(0, 10),
                    }
                  : row,
              );
            } else {
              next.cash_deposits.unshift({
                id: "kas-" + Date.now().toString(36),
                amount_rp: Number(payload.amount_rp) || 0,
                from_name: String(payload.from_name || "").trim(),
                to_name: String(payload.to_name || "").trim(),
                note: String(payload.note || ""),
                actor: user.display_name,
                occurred_on: String(payload.occurred_on || "").slice(0, 10),
                created_at: new Date().toISOString(),
                origin: "ikan",
              });
            }
            break;
          case "batch-edit":
            next = updateBatch(shop, payload.id, payload);
            break;
          case "batch-delete":
            await requirePin(tx, shop, payload.pin, user, clientIp(request));
            next = deleteBatch(shop, payload.id);
            break;
          case "pond-rename": {
            next = structuredClone(shop);
            const source = (next.ponds || []).find((row) => row.id === payload.id);
            if (!source || source.active === false) throw new Error("Kolam tidak ditemukan.");
            const key = String(source.name || "").trim().toLowerCase();
            const label = String(payload.name || "").trim();
            if (label.length < 2) throw new Error("Nama kolam terlalu pendek.");
            const clash = (next.ponds || []).some(
              (row) => row.active !== false && String(row.name || "").trim().toLowerCase() !== key && String(row.name || "").trim().toLowerCase() === label.toLowerCase(),
            );
            if (clash) throw new Error("Nama kolam sudah ada.");
            next.ponds = next.ponds.map((row) =>
              row.active !== false && String(row.name || "").trim().toLowerCase() === key ? { ...row, name: label } : row,
            );
            break;
          }
          case "pond-off": {
            next = structuredClone(shop);
            const source = (next.ponds || []).find((row) => row.id === payload.id);
            if (!source || source.active === false) throw new Error("Kolam tidak ditemukan.");
            const key = String(source.name || "").trim().toLowerCase();
            const rest = (next.ponds || []).filter(
              (row) => row.active !== false && String(row.name || "").trim().toLowerCase() !== key,
            );
            if (!rest.length) throw new Error("Minimal satu kolam harus tersisa.");
            next.ponds = next.ponds.map((row) =>
              String(row.name || "").trim().toLowerCase() === key ? { ...row, active: false } : row,
            );
            break;
          }
          case "pond-merge": {
            next = structuredClone(shop);
            const groups = new Map();
            for (const pond of next.ponds || []) {
              if (pond.active === false) continue;
              const key = String(pond.name || "").trim().toLowerCase();
              const list = groups.get(key) || [];
              list.push(pond);
              groups.set(key, list);
            }
            let merged = 0;
            for (const list of groups.values()) {
              if (list.length < 2) continue;
              const canonical = list[0];
              const extra = new Set(list.slice(1).map((pond) => pond.id));
              for (const batch of next.batches || []) {
                if (extra.has(batch.pond_id)) batch.pond_id = canonical.id;
              }
              for (const pond of list.slice(1)) pond.active = false;
              merged += 1;
            }
            if (!merged) throw new Error("Tidak ada kolam dengan nama yang sama.");
            break;
          }
          case "pond-move":
            next = movePond(shop, payload.id, payload.dir === -1 ? -1 : 1);
            break;
          case "pond-stock":
            next = setPondProductStock(shop, payload.product_id, payload.pond_id, Number(payload.grams));
            break;
          case "pond-transfer":
            next = transferPondStock(
              shop,
              payload.product_id,
              payload.from_pond_id,
              payload.to_pond_id,
              Math.round(Number(payload.grams) || 0),
            );
            break;
          case "trash-restore":
            next = restoreTrash(shop, payload.id);
            break;
          case "trash-drop":
            await requirePin(tx, shop, payload.pin, user, clientIp(request));
            next = dropTrash(shop, payload.id);
            break;
          case "set-pin":
            if (user.role !== "admin") throw new Error("Hanya admin.");
            if (!/^\d{4,8}$/.test(String(payload.pin || ""))) throw new Error("PIN harus 4–8 angka.");
            next = { ...shop, delete_pin_hash: hashPin(payload.pin) };
            delete next.delete_pin;
            break;
          case "set-kasir": {
            const open = payload.open !== false;
            const current = shop.kasir_open !== false;
            if (current === open) {
              const error = new Error("conflict");
              error.status = 409;
              error.body = { error: "conflict" };
              throw error;
            }
            const logs = [
              ...(shop.kasir_logs || []),
              {
                id: "k" + Date.now().toString(36),
                at: new Date().toISOString(),
                by: user.username,
                from: current,
                to: open,
                reason: String(payload.reason || "").slice(0, 200),
              },
            ];
            next = { ...shop, kasir_open: open, kasir_logs: logs.slice(-200) };
            break;
          }
          case "set-header": {
            if (user.role !== "admin") throw new Error("Hanya admin.");
            const image = String(payload.image || "");
            if (image && !/^data:image\/(png|jpeg|webp);base64,/.test(image)) throw new Error("Gambar harus PNG, JPG, atau WebP.");
            if (image.length > 900000) throw new Error("Gambar terlalu besar. Pilih foto yang lebih kecil.");
            next = { ...shop, header_image: image };
            break;
          }
          case "set-quick": {
            next = { ...shop, quick_nav: normalizeQuick(payload.keys) };
            break;
          }
          case "set-prices":
            next = structuredClone(shop);
            next.price_breaks = (payload.breaks || []).map(Number).filter((n) => n > 0);
            if (payload.product_id) {
              next.products = next.products.map((row) =>
                row.id === payload.product_id ? { ...row, price_tiers: payload.tiers || [], price_per_kg_rp: Number(payload.price_per_kg_rp) || row.price_per_kg_rp } : row,
              );
            }
            if (payload.fee_rate) next.pj_fee_rate_rp = Number(payload.fee_rate) || 0;
            break;
          case "fee-paid": {
            next = structuredClone(shop);
            const at = new Date().toISOString();
            next.fee_marks = { ...(next.fee_marks || {}), [payload.key]: { paid: payload.paid !== false, at, by: user.display_name } };
            const name = String(payload.key || "").split("|").pop();
            if (name) {
              next.pj_fee_paid = {
                ...(next.pj_fee_paid || {}),
                [name]: { amount: Number(payload.amount) || 0, at },
              };
            }
            break;
          }
          case "unhide": {
            if (user.role !== "admin") throw new Error("Hanya admin.");
            const key = String(payload.list || "");
            if (!LISTS.includes(key) || key === "trash") throw new Error("Daftar tidak dikenal.");
            next = structuredClone(shop);
            const row = (next[key] || []).find((item) => item.id === payload.id);
            if (!row?.deleted_at) throw new Error("Data tidak tersembunyi.");
            delete row.deleted_at;
            delete row.deleted_by;
            delete row.delete_source;
            row.undeleted_at = new Date().toISOString();
            row.app_updated_at = row.undeleted_at;
            row.updated_at = row.undeleted_at;
            break;
          }
          case "purge-hidden": {
            if (user.role !== "admin") throw new Error("Hanya admin.");
            await requirePin(tx, shop, payload.pin, user, clientIp(request));
            const key = String(payload.list || "");
            if (!LISTS.includes(key) || key === "trash") throw new Error("Daftar tidak dikenal.");
            next = structuredClone(shop);
            next[key] = (next[key] || []).filter((item) => item.id !== payload.id);
            break;
          }
          case "reset-sales":
            throw new Error("Pengosongan penjualan dimatikan selama masa transisi.");
          case "restore-backup": {
            if (user.role !== "admin") throw new Error("Hanya admin.");
            const found = await tx.query("SELECT kind, body FROM ikan_backups WHERE id=$1", [Number(payload.id)]);
            const row = found.rows[0];
            if (!row || row.kind !== "json") throw new Error("Cadangan ini tidak bisa dipulihkan.");
            const raw = Buffer.isBuffer(row.body) ? row.body.toString("utf8") : String(row.body || "");
            const restored = JSON.parse(raw);
            delete restored.delete_pin;
            if (!restored.delete_pin_hash && shop.delete_pin_hash) restored.delete_pin_hash = shop.delete_pin_hash;
            const safety = Buffer.from(JSON.stringify({ ...shop, delete_pin: undefined }));
            await tx.query(
              "INSERT INTO ikan_backups(backup_date, kind, filename, body) VALUES(CURRENT_DATE,'json',$1,$2)",
              ["sebelum-pulih-" + Date.now() + ".json", safety],
            );
            next = restored;
            break;
          }
          case "add-user": {
            const account = parse(accountSchema, payload);
            const found = await tx.query("SELECT username FROM ikan_users WHERE username=$1", [account.username]);
            if (found.rows.length) throw new Error("Username sudah digunakan.");
            await tx.query(
              "INSERT INTO ikan_users(username,display_name,role,password_hash) VALUES($1,$2,$3,$4)",
              [account.username, account.displayName, account.role, await hashPassword(account.password)],
            );
            break;
          }
          case "remove-user": {
            if (payload.username === user.username) throw new Error("Tidak bisa menghapus akun yang sedang dipakai.");
            await tx.query("DELETE FROM ikan_users WHERE username=$1", [String(payload.username || "").toLowerCase()]);
            break;
          }
          default:
            throw Object.assign(new Error("Alamat API tidak ditemukan."), { status: 404 });
        }
        next = stampChanges(shop, next);
        next = await persistPhotos(tx, next);
        const savedRevision = revision + 1;
        await tx.query("UPDATE ikan_state SET payload=$1::jsonb, revision=$2 WHERE id=1", [
          JSON.stringify(next),
          savedRevision,
        ]);
        await tx.query("INSERT INTO ikan_commands(key,username,fingerprint,sale_id) VALUES($1,$2,$3,$4)", [
          commandKey,
          user.username,
          fingerprint,
          saleId || null,
        ]);
        return { ...(await view(tx, next, savedRevision, user)), saleId };
      });
      return json(result);
    }

    return json({ error: "Alamat API tidak ditemukan." }, 404);
  } catch (error) {
    const status = error.status || 400;
    if (error.body) {
      const headers = {};
      if (status === 429 && error.body.retryAfter) headers["retry-after"] = String(error.body.retryAfter);
      return json(error.body, status, headers);
    }
    const databaseError = Boolean(error.code && /^[0-9A-Z]{5}$/.test(error.code));
    return json(
      {
        error: databaseError ? "Database belum dapat diakses. Coba kembali." : error.message || "Permintaan gagal.",
      },
      databaseError ? 503 : status,
    );
  }
}
