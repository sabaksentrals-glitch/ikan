// @ts-nocheck
export var DAYS_ID = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];
export var MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
export var MONTHS_SHORT_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];
export var WEEKDAYS_SHORT_ID = [
  "Min",
  "Sen",
  "Sel",
  "Rab",
  "Kam",
  "Jum",
  "Sab",
];
export function parseDay(d) {
  return new Date(d.slice(0, 10) + "T12:00:00Z");
}
export function todayWIB() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}`;
}
export function nowLocal() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) =>
    parts.find((p) => p.type === t)?.value.padStart(2, "0") ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}
export function dateShift(str, n) {
  const d = new Date(str + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export function daysBetween(from, to) {
  const a = Date.parse(from.slice(0, 10) + "T12:00:00Z");
  const b = Date.parse(to.slice(0, 10) + "T12:00:00Z");
  return Math.max(1, Math.round((b - a) / 864e5) + 1);
}
export function dateText(
  d,
  options = {
    day: "numeric",
    month: "short",
    year: "numeric",
  },
) {
  const dt = parseDay(d);
  const day = dt.getUTCDate();
  const month = dt.getUTCMonth();
  const year = dt.getUTCFullYear();
  const weekday = dt.getUTCDay();
  if (options.weekday === "long")
    return `${DAYS_ID[weekday]}, ${day} ${MONTHS_ID[month]} ${year}`;
  if (options.weekday === "short" && !options.day)
    return WEEKDAYS_SHORT_ID[weekday];
  const monthName =
    options.month === "long" ? MONTHS_ID[month] : MONTHS_SHORT_ID[month];
  if (options.year) return `${day} ${monthName} ${year}`;
  return `${day} ${monthName}`;
}
export function fmtTime(d) {
  return d.slice(11, 16).replace(":", ".");
}
export function rp(n) {
  return (
    "Rp " +
    Math.round(n || 0)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
  );
}
export function rpShort(n) {
  const v = Math.round(n || 0);
  if (v >= 1e6) return "Rp " + num(v / 1e6) + " jt";
  if (v >= 1e3) return "Rp " + num(v / 1e3, 0) + " rb";
  return rp(v);
}
export function num(n, digits = 1) {
  const val = Number(n || 0);
  const [intPart, frac] = (
    digits === 0 ? String(Math.round(val)) : String(Number(val.toFixed(digits)))
  ).split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  if (!frac) return grouped;
  return grouped + "," + frac;
}
export function kg(g) {
  return num(g / 1e3, 3) + " kg";
}
export function lineTotal(grams, price) {
  return Math.floor((grams * price + 500) / 1e3);
}
export function uid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID)
    return crypto.randomUUID();
  return "id-" + Math.random().toString(16).slice(2) + Date.now().toString(16);
}
export function paymentLabel(method) {
  if (method === "cash") return "Tunai";
  if (method === "qris") return "QRIS";
  if (method === "hutang") return "Hutang";
  return "Transfer";
}
export function isPhotoDataUrl(photo) {
  return (
    /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(photo) ||
    /^\/api\/photos\/[a-f0-9]{64}$/.test(photo)
  );
}
export var SEED_PONDS = [
  {
    id: "pond-1",
    name: "Kolam 1",
    kind: "biofloc",
    active: true,
  },
  {
    id: "pond-2",
    name: "Kolam 2",
    kind: "biofloc",
    active: true,
  },
  {
    id: "pond-3",
    name: "Kolam 3",
    kind: "biofloc",
    active: true,
  },
  {
    id: "pond-4",
    name: "Kolam 4",
    kind: "biofloc",
    active: true,
  },
];
export function pondOf(state, id) {
  return state.ponds?.find((p) => p.id === id);
}
export function wibDay(value) {
  const raw = String(value || "");
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const time = Date.parse(raw);
  if (!Number.isFinite(time)) return raw.slice(0, 10);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(time));
  const get = (type) => parts.find((part) => part.type === type)?.value ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}`;
}
export function groupedPonds(state) {
  const ponds = (state?.ponds || []).filter((pond) => pond.active !== false);
  const groups = [];
  for (const pond of ponds) {
    const key = String(pond.name || "").trim().toLowerCase();
    let group = groups.find((item) => item.key === key);
    if (!group) {
      group = { key, name: pond.name, ids: [], canonicalId: pond.id };
      groups.push(group);
    }
    group.ids.push(pond.id);
  }
  return groups;
}
export function priceTiersOf(product, shop) {
  const breaks = (shop?.price_breaks?.length ? shop.price_breaks : [1, 5, 10])
    .map(Number)
    .filter((n) => n > 0)
    .sort((a, b) => a - b);
  const base = Number(product?.price_per_kg_rp) || 0;
  const steps = breaks.length ? breaks : [1];
  return steps.map((min, index) => {
    if (index === 0) return { min, price: base };
    const found = (product?.price_tiers || []).find((row) => Math.abs(Number(row.min_kg) - min) < 0.001);
    return { min, price: Number(found?.price_per_kg_rp) || base };
  });
}
export function activePonds(state) {
  return (state.ponds?.length ? state.ponds : SEED_PONDS).filter(
    (p) => p.active,
  );
}
export function ensurePonds(shop) {
  const ponds = shop.ponds?.length ? shop.ponds : SEED_PONDS;
  const fallback = ponds[0]?.id || "pond-1";
  return {
    ...shop,
    ponds,
    batches: shop.batches.map((batch) => ({
      ...batch,
      pond_id: batch.pond_id || fallback,
    })),
  };
}
export function productOf(state, id) {
  return state.products.find((p) => p.id === id);
}
export function activeBatches(state, id, asOf = todayWIB(), pondId) {
  return state.batches.filter(
    (b) =>
      b.product_id === id &&
      b.remaining_grams > 0 &&
      b.expires_on >= asOf &&
      (!pondId || (b.pond_id || "pond-1") === pondId),
  );
}
export function stockOf(state, id, asOf = todayWIB(), pondId) {
  return activeBatches(state, id, asOf, pondId).reduce(
    (s, b) => s + b.remaining_grams,
    0,
  );
}
export function pondBalances(state, productId, asOf = todayWIB()) {
  return (state.ponds?.length ? state.ponds : SEED_PONDS).map((pond) => ({
    pond,
    grams: stockOf(state, productId, asOf, pond.id),
  }));
}
export function lowProducts(state, asOf = todayWIB()) {
  return state.products.filter(
    (p) => p.active && stockOf(state, p.id, asOf) <= p.low_stock_grams,
  );
}
export function expiresSoon(state, asOf = todayWIB()) {
  const limit = dateShift(asOf, 2);
  return state.batches
    .filter((b) => b.remaining_grams > 0 && b.expires_on <= limit)
    .sort((a, b) => a.expires_on.localeCompare(b.expires_on));
}
export function displayProducts(state) {
  return [...state.products].sort((a, b) => {
    return (
      (a.illustration ?? 99) - (b.illustration ?? 99) ||
      a.name.localeCompare(b.name, "id")
    );
  });
}
export function periodBounds(period, asOf = todayWIB(), from = "", to = "") {
  if (period === "today")
    return {
      from: asOf,
      to: asOf,
    };
  if (period === "week")
    return {
      from: dateShift(asOf, -6),
      to: asOf,
    };
  if (period === "month")
    return {
      from: dateShift(asOf, -29),
      to: asOf,
    };
  let start = from || dateShift(asOf, -6);
  let end = to || asOf;
  if (start > end) [start, end] = [end, start];
  return {
    from: start,
    to: end,
  };
}
export function rangeSales(
  state,
  period,
  asOf = todayWIB(),
  from = "",
  to = "",
) {
  const bounds = periodBounds(period, asOf, from, to);
  return state.sales.filter((s) => {
    const day = wibDay(s.occurred_at);
    return day >= bounds.from && day <= bounds.to;
  });
}
export function statsOf(sales) {
  return sales.reduce(
    (a, s) => {
      a.total += s.total_rp;
      a.grams += s.items.reduce((n, i) => n + i.grams, 0);
      a.pieces += s.items.reduce((n, i) => n + (i.pieces || 0), 0);
      a.cost += s.items.reduce((n, i) => n + (i.cost_rp || 0), 0);
      return a;
    },
    {
      total: 0,
      grams: 0,
      pieces: 0,
      cost: 0,
    },
  );
}
export function dailySeries(state, days = 7, asOf = todayWIB()) {
  return Array.from({ length: days }, (_, i) => {
    const date = dateShift(asOf, i - (days - 1));
    const sales = state.sales.filter((s) => s.occurred_at.startsWith(date));
    return {
      date,
      count: sales.length,
      ...statsOf(sales),
    };
  });
}
export function dailyProductSeries(state, productId, from, to) {
  let start = from;
  let end = to;
  if (start > end) [start, end] = [end, start];
  const n = Math.min(120, daysBetween(start, end));
  return Array.from({ length: n }, (_, i) => {
    const date = dateShift(start, i);
    const items = state.sales
      .filter((s) => s.occurred_at.startsWith(date))
      .flatMap((s) =>
        s.items.filter(
          (it) =>
            productId === "all" || !productId || it.product_id === productId,
        ),
      );
    return {
      date,
      grams: items.reduce((sum, it) => sum + it.grams, 0),
      total: items.reduce((sum, it) => sum + it.line_total_rp, 0),
      count: items.length,
    };
  });
}
export function upsertProduct(state, payload) {
  const next = structuredClone(state);
  if (
    next.products.some(
      (p) =>
        p.name.toLowerCase() === payload.name.toLowerCase() &&
        p.id !== payload.id,
    )
  )
    throw new Error("Nama ikan sudah digunakan.");
  const index = next.products.findIndex((p) => p.id === payload.id);
  if (payload.id && index < 0) throw new Error("Ikan tidak ditemukan.");
  if (index >= 0)
    next.products[index] = {
      ...next.products[index],
      ...payload,
      id: next.products[index].id,
    };
  else
    next.products.push({
      ...payload,
      id: uid(),
      active: true,
      illustration: null,
      created_at: new Date().toISOString(),
    });
  return next;
}
export function setProductActive(state, id, active) {
  const next = structuredClone(state);
  const p = next.products.find((x) => x.id === id);
  if (!p) throw new Error("Ikan tidak ditemukan.");
  p.active = active;
  return next;
}
export function addBatch(state, payload, today = todayWIB()) {
  const next = structuredClone(state);
  if (!next.products.some((p) => p.id === payload.product_id && p.active))
    throw new Error("Pilih ikan aktif.");
  if (
    !(next.ponds || SEED_PONDS).some(
      (p) => p.id === payload.pond_id && p.active,
    )
  )
    throw new Error("Pilih kolam yang aktif.");
  if (payload.received_on > today || payload.expires_on < payload.received_on)
    throw new Error("Tanggal masuk atau batas simpan tidak valid.");
  const code =
    payload.batch_code ||
    "B-" + today.replaceAll("-", "") + "-" + uid().slice(0, 5).toUpperCase();
  if (next.batches.some((b) => b.batch_code === code))
    throw new Error("Kode batch sudah dipakai.");
  if (!String(payload.pic_name || "").trim()) throw new Error("Pilih penanggung jawab.");
  const batch = {
    id: uid(),
    product_id: payload.product_id,
    pond_id: payload.pond_id,
    batch_code: code,
    received_on: payload.received_on,
    expires_on: payload.expires_on,
    initial_grams: payload.initial_grams,
    remaining_grams: payload.initial_grams,
    cost_per_kg_rp: Number(payload.cost_per_kg_rp) || 0,
    supplier_name: String(payload.supplier_name || "").trim(),
    photos: payload.photos || [],
    created_at: new Date().toISOString(),
    created_by: String(payload.pic_name).trim(),
  };
  next.batches.push(batch);
  const product = next.products.find((p) => p.id === payload.product_id);
  const pond = (next.ponds || []).find((p) => p.id === payload.pond_id);
  next.stock_logs = [
    {
      id: uid(),
      at: new Date().toISOString(),
      kind: "in",
      actor: batch.created_by,
      pic_name: batch.created_by,
      product_id: batch.product_id,
      product_name: product?.name || "Ikan",
      pond_id: batch.pond_id,
      pond_name: pond?.name || "Kolam",
      grams: batch.initial_grams,
      note: batch.supplier_name ? "Stok masuk · " + batch.supplier_name : "Stok masuk",
      photos: batch.photos,
      batch_id: batch.id,
    },
    ...(next.stock_logs || []),
  ].slice(0, 500);
  return next;
}
export function addPond(state, name) {
  const next = structuredClone(state);
  const ponds = next.ponds?.length
    ? next.ponds
    : SEED_PONDS.map((p) => ({ ...p }));
  const label = name.trim();
  if (label.length < 2) throw new Error("Nama kolam terlalu pendek.");
  if (ponds.some((p) => p.name.toLowerCase() === label.toLowerCase()))
    throw new Error("Nama kolam sudah ada.");
  ponds.push({
    id: "pond-" + uid().slice(0, 6),
    name: label,
    kind: "biofloc",
    active: true,
  });
  next.ponds = ponds;
  return next;
}
export function payStatus(sale) {
  if (sale?.payment_method === "hutang") return sale.debt_cleared_at ? "Hutang lunas" : "Hutang";
  return "Lunas";
}
export function cartGrams(cart, id, pondId) {
  return cart
    .filter((x) => x.product_id === id && (!pondId || x.pond_id === pondId))
    .reduce((s, x) => s + x.grams, 0);
}
export function priceForKg(product, grams, shop) {
  const kgValue = (Number(grams) || 0) / 1000;
  const tiers = priceTiersOf(product, shop);
  return (tiers.slice().reverse().find((row) => kgValue >= row.min) || tiers[0]).price;
}
export function cartTotal(state, cart) {
  return cart.reduce((s, x) => {
    const p = productOf(state, x.product_id);
    return s + lineTotal(x.grams, priceForKg(p, x.grams, state));
  }, 0);
}
