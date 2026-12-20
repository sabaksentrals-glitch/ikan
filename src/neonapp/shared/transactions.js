// @ts-nocheck
import { lineTotal, uid, todayWIB, SEED_PONDS, priceForKg, dateShift } from "./shop.js";

function jsonSafe(value) {
  if (value === undefined || value instanceof Date || typeof value === "function" || typeof value === "symbol") return false;
  if (!value || typeof value !== "object") return true;
  if (Array.isArray(value)) return value.every(jsonSafe);
  return Object.values(value).every(jsonSafe);
}
function cloneData(value) {
  if (jsonSafe(value)) return JSON.parse(JSON.stringify(value));
  try {
    return structuredClone(value);
  } catch {
    return JSON.parse(
      JSON.stringify(value, (_key, item) => (item instanceof Date ? item.toISOString() : item === undefined ? null : item)),
    );
  }
}
export function emptyShop() {
  return {
    version: 2,
    products: [],
    ponds: cloneData(SEED_PONDS),
    batches: [],
    sales: [],
    losses: [],
    stock_logs: [],
    officers: [],
    customers: [],
    deposits: [],
    expenses: [],
    loss_reasons: [],
    trash: [],
    price_breaks: [1, 5, 10],
    pj_fee_rate_rp: 1000,
  };
}

// Each sale remembers the exact batches it consumed. Editing/deleting restores
// those batches, including their original cost, instead of guessing a batch.
function consume(shop, productId, pondId, grams, saleDay, today) {
  const candidates = shop.batches
    .filter(
      (b) =>
        b.product_id === productId &&
        b.pond_id === pondId &&
        b.remaining_grams > 0 &&
        b.expires_on >= today &&
        b.received_on <= saleDay,
    )
    .sort(
      (a, b) =>
        a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id),
    );
  if (candidates.reduce((n, b) => n + b.remaining_grams, 0) < grams) {
    throw new Error(
      `Stok ${shop.products.find((p) => p.id === productId)?.name || "ikan"} di kolam yang dipilih tidak cukup.`,
    );
  }
  const allocations = [];
  for (const batch of candidates) {
    const take = Math.min(grams, batch.remaining_grams);
    batch.remaining_grams -= take;
    grams -= take;
    allocations.push({
      batch_id: batch.id,
      grams: take,
      cost_per_kg_rp: batch.cost_per_kg_rp,
    });
    if (!grams) break;
  }
  return allocations;
}
function restore(shop, allocation, grams = allocation.grams) {
  const batch = shop.batches.find((b) => b.id === allocation.batch_id);
  if (!batch || batch.remaining_grams + grams > batch.initial_grams)
    throw new Error("Alokasi batch tidak konsisten. Periksa backup toko.");
  batch.remaining_grams += grams;
}
function amounts(item) {
  return {
    ...item,
    line_total_rp: lineTotal(item.grams, item.unit_price_kg_rp),
    cost_rp: item.allocations.reduce(
      (n, a) => n + lineTotal(a.grams, a.cost_per_kg_rp),
      0,
    ),
  };
}
export function checkoutSale(state, payload, cashierName, today = todayWIB()) {
  const existing = state.sales.find(
    (s) => s.request_key === payload.request_key,
  );
  if (existing) return { state, sale: existing };
  const shop = structuredClone(state);
  const lines = payload.items.map((item) => {
    const p = shop.products.find((p) => p.id === item.product_id && p.active);
    const pond = shop.ponds.find((p) => p.id === item.pond_id && p.active);
    if (!p || !pond) throw new Error("Ikan atau kolam sudah tidak aktif.");
    return amounts({
      ...item,
      line_id: uid(),
      product_name: p.name,
      pond_name: pond.name,
      unit_price_kg_rp: priceForKg(p, item.grams, shop),
      allocations: consume(
        shop,
        p.id,
        pond.id,
        item.grams,
        payload.occurred_at.slice(0, 10),
        today,
      ),
    });
  });
  const total = lines.reduce((n, i) => n + i.line_total_rp, 0);
  if (total !== payload.expected_total_rp)
    throw new Error("Harga berubah. Periksa ulang pesanan.");
  if (payload.payment_method !== "hutang" && payload.paid_rp < total)
    throw new Error("Uang diterima belum mencukupi.");
  if (!String(payload.pic_name || "").trim()) throw new Error("Pilih penanggung jawab.");
  const prefix = "PIS-" + today.replaceAll("-", "").slice(2) + "-";
  const used = new Set();
  for (const row of shop.sales || []) if (row?.receipt_no) used.add(row.receipt_no);
  for (const item of shop.trash || []) if (item?.sale?.receipt_no) used.add(item.sale.receipt_no);
  let receipt = "";
  for (let attempt = 0; attempt < 12; attempt += 1) {
    receipt = prefix + uid().slice(0, 5).toUpperCase();
    if (!used.has(receipt)) break;
    receipt = "";
  }
  if (!receipt) throw new Error("Nomor nota bentrok. Coba simpan sekali lagi.");
  const sale = {
    id: uid(),
    receipt_no: receipt,
    request_key: payload.request_key,
    occurred_at: payload.occurred_at,
    recorded_at: new Date().toISOString(),
    customer_label: payload.customer_label,
    customer_phone: payload.customer_phone || "",
    payment_method: payload.payment_method,
    paid_rp: payload.payment_method === "hutang" ? 0 : payload.paid_rp,
    total_rp: total,
    photos: payload.photos,
    cashier_name: cashierName,
    pic_name: String(payload.pic_name).trim(),
    scale_note: String(payload.scale_note || "").trim(),
    revision: 1,
    items: lines,
  };
  shop.sales.push(sale);
  shop.sales.sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
  return { state: shop, sale };
}
export function deleteSale(state, id) {
  const shop = structuredClone(state);
  const sale = shop.sales.find((s) => s.id === id);
  if (!sale) throw new Error("Transaksi tidak ditemukan.");
  sale.items.forEach((i) => i.allocations.forEach((a) => restore(shop, a)));
  shop.trash = [
    {
      id: "trash-" + uid(),
      kind: "sale",
      deleted_at: new Date().toISOString(),
      expires_at: dateShift(todayWIB(), 7),
      label: sale.receipt_no,
      detail: sale.customer_label || "Penjualan",
      sale,
    },
    ...(shop.trash || []),
  ].slice(0, 200);
  shop.sales = shop.sales.filter((s) => s.id !== id);
  return shop;
}
export function updateSale(state, id, patch, today = todayWIB()) {
  const shop = structuredClone(state);
  const sale = shop.sales.find((s) => s.id === id);
  if (!sale) throw new Error("Transaksi tidak ditemukan.");
  const seen = new Set();
  for (const item of patch.items) {
    const old = sale.items.find((i) => i.line_id === item.line_id);
    if (
      !old ||
      old.product_id !== item.product_id ||
      old.pond_id !== item.pond_id ||
      seen.has(item.line_id)
    )
      throw new Error("Baris transaksi tidak valid.");
    seen.add(item.line_id);
  }
  // Release removed/reduced quantities before allocating any increases.
  for (const old of sale.items) {
    const changed = patch.items.find((i) => i.line_id === old.line_id);
    let excess = old.grams - (changed?.grams || 0);
    for (let n = old.allocations.length - 1; n >= 0 && excess > 0; n--) {
      const a = old.allocations[n],
        take = Math.min(excess, a.grams);
      restore(shop, a, take);
      a.grams -= take;
      excess -= take;
    }
    old.allocations = old.allocations.filter((a) => a.grams);
  }
  const day = patch.occurred_at.slice(0, 10);
  const items = patch.items.map((item) => {
    const old = sale.items.find((i) => i.line_id === item.line_id);
    const retained = old.allocations.reduce((n, a) => n + a.grams, 0);
    if (
      old.allocations.some(
        (a) => shop.batches.find((b) => b.id === a.batch_id).received_on > day,
      )
    )
      throw new Error("Tanggal transaksi mendahului stok masuk.");
    const more =
      item.grams > retained
        ? consume(
            shop,
            item.product_id,
            item.pond_id,
            item.grams - retained,
            day,
            today,
          )
        : [];
    return amounts({
      ...old,
      ...item,
      allocations: [...old.allocations, ...more],
    });
  });
  const total = items.reduce((n, i) => n + i.line_total_rp, 0);
  if (patch.payment_method !== "hutang" && patch.paid_rp < total)
    throw new Error("Uang diterima belum mencukupi.");
  Object.assign(sale, patch, {
    items,
    total_rp: total,
    paid_rp: patch.payment_method === "hutang" ? 0 : patch.paid_rp,
    revision: (sale.revision || 1) + 1,
  });
  shop.sales.sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
  return shop;
}
export function resetSales(state) {
  let next = structuredClone(state);
  for (const sale of [...next.sales]) next = deleteSale(next, sale.id);
  return next;
}
