import { o as __toESM } from "../_runtime.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-DO_273ki.js
var DAYS_ID = [
	"Minggu",
	"Senin",
	"Selasa",
	"Rabu",
	"Kamis",
	"Jumat",
	"Sabtu"
];
var MONTHS_ID = [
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
	"Desember"
];
var MONTHS_SHORT_ID = [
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
	"Des"
];
var WEEKDAYS_SHORT_ID = [
	"Min",
	"Sen",
	"Sel",
	"Rab",
	"Kam",
	"Jum",
	"Sab"
];
function parseDay(d) {
	return /* @__PURE__ */ new Date(d.slice(0, 10) + "T12:00:00Z");
}
function todayWIB() {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Jakarta",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).formatToParts(/* @__PURE__ */ new Date());
	const get = (t) => parts.find((p) => p.type === t)?.value ?? "00";
	return `${get("year")}-${get("month")}-${get("day")}`;
}
function nowLocal() {
	const parts = new Intl.DateTimeFormat("en-GB", {
		timeZone: "Asia/Jakarta",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).formatToParts(/* @__PURE__ */ new Date());
	const get = (t) => parts.find((p) => p.type === t)?.value.padStart(2, "0") ?? "00";
	return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}
function dateShift(str, n) {
	const d = /* @__PURE__ */ new Date(str + "T12:00:00Z");
	d.setUTCDate(d.getUTCDate() + n);
	return d.toISOString().slice(0, 10);
}
function daysBetween(from, to) {
	const a = Date.parse(from.slice(0, 10) + "T12:00:00Z");
	const b = Date.parse(to.slice(0, 10) + "T12:00:00Z");
	return Math.max(1, Math.round((b - a) / 864e5) + 1);
}
function dateText(d, options = {
	day: "numeric",
	month: "short",
	year: "numeric"
}) {
	const dt = parseDay(d);
	const day = dt.getUTCDate();
	const month = dt.getUTCMonth();
	const year = dt.getUTCFullYear();
	const weekday = dt.getUTCDay();
	if (options.weekday === "long") return `${DAYS_ID[weekday]}, ${day} ${MONTHS_ID[month]} ${year}`;
	if (options.weekday === "short" && !options.day) return WEEKDAYS_SHORT_ID[weekday];
	const monthName = options.month === "long" ? MONTHS_ID[month] : MONTHS_SHORT_ID[month];
	if (options.year) return `${day} ${monthName} ${year}`;
	return `${day} ${monthName}`;
}
function fmtTime(d) {
	return d.slice(11, 16).replace(":", ".");
}
function rp(n) {
	return "Rp " + Math.round(n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function rpShort(n) {
	const v = Math.round(n || 0);
	if (v >= 1e6) return "Rp " + num(v / 1e6) + " jt";
	if (v >= 1e3) return "Rp " + num(v / 1e3, 0) + " rb";
	return rp(v);
}
function num(n, digits = 1) {
	const val = Number(n || 0);
	const [intPart, frac] = (digits === 0 ? String(Math.round(val)) : String(Number(val.toFixed(digits)))).split(".");
	const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
	if (!frac) return grouped;
	return grouped + "," + frac;
}
function kg(g) {
	return num(g / 1e3, 3) + " kg";
}
function lineTotal(grams, price) {
	return Math.floor((grams * price + 500) / 1e3);
}
function uid() {
	if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
	return "id-" + Math.random().toString(16).slice(2) + Date.now().toString(16);
}
function paymentLabel(method) {
	if (method === "cash") return "Tunai";
	if (method === "qris") return "QRIS";
	if (method === "hutang") return "Hutang";
	return "Transfer";
}
function isPhotoDataUrl(photo) {
	return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(photo) || /^\/api\/photos\/[a-f0-9]{64}$/.test(photo);
}
var SEED_PONDS = [
	{
		id: "pond-1",
		name: "Kolam 1",
		kind: "biofloc",
		active: true
	},
	{
		id: "pond-2",
		name: "Kolam 2",
		kind: "biofloc",
		active: true
	},
	{
		id: "pond-3",
		name: "Kolam 3",
		kind: "biofloc",
		active: true
	},
	{
		id: "pond-4",
		name: "Kolam 4",
		kind: "biofloc",
		active: true
	}
];
function pondOf(state, id) {
	return state.ponds?.find((p) => p.id === id);
}
function wibDay(value) {
	const raw = String(value || "");
	if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
	const time = Date.parse(raw);
	if (!Number.isFinite(time)) return raw.slice(0, 10);
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Jakarta",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).formatToParts(new Date(time));
	const get = (type) => parts.find((part) => part.type === type)?.value ?? "00";
	return `${get("year")}-${get("month")}-${get("day")}`;
}
function groupedPonds(state) {
	const ponds = (state?.ponds || []).filter((pond) => pond.active !== false);
	const groups = [];
	for (const pond of ponds) {
		const key = String(pond.name || "").trim().toLowerCase();
		let group = groups.find((item) => item.key === key);
		if (!group) {
			group = {
				key,
				name: pond.name,
				ids: [],
				canonicalId: pond.id
			};
			groups.push(group);
		}
		group.ids.push(pond.id);
	}
	return groups;
}
function priceTiersOf(product, shop) {
	const breaks = (shop?.price_breaks?.length ? shop.price_breaks : [
		1,
		5,
		10
	]).map(Number).filter((n) => n > 0).sort((a, b) => a - b);
	const base = Number(product?.price_per_kg_rp) || 0;
	return (breaks.length ? breaks : [1]).map((min, index) => {
		if (index === 0) return {
			min,
			price: base
		};
		const found = (product?.price_tiers || []).find((row) => Math.abs(Number(row.min_kg) - min) < .001);
		return {
			min,
			price: Number(found?.price_per_kg_rp) || base
		};
	});
}
function productOf(state, id) {
	return state.products.find((p) => p.id === id);
}
function activeBatches(state, id, asOf = todayWIB(), pondId) {
	return state.batches.filter((b) => b.product_id === id && b.remaining_grams > 0 && b.expires_on >= asOf && (!pondId || (b.pond_id || "pond-1") === pondId));
}
function stockOf(state, id, asOf = todayWIB(), pondId) {
	return activeBatches(state, id, asOf, pondId).reduce((s, b) => s + b.remaining_grams, 0);
}
function lowProducts(state, asOf = todayWIB()) {
	return state.products.filter((p) => p.active && stockOf(state, p.id, asOf) <= p.low_stock_grams);
}
function expiresSoon(state, asOf = todayWIB()) {
	const limit = dateShift(asOf, 2);
	return state.batches.filter((b) => b.remaining_grams > 0 && b.expires_on <= limit).sort((a, b) => a.expires_on.localeCompare(b.expires_on));
}
function displayProducts(state) {
	return [...state.products].sort((a, b) => {
		return (a.illustration ?? 99) - (b.illustration ?? 99) || a.name.localeCompare(b.name, "id");
	});
}
function periodBounds(period, asOf = todayWIB(), from = "", to = "") {
	if (period === "today") return {
		from: asOf,
		to: asOf
	};
	if (period === "week") return {
		from: dateShift(asOf, -6),
		to: asOf
	};
	if (period === "month") return {
		from: dateShift(asOf, -29),
		to: asOf
	};
	let start = from || dateShift(asOf, -6);
	let end = to || asOf;
	if (start > end) [start, end] = [end, start];
	return {
		from: start,
		to: end
	};
}
function rangeSales(state, period, asOf = todayWIB(), from = "", to = "") {
	const bounds = periodBounds(period, asOf, from, to);
	return state.sales.filter((s) => {
		const day = wibDay(s.occurred_at);
		return day >= bounds.from && day <= bounds.to;
	});
}
function statsOf(sales) {
	return sales.reduce((a, s) => {
		a.total += s.total_rp;
		a.grams += s.items.reduce((n, i) => n + i.grams, 0);
		a.pieces += s.items.reduce((n, i) => n + (i.pieces || 0), 0);
		a.cost += s.items.reduce((n, i) => n + (i.cost_rp || 0), 0);
		return a;
	}, {
		total: 0,
		grams: 0,
		pieces: 0,
		cost: 0
	});
}
function dailySeries(state, days = 7, asOf = todayWIB()) {
	return Array.from({ length: days }, (_, i) => {
		const date = dateShift(asOf, i - (days - 1));
		const sales = state.sales.filter((s) => s.occurred_at.startsWith(date));
		return {
			date,
			count: sales.length,
			...statsOf(sales)
		};
	});
}
function dailyProductSeries(state, productId, from, to) {
	let start = from;
	let end = to;
	if (start > end) [start, end] = [end, start];
	const n = Math.min(120, daysBetween(start, end));
	return Array.from({ length: n }, (_, i) => {
		const date = dateShift(start, i);
		const items = state.sales.filter((s) => s.occurred_at.startsWith(date)).flatMap((s) => s.items.filter((it) => productId === "all" || !productId || it.product_id === productId));
		return {
			date,
			grams: items.reduce((sum, it) => sum + it.grams, 0),
			total: items.reduce((sum, it) => sum + it.line_total_rp, 0),
			count: items.length
		};
	});
}
function upsertProduct(state, payload) {
	const next = structuredClone(state);
	if (next.products.some((p) => p.name.toLowerCase() === payload.name.toLowerCase() && p.id !== payload.id)) throw new Error("Nama ikan sudah digunakan.");
	const index = next.products.findIndex((p) => p.id === payload.id);
	if (payload.id && index < 0) throw new Error("Ikan tidak ditemukan.");
	if (index >= 0) next.products[index] = {
		...next.products[index],
		...payload,
		id: next.products[index].id
	};
	else next.products.push({
		...payload,
		id: uid(),
		active: true,
		illustration: null,
		created_at: (/* @__PURE__ */ new Date()).toISOString()
	});
	return next;
}
function setProductActive(state, id, active) {
	const next = structuredClone(state);
	const p = next.products.find((x) => x.id === id);
	if (!p) throw new Error("Ikan tidak ditemukan.");
	p.active = active;
	return next;
}
function addBatch(state, payload, today = todayWIB()) {
	const next = structuredClone(state);
	if (!next.products.some((p) => p.id === payload.product_id && p.active)) throw new Error("Pilih ikan aktif.");
	if (!(next.ponds || SEED_PONDS).some((p) => p.id === payload.pond_id && p.active)) throw new Error("Pilih kolam yang aktif.");
	if (payload.received_on > today || payload.expires_on < payload.received_on) throw new Error("Tanggal masuk atau batas simpan tidak valid.");
	const code = payload.batch_code || "B-" + today.replaceAll("-", "") + "-" + uid().slice(0, 5).toUpperCase();
	if (next.batches.some((b) => b.batch_code === code)) throw new Error("Kode batch sudah dipakai.");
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
		created_at: (/* @__PURE__ */ new Date()).toISOString(),
		created_by: String(payload.pic_name).trim()
	};
	next.batches.push(batch);
	const product = next.products.find((p) => p.id === payload.product_id);
	const pond = (next.ponds || []).find((p) => p.id === payload.pond_id);
	next.stock_logs = [{
		id: uid(),
		at: (/* @__PURE__ */ new Date()).toISOString(),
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
		batch_id: batch.id
	}, ...next.stock_logs || []].slice(0, 500);
	return next;
}
function addPond(state, name) {
	const next = structuredClone(state);
	const ponds = next.ponds?.length ? next.ponds : SEED_PONDS.map((p) => ({ ...p }));
	const label = name.trim();
	if (label.length < 2) throw new Error("Nama kolam terlalu pendek.");
	if (ponds.some((p) => p.name.toLowerCase() === label.toLowerCase())) throw new Error("Nama kolam sudah ada.");
	ponds.push({
		id: "pond-" + uid().slice(0, 6),
		name: label,
		kind: "biofloc",
		active: true
	});
	next.ponds = ponds;
	return next;
}
function payStatus(sale) {
	if (sale?.payment_method === "hutang") return sale.debt_cleared_at ? "Hutang lunas" : "Hutang";
	return "Lunas";
}
function cartGrams(cart, id, pondId) {
	return cart.filter((x) => x.product_id === id && (!pondId || x.pond_id === pondId)).reduce((s, x) => s + x.grams, 0);
}
function priceForKg(product, grams, shop) {
	const kgValue = (Number(grams) || 0) / 1e3;
	const tiers = priceTiersOf(product, shop);
	return (tiers.slice().reverse().find((row) => kgValue >= row.min) || tiers[0]).price;
}
function cartTotal(state, cart) {
	return cart.reduce((s, x) => {
		const p = productOf(state, x.product_id);
		return s + lineTotal(x.grams, priceForKg(p, x.grams, state));
	}, 0);
}
function jsonSafe(value) {
	if (value === void 0 || value instanceof Date || typeof value === "function" || typeof value === "symbol") return false;
	if (!value || typeof value !== "object") return true;
	if (Array.isArray(value)) return value.every(jsonSafe);
	return Object.values(value).every(jsonSafe);
}
function cloneData(value) {
	if (jsonSafe(value)) return JSON.parse(JSON.stringify(value));
	try {
		return structuredClone(value);
	} catch {
		return JSON.parse(JSON.stringify(value, (_key, item) => item instanceof Date ? item.toISOString() : item === void 0 ? null : item));
	}
}
function emptyShop() {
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
		price_breaks: [
			1,
			5,
			10
		],
		pj_fee_rate_rp: 1e3
	};
}
function consume(shop, productId, pondId, grams, saleDay, today) {
	const candidates = shop.batches.filter((b) => b.product_id === productId && b.pond_id === pondId && b.remaining_grams > 0 && b.expires_on >= today && b.received_on <= saleDay).sort((a, b) => a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id));
	if (candidates.reduce((n, b) => n + b.remaining_grams, 0) < grams) throw new Error(`Stok ${shop.products.find((p) => p.id === productId)?.name || "ikan"} di kolam yang dipilih tidak cukup.`);
	const allocations = [];
	for (const batch of candidates) {
		const take = Math.min(grams, batch.remaining_grams);
		batch.remaining_grams -= take;
		grams -= take;
		allocations.push({
			batch_id: batch.id,
			grams: take,
			cost_per_kg_rp: batch.cost_per_kg_rp
		});
		if (!grams) break;
	}
	return allocations;
}
function restore(shop, allocation, grams = allocation.grams) {
	const batch = shop.batches.find((b) => b.id === allocation.batch_id);
	if (!batch || batch.remaining_grams + grams > batch.initial_grams) throw new Error("Alokasi batch tidak konsisten. Periksa backup toko.");
	batch.remaining_grams += grams;
}
function amounts(item) {
	return {
		...item,
		line_total_rp: lineTotal(item.grams, item.unit_price_kg_rp),
		cost_rp: item.allocations.reduce((n, a) => n + lineTotal(a.grams, a.cost_per_kg_rp), 0)
	};
}
function checkoutSale(state, payload, cashierName, today = todayWIB()) {
	const existing = state.sales.find((s) => s.request_key === payload.request_key);
	if (existing) return {
		state,
		sale: existing
	};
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
			allocations: consume(shop, p.id, pond.id, item.grams, payload.occurred_at.slice(0, 10), today)
		});
	});
	const total = lines.reduce((n, i) => n + i.line_total_rp, 0);
	if (total !== payload.expected_total_rp) throw new Error("Harga berubah. Periksa ulang pesanan.");
	if (payload.payment_method !== "hutang" && payload.paid_rp < total) throw new Error("Uang diterima belum mencukupi.");
	if (!String(payload.pic_name || "").trim()) throw new Error("Pilih penanggung jawab.");
	const prefix = "PIS-" + today.replaceAll("-", "").slice(2) + "-";
	const used = /* @__PURE__ */ new Set();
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
		recorded_at: (/* @__PURE__ */ new Date()).toISOString(),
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
		items: lines
	};
	shop.sales.push(sale);
	shop.sales.sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
	return {
		state: shop,
		sale
	};
}
function deleteSale(state, id) {
	const shop = structuredClone(state);
	const sale = shop.sales.find((s) => s.id === id);
	if (!sale) throw new Error("Transaksi tidak ditemukan.");
	sale.items.forEach((i) => i.allocations.forEach((a) => restore(shop, a)));
	shop.trash = [{
		id: "trash-" + uid(),
		kind: "sale",
		deleted_at: (/* @__PURE__ */ new Date()).toISOString(),
		expires_at: dateShift(todayWIB(), 7),
		label: sale.receipt_no,
		detail: sale.customer_label || "Penjualan",
		sale
	}, ...shop.trash || []].slice(0, 200);
	shop.sales = shop.sales.filter((s) => s.id !== id);
	return shop;
}
function updateSale(state, id, patch, today = todayWIB()) {
	const shop = structuredClone(state);
	const sale = shop.sales.find((s) => s.id === id);
	if (!sale) throw new Error("Transaksi tidak ditemukan.");
	const seen = /* @__PURE__ */ new Set();
	for (const item of patch.items) {
		const old = sale.items.find((i) => i.line_id === item.line_id);
		if (!old || old.product_id !== item.product_id || old.pond_id !== item.pond_id || seen.has(item.line_id)) throw new Error("Baris transaksi tidak valid.");
		seen.add(item.line_id);
	}
	for (const old of sale.items) {
		const changed = patch.items.find((i) => i.line_id === old.line_id);
		let excess = old.grams - (changed?.grams || 0);
		for (let n = old.allocations.length - 1; n >= 0 && excess > 0; n--) {
			const a = old.allocations[n], take = Math.min(excess, a.grams);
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
		if (old.allocations.some((a) => shop.batches.find((b) => b.id === a.batch_id).received_on > day)) throw new Error("Tanggal transaksi mendahului stok masuk.");
		const more = item.grams > retained ? consume(shop, item.product_id, item.pond_id, item.grams - retained, day, today) : [];
		return amounts({
			...old,
			...item,
			allocations: [...old.allocations, ...more]
		});
	});
	const total = items.reduce((n, i) => n + i.line_total_rp, 0);
	if (patch.payment_method !== "hutang" && patch.paid_rp < total) throw new Error("Uang diterima belum mencukupi.");
	Object.assign(sale, patch, {
		items,
		total_rp: total,
		paid_rp: patch.payment_method === "hutang" ? 0 : patch.paid_rp,
		revision: (sale.revision || 1) + 1
	});
	shop.sales.sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
	return shop;
}
var accountsFromShop = (shop) => shop.users || [];
var hydration;
var useIkanin = create((set, get) => {
	const retryKeys = /* @__PURE__ */ new Map();
	const request = async (url, payload) => {
		const timeout = payload === void 0 ? 45e3 : 12e4;
		let response;
		try {
			response = await fetch(url, {
				credentials: "same-origin",
				method: payload === void 0 ? "GET" : "POST",
				headers: {
					"Content-Type": "application/json",
					"x-ikan-request": "1",
					"x-csrf-token": get().csrf
				},
				signal: AbortSignal.timeout(timeout),
				...payload === void 0 ? {} : { body: JSON.stringify(payload) }
			});
		} catch {
			throw new Error("Simpan belum terkirim. Data tidak diubah. Coba lagi; permintaan yang sama tidak digandakan.");
		}
		if (response.status === 304) return { unchanged: true };
		const data = await response.json().catch(() => ({ error: "Server belum dapat diakses. Coba kembali." }));
		if (!response.ok) {
			if (response.status === 401 && get().session) set({
				session: null,
				cart: [],
				shop: emptyShop(),
				csrf: ""
			});
			if (response.status === 409) {
				await get().refresh(true);
				set({ modal: { kind: "none" } });
			}
			throw new Error(data.error || "Permintaan gagal.");
		}
		return data;
	};
	const accept = (data) => set({
		...data,
		needsSetup: false,
		cloud: "ok",
		hydrated: true,
		...data.session ? { role: data.session.role } : {}
	});
	const CONFIRM_TEXT = {
		"delete-sale": "Hapus transaksi ini? Stok dikembalikan.",
		"reset-sales": "Kosongkan semua penjualan?",
		"batch-delete": "Hapus batch stok ini?",
		"loss-delete": "Hapus catatan susut ini?",
		"pond-off": "Nonaktifkan kolam ini?",
		"pond-merge": "Gabungkan kolam yang namanya sama?",
		"trash-drop": "Hapus permanen dari tempat sampah?",
		"purge-hidden": "Hapus permanen data tersembunyi ini?",
		"restore-backup": "Pulihkan cadangan ini? Data saat ini diganti.",
		"remove-user": "Hapus pengguna ini?",
		"set-pin": "Ganti PIN hapus?",
		"set-kasir": ""
	};
	const mutation = async (action, payload = {}) => {
		if (Object.prototype.hasOwnProperty.call(CONFIRM_TEXT, action) && payload.confirm !== true) {
			const text = action === "set-kasir" ? payload.open === false ? "Matikan kasir? Penjualan dan fungsi staf ikut terkunci." : "Hidupkan kasir? Penjualan dan fungsi staf aktif lagi." : CONFIRM_TEXT[action];
			if (typeof window !== "undefined" && !window.confirm(text)) return;
			payload = {
				...payload,
				confirm: true
			};
		}
		if (get().pending) throw new Error("Masih menyimpan. Tunggu sebentar.");
		set({ pending: true });
		const fingerprint = action + JSON.stringify(payload);
		const commandKey = retryKeys.get(fingerprint) || uid();
		retryKeys.set(fingerprint, commandKey);
		try {
			const result = await request("/api/actions/" + action, {
				payload,
				commandKey,
				expectedRevision: get().revision,
				saleRevision: get().shop.sales.find((s) => s.id === payload.id)?.revision
			});
			set({
				shop: result.shop,
				revision: result.revision,
				cloud: "ok"
			});
			retryKeys.delete(fingerprint);
			return result;
		} catch (error) {
			get().showToast(error.message);
			throw error;
		} finally {
			set({ pending: false });
		}
	};
	const saveForm = async (action, payload) => {
		const result = await mutation(action, payload);
		if (result) get().closeModal();
		return result;
	};
	return {
		shop: emptyShop(),
		session: null,
		csrf: "",
		hydrated: false,
		needsSetup: false,
		bootError: "",
		cloud: "unknown",
		revision: 0,
		pending: false,
		role: "admin",
		period: "today",
		periodFrom: "",
		periodTo: "",
		cart: [],
		customer: "",
		customerPhone: "",
		picName: "",
		scaleNote: "",
		saleDate: nowLocal(),
		payment: "cash",
		saleKey: uid(),
		modal: { kind: "none" },
		historyDate: "",
		query: "",
		filter: "all",
		toast: null,
		chartProduct: "",
		chartDays: 7,
		chartMetric: "kg",
		chartFrom: "",
		chartTo: "",
		hydrate: async () => {
			if (hydration) return hydration;
			hydration = (async () => {
				try {
					const data = await request("/api/session");
					set({
						...data,
						role: data.session?.role || "admin",
						hydrated: true,
						bootError: "",
						cloud: data.session ? "ok" : "unknown"
					});
				} catch (error) {
					set({
						hydrated: true,
						bootError: error.message
					});
					hydration = null;
				}
			})();
			return hydration;
		},
		refresh: async (force = false) => {
			if (!get().session || get().pending && !force) return;
			try {
				const data = await request("/api/shop?since=" + encodeURIComponent(String(get().revision ?? "")));
				if (data.unchanged) return;
				if (data.revision >= get().revision) set({
					...data,
					cloud: "ok"
				});
			} catch {
				set({ cloud: "off" });
			}
		},
		login: async (username, password) => {
			try {
				accept(await request("/api/login", {
					username,
					password
				}));
				return null;
			} catch (e) {
				return e.message;
			}
		},
		setup: async (values) => {
			try {
				accept(await request("/api/setup", values));
				return null;
			} catch (e) {
				return e.message;
			}
		},
		logout: async () => {
			try {
				await request("/api/logout", {});
			} catch (e) {
				get().showToast(e.message);
				return;
			}
			set({
				session: null,
				csrf: "",
				shop: emptyShop(),
				cart: [],
				customer: "",
				modal: { kind: "none" },
				role: "admin"
			});
			hydration = null;
		},
		setRole: (role) => {
			if (get().session?.role === "admin") set({
				role,
				query: "",
				filter: "all"
			});
		},
		setPeriod: (period) => set({ period }),
		setPeriodRange: (from, to) => set({
			period: "range",
			periodFrom: from > to ? to : from,
			periodTo: from > to ? from : to
		}),
		setChartProduct: (chartProduct) => set({ chartProduct }),
		setChartDays: (chartDays) => set({ chartDays }),
		setChartMetric: (chartMetric) => set({ chartMetric }),
		setChartRange: (from, to) => set({
			chartDays: "range",
			chartFrom: from > to ? to : from,
			chartTo: from > to ? from : to
		}),
		setQuery: (query) => set({ query }),
		setFilter: (filter) => set({ filter }),
		setHistoryDate: (historyDate) => set({ historyDate }),
		setCustomer: (customer) => set({ customer }),
		setCustomerPhone: (customerPhone) => set({ customerPhone }),
		setPicName: (picName) => set({ picName }),
		setScaleNote: (scaleNote) => set({ scaleNote }),
		setSaleDate: (saleDate) => set({
			saleDate,
			saleKey: uid()
		}),
		setPayment: (payment) => set({ payment }),
		openModal: (modal) => set({ modal }),
		closeModal: () => {
			if (!get().pending) set({ modal: { kind: "none" } });
		},
		showToast: (toast) => {
			set({ toast });
			setTimeout(() => {
				if (get().toast === toast) set({ toast: null });
			}, 5e3);
		},
		saveProduct: (payload) => saveForm("product", payload),
		receiveBatch: (payload) => saveForm("batch", payload),
		addPond: (name) => saveForm("pond", { name }),
		toggleProduct: async (id) => {
			try {
				await saveForm("toggle-product", { id });
				return true;
			} catch {
				return false;
			}
		},
		addToCart: (item) => set((s) => ({
			cart: [...s.cart, item],
			saleKey: uid(),
			modal: { kind: "none" }
		})),
		removeCart: (index) => set((s) => ({
			cart: s.cart.filter((_, i) => i !== index),
			saleKey: uid()
		})),
		clearCart: () => set({
			cart: [],
			customer: "",
			saleDate: nowLocal(),
			saleKey: uid(),
			payment: "cash"
		}),
		completeSale: async (payload) => {
			const { saleId } = await mutation("checkout", payload);
			set({
				cart: [],
				customer: "",
				saleDate: nowLocal(),
				saleKey: uid(),
				payment: "cash",
				modal: {
					kind: "receipt",
					saleId
				}
			});
			return saleId;
		},
		updateSaleRecord: (id, patch) => saveForm("edit-sale", {
			id,
			patch
		}),
		deleteSaleRecord: async (id, pin) => {
			try {
				if (await saveForm("delete-sale", {
					id,
					pin
				})) get().showToast("Transaksi dihapus. Stok dikembalikan.");
			} catch {}
		},
		settleDebt: (id, cleared) => mutation("settle-debt", {
			id,
			cleared
		}),
		saveLoss: (payload) => saveForm("loss", payload),
		editLoss: (id, payload) => saveForm("loss-edit", {
			id,
			...payload
		}),
		deleteLossRecord: (id, pin) => saveForm("loss-delete", {
			id,
			pin
		}),
		saveReason: (payload) => mutation("loss-reason", payload),
		saveOfficer: (payload) => mutation("officer", payload),
		saveCustomer: (payload) => mutation("customer", payload),
		saveExpense: (payload) => mutation("expense", payload),
		saveDeposit: (payload) => mutation("deposit", payload),
		saveCashDeposit: (payload) => mutation("cash-deposit", payload),
		mergePonds: () => mutation("pond-merge", {}),
		editBatch: (payload) => saveForm("batch-edit", payload),
		deleteBatchRecord: (id, pin) => saveForm("batch-delete", {
			id,
			pin
		}),
		renamePond: (id, name) => mutation("pond-rename", {
			id,
			name
		}),
		disablePond: (id) => mutation("pond-off", { id }),
		movePond: (id, dir) => mutation("pond-move", {
			id,
			dir
		}),
		setPondStock: (payload) => mutation("pond-stock", payload),
		transferPond: (payload) => mutation("pond-transfer", payload),
		restoreTrashItem: (id) => mutation("trash-restore", { id }),
		dropTrashItem: (id, pin) => mutation("trash-drop", {
			id,
			pin
		}),
		unhideRecord: (list, id) => mutation("unhide", {
			list,
			id
		}),
		purgeHidden: (list, id, pin) => mutation("purge-hidden", {
			list,
			id,
			pin
		}),
		setDeletePin: (pin) => mutation("set-pin", { pin }),
		setPrices: (payload) => mutation("set-prices", payload),
		setKasir: (open) => mutation("set-kasir", { open: open !== false }),
		setHeader: (image) => mutation("set-header", { image: image || "" }),
		setQuickNav: (keys) => mutation("set-quick", { keys }),
		markFeePaid: (key, amount) => mutation("fee-paid", {
			key,
			amount
		}),
		restoreBackup: (id) => mutation("restore-backup", {
			id,
			confirm: true
		}),
		addUser: async (payload) => {
			await mutation("add-user", payload);
			get().showToast("Pengguna baru disimpan.");
		},
		removeUser: (username) => mutation("remove-user", { username }),
		resetDemo: async () => {
			try {
				if (!await saveForm("reset-sales", { confirm: true })) return;
				get().clearCart();
				get().showToast("Penjualan dikosongkan. Stok dikembalikan.");
			} catch {}
		},
		backupJson: async () => {
			const backup = JSON.parse(JSON.stringify(get().shop));
			const entries = [
				...backup.products,
				...backup.batches,
				...backup.sales
			];
			const refs = new Set(entries.flatMap((e) => [e.photo, ...e.photos || []]).filter((p) => p?.startsWith("/api/photos/")));
			const converted = /* @__PURE__ */ new Map();
			for (const ref of refs) {
				const res = await fetch(ref, { credentials: "same-origin" });
				if (!res.ok) throw new Error("Foto backup belum dapat diunduh. Coba kembali.");
				const blob = await res.blob();
				const value = await new Promise((resolve, reject) => {
					const reader = new FileReader();
					reader.onload = () => resolve(reader.result);
					reader.onerror = () => reject(/* @__PURE__ */ new Error("Gagal membaca foto backup."));
					reader.readAsDataURL(blob);
				});
				converted.set(ref, value);
			}
			for (const e of entries) {
				if (e.photo) e.photo = converted.get(e.photo) || e.photo;
				if (e.photos) e.photos = e.photos.map((p) => converted.get(p) || p);
			}
			return JSON.stringify({
				...backup,
				backup_at: (/* @__PURE__ */ new Date()).toISOString()
			}, null, 2);
		}
	};
});
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/ReferenceArt-MnEen3_m.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HeaderArt() {
	const image = useIkanin((s) => s.shop?.header_image) || "/ikan-header.png";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		className: "hero-art reference-hero reference-hero-page",
		src: image,
		alt: ""
	});
}
function LoginArt() {
	const id = (0, import_react.useId)().replace(/:/g, "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "login-art-clip",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			className: "login-reference-art login-art-desktop",
			viewBox: "0 320 1040 621",
			"aria-hidden": "true",
			overflow: "hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("clipPath", {
				id,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M470 275H1040V941H0V330H470Z" })
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("image", {
				href: "/assets/pdf-login-desktop.png",
				width: "1672",
				height: "941",
				clipPath: `url(#${id})`
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "login-art-clip",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			className: "login-reference-art login-art-mobile",
			viewBox: "0 365 841 673",
			"aria-hidden": "true",
			overflow: "hidden",
			preserveAspectRatio: "xMidYMid slice",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("image", {
				href: "/assets/pdf-login-mobile.png",
				width: "841",
				height: "1870"
			})
		})
	})] });
}
//#endregion
export { priceTiersOf as A, upsertProduct as B, nowLocal as C, periodBounds as D, paymentLabel as E, setProductActive as F, wibDay as H, statsOf as I, stockOf as L, rangeSales as M, rp as N, pondOf as O, rpShort as P, todayWIB as R, lowProducts as S, payStatus as T, useIkanin as V, fmtTime as _, addPond as a, kg as b, checkoutSale as c, dateShift as d, dateText as f, expiresSoon as g, emptyShop as h, addBatch as i, productOf as j, priceForKg as k, dailyProductSeries as l, displayProducts as m, LoginArt as n, cartGrams as o, deleteSale as p, accountsFromShop as r, cartTotal as s, HeaderArt as t, dailySeries as u, groupedPonds as v, num as w, lineTotal as x, isPhotoDataUrl as y, updateSale as z };
