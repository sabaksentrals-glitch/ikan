// @ts-nocheck
import { scrypt as scryptCallback, randomBytes, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);

/** Default OFF. Preview and production share one Neon database, so hash rewrites stay disabled until the owner turns this on. */
export const HASH_MIGRATION_ENABLED = process.env.HASH_MIGRATION_ENABLED === "1";

export const ADMIN_ACTIONS = new Set([
  "reset-sales",
  "purge-hidden",
  "restore-backup",
  "delete-sale",
  "edit-sale",
  "remove-user",
  "add-user",
  "set-pin",
  "set-kasir",
  "set-header",
  "set-quick",
  "set-prices",
  "product",
  "toggle-product",
  "pond",
  "pond-rename",
  "pond-move",
  "pond-merge",
  "pond-transfer",
  "pond-stock",
  "pond-off",
  "batch-edit",
  "batch-delete",
  "loss-edit",
  "loss-delete",
  "loss-reason",
  "officer",
  "fee-paid",
  "trash-drop",
  "trash-restore",
  "unhide",
]);

export const STAFF_ACTIONS = new Set([
  "checkout",
  "settle-debt",
  "batch",
  "loss",
  "deposit",
  "cash-deposit",
  "expense",
  "customer",
]);

export const CONFIRM_ACTIONS = new Set([
  "delete-sale",
  "reset-sales",
  "batch-delete",
  "loss-delete",
  "pond-off",
  "pond-merge",
  "trash-drop",
  "purge-hidden",
  "restore-backup",
  "remove-user",
  "set-pin",
  "set-kasir",
]);

export const QUICK_KEYS = [
  "dashboard",
  "sales",
  "catalog",
  "stock",
  "history",
  "reports",
  "settings",
  "wallet",
  "customers",
  "deposits",
  "expenses",
  "debts",
  "trash",
];

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 5;
const buckets = new Map();

export function clientIp(request) {
  const forwarded = request?.headers?.get?.("x-forwarded-for") || request?.headers?.["x-forwarded-for"] || "";
  const first = String(forwarded).split(",")[0].trim();
  return first || "local";
}

export function rateKey(kind, username, ip) {
  return `${kind}:${String(username || "").toLowerCase()}:${ip || "local"}`;
}

export function peekLimit(key, now = Date.now()) {
  const row = buckets.get(key);
  if (!row || row.start + WINDOW_MS <= now) return { blocked: false, retryAfter: 0 };
  if (row.fails >= MAX_FAILS) {
    return { blocked: true, retryAfter: Math.max(1, Math.ceil((row.start + WINDOW_MS - now) / 1000)) };
  }
  return { blocked: false, retryAfter: 0 };
}

export function recordFail(key, now = Date.now()) {
  const row = buckets.get(key);
  if (!row || row.start + WINDOW_MS <= now) buckets.set(key, { start: now, fails: 1 });
  else row.fails += 1;
}

export function clearFails(key) {
  buckets.delete(key);
}

export function resetLimits() {
  buckets.clear();
}

function safeEqual(left, right) {
  const a = Buffer.from(String(left));
  const b = Buffer.from(String(right));
  if (a.length !== b.length) {
    timingSafeEqual(a, a);
    return false;
  }
  return timingSafeEqual(a, b);
}

export function isPasswordHash(stored) {
  return typeof stored === "string" && stored.startsWith("scrypt:");
}

export function isPinHash(stored) {
  const parts = String(stored || "").split("$");
  return parts.length === 3 && parts[0] === "scrypt";
}

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = await scrypt(String(password), salt, 64);
  return `scrypt:${salt}:${key.toString("hex")}`;
}

export async function verifyPassword(password, stored) {
  if (!stored) return { ok: false, legacy: false };
  if (isPasswordHash(stored)) {
    const [, salt, hex] = stored.split(":");
    const actual = await scrypt(String(password), salt || "", 64);
    const expected = Buffer.from(hex || "", "hex");
    const ok = actual.length === expected.length && expected.length > 0 && timingSafeEqual(actual, expected);
    return { ok, legacy: false };
  }
  return { ok: safeEqual(password, stored), legacy: true };
}

export async function verifyPinValue(pin, stored) {
  if (!stored) return { ok: false, legacy: false };
  if (isPinHash(stored)) {
    const [, salt, hex] = String(stored).split("$");
    const actual = await scrypt(String(pin), salt || "", 32);
    const expected = Buffer.from(hex || "", "hex");
    const ok = actual.length === expected.length && expected.length > 0 && timingSafeEqual(actual, expected);
    return { ok, legacy: false };
  }
  return { ok: safeEqual(pin, stored), legacy: true };
}

export function assertAction(action, role) {
  if (!ADMIN_ACTIONS.has(action) && !STAFF_ACTIONS.has(action)) {
    const error = new Error("Alamat API tidak ditemukan.");
    error.status = 404;
    throw error;
  }
  if (ADMIN_ACTIONS.has(action) && role !== "admin") {
    const error = new Error("forbidden");
    error.status = 403;
    error.body = { error: "forbidden" };
    throw error;
  }
  if (STAFF_ACTIONS.has(action) && role !== "admin" && role !== "staff") {
    const error = new Error("forbidden");
    error.status = 403;
    error.body = { error: "forbidden" };
    throw error;
  }
}

export function assertConfirm(action, payload) {
  if (!CONFIRM_ACTIONS.has(action)) return;
  if (payload?.confirm !== true) {
    const error = new Error("confirm_required");
    error.status = 400;
    error.body = { error: "confirm_required" };
    throw error;
  }
}

export function shopUnchanged(revision, ifNoneMatch, since) {
  const tag = `W/"${Number(revision) || 0}"`;
  if (ifNoneMatch && ifNoneMatch === tag) return tag;
  if (since !== null && since !== undefined && String(since) === String(Number(revision) || 0)) return tag;
  return "";
}

export function normalizeQuick(keys) {
  const known = new Set(QUICK_KEYS);
  const seen = new Set();
  const next = [];
  for (const key of keys || []) {
    const value = String(key || "");
    if (!value || seen.has(value)) continue;
    if (!known.has(value)) {
      const error = new Error("Tombol bawah maksimal 5.");
      error.status = 400;
      throw error;
    }
    seen.add(value);
    next.push(value);
  }
  if (!next.length || next.length > 5) {
    const error = new Error("Tombol bawah maksimal 5.");
    error.status = 400;
    throw error;
  }
  return next;
}

export function publicAccount(row) {
  return {
    username: row.username,
    name: row.display_name || row.name || row.username,
    role: row.role,
    active: row.active !== false,
    created_at: row.created_at || null,
    last_login_at: row.last_login_at || null,
  };
}

export function stockLabel(active, grams) {
  if (active === false) return "Nonaktif";
  if (Number(grams) > 0) return "Tersedia";
  return "Habis";
}
