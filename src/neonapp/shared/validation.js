// @ts-nocheck
import { z } from "zod";

const text = (max = 120) => z.string().trim().max(max);
const id = z.string().min(1).max(100);
export const money = z.number().int().min(0).max(1_000_000_000_000);
const price = z.number().int().min(0).max(10_000_000);
const grams = z.number().int().min(1).max(100_000_000);
const photo = z.union([
  z
    .string()
    .max(2_500_000)
    .regex(
      /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/,
      "Foto tidak valid.",
    ),
  z.string().regex(/^\/api\/photos\/[a-f0-9]{64}$/),
]);
const photos = z.array(photo).min(1, "Lampirkan foto timbangan.").max(4, "Foto per nota maksimal 4.");
const phone = z
  .string()
  .trim()
  .min(8, "Nomor WhatsApp wajib diisi.")
  .max(20, "Nomor WhatsApp wajib diisi.")
  .regex(/^[0-9+\-\s]+$/, "Nomor WhatsApp wajib diisi.");
const phoneOptional = z
  .string()
  .trim()
  .max(20)
  .refine((value) => value === "" || /^[0-9+\-\s]{8,20}$/.test(value), "Nomor WhatsApp tidak valid.");
const day = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((v) => {
    const d = new Date(v + "T12:00:00Z");
    return Number.isFinite(+d) && d.toISOString().slice(0, 10) === v;
  }, "Tanggal tidak valid.");
const when = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+07:00$/)
  .refine(
    (v) =>
      day.safeParse(v.slice(0, 10)).success &&
      Number.isFinite(Date.parse(v)) &&
      Date.parse(v) <= Date.now(),
    "Tanggal transaksi tidak valid atau di masa depan.",
  );
const payment = z.enum(["cash", "qris", "transfer", "hutang"]);
const pieces = z.number().int().min(1).max(1_000_000).nullable().optional();
export const productSchema = z.object({
  id: id.nullable().optional(),
  name: text(80).min(1),
  category: text(80).min(1),
  price_per_kg_rp: price.positive(),
  low_stock_grams: grams.or(z.literal(0)),
  average_grams_each: grams,
  photo: photo.or(z.literal("")).optional(),
  price_tiers: z
    .array(z.object({ min_kg: z.number().positive(), price_per_kg_rp: price }))
    .max(6)
    .optional(),
});
export const batchSchema = z.object({
  product_id: id,
  pond_id: id,
  initial_grams: grams,
  cost_per_kg_rp: price.optional().default(0),
  supplier_name: text().optional().default(""),
  pic_name: text(80).min(2, "Pilih penanggung jawab."),
  received_on: day,
  expires_on: day,
  batch_code: text(80).optional(),
  photos,
});
const cartItem = z.object({
  product_id: id,
  pond_id: id,
  grams,
  pieces,
  weight_source: z.enum(["measured", "estimated"]),
  estimated_grams_each: grams.nullable().optional(),
});
export const checkoutSchema = z.object({
  request_key: id,
  customer_label: text().min(2, "Nama pelanggan wajib diisi."),
  customer_phone: phone,
  pic_name: text(80).min(2, "Pilih penanggung jawab."),
  scale_note: text(240).optional().or(z.literal("")),
  occurred_at: when,
  payment_method: payment,
  paid_rp: money,
  expected_total_rp: money,
  payment_confirmed: z.literal(true),
  items: z.array(cartItem).min(1).max(100),
  photos,
});
export const editSchema = z.object({
  customer_label: text().min(2),
  customer_phone: phoneOptional.optional().default(""),
  pic_name: text(80).optional().or(z.literal("")),
  scale_note: text(240).optional().or(z.literal("")),
  occurred_at: when,
  payment_method: payment,
  paid_rp: money,
  photos,
  items: z
    .array(
      z.object({ line_id: id, product_id: id, pond_id: id, grams, pieces }),
    )
    .min(1)
    .max(100),
});
export const accountSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3)
    .max(40)
    .regex(
      /^[a-z0-9._-]+$/,
      "Username hanya boleh berisi huruf, angka, titik, _ atau -.",
    ),
  displayName: text(80).min(2),
  password: z.string().min(6).max(128),
  role: z.enum(["admin", "cashier", "staff"]),
});
export const pondSchema = z.object({ name: text(80).min(2) });
export const loginSchema = z.object({
  username: z.string().trim().toLowerCase().min(1).max(40),
  password: z.string().min(1).max(128),
});

export function parse(schema, value) {
  const result = schema.safeParse(value);
  if (!result.success) {
    const issue = result.error.issues[0];
    throw new Error(`${issue.path.join(".") || "Data"}: ${issue.message}`);
  }
  return result.data;
}
