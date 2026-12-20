// @ts-nocheck
import assert from "node:assert/strict";
import {
  HASH_MIGRATION_ENABLED,
  assertAction,
  assertConfirm,
  clearFails,
  hashPassword,
  normalizeQuick,
  peekLimit,
  publicAccount,
  rateKey,
  recordFail,
  resetLimits,
  stockLabel,
  verifyPassword,
  verifyPinValue,
  shopUnchanged,
} from "./ikan-guard.server.js";
import { checkoutSchema, parse } from "../neonapp/shared/validation.js";
import { readDataImage, sniffImage, toWebp } from "./ikan-image.server.js";

resetLimits();
assert.equal(HASH_MIGRATION_ENABLED, false);

const password = await hashPassword("contoh-rahasia");
assert.equal(password.startsWith("scrypt:"), true);
assert.equal((await verifyPassword("contoh-rahasia", password)).ok, true);
assert.equal((await verifyPassword("salah", password)).ok, false);
assert.equal((await verifyPassword("lama", "lama")).legacy, true);
assert.equal((await verifyPassword("lama", "lain")).ok, false);

assert.equal((await verifyPinValue("9999", "9999")).legacy, true);
assert.equal((await verifyPinValue("1234", "9999")).ok, false);

assert.throws(() => assertAction("tidak-ada", "admin"), (error) => error.status === 404);
assert.throws(() => assertAction("set-kasir", "staff"), (error) => error.status === 403 && error.body.error === "forbidden");
assert.throws(() => assertAction("checkout", "cashier"), (error) => error.status === 403);
assert.doesNotThrow(() => assertAction("checkout", "staff"));
assert.doesNotThrow(() => assertAction("set-kasir", "admin"));
assert.throws(() => assertConfirm("set-kasir", { open: false }), (error) => error.body.error === "confirm_required");
assert.doesNotThrow(() => assertConfirm("set-kasir", { confirm: true }));

assert.deepEqual(normalizeQuick(["sales", "sales", "stock"]), ["sales", "stock"]);
assert.throws(() => normalizeQuick(["a", "b", "c", "d", "e", "f"]), (error) => error.message === "Tombol bawah maksimal 5.");

const key = rateKey("login", "Admin", "10.0.0.1");
for (let i = 0; i < 5; i += 1) recordFail(key, 1_000);
assert.equal(peekLimit(key, 1_000).blocked, true);
assert.ok(peekLimit(key, 1_000).retryAfter > 0);
clearFails(key);
assert.equal(peekLimit(key, 1_000).blocked, false);

const account = publicAccount({ username: "a", display_name: "Ani", role: "admin", password_hash: "rahasia", active: true });
assert.deepEqual(Object.keys(account).sort(), ["active", "created_at", "last_login_at", "name", "role", "username"]);
assert.equal("password_hash" in account, false);
assert.equal(account.name, "Ani");

assert.equal(stockLabel(true, 10), "Tersedia");
assert.equal(stockLabel(true, 0), "Habis");
assert.equal(stockLabel(false, 10), "Nonaktif");

assert.equal(shopUnchanged(7, 'W/"7"', null), 'W/"7"');
assert.equal(shopUnchanged(7, null, "7"), 'W/"7"');
assert.equal(shopUnchanged(7, 'W/"6"', "6"), "");

assert.throws(() => readDataImage("data:text/plain;base64,aGVsbG8="), (error) => error.status === 415);
assert.throws(
  () => readDataImage("data:image/jpeg;base64," + Buffer.from("bukan-foto").toString("base64")),
  (error) => error.status === 415,
);
const huge = Buffer.alloc(4_500_001);
Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(huge);
assert.throws(() => readDataImage("data:image/png;base64," + huge.toString("base64")), (error) => error.status === 413);

const sharp = (await import("sharp")).default;
const png = await sharp({ create: { width: 8, height: 8, channels: 3, background: { r: 20, g: 40, b: 80 } } }).png().toBuffer();
const webp = await toWebp(png);
assert.equal(sniffImage(webp), "image/webp");

const photo = "/api/photos/" + "ab".repeat(32);
const sale = {
  request_key: "permintaan-1",
  customer_label: "Pelanggan Uji",
  pic_name: "Penguji",
  occurred_at: "2020-01-02T10:00:00+07:00",
  payment_method: "cash",
  paid_rp: 1000,
  expected_total_rp: 1000,
  payment_confirmed: true,
  items: [{ product_id: "ikan-1", pond_id: "kolam-1", grams: 500, weight_source: "measured" }],
  photos: [photo],
};
assert.throws(() => parse(checkoutSchema, { ...sale, customer_phone: "" }), (error) => /WhatsApp/.test(error.message));
assert.throws(() => parse(checkoutSchema, { ...sale, photos: [], customer_phone: "08123456789" }), (error) => /foto/i.test(error.message));
assert.equal(parse(checkoutSchema, { ...sale, customer_phone: "08123456789" }).customer_phone, "08123456789");

console.log("ikan-guard tests ok");
