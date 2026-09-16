import type { Batch, CartItem, PaymentMethod, Period, Product, Sale, SalePayload, ShopState } from "./types";
import { dateShift, daysBetween, lineTotal, todayWIB, uid } from "./format";
import demoRaw from "./demo-data.json";

const demoSeed = demoRaw as ShopState;

export function productOf(state: ShopState, id: string): Product | undefined {
  return state.products.find((p) => p.id === id);
}

export function activeBatches(state: ShopState, id: string, asOf = todayWIB()): Batch[] {
  return state.batches.filter(
    (b) => b.product_id === id && b.remaining_grams > 0 && b.expires_on >= asOf,
  );
}

export function stockOf(state: ShopState, id: string, asOf = todayWIB()): number {
  return activeBatches(state, id, asOf).reduce((s, b) => s + b.remaining_grams, 0);
}

export function lowProducts(state: ShopState, asOf = todayWIB()): Product[] {
  return state.products.filter((p) => p.active && stockOf(state, p.id, asOf) <= p.low_stock_grams);
}

export function expiresSoon(state: ShopState, asOf = todayWIB()): Batch[] {
  const limit = dateShift(asOf, 2);
  return state.batches
    .filter((b) => b.remaining_grams > 0 && b.expires_on <= limit)
    .sort((a, b) => a.expires_on.localeCompare(b.expires_on));
}

export function displayProducts(state: ShopState): Product[] {
  return [...state.products].sort((a, b) => {
    const ia = a.illustration ?? 99;
    const ib = b.illustration ?? 99;
    return ia - ib || a.name.localeCompare(b.name, "id");
  });
}

export function periodBounds(period: Period, asOf = todayWIB(), from = "", to = "") {
  if (period === "today") return { from: asOf, to: asOf };
  if (period === "week") return { from: dateShift(asOf, -6), to: asOf };
  if (period === "month") return { from: dateShift(asOf, -29), to: asOf };
  let start = from || dateShift(asOf, -6);
  let end = to || asOf;
  if (start > end) [start, end] = [end, start];
  return { from: start, to: end };
}

export function rangeSales(state: ShopState, period: Period, asOf = todayWIB(), from = "", to = "") {
  const bounds = periodBounds(period, asOf, from, to);
  return state.sales.filter((s) => {
    const day = s.occurred_at.slice(0, 10);
    return day >= bounds.from && day <= bounds.to;
  });
}

export function statsOf(sales: Sale[]) {
  return sales.reduce(
    (a, s) => {
      a.total += s.total_rp;
      a.grams += s.items.reduce((n, i) => n + i.grams, 0);
      a.pieces += s.items.reduce((n, i) => n + (i.pieces || 0), 0);
      a.cost += s.items.reduce((n, i) => n + (i.cost_rp || 0), 0);
      return a;
    },
    { total: 0, grams: 0, pieces: 0, cost: 0 },
  );
}

export function dailySeries(state: ShopState, days = 7, asOf = todayWIB()) {
  return Array.from({ length: days }, (_, i) => {
    const date = dateShift(asOf, i - (days - 1));
    const sales = state.sales.filter((s) => s.occurred_at.startsWith(date));
    return { date, count: sales.length, ...statsOf(sales) };
  });
}

export function productSales(state: ShopState, sales: Sale[]) {
  return displayProducts(state)
    .map((product) => {
      const lines = sales.flatMap((s) => s.items.filter((i) => i.product_id === product.id));
      return {
        product,
        grams: lines.reduce((n, i) => n + i.grams, 0),
        total: lines.reduce((n, i) => n + i.line_total_rp, 0),
        pieces: lines.reduce((n, i) => n + (i.pieces || 0), 0),
      };
    })
    .sort((a, b) => b.total - a.total);
}

export function paymentMix(sales: Sale[]) {
  const methods: PaymentMethod[] = ["cash", "qris", "transfer"];
  return methods.map((method) => {
    const rows = sales.filter((s) => s.payment_method === method);
    return { method, count: rows.length, total: rows.reduce((n, s) => n + s.total_rp, 0) };
  });
}

export function dailyProductSeries(state: ShopState, productId: string, from: string, to: string) {
  let start = from;
  let end = to;
  if (start > end) [start, end] = [end, start];
  const n = Math.min(120, daysBetween(start, end));
  return Array.from({ length: n }, (_, i) => {
    const date = dateShift(start, i);
    const daySales = state.sales.filter((s) => s.occurred_at.startsWith(date));
    const items = daySales.flatMap((s) =>
      s.items.filter((it) => productId === "all" || !productId || it.product_id === productId),
    );
    return {
      date,
      grams: items.reduce((sum, it) => sum + it.grams, 0),
      total: items.reduce((sum, it) => sum + it.line_total_rp, 0),
      count: items.length,
    };
  });
}

export function shiftDemo(sample: ShopState, today: string): ShopState {
  const days = Math.round(
    (Date.parse(today + "T12:00:00Z") - Date.parse(sample.seed_date + "T12:00:00Z")) / 86400000,
  );
  const next: ShopState = structuredClone(sample);
  if (days) {
    for (const b of next.batches) {
      b.received_on = dateShift(b.received_on, days);
      b.expires_on = dateShift(b.expires_on, days);
    }
    for (const s of next.sales) {
      s.occurred_at = dateShift(s.occurred_at.slice(0, 10), days) + s.occurred_at.slice(10);
      s.receipt_no = s.receipt_no.replace(
        /^IKN-\d{6}/,
        "IKN-" + s.occurred_at.slice(2, 10).replaceAll("-", ""),
      );
    }
  }
  next.seed_date = today;
  return next;
}

export function freshDemo(today = todayWIB()): ShopState {
  return shiftDemo(demoSeed, today);
}

export function saveDemo(next: ShopState, storageKey: string) {
  try {
    const previous = localStorage.getItem(storageKey);
    if (previous) {
      let snapshots: { at: string; data: ShopState }[] = [];
      try {
        snapshots = JSON.parse(localStorage.getItem(storageKey + ".backups") || "[]") as {
          at: string;
          data: ShopState;
        }[];
      } catch {
        snapshots = [];
      }
      snapshots.push({ at: new Date().toISOString(), data: JSON.parse(previous) as ShopState });
      localStorage.setItem(storageKey + ".backups", JSON.stringify(snapshots.slice(-3)));
    }
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    throw new Error(
      "Penyimpanan browser tidak tersedia atau penuh. Perubahan belum disimpan. Unduh backup dan kosongkan ruang sebelum mencoba lagi.",
    );
  }
}

export function loadStored(storageKey: string): ShopState | null {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ShopState;
    if (
      parsed.version !== 1 ||
      !Array.isArray(parsed.products) ||
      !Array.isArray(parsed.sales) ||
      !Array.isArray(parsed.batches)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function upsertProduct(
  state: ShopState,
  payload: {
    id?: string | null;
    name: string;
    category: string;
    price_per_kg_rp: number;
    low_stock_grams: number;
    average_grams_each: number;
    photo: string;
  },
): ShopState {
  const next = structuredClone(state);
  if (next.products.some((p) => p.name.toLowerCase() === payload.name.toLowerCase() && p.id !== payload.id)) {
    throw new Error("Nama ikan sudah digunakan.");
  }
  const index = next.products.findIndex((p) => p.id === payload.id);
  if (payload.id && index < 0) throw new Error("Ikan tidak ditemukan.");
  if (index >= 0) {
    next.products[index] = { ...next.products[index], ...payload, id: next.products[index].id };
  } else {
    next.products.push({
      ...payload,
      id: uid(),
      active: true,
      illustration: null,
      created_at: new Date().toISOString(),
    });
  }
  return next;
}

export function setProductActive(state: ShopState, id: string, active: boolean): ShopState {
  const next = structuredClone(state);
  const p = next.products.find((x) => x.id === id);
  if (!p) throw new Error("Ikan tidak ditemukan.");
  p.active = active;
  return next;
}

export function addBatch(
  state: ShopState,
  payload: {
    product_id: string;
    initial_grams: number;
    cost_per_kg_rp: number;
    supplier_name: string;
    received_on: string;
    expires_on: string;
    batch_code?: string;
  },
  today = todayWIB(),
): ShopState {
  const next = structuredClone(state);
  if (!next.products.some((p) => p.id === payload.product_id && p.active)) {
    throw new Error("Pilih ikan aktif.");
  }
  if (payload.received_on > today || payload.expires_on < payload.received_on) {
    throw new Error("Tanggal masuk atau batas simpan tidak valid.");
  }
  const code =
    payload.batch_code ||
    "B-" + today.replaceAll("-", "") + "-" + uid().slice(0, 5).toUpperCase();
  if (next.batches.some((b) => b.batch_code === code)) {
    throw new Error("Kode batch sudah dipakai.");
  }
  next.batches.push({
    id: uid(),
    product_id: payload.product_id,
    batch_code: code,
    received_on: payload.received_on,
    expires_on: payload.expires_on,
    initial_grams: payload.initial_grams,
    remaining_grams: payload.initial_grams,
    cost_per_kg_rp: payload.cost_per_kg_rp,
    supplier_name: payload.supplier_name,
    created_at: new Date().toISOString(),
  });
  return next;
}

export function checkoutSale(
  state: ShopState,
  payload: SalePayload,
  today = todayWIB(),
): { state: ShopState; sale: Sale } {
  const next = structuredClone(state);
  const existing = next.sales.find((s) => s.request_key === payload.request_key);
  if (existing) return { state, sale: existing };
  if (!payload.items.length) throw new Error("Keranjang kosong.");
  const lines: Sale["items"] = [];
  for (const item of payload.items) {
    const p = next.products.find((x) => x.id === item.product_id);
    if (!p?.active) throw new Error("Ada ikan yang sudah tidak aktif.");
    if (!Number.isSafeInteger(item.grams) || item.grams < 1 || item.grams > 1_000_000_000) {
      throw new Error("Berat tidak valid.");
    }
    const saleDay = payload.occurred_at.slice(0, 10);
    const candidates = next.batches
      .filter(
        (b) =>
          b.product_id === p.id &&
          b.remaining_grams > 0 &&
          b.expires_on >= today &&
          b.received_on <= saleDay,
      )
      .sort((a, b) => a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id));
    if (candidates.reduce((a, b) => a + b.remaining_grams, 0) < item.grams) {
      throw new Error(`Stok ${p.name} tidak cukup pada tanggal pilihan.`);
    }
    let needed = item.grams;
    let cost = 0;
    for (const batch of candidates) {
      const grams = Math.min(needed, batch.remaining_grams);
      batch.remaining_grams -= grams;
      needed -= grams;
      cost += lineTotal(grams, batch.cost_per_kg_rp);
      if (!needed) break;
    }
    lines.push({
      product_id: item.product_id,
      product_name: p.name,
      grams: item.grams,
      pieces: item.pieces,
      weight_source: item.weight_source,
      estimated_grams_each: item.estimated_grams_each,
      unit_price_kg_rp: p.price_per_kg_rp,
      line_total_rp: lineTotal(item.grams, p.price_per_kg_rp),
      cost_rp: cost,
    });
  }
  const total = lines.reduce((a, i) => a + i.line_total_rp, 0);
  if (payload.expected_total_rp !== total) throw new Error("Harga berubah. Periksa ulang pesanan.");
  if (payload.paid_rp < total) throw new Error("Uang diterima belum mencukupi.");
  const sale: Sale = {
    id: uid(),
    receipt_no: "PIS-" + today.replaceAll("-", "").slice(2) + "-" + uid().slice(0, 5).toUpperCase(),
    request_key: payload.request_key,
    occurred_at: payload.occurred_at,
    recorded_at: new Date().toISOString(),
    customer_label: payload.customer_label,
    payment_method: payload.payment_method,
    paid_rp: payload.paid_rp,
    total_rp: total,
    items: lines,
  };
  next.sales.push(sale);
  next.sales.sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
  return { state: next, sale };
}

export function cartGrams(cart: CartItem[], id: string): number {
  return cart.filter((x) => x.product_id === id).reduce((s, x) => s + x.grams, 0);
}

export function cartTotal(state: ShopState, cart: CartItem[]): number {
  return cart.reduce((s, x) => {
    const p = productOf(state, x.product_id);
    return s + lineTotal(x.grams, p?.price_per_kg_rp || 0);
  }, 0);
}
