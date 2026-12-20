import type { AccountRecord, Batch, CartItem, Customer, Deposit, Expense, LossReason, Officer, PaymentMethod, Period, Pond, Product, Sale, SaleEdit, SalePayload, ShopState, StockLog, StockLogKind, StockLoss, TrashItem } from "./types";
import { DEFAULT_PRICE_BREAKS, LOSS_REASONS } from "./types";
import { dateShift, daysBetween, kg, lineTotal, num, rp, todayWIB, uid } from "./format";
import { DEFAULT_DELETE_PIN, SEED_ACCOUNTS } from "./access";

export function productOf(state: ShopState, id: string): Product | undefined {
  return state.products.find((p) => p.id === id);
}

export function activeBatches(state: ShopState, id: string, asOf = todayWIB(), pondId?: string): Batch[] {
  return state.batches.filter(
    (b) =>
      b.product_id === id &&
      b.remaining_grams > 0 &&
      (!pondId || (b.pond_id || "pond-1") === pondId),
  );
}

export function stockOf(state: ShopState, id: string, asOf = todayWIB(), pondId?: string): number {
  return activeBatches(state, id, asOf, pondId).reduce((s, b) => s + b.remaining_grams, 0);
}

export function pondBalances(state: ShopState, productId: string, asOf = todayWIB()) {
  const ponds = state.ponds?.length ? state.ponds : [];
  return ponds.map((pond) => ({
    pond,
    grams: stockOf(state, productId, asOf, pond.id),
  }));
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

export function shopPriceBreaks(shop?: { price_breaks?: number[] } | null) {
  const raw = (shop?.price_breaks?.length ? shop.price_breaks : DEFAULT_PRICE_BREAKS)
    .map((n) => Number(n))
    .filter((n) => n > 0);
  const uniq = [...new Set(raw)].sort((a, b) => a - b);
  return uniq.length ? uniq : [...DEFAULT_PRICE_BREAKS];
}

export function productTiers(product: Pick<Product, "price_per_kg_rp" | "price_tiers">, shop?: { price_breaks?: number[] } | null) {
  const breaks = shopPriceBreaks(shop);
  const extras = (product.price_tiers || []).filter((item) => item.min_kg > 0 && item.price_per_kg_rp > 0).sort((a, b) => a.min_kg - b.min_kg);
  return breaks.map((min_kg, i) => {
    if (i === 0) return { min_kg, price_per_kg_rp: product.price_per_kg_rp };
    const byKg = extras.find((item) => Math.abs(item.min_kg - min_kg) < 0.0001);
    if (byKg) return { min_kg, price_per_kg_rp: byKg.price_per_kg_rp };
    const byIndex = extras[i - 1];
    return { min_kg, price_per_kg_rp: byIndex?.price_per_kg_rp || product.price_per_kg_rp };
  });
}

export function priceForKg(product: Pick<Product, "price_per_kg_rp" | "price_tiers">, kgValue: number, shop?: { price_breaks?: number[] } | null) {
  const tiers = productTiers(product, shop).slice().sort((a, b) => b.min_kg - a.min_kg);
  return (tiers.find((item) => kgValue >= item.min_kg) || tiers[0]).price_per_kg_rp;
}

export function priceTierNotes(product: Pick<Product, "price_per_kg_rp" | "price_tiers">, shop?: { price_breaks?: number[] } | null) {
  const tiers = productTiers(product, shop);
  return tiers.map((item, i) => {
    const next = tiers[i + 1];
    const price = `${rp(item.price_per_kg_rp)} / kg`;
    const fromLabel = num(item.min_kg, item.min_kg % 1 ? 1 : 0);
    if (!next) return `${fromLabel} kg ke atas: ${price}`;
    const until = num(next.min_kg, next.min_kg % 1 ? 1 : 0);
    return `${fromLabel}–${until} kg: ${price}`;
  });
}

export function periodBounds(period: Period, asOf = todayWIB(), from = "", to = "") {
  if (period === "today") return { from: asOf, to: asOf };
  if (period === "week") return { from: dateShift(asOf, -6), to: asOf };
  if (period === "days14") return { from: dateShift(asOf, -13), to: asOf };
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

export function picNameOf(sale: Sale) {
  return (sale.pic_name || sale.cashier_name || "Tanpa PJ").trim() || "Tanpa PJ";
}

export function picSummaries(sales: Sale[]) {
  const map = new Map<
    string,
    {
      name: string;
      total: number;
      grams: number;
      count: number;
      days: { day: string; total: number; grams: number; count: number }[];
    }
  >();
  for (const sale of sales) {
    const name = picNameOf(sale);
    const grams = sale.items.reduce((n, i) => n + i.grams, 0);
    const day = sale.occurred_at.slice(0, 10);
    let row = map.get(name);
    if (!row) {
      row = { name, total: 0, grams: 0, count: 0, days: [] };
      map.set(name, row);
    }
    row.total += sale.total_rp;
    row.grams += grams;
    row.count += 1;
    let dayRow = row.days.find((item) => item.day === day);
    if (!dayRow) {
      dayRow = { day, total: 0, grams: 0, count: 0 };
      row.days.push(dayRow);
    }
    dayRow.total += sale.total_rp;
    dayRow.grams += grams;
    dayRow.count += 1;
  }
  for (const row of map.values()) {
    row.days.sort((a, b) => b.day.localeCompare(a.day));
  }
  return [...map.values()].sort((a, b) => b.total - a.total);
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
  const methods: PaymentMethod[] = ["cash", "qris", "transfer", "hutang"];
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

export function emptyShop(today = todayWIB()): ShopState {
  return {
    version: 1,
    products: [],
    batches: [],
    sales: [],
    users: SEED_ACCOUNTS.map((account) => ({ ...account })),
    ponds: [],
    losses: [],
    expenses: [],
    customers: [],
    deposits: [],
    stock_logs: [],
    officers: [],
    pj_fee_per_kg: {},
    pj_fee_rate_rp: 0,
    loss_reasons: LOSS_REASONS.map((item) => ({ ...item })),
    delete_pin: DEFAULT_DELETE_PIN,
    price_breaks: [...DEFAULT_PRICE_BREAKS],
    backup_cadence: "daily",
    backup_hour: 22,
    backup_folder: "Kasir Ikan Sidiq Backup",
    backup_targets: ["drive", "phone"],
    trash: [],
    seed_date: today,
  };
}

const DEMO_BATCH_CODES = new Set(["BT-01-A", "BT-01-B", "BT-02-A", "BT-03-A", "BT-04-A", "BT-04-X", "BT-05-A"]);
const DEMO_SUPPLIERS = new Set(["mitra tirta jaya", "sumber rezeki", "kolam pak budi"]);

export function stripDemo(shop: ShopState): ShopState {
  const next = structuredClone(shop);
  next.batches = (next.batches || []).filter(
    (batch) => !DEMO_BATCH_CODES.has(batch.batch_code) && !DEMO_SUPPLIERS.has((batch.supplier_name || "").trim().toLowerCase()),
  );
  next.sales = (next.sales || []).filter((sale) => !String(sale.receipt_no || "").startsWith("IKN-"));
  return next;
}

export function isDemoSeed(shop?: ShopState | null) {
  if (!shop) return true;
  const codes = (shop.batches || []).map((b) => b.batch_code);
  return codes.some((code) => DEMO_BATCH_CODES.has(code));
}

export function shopWeight(shop?: ShopState | null) {
  if (!shop || isDemoSeed(shop)) return 0;
  return (
    (shop.sales?.length || 0) * 1000 +
    (shop.stock_logs?.length || 0) * 20 +
    (shop.batches?.length || 0) * 10 +
    (shop.losses?.length || 0) * 10 +
    (shop.expenses?.length || 0) * 8 +
    (shop.customers?.length || 0) * 4 +
    (shop.deposits?.length || 0) * 8 +
    (shop.trash?.length || 0) +
    (shop.products?.filter((p) => p.photo).length || 0) * 50 +
    (shop.products?.length || 0)
  );
}

export function mergeShopCopies(shops: ShopState[]): ShopState {
  if (!shops.length) return emptyShop();
  const photosByProduct: Record<string, string> = {};
  const sales = new Map<string, Sale>();
  const batches = new Map<string, Batch>();
  const logs = new Map<string, StockLog>();
  const losses = new Map<string, StockLoss>();
  const expenses = new Map<string, Expense>();
  const customers = new Map<string, Customer>();
  const deposits = new Map<string, Deposit>();
  const products = new Map<string, Product>();
  const officers = new Map<string, Officer>();
  const ponds = new Map<string, Pond>();
  const users = new Map<string, AccountRecord>();
  let best = emptyShop();
  for (const raw of shops) {
    for (const product of raw.products || []) {
      if (product.photo) {
        photosByProduct[product.id] = product.photo;
        photosByProduct[product.name.toLowerCase()] = product.photo;
      }
    }
    const shop = stripDemo(raw);
    if (shopWeight(shop) >= shopWeight(best)) best = shop;
    for (const product of shop.products) products.set(product.id, product);
    for (const sale of shop.sales) sales.set(sale.id || sale.receipt_no, sale);
    for (const batch of shop.batches) batches.set(batch.id || batch.batch_code, batch);
    for (const log of shop.stock_logs || []) logs.set(log.id, log);
    for (const loss of shop.losses || []) losses.set(loss.id, loss);
    for (const expense of shop.expenses || []) expenses.set(expense.id, expense);
    for (const customer of shop.customers || []) {
      const prev = customers.get(customer.id);
      if (!prev || (customer.updated_at || "") >= (prev.updated_at || "")) customers.set(customer.id, customer);
    }
    for (const deposit of shop.deposits || []) deposits.set(deposit.id, deposit);
    for (const officer of shop.officers || []) {
      officers.set(officer.name.toLowerCase(), officer);
    }
    for (const pond of shop.ponds || []) ponds.set(pond.id, pond);
    for (const user of shop.users || []) users.set(user.username.toLowerCase(), user);
  }
  const shop = structuredClone(best);
  if (products.size) shop.products = [...products.values()];
  shop.sales = [...sales.values()].sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
  shop.batches = [...batches.values()];
  shop.stock_logs = [...logs.values()];
  shop.losses = [...losses.values()];
  shop.expenses = [...expenses.values()].sort((a, b) => b.occurred_on.localeCompare(a.occurred_on) || b.created_at.localeCompare(a.created_at));
  shop.customers = [...customers.values()].sort((a, b) => a.name.localeCompare(b.name, "id"));
  shop.deposits = [...deposits.values()].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const last = shops[shops.length - 1];
  shop.officers = orderByLast(officers, last.officers || [], (item) => item.name.toLowerCase());
  shop.ponds = orderByLast(ponds, last.ponds || [], (item) => item.id);
  if (users.size) shop.users = [...users.values()];
  for (const product of shop.products) {
    if (!product.photo) {
      product.photo = photosByProduct[product.id] || photosByProduct[product.name.toLowerCase()] || "";
    }
  }
  const marks: NonNullable<ShopState["fee_marks"]> = {};
  for (const raw of shops) {
    for (const [key, mark] of Object.entries(raw.fee_marks || {})) {
      if (!mark || typeof mark.at !== "string") continue;
      const prev = marks[key];
      if (!prev || mark.at > prev.at) marks[key] = mark;
    }
  }
  shop.fee_marks = marks;
  const paid: NonNullable<ShopState["pj_fee_paid"]> = {};
  for (const raw of shops) {
    for (const [key, mark] of Object.entries(raw.pj_fee_paid || {})) {
      if (!mark || typeof mark.at !== "string" || !Number.isFinite(mark.amount)) continue;
      const prev = paid[key];
      if (!prev || mark.at > prev.at) paid[key] = mark;
    }
  }
  shop.pj_fee_paid = paid;
  return shop;
}

export function pickRicherShop(remote: ShopState | null, local: ShopState | null): ShopState {
  return mergeShopCopies([local, remote].filter(Boolean) as ShopState[]);
}

function orderByLast<T>(items: Map<string, T>, last: T[], keyOf: (item: T) => string) {
  const seen = new Set<string>();
  const ordered: T[] = [];
  for (const item of last) {
    const key = keyOf(item);
    const full = items.get(key);
    if (!full || seen.has(key)) continue;
    seen.add(key);
    ordered.push(full);
  }
  for (const [key, item] of items) {
    if (seen.has(key)) continue;
    seen.add(key);
    ordered.push(item);
  }
  return ordered;
}

function slimForCache(shop: ShopState): ShopState {
  const dropData = (photos?: string[]) => (photos || []).filter((src) => src && !src.startsWith("data:"));
  return {
    ...shop,
    products: shop.products.map((p) => ({ ...p, photo: p.photo?.startsWith("data:") ? "" : p.photo })),
    batches: shop.batches.map((b) => ({ ...b, photos: dropData(b.photos) })),
    sales: shop.sales.map((s) => ({ ...s, photos: dropData(s.photos) })),
    losses: (shop.losses || []).map((l) => ({ ...l, photos: dropData(l.photos) })),
    stock_logs: (shop.stock_logs || []).map((l) => ({ ...l, photos: dropData(l.photos) })),
  };
}

export function saveDemo(next: ShopState, storageKey: string) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(slimForCache(next)));
  } catch {
    try {
      localStorage.removeItem(storageKey);
      localStorage.removeItem(storageKey + ".backups");
      localStorage.setItem(storageKey, JSON.stringify(slimForCache(next)));
    } catch {
      /* Neon adalah penyimpanan utama. Cache HP boleh gagal. */
    }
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

export function loadAllStored(): ShopState[] {
  if (typeof window === "undefined") return [];
  const shops: ShopState[] = [];
  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i) || "";
    if (!key.startsWith("ikanin.shop")) continue;
    const parsed = loadStored(key);
    if (parsed) shops.push(parsed);
  }
  return shops;
}

export function upsertProduct(
  state: ShopState,
  payload: {
    id?: string | null;
    name: string;
    category: string;
    price_per_kg_rp: number;
    price_tiers?: { min_kg: number; price_per_kg_rp: number }[];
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
    pond_id: string;
    initial_grams: number;
    cost_per_kg_rp: number;
    supplier_name: string;
    received_on: string;
    expires_on: string;
    batch_code?: string;
    photos?: string[];
    pic_name?: string;
  },
  today = todayWIB(),
): ShopState {
  const next = structuredClone(state);
  if (!next.products.some((p) => p.id === payload.product_id && p.active)) {
    throw new Error("Pilih ikan aktif.");
  }
  if (!(next.ponds || []).some((p) => p.id === payload.pond_id && p.active)) {
    throw new Error("Pilih kolam yang aktif.");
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
    pond_id: payload.pond_id,
    batch_code: code,
    received_on: payload.received_on,
    expires_on: payload.expires_on,
    initial_grams: payload.initial_grams,
    remaining_grams: payload.initial_grams,
    cost_per_kg_rp: payload.cost_per_kg_rp,
    supplier_name: payload.supplier_name,
    photos: payload.photos || [],
    created_at: new Date().toISOString(),
    created_by: payload.pic_name || "",
  });
  return next;
}

export function updateBatch(
  state: ShopState,
  batchId: string,
  payload: {
    product_id: string;
    pond_id: string;
    initial_grams: number;
    cost_per_kg_rp: number;
    supplier_name: string;
    received_on: string;
    expires_on: string;
    batch_code?: string;
    photos?: string[];
    pic_name?: string;
  },
  today = todayWIB(),
): ShopState {
  const next = structuredClone(state);
  const batch = next.batches.find((b) => b.id === batchId);
  if (!batch) throw new Error("Pembelian tidak ditemukan.");
  if (!next.products.some((p) => p.id === payload.product_id && p.active)) {
    throw new Error("Pilih ikan aktif.");
  }
  if (!(next.ponds || []).some((p) => p.id === payload.pond_id && p.active)) {
    throw new Error("Pilih kolam yang aktif.");
  }
  if (payload.received_on > today || payload.expires_on < payload.received_on) {
    throw new Error("Tanggal masuk atau batas simpan tidak valid.");
  }
  const sold = batch.initial_grams - batch.remaining_grams;
  if (payload.initial_grams < sold) {
    throw new Error("Berat masuk tidak boleh kurang dari yang sudah terjual.");
  }
  const code = (payload.batch_code || batch.batch_code).trim();
  if (next.batches.some((b) => b.id !== batchId && b.batch_code === code)) {
    throw new Error("Kode batch sudah dipakai.");
  }
  const diff = payload.initial_grams - batch.initial_grams;
  batch.product_id = payload.product_id;
  batch.pond_id = payload.pond_id;
  batch.batch_code = code;
  batch.received_on = payload.received_on;
  batch.expires_on = payload.expires_on;
  batch.initial_grams = payload.initial_grams;
  batch.remaining_grams = batch.remaining_grams + diff;
  batch.cost_per_kg_rp = payload.cost_per_kg_rp;
  batch.supplier_name = payload.supplier_name;
  if (payload.photos) batch.photos = payload.photos;
  const product = productOf(next, payload.product_id);
  const pond = (next.ponds || []).find((p) => p.id === payload.pond_id);
  next.stock_logs = [
    {
      id: uid(),
      at: new Date().toISOString(),
      actor: payload.pic_name || "",
      pic_name: payload.pic_name || "",
      kind: "edit" as const,
      product_id: payload.product_id,
      product_name: product?.name || "Ikan",
      pond_id: payload.pond_id,
      pond_name: pond?.name || "Kolam",
      grams: diff,
      note: "Ubah pembelian" + (payload.supplier_name ? " · " + payload.supplier_name : ""),
      photos: payload.photos || batch.photos || [],
      batch_id: batch.id,
    },
    ...(next.stock_logs || []),
  ].slice(0, 500);
  return next;
}

export function deleteBatch(state: ShopState, batchId: string): ShopState {
  const next = structuredClone(state);
  const index = next.batches.findIndex((b) => b.id === batchId);
  if (index < 0) throw new Error("Pembelian tidak ditemukan.");
  const batch = next.batches[index];
  const fish = productOf(next, batch.product_id)?.name || "Ikan";
  const pond = (next.ponds || []).find((p) => p.id === (batch.pond_id || "pond-1"))?.name || "Kolam";
  parkTrash(next, {
    kind: "batch",
    label: batch.supplier_name || "Tanpa supplier",
    detail: `${fish} · ${pond} · ${kg(batch.initial_grams)}`,
    batch,
  });
  next.stock_logs = [
    {
      id: uid(),
      at: new Date().toISOString(),
      actor: "",
      kind: "delete" as const,
      product_id: batch.product_id,
      product_name: fish,
      pond_id: batch.pond_id || "pond-1",
      pond_name: pond,
      grams: -batch.remaining_grams,
      note: "Hapus pembelian, sisa stok masuk tempat sampah.",
      photos: batch.photos || [],
      batch_id: batch.id,
    },
    ...(next.stock_logs || []),
  ].slice(0, 500);
  next.batches.splice(index, 1);
  return next;
}

export function addPond(state: ShopState, name: string): ShopState {
  const next = structuredClone(state);
  const ponds = next.ponds?.length ? next.ponds : [];
  const label = name.trim();
  if (label.length < 2) throw new Error("Nama kolam terlalu pendek.");
  if (ponds.some((p) => p.name.toLowerCase() === label.toLowerCase())) {
    throw new Error("Nama kolam sudah ada.");
  }
  ponds.push({
    id: "pond-" + uid().slice(0, 6),
    name: label,
    kind: "biofloc",
    active: true,
  });
  next.ponds = ponds;
  return next;
}

export function renamePond(state: ShopState, pondId: string, name: string): ShopState {
  const next = structuredClone(state);
  const ponds = next.ponds?.length ? next.ponds : [];
  const pond = ponds.find((p) => p.id === pondId);
  if (!pond || !pond.active) throw new Error("Kolam tidak ditemukan.");
  const label = name.trim();
  if (label.length < 2) throw new Error("Nama kolam terlalu pendek.");
  if (ponds.some((p) => p.id !== pondId && p.active && p.name.toLowerCase() === label.toLowerCase())) {
    throw new Error("Nama kolam sudah ada.");
  }
  pond.name = label;
  next.ponds = ponds;
  return next;
}

export function deletePond(state: ShopState, pondId: string): ShopState {
  const next = structuredClone(state);
  const ponds = next.ponds?.length ? next.ponds : [];
  const pond = ponds.find((p) => p.id === pondId);
  if (!pond || !pond.active) throw new Error("Kolam tidak ditemukan.");
  if (ponds.filter((p) => p.active).length <= 1) {
    throw new Error("Minimal satu kolam harus tersisa.");
  }
  pond.active = false;
  next.ponds = ponds;
  return next;
}

export function movePond(state: ShopState, pondId: string, dir: -1 | 1): ShopState {
  const next = structuredClone(state);
  const ponds = next.ponds?.length ? next.ponds : [];
  const active = ponds.map((pond, index) => ({ pond, index })).filter((item) => item.pond.active);
  const at = active.findIndex((item) => item.pond.id === pondId);
  const swap = at + dir;
  if (at < 0 || swap < 0 || swap >= active.length) return state;
  const i = active[at].index;
  const j = active[swap].index;
  const hold = ponds[i];
  ponds[i] = ponds[j];
  ponds[j] = hold;
  next.ponds = ponds;
  return next;
}

export function appendStockLog(state: ShopState, entry: Omit<StockLog, "id" | "at">): ShopState {
  const next = structuredClone(state);
  next.stock_logs = [
    { id: uid(), at: new Date().toISOString(), ...entry },
    ...(next.stock_logs || []),
  ].slice(0, 500);
  return next;
}

export function logPhotos(shop: ShopState, log: StockLog): string[] {
  if (log.photos?.length) return log.photos;
  if (log.batch_id) {
    const batch = shop.batches.find((item) => item.id === log.batch_id);
    if (batch?.photos?.length) return batch.photos;
  }
  if (log.loss_id) {
    const loss = (shop.losses || []).find((item) => item.id === log.loss_id);
    if (loss?.photos?.length) return loss.photos;
  }
  const day = log.at.slice(0, 10);
  const grams = Math.abs(log.grams);
  if (log.kind === "in" || log.kind === "edit" || log.kind === "delete" || log.kind === "adjust") {
    const match = shop.batches.find(
      (batch) =>
        batch.product_id === log.product_id &&
        (batch.pond_id || "pond-1") === log.pond_id &&
        Boolean(batch.photos?.length) &&
        (batch.received_on === day || (batch.created_at || "").slice(0, 10) === day) &&
        Math.abs(batch.initial_grams - grams) < 80,
    );
    if (match?.photos?.length) return match.photos;
  }
  if (log.kind.startsWith("loss")) {
    const match = (shop.losses || []).find(
      (loss) =>
        loss.product_id === log.product_id &&
        loss.pond_id === log.pond_id &&
        Boolean(loss.photos?.length) &&
        (loss.occurred_on === day || (loss.created_at || "").slice(0, 10) === day) &&
        Math.abs(loss.grams - grams) < 80,
    );
    if (match?.photos?.length) return match.photos;
  }
  return [];
}

export function logKindLabel(kind: StockLog["kind"]) {
  if (kind === "in") return "Stok masuk";
  if (kind === "edit") return "Ubah pembelian";
  if (kind === "delete") return "Hapus pembelian";
  if (kind === "adjust") return "Koreksi stok";
  if (kind === "loss") return "Ikan bermasalah";
  if (kind === "loss-edit") return "Ubah bermasalah";
  if (kind === "loss-delete") return "Hapus bermasalah";
  return "Perubahan stok";
}

export function recordLoss(
  state: ShopState,
  payload: {
    product_id: string;
    pond_id: string;
    grams: number;
    reason: LossReason;
    note: string;
    occurred_on: string;
    photos: string[];
    actor: string;
  },
  today = todayWIB(),
): ShopState {
  if (!Number.isSafeInteger(payload.grams) || payload.grams <= 0) {
    throw new Error("Berat ikan bermasalah tidak valid.");
  }
  const next = structuredClone(state);
  consumeGrams(next, payload.product_id, payload.grams, payload.occurred_on, today, payload.pond_id);
  const product = productOf(next, payload.product_id);
  const pond = (next.ponds || []).find((p) => p.id === payload.pond_id);
  const loss: StockLoss = {
    id: uid(),
    occurred_on: payload.occurred_on,
    created_at: new Date().toISOString(),
    product_id: payload.product_id,
    pond_id: payload.pond_id,
    grams: payload.grams,
    reason: payload.reason,
    note: payload.note.trim(),
    photos: payload.photos,
    actor: payload.actor,
  };
  next.losses = [loss, ...(next.losses || [])];
  next.stock_logs = [
    {
      id: uid(),
      at: new Date().toISOString(),
      actor: payload.actor,
      kind: "loss" as const,
      product_id: payload.product_id,
      product_name: product?.name || "Ikan",
      pond_id: payload.pond_id,
      pond_name: pond?.name || "Kolam",
      grams: -payload.grams,
      note: "Ikan bermasalah · " + payload.reason + (payload.note ? " · " + payload.note : ""),
      photos: payload.photos || [],
      loss_id: loss.id,
    },
    ...(next.stock_logs || []),
  ].slice(0, 500);
  return next;
}

export function updateLoss(
  state: ShopState,
  lossId: string,
  payload: {
    product_id: string;
    pond_id: string;
    grams: number;
    reason: LossReason;
    note: string;
    occurred_on: string;
    photos: string[];
    actor: string;
  },
  today = todayWIB(),
): ShopState {
  const current = (state.losses || []).find((item) => item.id === lossId);
  if (!current) throw new Error("Catatan ikan bermasalah tidak ditemukan.");
  const next = structuredClone(state);
  restoreGrams(next, current.product_id, current.grams, current.pond_id);
  consumeGrams(next, payload.product_id, payload.grams, payload.occurred_on, today, payload.pond_id);
  const product = productOf(next, payload.product_id);
  const pond = (next.ponds || []).find((p) => p.id === payload.pond_id);
  next.losses = (next.losses || []).map((item) =>
    item.id === lossId
      ? {
          ...item,
          product_id: payload.product_id,
          pond_id: payload.pond_id,
          grams: payload.grams,
          reason: payload.reason,
          note: payload.note.trim(),
          occurred_on: payload.occurred_on,
          photos: payload.photos,
          actor: payload.actor,
        }
      : item,
  );
  next.stock_logs = [
    {
      id: uid(),
      at: new Date().toISOString(),
      actor: payload.actor,
      kind: "loss-edit" as const,
      product_id: payload.product_id,
      product_name: product?.name || "Ikan",
      pond_id: payload.pond_id,
      pond_name: pond?.name || "Kolam",
      grams: payload.grams - current.grams,
      note: "Ubah ikan bermasalah · " + payload.reason,
      photos: payload.photos || [],
      loss_id: lossId,
    },
    ...(next.stock_logs || []),
  ].slice(0, 500);
  return next;
}

export function deleteLoss(state: ShopState, lossId: string, actor: string): ShopState {
  const current = (state.losses || []).find((item) => item.id === lossId);
  if (!current) throw new Error("Catatan ikan bermasalah tidak ditemukan.");
  const next = structuredClone(state);
  restoreGrams(next, current.product_id, current.grams, current.pond_id);
  parkTrash(next, {
    kind: "loss",
    label: current.reason || "Ikan bermasalah",
    detail: `${productOf(next, current.product_id)?.name || "Ikan"} · ${kg(current.grams)}`,
    loss: current,
  });
  next.losses = (next.losses || []).filter((item) => item.id !== lossId);
  const product = productOf(next, current.product_id);
  const pond = (next.ponds || []).find((p) => p.id === current.pond_id);
  next.stock_logs = [
    {
      id: uid(),
      at: new Date().toISOString(),
      actor,
      kind: "loss-delete" as const,
      product_id: current.product_id,
      product_name: product?.name || "Ikan",
      pond_id: current.pond_id,
      pond_name: pond?.name || "Kolam",
      grams: current.grams,
      note: "Hapus catatan ikan bermasalah, stok dikembalikan.",
      photos: current.photos || [],
      loss_id: current.id,
    },
    ...(next.stock_logs || []),
  ].slice(0, 500);
  return next;
}

export function setSellableStock(
  state: ShopState,
  productId: string,
  targetGrams: number,
  pondId: string,
  today = todayWIB(),
): ShopState {
  if (!Number.isSafeInteger(targetGrams) || targetGrams < 0) {
    throw new Error("Stok siap jual tidak valid.");
  }
  const current = stockOf(state, productId, today);
  const diff = targetGrams - current;
  if (diff === 0) return state;
  if (diff > 0) {
    return addBatch(
      state,
      {
        product_id: productId,
        pond_id: pondId,
        initial_grams: diff,
        cost_per_kg_rp: 0,
        supplier_name: "Koreksi stok",
        received_on: today,
        expires_on: dateShift(today, 90),
        batch_code: "STOK-" + today.replaceAll("-", "") + "-" + uid().slice(0, 4).toUpperCase(),
      },
      today,
    );
  }
  const next = structuredClone(state);
  consumeGrams(next, productId, -diff, today, today);
  return next;
}

export function setPondProductStock(
  state: ShopState,
  productId: string,
  pondId: string,
  targetGrams: number,
  today = todayWIB(),
): ShopState {
  if (!Number.isSafeInteger(targetGrams) || targetGrams < 0) {
    throw new Error("Stok kolam tidak valid.");
  }
  const current = stockOf(state, productId, today, pondId);
  const diff = targetGrams - current;
  if (diff === 0) return state;
  if (diff > 0) {
    return addBatch(
      state,
      {
        product_id: productId,
        pond_id: pondId,
        initial_grams: diff,
        cost_per_kg_rp: 0,
        supplier_name: "Koreksi stok kolam",
        received_on: today,
        expires_on: dateShift(today, 90),
        batch_code: "KOLAM-" + today.replaceAll("-", "") + "-" + uid().slice(0, 4).toUpperCase(),
      },
      today,
    );
  }
  const next = structuredClone(state);
  consumeGrams(next, productId, -diff, today, today, pondId);
  return next;
}

export function transferPondStock(
  state: ShopState,
  productId: string,
  fromId: string,
  toId: string,
  grams: number,
  today = todayWIB(),
): ShopState {
  if (!Number.isSafeInteger(grams) || grams <= 0) throw new Error("Berat pindah tidak valid.");
  if (fromId === toId) throw new Error("Kolam asal dan tujuan harus berbeda.");
  const next = structuredClone(state);
  const to = (next.ponds || []).find((p) => p.id === toId && p.active);
  const from = (next.ponds || []).find((p) => p.id === fromId);
  if (!to || !from) throw new Error("Kolam tidak ditemukan.");
  if (stockOf(next, productId, today, fromId) < grams) throw new Error("Stok kolam asal tidak cukup.");
  consumeGrams(next, productId, grams, today, today, fromId);
  const product = productOf(next, productId);
  const batchId = uid();
  next.batches.push({
    id: batchId,
    product_id: productId,
    pond_id: toId,
    batch_code: "PINDAH-" + today.replaceAll("-", "") + "-" + uid().slice(0, 4).toUpperCase(),
    received_on: today,
    expires_on: dateShift(today, 90),
    initial_grams: grams,
    remaining_grams: grams,
    cost_per_kg_rp: 0,
    supplier_name: "Pindah dari " + from.name,
    photos: [],
    created_at: new Date().toISOString(),
  });
  next.stock_logs = [
    {
      id: uid(),
      at: new Date().toISOString(),
      actor: "",
      kind: "adjust" as const,
      product_id: productId,
      product_name: product?.name || "Ikan",
      pond_id: toId,
      pond_name: from.name + " → " + to.name,
      grams,
      note: "Pindah stok antar kolam",
      photos: [],
      batch_id: batchId,
    },
    ...(next.stock_logs || []),
  ].slice(0, 500);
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
    const pondId = item.pond_id || "pond-1";
    const pondName = (next.ponds || []).find((pond) => pond.id === pondId)?.name || "Kolam 1";
    const candidates = next.batches
      .filter(
        (b) =>
          b.product_id === p.id &&
          (b.pond_id || "pond-1") === pondId &&
          b.remaining_grams > 0 &&
          b.received_on <= saleDay,
      )
      .sort((a, b) => a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id));
    if (candidates.reduce((a, b) => a + b.remaining_grams, 0) < item.grams) {
      throw new Error(`Stok ${p.name} di ${pondName} tidak cukup.`);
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
      unit_price_kg_rp: item.unit_price_kg_rp && item.unit_price_kg_rp > 0 ? item.unit_price_kg_rp : p.price_per_kg_rp,
      line_total_rp: lineTotal(item.grams, item.unit_price_kg_rp && item.unit_price_kg_rp > 0 ? item.unit_price_kg_rp : p.price_per_kg_rp),
      cost_rp: cost,
      pond_id: pondId,
      pond_name: pondName,
    });
  }
  const total = lines.reduce((a, i) => a + i.line_total_rp, 0);
  if (payload.expected_total_rp !== total) throw new Error("Harga berubah. Periksa ulang pesanan.");
  const hutang = payload.payment_method === "hutang";
  if (!hutang && payload.paid_rp < total) throw new Error("Uang diterima belum mencukupi.");
  const sale: Sale = {
    id: uid(),
    receipt_no: "PIS-" + today.replaceAll("-", "").slice(2) + "-" + uid().slice(0, 5).toUpperCase(),
    request_key: payload.request_key,
    occurred_at: payload.occurred_at,
    recorded_at: new Date().toISOString(),
    customer_label: payload.customer_label,
    customer_phone: payload.customer_phone || "",
    payment_method: payload.payment_method,
    paid_rp: hutang ? 0 : payload.paid_rp,
    total_rp: total,
    items: lines,
    photos: payload.photos || [],
    cashier_name: payload.cashier_name || "",
    pic_name: payload.pic_name || "",
    scale_note: payload.scale_note || "",
  };
  next.sales.push(sale);
  next.sales.sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
  return { state: next, sale };
}

function restoreGrams(state: ShopState, productId: string, grams: number, pondId?: string) {
  let left = grams;
  const batches = state.batches
    .filter((b) => b.product_id === productId && (!pondId || (b.pond_id || "pond-1") === pondId))
    .sort((a, b) => b.received_on.localeCompare(a.received_on) || b.id.localeCompare(a.id));
  for (const batch of batches) {
    if (left <= 0) break;
    const room = Math.max(0, batch.initial_grams - batch.remaining_grams);
    const add = Math.min(room, left);
    batch.remaining_grams += add;
    left -= add;
  }
  if (left > 0 && batches[0]) batches[0].remaining_grams += left;
}

function consumeGrams(state: ShopState, productId: string, grams: number, saleDay: string, today: string, pondId?: string) {
  const product = state.products.find((p) => p.id === productId);
  const candidates = state.batches
    .filter(
      (b) =>
        b.product_id === productId &&
        (!pondId || (b.pond_id || "pond-1") === pondId) &&
        b.remaining_grams > 0 &&
        b.received_on <= saleDay,
    )
    .sort((a, b) => a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id));
  if (candidates.reduce((a, b) => a + b.remaining_grams, 0) < grams) {
    throw new Error(`Stok ${product?.name || "ikan"} tidak cukup.`);
  }
  let needed = grams;
  let cost = 0;
  for (const batch of candidates) {
    const take = Math.min(needed, batch.remaining_grams);
    batch.remaining_grams -= take;
    needed -= take;
    cost += lineTotal(take, batch.cost_per_kg_rp);
    if (!needed) break;
  }
  return cost;
}

function parkTrash(state: ShopState, item: Omit<TrashItem, "id" | "deleted_at" | "expires_at">) {
  const today = todayWIB();
  const entry: TrashItem = {
    ...item,
    id: "trash-" + uid(),
    deleted_at: new Date().toISOString(),
    expires_at: dateShift(today, 7),
  };
  state.trash = [entry, ...(state.trash || [])].slice(0, 200);
}

export function sweepTrash(state: ShopState, today = todayWIB()): ShopState {
  const list = state.trash || [];
  const kept = list.filter((item) => item.expires_at >= today);
  if (kept.length === list.length) return state;
  return { ...state, trash: kept };
}

export function restoreTrash(state: ShopState, trashId: string, today = todayWIB()): ShopState {
  const next = structuredClone(state);
  const list = next.trash || [];
  const index = list.findIndex((item) => item.id === trashId);
  if (index < 0) throw new Error("Data tidak ada di tempat pemulihan.");
  const item = list[index];
  if (item.expires_at < today) throw new Error("Sudah lewat 7 hari, data terhapus permanen.");
  if (item.kind === "sale" && item.sale) {
    if (next.sales.some((sale) => sale.id === item.sale!.id)) throw new Error("Transaksi itu sudah ada lagi.");
    for (const line of item.sale.items) {
      consumeGrams(next, line.product_id, line.grams, item.sale.occurred_at.slice(0, 10), today, line.pond_id);
    }
    next.sales = [item.sale, ...next.sales].sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
  } else if (item.kind === "batch" && item.batch) {
    if (next.batches.some((batch) => batch.id === item.batch!.id)) throw new Error("Pembelian itu sudah ada lagi.");
    next.batches = [item.batch, ...next.batches];
  } else if (item.kind === "loss" && item.loss) {
    if ((next.losses || []).some((loss) => loss.id === item.loss!.id)) throw new Error("Catatan itu sudah ada lagi.");
    consumeGrams(next, item.loss.product_id, item.loss.grams, item.loss.occurred_on, today, item.loss.pond_id);
    next.losses = [item.loss, ...(next.losses || [])];
  } else if (item.kind === "log" && item.log) {
    if ((next.stock_logs || []).some((log) => log.id === item.log!.id)) throw new Error("Riwayat itu sudah ada lagi.");
    next.stock_logs = [item.log, ...(next.stock_logs || [])];
  } else {
    throw new Error("Data pemulihan rusak.");
  }
  list.splice(index, 1);
  next.trash = list;
  return next;
}

export function deleteStockLog(state: ShopState, id: string): ShopState {
  const next = structuredClone(state);
  const list = next.stock_logs || [];
  const index = list.findIndex((log) => log.id === id);
  if (index < 0) throw new Error("Riwayat tidak ditemukan.");
  const log = list[index];
  parkTrash(next, {
    kind: "log",
    label: log.product_name + " · " + log.pond_name,
    detail: logKindLabel(log.kind) + " · " + (log.pic_name || log.actor),
    log,
  });
  list.splice(index, 1);
  next.stock_logs = list;
  return next;
}

export function dropTrash(state: ShopState, trashId: string): ShopState {
  const next = structuredClone(state);
  next.trash = (next.trash || []).filter((item) => item.id !== trashId);
  return next;
}

export function deleteSale(state: ShopState, id: string): ShopState {
  const next = structuredClone(state);
  const index = next.sales.findIndex((s) => s.id === id);
  if (index < 0) throw new Error("Transaksi tidak ditemukan.");
  const sale = next.sales[index];
  for (const item of sale.items) restoreGrams(next, item.product_id, item.grams, item.pond_id);
  parkTrash(next, {
    kind: "sale",
    label: sale.receipt_no.replace(/^IKN-/, "PIS-"),
    detail: `${sale.customer_label || "Pelanggan"} · ${rp(sale.total_rp)}`,
    sale,
  });
  next.sales.splice(index, 1);
  return next;
}

export function updateSale(state: ShopState, id: string, patch: SaleEdit, today = todayWIB()): ShopState {
  const next = structuredClone(state);
  const sale = next.sales.find((s) => s.id === id);
  if (!sale) throw new Error("Transaksi tidak ditemukan.");
  if (!patch.items.length) throw new Error("Transaksi harus punya minimal satu ikan.");
  if (patch.paid_rp < 0) throw new Error("Nominal bayar tidak valid.");
  const saleDay = patch.occurred_at.slice(0, 10);
  const oldByKey = new Map<string, number>();
  for (const item of sale.items) {
    const key = item.product_id + "|" + (item.pond_id || "pond-1");
    oldByKey.set(key, (oldByKey.get(key) || 0) + item.grams);
  }
  const newByKey = new Map<string, number>();
  for (const item of patch.items) {
    if (!Number.isSafeInteger(item.grams) || item.grams < 1) throw new Error("Berat tidak valid.");
    const key = item.product_id + "|" + (item.pond_id || "pond-1");
    newByKey.set(key, (newByKey.get(key) || 0) + item.grams);
  }
  for (const [key, oldGrams] of oldByKey) {
    const nextGrams = newByKey.get(key) || 0;
    const [productId, pondId] = key.split("|");
    if (oldGrams > nextGrams) restoreGrams(next, productId, oldGrams - nextGrams, pondId);
  }
  for (const [key, nextGrams] of newByKey) {
    const oldGrams = oldByKey.get(key) || 0;
    const [productId, pondId] = key.split("|");
    if (nextGrams > oldGrams) consumeGrams(next, productId, nextGrams - oldGrams, saleDay, today, pondId);
  }
  const lines: Sale["items"] = patch.items.map((item) => {
    const previous = sale.items.find((i) => i.product_id === item.product_id && (i.pond_id || "pond-1") === (item.pond_id || "pond-1"));
    const product = next.products.find((p) => p.id === item.product_id);
    const unit = previous?.unit_price_kg_rp || product?.price_per_kg_rp || 0;
    const ratio = previous && previous.grams ? item.grams / previous.grams : 1;
    return {
      product_id: item.product_id,
      product_name: previous?.product_name || product?.name || "Ikan",
      grams: item.grams,
      pieces: item.pieces,
      weight_source: previous?.weight_source || "measured",
      estimated_grams_each: previous?.estimated_grams_each || null,
      unit_price_kg_rp: unit,
      line_total_rp: lineTotal(item.grams, unit),
      cost_rp: Math.round((previous?.cost_rp || 0) * ratio),
      pond_id: item.pond_id || previous?.pond_id,
      pond_name: previous?.pond_name,
    };
  });
  const total = lines.reduce((a, i) => a + i.line_total_rp, 0);
  const hutang = patch.payment_method === "hutang";
  if (!hutang && patch.paid_rp < total) throw new Error("Uang diterima belum mencukupi.");
  sale.customer_label = patch.customer_label;
  sale.occurred_at = patch.occurred_at;
  sale.payment_method = patch.payment_method;
  sale.paid_rp = hutang ? (sale.debt_cleared_at ? total : 0) : patch.paid_rp;
  if (!hutang) {
    sale.debt_cleared_at = undefined;
    sale.debt_cleared_by = undefined;
  }
  sale.photos = patch.photos;
  if (patch.pic_name) sale.pic_name = patch.pic_name;
  sale.items = lines;
  sale.total_rp = total;
  next.sales.sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
  return next;
}

export function settleSaleDebt(state: ShopState, id: string, cleared: boolean, actor: string): ShopState {
  const next = structuredClone(state);
  const sale = next.sales.find((item) => item.id === id);
  if (!sale) throw new Error("Transaksi tidak ditemukan.");
  if (sale.payment_method !== "hutang") throw new Error("Transaksi ini bukan hutang.");
  if (cleared) {
    sale.debt_cleared_at = new Date().toISOString();
    sale.debt_cleared_by = actor;
    sale.paid_rp = sale.total_rp;
  } else {
    sale.debt_cleared_at = undefined;
    sale.debt_cleared_by = undefined;
    sale.paid_rp = 0;
  }
  return next;
}

export function cartGrams(cart: CartItem[], id: string, pondId?: string): number {
  return cart.filter((x) => x.product_id === id && (!pondId || x.pond_id === pondId)).reduce((s, x) => s + x.grams, 0);
}

export function cartPrice(state: ShopState, item: CartItem): number {
  if (item.unit_price_kg_rp && item.unit_price_kg_rp > 0) return item.unit_price_kg_rp;
  return productOf(state, item.product_id)?.price_per_kg_rp || 0;
}

export function cartTotal(state: ShopState, cart: CartItem[]): number {
  return cart.reduce((s, x) => s + lineTotal(x.grams, cartPrice(state, x)), 0);
}
