import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-CpqDlSxZ.js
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
	return "Transfer";
}
function isPhotoDataUrl(photo) {
	return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(photo);
}
var demoSeed = {
	version: 1,
	products: [
		{
			"id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
			"name": "Bawal",
			"category": "Air tawar",
			"price_per_kg_rp": 4e4,
			"low_stock_grams": 1e4,
			"average_grams_each": 650,
			"photo": "",
			"illustration": 1,
			"active": true,
			"created_at": "2026-09-15T18:32:48+07:00"
		},
		{
			"id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
			"name": "Gurame",
			"category": "Air tawar",
			"price_per_kg_rp": 6e4,
			"low_stock_grams": 1e4,
			"average_grams_each": 800,
			"photo": "",
			"illustration": 3,
			"active": true,
			"created_at": "2026-09-15T18:32:48+07:00"
		},
		{
			"id": "729b932d-7e94-446e-aa5a-f737f1959d87",
			"name": "Lele",
			"category": "Air tawar",
			"price_per_kg_rp": 26e3,
			"low_stock_grams": 1e4,
			"average_grams_each": 250,
			"photo": "",
			"illustration": 2,
			"active": true,
			"created_at": "2026-09-15T18:32:48+07:00"
		},
		{
			"id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
			"name": "Nila",
			"category": "Air tawar",
			"price_per_kg_rp": 35e3,
			"low_stock_grams": 1e4,
			"average_grams_each": 500,
			"photo": "",
			"illustration": 0,
			"active": true,
			"created_at": "2026-09-15T18:32:48+07:00"
		},
		{
			"id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
			"name": "Patin",
			"category": "Air tawar",
			"price_per_kg_rp": 32e3,
			"low_stock_grams": 1e4,
			"average_grams_each": 900,
			"photo": "",
			"illustration": 4,
			"active": true,
			"created_at": "2026-09-15T18:32:48+07:00"
		}
	],
	batches: [
		{
			"id": "18e8f477-fc96-43d1-80e5-d7897f65614f",
			"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
			"supplier_id": "7d814be7-9385-4828-9739-319c2e6f96a5",
			"batch_code": "BT-01-A",
			"received_on": "2026-09-08",
			"expires_on": "2026-09-16",
			"initial_grams": 125250,
			"remaining_grams": 12500,
			"cost_per_kg_rp": 24500,
			"created_by": "4b392a05-6c24-494d-9672-d12ae544962e",
			"created_at": "2026-09-15T18:32:48+07:00",
			"supplier_name": "Mitra Tirta Jaya"
		},
		{
			"id": "3d26036e-d410-4189-9a1f-7f2c016e75bc",
			"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
			"supplier_id": "b831abb0-fe98-4e68-a003-76bb303e17b0",
			"batch_code": "BT-05-A",
			"received_on": "2026-09-08",
			"expires_on": "2026-09-20",
			"initial_grams": 198e3,
			"remaining_grams": 8e4,
			"cost_per_kg_rp": 22e3,
			"created_by": "4b392a05-6c24-494d-9672-d12ae544962e",
			"created_at": "2026-09-15T18:32:48+07:00",
			"supplier_name": "Kolam Pak Budi"
		},
		{
			"id": "4cc1bccb-7c16-44dd-8d37-850d7a137eb8",
			"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
			"supplier_id": "7d814be7-9385-4828-9739-319c2e6f96a5",
			"batch_code": "BT-04-A",
			"received_on": "2026-09-08",
			"expires_on": "2026-09-20",
			"initial_grams": 158250,
			"remaining_grams": 44e3,
			"cost_per_kg_rp": 44e3,
			"created_by": "4b392a05-6c24-494d-9672-d12ae544962e",
			"created_at": "2026-09-15T18:32:48+07:00",
			"supplier_name": "Mitra Tirta Jaya"
		},
		{
			"id": "99d95e75-bac3-424b-bb06-f2b40db1f067",
			"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
			"supplier_id": "8a3f7e8e-bce4-4f72-a541-52969426e70e",
			"batch_code": "BT-03-A",
			"received_on": "2026-09-08",
			"expires_on": "2026-09-20",
			"initial_grams": 117500,
			"remaining_grams": 6500,
			"cost_per_kg_rp": 18e3,
			"created_by": "4b392a05-6c24-494d-9672-d12ae544962e",
			"created_at": "2026-09-15T18:32:48+07:00",
			"supplier_name": "Sumber Rezeki"
		},
		{
			"id": "9d2f712c-3dea-4a01-8959-5af84839948c",
			"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
			"supplier_id": "b831abb0-fe98-4e68-a003-76bb303e17b0",
			"batch_code": "BT-02-A",
			"received_on": "2026-09-08",
			"expires_on": "2026-09-20",
			"initial_grams": 164250,
			"remaining_grams": 54e3,
			"cost_per_kg_rp": 29e3,
			"created_by": "4b392a05-6c24-494d-9672-d12ae544962e",
			"created_at": "2026-09-15T18:32:48+07:00",
			"supplier_name": "Kolam Pak Budi"
		},
		{
			"id": "0f5dc959-00ca-469d-b741-4fdc15c21498",
			"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
			"supplier_id": "7d814be7-9385-4828-9739-319c2e6f96a5",
			"batch_code": "BT-04-X",
			"received_on": "2026-09-13",
			"expires_on": "2026-09-14",
			"initial_grams": 9500,
			"remaining_grams": 9500,
			"cost_per_kg_rp": 42e3,
			"created_by": "4b392a05-6c24-494d-9672-d12ae544962e",
			"created_at": "2026-09-15T18:32:48+07:00",
			"supplier_name": "Mitra Tirta Jaya"
		},
		{
			"id": "170fac21-1ec3-4ce4-a8c7-8782f6b83101",
			"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
			"supplier_id": "7d814be7-9385-4828-9739-319c2e6f96a5",
			"batch_code": "BT-01-B",
			"received_on": "2026-09-15",
			"expires_on": "2026-09-21",
			"initial_grams": 65e3,
			"remaining_grams": 65e3,
			"cost_per_kg_rp": 25e3,
			"created_by": "4b392a05-6c24-494d-9672-d12ae544962e",
			"created_at": "2026-09-15T18:32:48+07:00",
			"supplier_name": "Mitra Tirta Jaya"
		}
	],
	sales: [
		{
			"id": "f2e74c4c-5620-47ce-9b85-c6353f2f3d8a",
			"receipt_no": "IKN-260915-D509D3A8",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-47",
			"occurred_at": "2026-09-15T18:31:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 84500,
			"total_rp": 84500,
			"items": [{
				"id": "098009a5-78d0-4160-84bf-35fddcbc3c2c",
				"sale_id": "f2e74c4c-5620-47ce-9b85-c6353f2f3d8a",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 84500,
				"cost_rp": 58500
			}]
		},
		{
			"id": "bd681f98-2b10-490b-aea9-485f8839fd0b",
			"receipt_no": "IKN-260915-D8F4E3A0",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-46",
			"occurred_at": "2026-09-15T18:07:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 14e4,
			"total_rp": 14e4,
			"items": [{
				"id": "576923cd-5cc1-48fe-9fae-b67073ad6c41",
				"sale_id": "bd681f98-2b10-490b-aea9-485f8839fd0b",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 14e4,
				"cost_rp": 101500
			}]
		},
		{
			"id": "78d8e5e1-e93b-4175-85ee-6e72af9c8e01",
			"receipt_no": "IKN-260915-6F1B09FB",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-45",
			"occurred_at": "2026-09-15T17:44:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 78750,
			"items": [{
				"id": "04c729ee-bc20-48a6-a533-9d2b9750fea9",
				"sale_id": "78d8e5e1-e93b-4175-85ee-6e72af9c8e01",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 78750,
				"cost_rp": 55125
			}]
		},
		{
			"id": "9b03eb02-087b-4578-a0c9-46fb9dde32ed",
			"receipt_no": "IKN-260915-B4260CB7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-44",
			"occurred_at": "2026-09-15T17:21:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "a1219df8-be1e-4735-bd9e-ce3910b86507",
				"sale_id": "9b03eb02-087b-4578-a0c9-46fb9dde32ed",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "1c4ad5de-f04d-41d5-9e9e-bf22c0f8831e",
			"receipt_no": "IKN-260915-2ABFA632",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-43",
			"occurred_at": "2026-09-15T16:58:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 195e3,
			"total_rp": 195e3,
			"items": [{
				"id": "64c1186e-e255-43a9-ace4-81fb177139be",
				"sale_id": "1c4ad5de-f04d-41d5-9e9e-bf22c0f8831e",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 195e3,
				"cost_rp": 143e3
			}]
		},
		{
			"id": "e32da8d8-dfcc-49ec-a984-a62c078c628b",
			"receipt_no": "IKN-260915-C3881104",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-42",
			"occurred_at": "2026-09-15T16:35:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 91e3,
			"total_rp": 91e3,
			"items": [{
				"id": "dbd3d7ca-fb9b-4c7c-8303-5cc6b1fbd826",
				"sale_id": "e32da8d8-dfcc-49ec-a984-a62c078c628b",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 91e3,
				"cost_rp": 63e3
			}]
		},
		{
			"id": "925cecd6-5817-4cc0-89a8-39f8f76685c4",
			"receipt_no": "IKN-260915-ACC9E4C3",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-41",
			"occurred_at": "2026-09-15T16:12:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "248b3309-6910-40b0-9fd6-3c0a60ebd937",
				"sale_id": "925cecd6-5817-4cc0-89a8-39f8f76685c4",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "ee9cede6-d019-4e32-b725-e1403f77a149",
			"receipt_no": "IKN-260915-A9797C2F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-40",
			"occurred_at": "2026-09-15T15:48:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "c4e8d2a6-d60b-4e74-a6b1-a86718da9305",
				"sale_id": "ee9cede6-d019-4e32-b725-e1403f77a149",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "7823ef83-da13-428d-bf18-fb4cbd94e324",
			"receipt_no": "IKN-260915-F3CA8259",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-39",
			"occurred_at": "2026-09-15T15:25:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "669b8412-b4d2-4b69-87f7-390e0592197a",
				"sale_id": "7823ef83-da13-428d-bf18-fb4cbd94e324",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "d955304f-aed3-4e2f-b662-29a86f46d6ed",
			"receipt_no": "IKN-260915-48954634",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-38",
			"occurred_at": "2026-09-15T15:02:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "53d67634-ad46-43f8-a978-102f52d0b708",
				"sale_id": "d955304f-aed3-4e2f-b662-29a86f46d6ed",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "cdfe05e6-13b9-42e7-93b3-01f08e75d2f8",
			"receipt_no": "IKN-260915-9CB3F8F8",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-37",
			"occurred_at": "2026-09-15T14:39:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "6df00e51-18ff-4fe6-8f3a-e1ea4add7f75",
				"sale_id": "cdfe05e6-13b9-42e7-93b3-01f08e75d2f8",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "7d78eca6-d5f4-459d-9395-7b91ac34a7ad",
			"receipt_no": "IKN-260915-D5DED72F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-36",
			"occurred_at": "2026-09-15T14:16:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "6e4ecb98-a275-490f-96bd-377e17b32f59",
				"sale_id": "7d78eca6-d5f4-459d-9395-7b91ac34a7ad",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "277a6fd6-5ebc-4ae7-ac87-099bc762b65c",
			"receipt_no": "IKN-260915-C9AEF5C6",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-35",
			"occurred_at": "2026-09-15T13:53:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "38f68ee8-3e30-4eb1-93ab-6fec372f31e6",
				"sale_id": "277a6fd6-5ebc-4ae7-ac87-099bc762b65c",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "8f38185c-7f0c-44c2-a369-6abdca96a67c",
			"receipt_no": "IKN-260915-00C7B972",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-34",
			"occurred_at": "2026-09-15T13:30:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "38c07619-530c-4613-b971-85b5d4546dc3",
				"sale_id": "8f38185c-7f0c-44c2-a369-6abdca96a67c",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "6c3a6c9b-c489-4fed-a86c-75592838071e",
			"receipt_no": "IKN-260915-49B035A0",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-33",
			"occurred_at": "2026-09-15T13:06:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "e32b3294-5d19-43d0-bd37-5d8be3b3d787",
				"sale_id": "6c3a6c9b-c489-4fed-a86c-75592838071e",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "827edf9e-b3e6-4074-8f71-8452a35e9aa7",
			"receipt_no": "IKN-260915-0722D7CD",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-32",
			"occurred_at": "2026-09-15T12:43:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "4a94ca74-66e4-4a70-9b1a-1e8b327a66d2",
				"sale_id": "827edf9e-b3e6-4074-8f71-8452a35e9aa7",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "664c966a-7b4b-4c01-8773-c426786ce79c",
			"receipt_no": "IKN-260915-54FF537A",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-31",
			"occurred_at": "2026-09-15T12:20:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 13e4,
			"total_rp": 13e4,
			"items": [{
				"id": "81236cc3-a751-436f-8c21-6eb09dc7f151",
				"sale_id": "664c966a-7b4b-4c01-8773-c426786ce79c",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 13e4,
				"cost_rp": 94250
			}]
		},
		{
			"id": "b35e5db7-5616-423b-8b90-e0867cc91ab6",
			"receipt_no": "IKN-260915-AC8C20BF",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-30",
			"occurred_at": "2026-09-15T11:57:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 122500,
			"total_rp": 122500,
			"items": [{
				"id": "6ee8c06d-5e4f-4ef0-b19d-5367caf6f43f",
				"sale_id": "b35e5db7-5616-423b-8b90-e0867cc91ab6",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 122500,
				"cost_rp": 85750
			}]
		},
		{
			"id": "60f6c53b-3a35-4635-9756-804159d322ad",
			"receipt_no": "IKN-260915-F710EBA2",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-29",
			"occurred_at": "2026-09-15T11:34:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 72e3,
			"items": [{
				"id": "df4671c3-27a9-45b5-9a8a-902120f699b7",
				"sale_id": "60f6c53b-3a35-4635-9756-804159d322ad",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 72e3,
				"cost_rp": 49500
			}]
		},
		{
			"id": "8c2ace7e-bc77-45c2-a94d-22f5066d97a4",
			"receipt_no": "IKN-260915-FB868671",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-28",
			"occurred_at": "2026-09-15T11:11:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "50c6c81b-d6d4-47a4-bb55-3485c9b6bace",
				"sale_id": "8c2ace7e-bc77-45c2-a94d-22f5066d97a4",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 9e4,
				"cost_rp": 66e3
			}]
		},
		{
			"id": "f24a9a10-ab51-4a2d-90da-7e0d0438406b",
			"receipt_no": "IKN-260915-A0A06D97",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-27",
			"occurred_at": "2026-09-15T10:48:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 84500,
			"total_rp": 84500,
			"items": [{
				"id": "1d8f2556-2edc-4e6c-9f4d-db988dd946d0",
				"sale_id": "f24a9a10-ab51-4a2d-90da-7e0d0438406b",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 84500,
				"cost_rp": 58500
			}]
		},
		{
			"id": "3ef2ae23-eaab-4352-863a-19dadf8705c8",
			"receipt_no": "IKN-260915-4790BD33",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-26",
			"occurred_at": "2026-09-15T10:24:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 14e4,
			"total_rp": 14e4,
			"items": [{
				"id": "f0a9b69c-56cb-4492-b986-fa05f46c9d7d",
				"sale_id": "3ef2ae23-eaab-4352-863a-19dadf8705c8",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 14e4,
				"cost_rp": 101500
			}]
		},
		{
			"id": "dc7fb3d2-755d-4f08-a000-637b92ff782a",
			"receipt_no": "IKN-260915-456F0D0B",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-25",
			"occurred_at": "2026-09-15T10:01:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 78750,
			"items": [{
				"id": "78c0b6b8-92a5-4331-8332-68cb400fa4c8",
				"sale_id": "dc7fb3d2-755d-4f08-a000-637b92ff782a",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 78750,
				"cost_rp": 55125
			}]
		},
		{
			"id": "848da9d5-e09c-4884-9e29-dae180181404",
			"receipt_no": "IKN-260915-9B1D70C0",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-24",
			"occurred_at": "2026-09-15T09:38:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "aa32a6df-aec5-4e02-9f22-140b68cf22c9",
				"sale_id": "848da9d5-e09c-4884-9e29-dae180181404",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "c67e4fa5-5493-47ad-8861-146c9d74a6de",
			"receipt_no": "IKN-260915-7FCCE33F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-23",
			"occurred_at": "2026-09-15T09:15:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 195e3,
			"total_rp": 195e3,
			"items": [{
				"id": "4be7b0ab-fd9b-45e8-8757-e533462bd907",
				"sale_id": "c67e4fa5-5493-47ad-8861-146c9d74a6de",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 195e3,
				"cost_rp": 143e3
			}]
		},
		{
			"id": "d336b789-e5ba-43d5-b2b9-e35aa066c2c6",
			"receipt_no": "IKN-260915-680659C0",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-22",
			"occurred_at": "2026-09-15T08:52:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 91e3,
			"total_rp": 91e3,
			"items": [{
				"id": "7d10a5b5-14e8-4164-837d-f472c66deccf",
				"sale_id": "d336b789-e5ba-43d5-b2b9-e35aa066c2c6",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 91e3,
				"cost_rp": 63e3
			}]
		},
		{
			"id": "3f1e1033-ca2e-4cf3-a2d4-a75d98f9365e",
			"receipt_no": "IKN-260915-94ABE710",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-21",
			"occurred_at": "2026-09-15T08:29:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "851a9c8f-b342-4c6c-b2c7-d8da73c7ad77",
				"sale_id": "3f1e1033-ca2e-4cf3-a2d4-a75d98f9365e",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "8b6b94cd-1010-4ade-8f39-85a9945bc043",
			"receipt_no": "IKN-260915-00283D19",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-20",
			"occurred_at": "2026-09-15T08:06:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "3bcd9306-51e6-4c6f-bb44-32c23cc3620e",
				"sale_id": "8b6b94cd-1010-4ade-8f39-85a9945bc043",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "7588b01d-b330-4684-9918-303fa878780c",
			"receipt_no": "IKN-260915-06CC764E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-19",
			"occurred_at": "2026-09-15T07:42:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "ba5f3472-1c0c-4f0f-b10e-8d24a4e479df",
				"sale_id": "7588b01d-b330-4684-9918-303fa878780c",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "5606336c-2ec2-433b-a25d-3daa8a2f9517",
			"receipt_no": "IKN-260915-E950C5BC",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-18",
			"occurred_at": "2026-09-15T07:19:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "52072260-28f1-4530-a128-42598b350fe8",
				"sale_id": "5606336c-2ec2-433b-a25d-3daa8a2f9517",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "67a16a67-5b6e-4fb2-ac64-922d61d6978e",
			"receipt_no": "IKN-260915-A5D949DF",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-17",
			"occurred_at": "2026-09-15T06:56:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "aeda38ec-b7f1-43a8-8bc9-6c13adb34a3a",
				"sale_id": "67a16a67-5b6e-4fb2-ac64-922d61d6978e",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "2725612d-c5d8-4473-9831-48b6f5e18aba",
			"receipt_no": "IKN-260915-A7FCB9DA",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-16",
			"occurred_at": "2026-09-15T06:33:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "e43e6333-7427-451e-a1b9-58be74610bad",
				"sale_id": "2725612d-c5d8-4473-9831-48b6f5e18aba",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "1761707c-5dbc-41ee-8889-9d855bfcb8d2",
			"receipt_no": "IKN-260915-4D9BEA21",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-15",
			"occurred_at": "2026-09-15T06:10:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "83872949-f318-4ca0-836a-9130b098dff2",
				"sale_id": "1761707c-5dbc-41ee-8889-9d855bfcb8d2",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "5948cd32-5286-4c55-bfdd-0c6371758510",
			"receipt_no": "IKN-260915-4E9DEA99",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-14",
			"occurred_at": "2026-09-15T05:47:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "857ad556-6dca-418b-81db-f3dab7515605",
				"sale_id": "5948cd32-5286-4c55-bfdd-0c6371758510",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "ec7906e2-3f53-4b0f-8ccb-4b77ae04497d",
			"receipt_no": "IKN-260915-A1229067",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-13",
			"occurred_at": "2026-09-15T05:24:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "f2e7d3ca-6426-4f4d-9699-025d74fb9a1e",
				"sale_id": "ec7906e2-3f53-4b0f-8ccb-4b77ae04497d",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "4dacc236-787d-458c-823c-277aeffacced",
			"receipt_no": "IKN-260915-2BE132C0",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-12",
			"occurred_at": "2026-09-15T05:00:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "3e01b00d-2085-44e9-810a-4cd9d3d3a605",
				"sale_id": "4dacc236-787d-458c-823c-277aeffacced",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "fdf7b6dd-82f4-4e53-a619-c556fef5ae4c",
			"receipt_no": "IKN-260915-3D49F69B",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-11",
			"occurred_at": "2026-09-15T04:37:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 13e4,
			"total_rp": 13e4,
			"items": [{
				"id": "d0241069-ce8d-4b9e-8f7b-fccf8eeb458a",
				"sale_id": "fdf7b6dd-82f4-4e53-a619-c556fef5ae4c",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 13e4,
				"cost_rp": 94250
			}]
		},
		{
			"id": "dce43b3a-1487-4d61-b031-a7541ca3b7fa",
			"receipt_no": "IKN-260915-E89A45DD",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-10",
			"occurred_at": "2026-09-15T04:14:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 122500,
			"total_rp": 122500,
			"items": [{
				"id": "5d0b720d-bf11-4b86-a053-c1a0a23650d0",
				"sale_id": "dce43b3a-1487-4d61-b031-a7541ca3b7fa",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 122500,
				"cost_rp": 85750
			}]
		},
		{
			"id": "e55d487d-bdcb-478f-8d49-02a0585f15ae",
			"receipt_no": "IKN-260915-1DD4EE86",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-9",
			"occurred_at": "2026-09-15T03:51:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 72e3,
			"items": [{
				"id": "75dd792d-547b-475e-b59b-2f5ecf8c27cd",
				"sale_id": "e55d487d-bdcb-478f-8d49-02a0585f15ae",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 72e3,
				"cost_rp": 49500
			}]
		},
		{
			"id": "397f22a3-682e-4072-a05a-ccbeef7ac327",
			"receipt_no": "IKN-260915-7548F6F6",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-8",
			"occurred_at": "2026-09-15T03:28:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "89523124-9d66-4b73-a5dc-f4d5b4f2b68e",
				"sale_id": "397f22a3-682e-4072-a05a-ccbeef7ac327",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 9e4,
				"cost_rp": 66e3
			}]
		},
		{
			"id": "df76fd38-f67f-432f-b2cb-5c1c47668fc5",
			"receipt_no": "IKN-260915-CAC532D4",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-7",
			"occurred_at": "2026-09-15T03:05:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 84500,
			"total_rp": 84500,
			"items": [{
				"id": "2a0fbfcd-6e40-430f-886b-d253ad22f878",
				"sale_id": "df76fd38-f67f-432f-b2cb-5c1c47668fc5",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 84500,
				"cost_rp": 58500
			}]
		},
		{
			"id": "cc129e7e-91cc-45e0-bca9-045020015f9f",
			"receipt_no": "IKN-260915-1C610ECA",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-6",
			"occurred_at": "2026-09-15T02:42:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 14e4,
			"total_rp": 14e4,
			"items": [{
				"id": "20f5fab1-c25d-4066-9bbc-26eae98339be",
				"sale_id": "cc129e7e-91cc-45e0-bca9-045020015f9f",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 14e4,
				"cost_rp": 101500
			}]
		},
		{
			"id": "5cb11df8-7722-4580-8747-0659e1c29298",
			"receipt_no": "IKN-260915-A262FD43",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-5",
			"occurred_at": "2026-09-15T02:18:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 78750,
			"items": [{
				"id": "3d1efc56-585b-45f5-ac7d-22e361a2daf7",
				"sale_id": "5cb11df8-7722-4580-8747-0659e1c29298",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 78750,
				"cost_rp": 55125
			}]
		},
		{
			"id": "3037f729-c166-4eca-9be8-44eb79d40a39",
			"receipt_no": "IKN-260915-FC11796C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-4",
			"occurred_at": "2026-09-15T01:55:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "f564ca37-bdca-45ac-81fe-01467ae4ee0b",
				"sale_id": "3037f729-c166-4eca-9be8-44eb79d40a39",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "991f809f-833f-4e31-a440-5f5214269242",
			"receipt_no": "IKN-260915-212BB420",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-3",
			"occurred_at": "2026-09-15T01:32:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 195e3,
			"total_rp": 195e3,
			"items": [{
				"id": "d624cbe3-5a26-409e-aee0-282bd0e5c5f8",
				"sale_id": "991f809f-833f-4e31-a440-5f5214269242",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 195e3,
				"cost_rp": 143e3
			}]
		},
		{
			"id": "cfff5ffd-9d84-4713-ac5a-86e7cab7ab92",
			"receipt_no": "IKN-260915-D7D4A20C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-2",
			"occurred_at": "2026-09-15T01:09:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 91e3,
			"total_rp": 91e3,
			"items": [{
				"id": "3cb1a0c5-4520-4250-918a-a9a9d9a1b50e",
				"sale_id": "cfff5ffd-9d84-4713-ac5a-86e7cab7ab92",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 91e3,
				"cost_rp": 63e3
			}]
		},
		{
			"id": "74187f0c-2214-4297-bd89-1ca67eb06f48",
			"receipt_no": "IKN-260915-A0F4BA7D",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-1",
			"occurred_at": "2026-09-15T00:46:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "0bfa230b-29fa-43fa-b407-5fe2b0420391",
				"sale_id": "74187f0c-2214-4297-bd89-1ca67eb06f48",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "07c7df02-99a0-401d-bb83-e1e1e4f3d5ae",
			"receipt_no": "IKN-260915-CAB3CB52",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample-0-0",
			"occurred_at": "2026-09-15T00:23:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "7d999605-6c57-4dc4-bc57-788197badb6b",
				"sale_id": "07c7df02-99a0-401d-bb83-e1e1e4f3d5ae",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "966946c8-67dd-4fd5-8c45-0d06674adaef",
			"receipt_no": "IKN-260914-64FCD4B2",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-36",
			"occurred_at": "2026-09-14T17:12:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "bcf5ac9c-a1db-4f50-80c2-ce2461637041",
				"sale_id": "966946c8-67dd-4fd5-8c45-0d06674adaef",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "8e901b12-c113-4b7a-8fe9-3b9d7cada128",
			"receipt_no": "IKN-260914-A82B5D4E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-35",
			"occurred_at": "2026-09-14T16:55:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "2df89a34-a13a-451e-b85b-d4b140b09f70",
				"sale_id": "8e901b12-c113-4b7a-8fe9-3b9d7cada128",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "25663a64-f43b-4c57-a03b-cb590e802982",
			"receipt_no": "IKN-260914-122235B8",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-34",
			"occurred_at": "2026-09-14T16:38:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "77b5b26a-ec88-448e-a950-76496bffc034",
				"sale_id": "25663a64-f43b-4c57-a03b-cb590e802982",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "8357ffff-44eb-450d-ad85-f5f9a53e7088",
			"receipt_no": "IKN-260914-A346860F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-33",
			"occurred_at": "2026-09-14T16:21:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "f5ca715f-a55f-4b92-9aa9-3ef84ec2bd42",
				"sale_id": "8357ffff-44eb-450d-ad85-f5f9a53e7088",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "0b715b60-cc41-4b61-ae11-2c4dfe371cf5",
			"receipt_no": "IKN-260914-ED7CF5C8",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-32",
			"occurred_at": "2026-09-14T16:04:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "c8f91161-27e0-43c9-a370-43fc7a151ec0",
				"sale_id": "0b715b60-cc41-4b61-ae11-2c4dfe371cf5",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "19d839b2-1de3-4d40-8337-304ca21f71ca",
			"receipt_no": "IKN-260914-3A720DB1",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-31",
			"occurred_at": "2026-09-14T15:47:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "fee8c7aa-c620-46c7-be53-6a240d22b115",
				"sale_id": "19d839b2-1de3-4d40-8337-304ca21f71ca",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "23265b78-881e-46fa-b38e-64a494dd4cd0",
			"receipt_no": "IKN-260914-32E8B411",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-30",
			"occurred_at": "2026-09-14T15:30:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "1e21c28b-20c4-4343-9e79-a7ca38bac2f2",
				"sale_id": "23265b78-881e-46fa-b38e-64a494dd4cd0",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "5569ac5a-7df0-424e-af6d-277b214e4118",
			"receipt_no": "IKN-260914-68A7358E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-29",
			"occurred_at": "2026-09-14T15:13:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "c394e4be-ad25-437e-9750-ada657811214",
				"sale_id": "5569ac5a-7df0-424e-af6d-277b214e4118",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "4a6f9db3-81cc-4a44-9ccb-47a18bcaf335",
			"receipt_no": "IKN-260914-FAE5D65B",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-28",
			"occurred_at": "2026-09-14T14:56:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "824b8a8d-047e-496c-adbe-3b121ebe08dd",
				"sale_id": "4a6f9db3-81cc-4a44-9ccb-47a18bcaf335",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "ae605337-55d0-4a0e-acd1-d0fd14635510",
			"receipt_no": "IKN-260914-B56BAFA0",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-27",
			"occurred_at": "2026-09-14T14:39:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 13e4,
			"total_rp": 13e4,
			"items": [{
				"id": "203cdfc9-7f65-4cfb-a1ae-7f1d8f04a386",
				"sale_id": "ae605337-55d0-4a0e-acd1-d0fd14635510",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 13e4,
				"cost_rp": 94250
			}]
		},
		{
			"id": "45bcb7d3-9d87-48f9-835a-10c1fe9226f7",
			"receipt_no": "IKN-260914-DB895A61",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-26",
			"occurred_at": "2026-09-14T14:22:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 122500,
			"total_rp": 122500,
			"items": [{
				"id": "d9aff943-6621-44ab-b2d8-979b02183eb4",
				"sale_id": "45bcb7d3-9d87-48f9-835a-10c1fe9226f7",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 122500,
				"cost_rp": 85750
			}]
		},
		{
			"id": "73de08ea-81d6-47ad-93f9-34becaa0e86f",
			"receipt_no": "IKN-260914-01B12B87",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-25",
			"occurred_at": "2026-09-14T14:05:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 72e3,
			"items": [{
				"id": "52323668-b7a5-4d08-b009-47504e32e465",
				"sale_id": "73de08ea-81d6-47ad-93f9-34becaa0e86f",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 72e3,
				"cost_rp": 49500
			}]
		},
		{
			"id": "d26bf76f-c8ed-4f52-a716-9cb70fcfdb32",
			"receipt_no": "IKN-260914-E7989814",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-24",
			"occurred_at": "2026-09-14T13:48:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "59fae8fe-4e2c-46a5-8011-0b990c55fbe2",
				"sale_id": "d26bf76f-c8ed-4f52-a716-9cb70fcfdb32",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 9e4,
				"cost_rp": 66e3
			}]
		},
		{
			"id": "0ed7774b-0a2a-4d9e-b776-d1bb51480f94",
			"receipt_no": "IKN-260914-BE13495C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-23",
			"occurred_at": "2026-09-14T13:31:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 84500,
			"total_rp": 84500,
			"items": [{
				"id": "a3092d72-8279-4a64-818a-b6f39bc22684",
				"sale_id": "0ed7774b-0a2a-4d9e-b776-d1bb51480f94",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 84500,
				"cost_rp": 58500
			}]
		},
		{
			"id": "57c280b6-b210-4093-b1e7-9baf53589cd2",
			"receipt_no": "IKN-260914-1D3B5607",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-22",
			"occurred_at": "2026-09-14T13:14:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 14e4,
			"total_rp": 14e4,
			"items": [{
				"id": "1b3a81f7-518d-490e-8208-f90de46534f3",
				"sale_id": "57c280b6-b210-4093-b1e7-9baf53589cd2",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 14e4,
				"cost_rp": 101500
			}]
		},
		{
			"id": "6e3610fd-c801-4154-8a1d-ab1ab458f945",
			"receipt_no": "IKN-260914-5F7D386B",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-21",
			"occurred_at": "2026-09-14T12:57:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 78750,
			"items": [{
				"id": "39ca07d0-6d0b-4e8b-916e-5d7a5f36deb2",
				"sale_id": "6e3610fd-c801-4154-8a1d-ab1ab458f945",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 78750,
				"cost_rp": 55125
			}]
		},
		{
			"id": "bd70f778-4907-4f60-a574-0847c0fe38ad",
			"receipt_no": "IKN-260914-4901462F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-20",
			"occurred_at": "2026-09-14T12:40:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "c17a8a40-281a-4721-a9ce-428ebf3cd68b",
				"sale_id": "bd70f778-4907-4f60-a574-0847c0fe38ad",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "19e60c24-27c0-451c-820d-38edc6fb6fb4",
			"receipt_no": "IKN-260914-24C0C27E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-19",
			"occurred_at": "2026-09-14T12:23:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 195e3,
			"total_rp": 195e3,
			"items": [{
				"id": "8ff1d7b0-3ca9-47ae-942f-302db743495b",
				"sale_id": "19e60c24-27c0-451c-820d-38edc6fb6fb4",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 195e3,
				"cost_rp": 143e3
			}]
		},
		{
			"id": "99b26bfc-4267-4d22-9afe-7deb7c6c3fff",
			"receipt_no": "IKN-260914-52C7C3F6",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-18",
			"occurred_at": "2026-09-14T12:06:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 91e3,
			"total_rp": 91e3,
			"items": [{
				"id": "58c8abf8-804f-4b32-acfe-ceb3ff9aabe3",
				"sale_id": "99b26bfc-4267-4d22-9afe-7deb7c6c3fff",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 91e3,
				"cost_rp": 63e3
			}]
		},
		{
			"id": "21833d41-f857-4349-af49-c0b409324b21",
			"receipt_no": "IKN-260914-1BAF269E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-17",
			"occurred_at": "2026-09-14T11:49:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "717b1537-d323-4d44-88d0-c507ced94bc1",
				"sale_id": "21833d41-f857-4349-af49-c0b409324b21",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "32f75628-72bd-489a-900b-1977b42712ce",
			"receipt_no": "IKN-260914-B54635A2",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-16",
			"occurred_at": "2026-09-14T11:32:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "29b27619-b73e-4995-ae1a-c7d94e56e955",
				"sale_id": "32f75628-72bd-489a-900b-1977b42712ce",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "49004cb2-2a23-48b5-8a78-90f87c7c42df",
			"receipt_no": "IKN-260914-B6698B0B",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-15",
			"occurred_at": "2026-09-14T11:15:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "27d943a4-982c-4005-8d44-7cde1d068a55",
				"sale_id": "49004cb2-2a23-48b5-8a78-90f87c7c42df",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "5014c9d4-9f02-4db4-9067-366de2c5b73c",
			"receipt_no": "IKN-260914-7D105D96",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-14",
			"occurred_at": "2026-09-14T10:58:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "98a4d1eb-cd60-42a2-a748-24f84541d225",
				"sale_id": "5014c9d4-9f02-4db4-9067-366de2c5b73c",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "6bc58417-4c55-45ea-88ec-69d43a00503d",
			"receipt_no": "IKN-260914-3CC515D6",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-13",
			"occurred_at": "2026-09-14T10:41:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "f6f14a2c-5313-4497-8535-a5589bdaf451",
				"sale_id": "6bc58417-4c55-45ea-88ec-69d43a00503d",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "726139e6-4b50-470c-91bf-3cd1bc92b772",
			"receipt_no": "IKN-260914-F78E4BB3",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-12",
			"occurred_at": "2026-09-14T10:24:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "8a2671fa-0a3c-4db6-b849-ae59ed1dfbb2",
				"sale_id": "726139e6-4b50-470c-91bf-3cd1bc92b772",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "57471566-641b-4d83-bddf-47da79b302d8",
			"receipt_no": "IKN-260914-6519E305",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-11",
			"occurred_at": "2026-09-14T10:07:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "6649a584-3a9a-4c32-abc4-d7f4b84ee781",
				"sale_id": "57471566-641b-4d83-bddf-47da79b302d8",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "f2bb3d2b-9bbf-4dc7-886d-99c581a7e9cd",
			"receipt_no": "IKN-260914-709C37E7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-10",
			"occurred_at": "2026-09-14T09:50:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "1d965c94-6a1e-436a-bf27-9f1ddd739e2a",
				"sale_id": "f2bb3d2b-9bbf-4dc7-886d-99c581a7e9cd",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "5c0c97ba-5bea-4933-8987-965fa3f79d58",
			"receipt_no": "IKN-260914-14F45DA4",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-9",
			"occurred_at": "2026-09-14T09:33:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "8f89129e-c2ee-4565-a83d-03f28e044e1e",
				"sale_id": "5c0c97ba-5bea-4933-8987-965fa3f79d58",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "87936866-6820-4b03-9cc5-a2abf4e10b90",
			"receipt_no": "IKN-260914-5116F37E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-8",
			"occurred_at": "2026-09-14T09:16:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "c9de32c5-e376-42ff-9aa0-e44baf6e8959",
				"sale_id": "87936866-6820-4b03-9cc5-a2abf4e10b90",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "412ccdbe-aed9-47c5-99c4-706eb5f4855a",
			"receipt_no": "IKN-260914-A05B5C6D",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-7",
			"occurred_at": "2026-09-14T08:59:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 13e4,
			"total_rp": 13e4,
			"items": [{
				"id": "0f55108e-7385-4111-8fb3-c93fe62c53e6",
				"sale_id": "412ccdbe-aed9-47c5-99c4-706eb5f4855a",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 13e4,
				"cost_rp": 94250
			}]
		},
		{
			"id": "dbecaec7-b0e2-4d3d-8593-836371397de4",
			"receipt_no": "IKN-260914-9C22B819",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-6",
			"occurred_at": "2026-09-14T08:42:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 122500,
			"total_rp": 122500,
			"items": [{
				"id": "ab2fd890-177e-4b58-ab6f-465ec0e177d8",
				"sale_id": "dbecaec7-b0e2-4d3d-8593-836371397de4",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 122500,
				"cost_rp": 85750
			}]
		},
		{
			"id": "77abefd3-c4c5-49bf-90e8-7c4fbb7e170c",
			"receipt_no": "IKN-260914-59FAD5A0",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-5",
			"occurred_at": "2026-09-14T08:25:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 72e3,
			"items": [{
				"id": "54a3b6ff-8cde-4454-a436-85f593689b76",
				"sale_id": "77abefd3-c4c5-49bf-90e8-7c4fbb7e170c",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 72e3,
				"cost_rp": 49500
			}]
		},
		{
			"id": "d49a2180-bbef-4b90-b199-427a88fddf59",
			"receipt_no": "IKN-260914-1C97A130",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-4",
			"occurred_at": "2026-09-14T08:08:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "26d5e96a-6b64-45fa-a95f-52391c854758",
				"sale_id": "d49a2180-bbef-4b90-b199-427a88fddf59",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 9e4,
				"cost_rp": 66e3
			}]
		},
		{
			"id": "a6ca0d03-2157-4b7e-a61a-ad8d50b88ce0",
			"receipt_no": "IKN-260914-25E5A91C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-3",
			"occurred_at": "2026-09-14T07:51:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 84500,
			"total_rp": 84500,
			"items": [{
				"id": "98a0d399-0589-4a72-a049-09df2d30682e",
				"sale_id": "a6ca0d03-2157-4b7e-a61a-ad8d50b88ce0",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 84500,
				"cost_rp": 58500
			}]
		},
		{
			"id": "775c642a-e2f3-4588-9ae7-ae0aba6401ec",
			"receipt_no": "IKN-260914-626B1593",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-2",
			"occurred_at": "2026-09-14T07:34:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 14e4,
			"total_rp": 14e4,
			"items": [{
				"id": "35529823-5334-4067-9ab8-a6ae4865ba20",
				"sale_id": "775c642a-e2f3-4588-9ae7-ae0aba6401ec",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 14e4,
				"cost_rp": 101500
			}]
		},
		{
			"id": "5093fecf-11db-4cd5-a30f-23230dcb7520",
			"receipt_no": "IKN-260914-428BF642",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-1",
			"occurred_at": "2026-09-14T07:17:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 78750,
			"items": [{
				"id": "15879df5-f2c9-4012-86f4-7a9b20fd8e1c",
				"sale_id": "5093fecf-11db-4cd5-a30f-23230dcb7520",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 78750,
				"cost_rp": 55125
			}]
		},
		{
			"id": "9afc3f5c-49e5-45c5-b332-42323b5b9f58",
			"receipt_no": "IKN-260914-8DC8F16E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--1-0",
			"occurred_at": "2026-09-14T07:00:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "776032c8-5a26-4431-940f-33039ac07ff6",
				"sale_id": "9afc3f5c-49e5-45c5-b332-42323b5b9f58",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "f1331052-6c54-4d55-a776-b1140cba8537",
			"receipt_no": "IKN-260913-6BB3474F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-32",
			"occurred_at": "2026-09-13T16:04:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "a86da01e-8fe3-40e8-8dba-33cc32cffae5",
				"sale_id": "f1331052-6c54-4d55-a776-b1140cba8537",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "560fc91f-ad69-409b-86ab-5ce24289bb73",
			"receipt_no": "IKN-260913-23D4F6E5",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-31",
			"occurred_at": "2026-09-13T15:47:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "7d9bc97e-a923-4091-9f39-7433e47e918e",
				"sale_id": "560fc91f-ad69-409b-86ab-5ce24289bb73",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "b384d94f-b9b8-4fc5-9250-c1debacaef81",
			"receipt_no": "IKN-260913-59264163",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-30",
			"occurred_at": "2026-09-13T15:30:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "30538a11-420f-4aae-aa94-80cbfa6f460a",
				"sale_id": "b384d94f-b9b8-4fc5-9250-c1debacaef81",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "8a30cbab-0268-4b68-aa16-346d33228991",
			"receipt_no": "IKN-260913-D3EEF1A7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-29",
			"occurred_at": "2026-09-13T15:13:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "07ce0b91-6637-4f3b-97b7-f7706153ab27",
				"sale_id": "8a30cbab-0268-4b68-aa16-346d33228991",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "5d51aedc-7d3d-4f22-a4e9-c794d6bc7fcb",
			"receipt_no": "IKN-260913-263383BC",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-28",
			"occurred_at": "2026-09-13T14:56:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "88f511e4-5647-436b-b68a-3edfcb7c8cf9",
				"sale_id": "5d51aedc-7d3d-4f22-a4e9-c794d6bc7fcb",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "f24d6a11-ec22-442d-9448-153e31de6652",
			"receipt_no": "IKN-260913-A651C26B",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-27",
			"occurred_at": "2026-09-13T14:39:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "2973a5da-185d-4f23-9e52-765178a867ee",
				"sale_id": "f24d6a11-ec22-442d-9448-153e31de6652",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "aedf9ca0-d039-4b1a-aaa3-fdc3eab56a8b",
			"receipt_no": "IKN-260913-F5FA344B",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-26",
			"occurred_at": "2026-09-13T14:22:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "1dae7934-5708-4c2c-b752-95b53303b05b",
				"sale_id": "aedf9ca0-d039-4b1a-aaa3-fdc3eab56a8b",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "9616f864-7b01-4ec0-aca9-96c13e870ff5",
			"receipt_no": "IKN-260913-1A8EE7EF",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-25",
			"occurred_at": "2026-09-13T14:05:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "cd75b2c9-e482-47c2-9d5c-3d74aa7523e8",
				"sale_id": "9616f864-7b01-4ec0-aca9-96c13e870ff5",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "22e59a9b-2e4e-492b-aad9-0d169b8be816",
			"receipt_no": "IKN-260913-B202872A",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-24",
			"occurred_at": "2026-09-13T13:48:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "80a1940f-3a79-4142-a932-8be666284bfe",
				"sale_id": "22e59a9b-2e4e-492b-aad9-0d169b8be816",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "d11725d0-256d-4ea3-8000-b78cfdb4e2cf",
			"receipt_no": "IKN-260913-7C89B32E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-23",
			"occurred_at": "2026-09-13T13:31:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 13e4,
			"total_rp": 13e4,
			"items": [{
				"id": "07c760a5-1366-48ff-a61c-8605bcfdbcd8",
				"sale_id": "d11725d0-256d-4ea3-8000-b78cfdb4e2cf",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 13e4,
				"cost_rp": 94250
			}]
		},
		{
			"id": "89badd1c-149d-4ad9-b608-2015d2046d03",
			"receipt_no": "IKN-260913-C9515E14",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-22",
			"occurred_at": "2026-09-13T13:14:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 122500,
			"total_rp": 122500,
			"items": [{
				"id": "714d7a97-6092-4f2b-862a-f674b1c15241",
				"sale_id": "89badd1c-149d-4ad9-b608-2015d2046d03",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 122500,
				"cost_rp": 85750
			}]
		},
		{
			"id": "640a3466-f3c3-4eeb-b616-686d72a2be62",
			"receipt_no": "IKN-260913-64E4A40B",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-21",
			"occurred_at": "2026-09-13T12:57:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 72e3,
			"items": [{
				"id": "7fddf536-249a-430b-b5ec-c83f775ae1c8",
				"sale_id": "640a3466-f3c3-4eeb-b616-686d72a2be62",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 72e3,
				"cost_rp": 49500
			}]
		},
		{
			"id": "ca5496c5-fa12-436d-b706-d421b3052eba",
			"receipt_no": "IKN-260913-ABAAEE3E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-20",
			"occurred_at": "2026-09-13T12:40:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "6750ee33-1f57-4c65-9297-b7ff24dcf82d",
				"sale_id": "ca5496c5-fa12-436d-b706-d421b3052eba",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 9e4,
				"cost_rp": 66e3
			}]
		},
		{
			"id": "150d4cd0-6845-4d00-8fb9-2f4215d82440",
			"receipt_no": "IKN-260913-F8895ECE",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-19",
			"occurred_at": "2026-09-13T12:23:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 84500,
			"total_rp": 84500,
			"items": [{
				"id": "336a7af2-01e6-4843-b0aa-e9708fde5b8c",
				"sale_id": "150d4cd0-6845-4d00-8fb9-2f4215d82440",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 84500,
				"cost_rp": 58500
			}]
		},
		{
			"id": "c9ccbec3-5bb0-4e12-a6b7-2b134373674a",
			"receipt_no": "IKN-260913-1CAA3E36",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-18",
			"occurred_at": "2026-09-13T12:06:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 14e4,
			"total_rp": 14e4,
			"items": [{
				"id": "676302a2-ee78-44f0-9806-c74c73c042f0",
				"sale_id": "c9ccbec3-5bb0-4e12-a6b7-2b134373674a",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 14e4,
				"cost_rp": 101500
			}]
		},
		{
			"id": "d7348c28-c89b-4e0b-94bd-f5a9b05a9edb",
			"receipt_no": "IKN-260913-B8DFDD9C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-17",
			"occurred_at": "2026-09-13T11:49:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 78750,
			"items": [{
				"id": "cc5f7d32-fff0-4b9f-badb-bd015d8e1b1e",
				"sale_id": "d7348c28-c89b-4e0b-94bd-f5a9b05a9edb",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 78750,
				"cost_rp": 55125
			}]
		},
		{
			"id": "beee6bfe-f570-40f1-9ea7-ab212a16db22",
			"receipt_no": "IKN-260913-F3556671",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-16",
			"occurred_at": "2026-09-13T11:32:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "378340d5-5c1b-4b05-a5fb-8b3ba9aa1d1a",
				"sale_id": "beee6bfe-f570-40f1-9ea7-ab212a16db22",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "5bd47482-2166-4284-a07e-05dbbbd75d48",
			"receipt_no": "IKN-260913-0F6DB6B7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-15",
			"occurred_at": "2026-09-13T11:15:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 195e3,
			"total_rp": 195e3,
			"items": [{
				"id": "00f3baf9-a105-4895-9603-2edbea432cd6",
				"sale_id": "5bd47482-2166-4284-a07e-05dbbbd75d48",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 195e3,
				"cost_rp": 143e3
			}]
		},
		{
			"id": "9ca9eb3a-c803-4341-8f05-791f88095e60",
			"receipt_no": "IKN-260913-6937F4DB",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-14",
			"occurred_at": "2026-09-13T10:58:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 91e3,
			"total_rp": 91e3,
			"items": [{
				"id": "fab83041-b3f1-4266-9ec9-c59c66bcd9a4",
				"sale_id": "9ca9eb3a-c803-4341-8f05-791f88095e60",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 91e3,
				"cost_rp": 63e3
			}]
		},
		{
			"id": "67fcd880-2f73-45df-8a8b-b9e0e4fe3e0d",
			"receipt_no": "IKN-260913-EE461532",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-13",
			"occurred_at": "2026-09-13T10:41:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "e73e0d51-21d4-4e7e-95f9-a4eda205f8a3",
				"sale_id": "67fcd880-2f73-45df-8a8b-b9e0e4fe3e0d",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "d2b315c3-47f6-47ed-8f3e-98f845929607",
			"receipt_no": "IKN-260913-FCF3FF79",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-12",
			"occurred_at": "2026-09-13T10:24:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "406cbc55-65de-45ad-9973-16b909629f49",
				"sale_id": "d2b315c3-47f6-47ed-8f3e-98f845929607",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "ba9aa073-6427-4223-916d-431a6f482c5e",
			"receipt_no": "IKN-260913-13D0110F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-11",
			"occurred_at": "2026-09-13T10:07:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "45491c22-4a0f-40e7-af9f-c2e936172b9c",
				"sale_id": "ba9aa073-6427-4223-916d-431a6f482c5e",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "2fec6bb3-e62f-491e-b6ea-e4ca018987a3",
			"receipt_no": "IKN-260913-906FE6E4",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-10",
			"occurred_at": "2026-09-13T09:50:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "3cf3b1c3-258c-4c8e-bc7f-21539a4bfb37",
				"sale_id": "2fec6bb3-e62f-491e-b6ea-e4ca018987a3",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "5fde5fe4-bf2b-4bec-b3bb-f026094c050f",
			"receipt_no": "IKN-260913-5BE891C6",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-9",
			"occurred_at": "2026-09-13T09:33:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "1f7ae6d1-432a-44da-92ca-440a5a741737",
				"sale_id": "5fde5fe4-bf2b-4bec-b3bb-f026094c050f",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "15cb0500-6839-44f9-8bc8-6c8b6322862c",
			"receipt_no": "IKN-260913-46B8A87C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-8",
			"occurred_at": "2026-09-13T09:16:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "334a3f6c-c7d2-4228-9510-0d4e251324b4",
				"sale_id": "15cb0500-6839-44f9-8bc8-6c8b6322862c",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "6f41b046-5b6e-4f28-84f4-230351361cc3",
			"receipt_no": "IKN-260913-1B149DDF",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-7",
			"occurred_at": "2026-09-13T08:59:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "b3e343c8-3c55-4c71-8cb8-56b6b81d7aa5",
				"sale_id": "6f41b046-5b6e-4f28-84f4-230351361cc3",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "74de5eb1-b954-480c-94f6-39609962fcf0",
			"receipt_no": "IKN-260913-905C9906",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-6",
			"occurred_at": "2026-09-13T08:42:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "384d7017-dcc5-4453-990c-5eff4315a669",
				"sale_id": "74de5eb1-b954-480c-94f6-39609962fcf0",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "7bfa9ff9-4b88-4ee2-9972-f973489c82d4",
			"receipt_no": "IKN-260913-D274C42D",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-5",
			"occurred_at": "2026-09-13T08:25:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "995f6ce4-9e18-40a3-90d0-dc8813d85d87",
				"sale_id": "7bfa9ff9-4b88-4ee2-9972-f973489c82d4",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "8607c00c-99d1-421a-a915-9e048c89b49e",
			"receipt_no": "IKN-260913-14490A02",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-4",
			"occurred_at": "2026-09-13T08:08:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "ac23bc29-2cf8-4057-adb9-f23bd3166ba7",
				"sale_id": "8607c00c-99d1-421a-a915-9e048c89b49e",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "878e6250-39da-47a0-ba39-7336674ded3c",
			"receipt_no": "IKN-260913-ABBA5561",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-3",
			"occurred_at": "2026-09-13T07:51:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 13e4,
			"total_rp": 13e4,
			"items": [{
				"id": "45d5005f-aab5-4034-9caa-ec9bfdb0e319",
				"sale_id": "878e6250-39da-47a0-ba39-7336674ded3c",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 13e4,
				"cost_rp": 94250
			}]
		},
		{
			"id": "0ab493d8-ec33-4db5-bea4-4118864cc298",
			"receipt_no": "IKN-260913-B8E24F20",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-2",
			"occurred_at": "2026-09-13T07:34:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 122500,
			"total_rp": 122500,
			"items": [{
				"id": "0d15cce2-a230-4838-b734-ab69ec8a9bcc",
				"sale_id": "0ab493d8-ec33-4db5-bea4-4118864cc298",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 122500,
				"cost_rp": 85750
			}]
		},
		{
			"id": "0c072843-a401-4124-90c9-9c7393f3a756",
			"receipt_no": "IKN-260913-008EFFC9",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-1",
			"occurred_at": "2026-09-13T07:17:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 72e3,
			"items": [{
				"id": "e232f622-7f4c-427e-a39d-7d5210d55a5c",
				"sale_id": "0c072843-a401-4124-90c9-9c7393f3a756",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 72e3,
				"cost_rp": 49500
			}]
		},
		{
			"id": "7c7de439-fd29-40db-a7fc-8826a49a4376",
			"receipt_no": "IKN-260913-E085E367",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--2-0",
			"occurred_at": "2026-09-13T07:00:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "2467fb4d-b77c-4664-b791-eb13793cea71",
				"sale_id": "7c7de439-fd29-40db-a7fc-8826a49a4376",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 9e4,
				"cost_rp": 66e3
			}]
		},
		{
			"id": "b90eefd0-a4c1-4ca2-9e6f-ac2d8567185e",
			"receipt_no": "IKN-260912-8E057756",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-29",
			"occurred_at": "2026-09-12T15:13:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "55eb48ac-8a0b-4d5a-81b1-fe2d63109777",
				"sale_id": "b90eefd0-a4c1-4ca2-9e6f-ac2d8567185e",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "0aa42565-bb48-4f0f-997c-e0f16da3a816",
			"receipt_no": "IKN-260912-5A713491",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-28",
			"occurred_at": "2026-09-12T14:56:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "f255136f-f6f6-42d0-ba85-b22cbe89be61",
				"sale_id": "0aa42565-bb48-4f0f-997c-e0f16da3a816",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "9c9c40d8-fd3a-4c0f-8fc7-7de65e79ce28",
			"receipt_no": "IKN-260912-0A41F98F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-27",
			"occurred_at": "2026-09-12T14:39:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "68623f91-c02a-4837-a01f-71291a38483a",
				"sale_id": "9c9c40d8-fd3a-4c0f-8fc7-7de65e79ce28",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "edca8020-6f4a-4961-97af-282afce47ffe",
			"receipt_no": "IKN-260912-167BB39F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-26",
			"occurred_at": "2026-09-12T14:22:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "56691939-9d79-4830-8a30-df244d1abe79",
				"sale_id": "edca8020-6f4a-4961-97af-282afce47ffe",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "47c09e33-b793-4211-8878-92d5f63916d8",
			"receipt_no": "IKN-260912-5FF31396",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-25",
			"occurred_at": "2026-09-12T14:05:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "c5ae5a28-8e96-479e-ac61-b9e72c682a66",
				"sale_id": "47c09e33-b793-4211-8878-92d5f63916d8",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "e32db12d-f4bb-49ed-b133-de6c1f3ee64c",
			"receipt_no": "IKN-260912-CB77F044",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-24",
			"occurred_at": "2026-09-12T13:48:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "ca163f0e-d8e6-441e-b1eb-1ac8c5885bec",
				"sale_id": "e32db12d-f4bb-49ed-b133-de6c1f3ee64c",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "ffa6fa55-130f-4ef0-aefd-424503e50638",
			"receipt_no": "IKN-260912-1E27C5BE",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-23",
			"occurred_at": "2026-09-12T13:31:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "9676d4aa-a367-42eb-bee4-68b17bfbb6cc",
				"sale_id": "ffa6fa55-130f-4ef0-aefd-424503e50638",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "aef2527e-9207-42c1-be91-56aba2fb3533",
			"receipt_no": "IKN-260912-F80532D5",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-22",
			"occurred_at": "2026-09-12T13:14:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "53f557aa-43f3-4598-a5e7-08ab15282eb0",
				"sale_id": "aef2527e-9207-42c1-be91-56aba2fb3533",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "784efa13-7e94-47dc-929a-9e9f76ab3421",
			"receipt_no": "IKN-260912-8B1AEB36",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-21",
			"occurred_at": "2026-09-12T12:57:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "b3dc3aa8-3573-4d1f-af92-529f6e99954b",
				"sale_id": "784efa13-7e94-47dc-929a-9e9f76ab3421",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "285b0da9-3ffd-44f7-bc9d-335e8f8a8c28",
			"receipt_no": "IKN-260912-57B7F186",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-20",
			"occurred_at": "2026-09-12T12:40:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "f8b259ca-5cdc-4291-9471-852630f76600",
				"sale_id": "285b0da9-3ffd-44f7-bc9d-335e8f8a8c28",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "b0d13f23-ac77-4cb2-96c6-a3a5f1a9b3a4",
			"receipt_no": "IKN-260912-A93442E5",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-19",
			"occurred_at": "2026-09-12T12:23:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 13e4,
			"total_rp": 13e4,
			"items": [{
				"id": "48b344bc-d458-4552-b15f-965a3eab1139",
				"sale_id": "b0d13f23-ac77-4cb2-96c6-a3a5f1a9b3a4",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 13e4,
				"cost_rp": 94250
			}]
		},
		{
			"id": "7233b60d-54fd-4c25-b70b-c1324b252d22",
			"receipt_no": "IKN-260912-7159860E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-18",
			"occurred_at": "2026-09-12T12:06:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 122500,
			"total_rp": 122500,
			"items": [{
				"id": "6dce1382-7e7d-42d1-b7a9-456bb266b210",
				"sale_id": "7233b60d-54fd-4c25-b70b-c1324b252d22",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 122500,
				"cost_rp": 85750
			}]
		},
		{
			"id": "9836062a-15cc-494a-9ea9-a574fc26a233",
			"receipt_no": "IKN-260912-F3CC29D5",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-17",
			"occurred_at": "2026-09-12T11:49:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 72e3,
			"items": [{
				"id": "9a92dc53-8179-4462-b8fb-cfdd362358aa",
				"sale_id": "9836062a-15cc-494a-9ea9-a574fc26a233",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 72e3,
				"cost_rp": 49500
			}]
		},
		{
			"id": "8c8580e6-0920-4576-b3d2-fc53f101a235",
			"receipt_no": "IKN-260912-8FCA73F8",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-16",
			"occurred_at": "2026-09-12T11:32:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "1c2d27ff-b741-49c3-acc9-55d926dff67c",
				"sale_id": "8c8580e6-0920-4576-b3d2-fc53f101a235",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 9e4,
				"cost_rp": 66e3
			}]
		},
		{
			"id": "6c30cee8-38bb-4210-9408-c822171bb8ec",
			"receipt_no": "IKN-260912-3129BCA4",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-15",
			"occurred_at": "2026-09-12T11:15:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 84500,
			"total_rp": 84500,
			"items": [{
				"id": "a0d4e3a9-5ed8-4e1b-a317-0b32a045a0dd",
				"sale_id": "6c30cee8-38bb-4210-9408-c822171bb8ec",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 84500,
				"cost_rp": 58500
			}]
		},
		{
			"id": "44434638-4110-42bb-becb-4089760c57be",
			"receipt_no": "IKN-260912-741A6059",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-14",
			"occurred_at": "2026-09-12T10:58:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 14e4,
			"total_rp": 14e4,
			"items": [{
				"id": "60f93afd-cc2e-44c6-a200-7e4895ad1c88",
				"sale_id": "44434638-4110-42bb-becb-4089760c57be",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 14e4,
				"cost_rp": 101500
			}]
		},
		{
			"id": "2bde3e94-5c9b-4d4b-8f57-1a6ac9a3e74c",
			"receipt_no": "IKN-260912-6B3060D7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-13",
			"occurred_at": "2026-09-12T10:41:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 78750,
			"items": [{
				"id": "db64e3df-ee03-4238-8106-ef0f3d8a656b",
				"sale_id": "2bde3e94-5c9b-4d4b-8f57-1a6ac9a3e74c",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 78750,
				"cost_rp": 55125
			}]
		},
		{
			"id": "66090692-57b0-46f5-b225-9599ae4c5c31",
			"receipt_no": "IKN-260912-B669C723",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-12",
			"occurred_at": "2026-09-12T10:24:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "9f9e962e-40e4-4721-8c09-9a02fdecf9ac",
				"sale_id": "66090692-57b0-46f5-b225-9599ae4c5c31",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "a349ad4e-0056-4596-8a49-d2b612e3cb48",
			"receipt_no": "IKN-260912-E53F855C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-11",
			"occurred_at": "2026-09-12T10:07:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 195e3,
			"total_rp": 195e3,
			"items": [{
				"id": "ff98c837-6f92-41c1-938e-d7ca5c2f1800",
				"sale_id": "a349ad4e-0056-4596-8a49-d2b612e3cb48",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 195e3,
				"cost_rp": 143e3
			}]
		},
		{
			"id": "703db248-7a92-4a5f-9ba0-7e509411983e",
			"receipt_no": "IKN-260912-4B403B6E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-10",
			"occurred_at": "2026-09-12T09:50:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 91e3,
			"total_rp": 91e3,
			"items": [{
				"id": "c2b8b3dc-4eec-414a-a9d9-c964d1027a84",
				"sale_id": "703db248-7a92-4a5f-9ba0-7e509411983e",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 91e3,
				"cost_rp": 63e3
			}]
		},
		{
			"id": "37187268-aee4-4793-a687-4e019df275ef",
			"receipt_no": "IKN-260912-A06D81EC",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-9",
			"occurred_at": "2026-09-12T09:33:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "af48d810-f167-424a-a1bd-37934c330368",
				"sale_id": "37187268-aee4-4793-a687-4e019df275ef",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "f58d88ad-045e-4d6f-a14d-cd5d5239ad3f",
			"receipt_no": "IKN-260912-0B1E90DE",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-8",
			"occurred_at": "2026-09-12T09:16:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "c1ebbb5a-c624-4593-a0d0-7cb79e9acf15",
				"sale_id": "f58d88ad-045e-4d6f-a14d-cd5d5239ad3f",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "a7373ced-29cb-40d9-ae4b-5f97f0574481",
			"receipt_no": "IKN-260912-B006DF4C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-7",
			"occurred_at": "2026-09-12T08:59:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "22dcebe6-80bf-4869-bde8-c54296cc445b",
				"sale_id": "a7373ced-29cb-40d9-ae4b-5f97f0574481",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "c68166ff-d13f-40db-879c-8d58e21a534b",
			"receipt_no": "IKN-260912-8249A4B7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-6",
			"occurred_at": "2026-09-12T08:42:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "be9c049f-9aa0-42b4-8c65-f10941bb3423",
				"sale_id": "c68166ff-d13f-40db-879c-8d58e21a534b",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "ccb1a6d5-6d25-4c61-aabc-736908ddd0e1",
			"receipt_no": "IKN-260912-C65A62AC",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-5",
			"occurred_at": "2026-09-12T08:25:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "f030041f-7152-4f6f-a2ec-29518ff0fd1b",
				"sale_id": "ccb1a6d5-6d25-4c61-aabc-736908ddd0e1",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "88aa6e1e-de10-4ff2-a80f-e6249123c961",
			"receipt_no": "IKN-260912-7878C70E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-4",
			"occurred_at": "2026-09-12T08:08:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "3d305651-acbe-4519-b1fa-fb9dffe3496f",
				"sale_id": "88aa6e1e-de10-4ff2-a80f-e6249123c961",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "4e2760d5-4ede-4a25-b5ec-29e004007c25",
			"receipt_no": "IKN-260912-800C96CC",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-3",
			"occurred_at": "2026-09-12T07:51:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "9444b248-2277-40a8-b039-e7bcdf9eea5c",
				"sale_id": "4e2760d5-4ede-4a25-b5ec-29e004007c25",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "d0afebf4-1412-4041-88fb-6fda5cd2f71f",
			"receipt_no": "IKN-260912-F80FD9C7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-2",
			"occurred_at": "2026-09-12T07:34:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "176a487a-7bd4-401a-b09d-10ea137bd133",
				"sale_id": "d0afebf4-1412-4041-88fb-6fda5cd2f71f",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "fa6a227a-8c4c-4ea6-a03b-319e03e6f479",
			"receipt_no": "IKN-260912-CC73C0ED",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-1",
			"occurred_at": "2026-09-12T07:17:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "4288fde4-019f-4d93-b986-0f97d64a0a68",
				"sale_id": "fa6a227a-8c4c-4ea6-a03b-319e03e6f479",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "f6750af7-a156-4b23-97b3-b14ed41827c4",
			"receipt_no": "IKN-260912-6DA2933A",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--3-0",
			"occurred_at": "2026-09-12T07:00:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "6b3d92be-6a9a-435b-bd20-25cccbdcd6b5",
				"sale_id": "f6750af7-a156-4b23-97b3-b14ed41827c4",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "f40fa5ad-a8b9-4a2f-8e11-4e804a76d83f",
			"receipt_no": "IKN-260911-8C239602",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-23",
			"occurred_at": "2026-09-11T13:31:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "950bb0cb-1967-4844-82a6-79137dd6a6c4",
				"sale_id": "f40fa5ad-a8b9-4a2f-8e11-4e804a76d83f",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "63bdd9e9-77e9-4adf-8456-5b9a75efac98",
			"receipt_no": "IKN-260911-797D1EBF",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-22",
			"occurred_at": "2026-09-11T13:14:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "888aa574-37c1-4546-b429-dc911da50d63",
				"sale_id": "63bdd9e9-77e9-4adf-8456-5b9a75efac98",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "412d3226-a04f-4e85-acd0-85a5dda8e541",
			"receipt_no": "IKN-260911-8D44F106",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-21",
			"occurred_at": "2026-09-11T12:57:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "8c241754-2051-4596-ad29-f651dd5bc385",
				"sale_id": "412d3226-a04f-4e85-acd0-85a5dda8e541",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "8b7d0f5f-4b50-4352-a6aa-fb96aee9ad3f",
			"receipt_no": "IKN-260911-93E741C5",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-20",
			"occurred_at": "2026-09-11T12:40:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "04521bba-0666-46e7-a17c-8513112172c7",
				"sale_id": "8b7d0f5f-4b50-4352-a6aa-fb96aee9ad3f",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "1c0c4da8-8939-4bf3-ac0d-24ecdf003456",
			"receipt_no": "IKN-260911-3A93284A",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-19",
			"occurred_at": "2026-09-11T12:23:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "3e2a4c26-6b2f-4c69-85d4-86bfe12b3d2e",
				"sale_id": "1c0c4da8-8939-4bf3-ac0d-24ecdf003456",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "7a51fbc9-d9c4-4f01-9224-a2bb6eac0b7d",
			"receipt_no": "IKN-260911-1B64513E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-18",
			"occurred_at": "2026-09-11T12:06:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "7356dc47-1136-4ea7-a56f-885ff194099b",
				"sale_id": "7a51fbc9-d9c4-4f01-9224-a2bb6eac0b7d",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "52ea0ce4-cfab-4360-84c7-08713615106c",
			"receipt_no": "IKN-260911-A468023C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-17",
			"occurred_at": "2026-09-11T11:49:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "fcbabece-7f15-4509-9cbd-3c8bf4f8ac30",
				"sale_id": "52ea0ce4-cfab-4360-84c7-08713615106c",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "b61a74d8-2633-4d37-98c9-d8dc63980444",
			"receipt_no": "IKN-260911-992F615D",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-16",
			"occurred_at": "2026-09-11T11:32:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "16364fce-aea4-46ec-a79d-91d617d74163",
				"sale_id": "b61a74d8-2633-4d37-98c9-d8dc63980444",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "77203334-da6e-4ad4-b787-43c355f7cc79",
			"receipt_no": "IKN-260911-54B5B6CF",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-15",
			"occurred_at": "2026-09-11T11:15:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 13e4,
			"total_rp": 13e4,
			"items": [{
				"id": "4d9a430c-407f-468f-99c9-a8470cd312f9",
				"sale_id": "77203334-da6e-4ad4-b787-43c355f7cc79",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 13e4,
				"cost_rp": 94250
			}]
		},
		{
			"id": "50be18ba-2304-4962-ac91-b48d96fed0bf",
			"receipt_no": "IKN-260911-D3BD2A8A",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-14",
			"occurred_at": "2026-09-11T10:58:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 122500,
			"total_rp": 122500,
			"items": [{
				"id": "c7edf79b-bf2a-4d4a-8252-331cf9167546",
				"sale_id": "50be18ba-2304-4962-ac91-b48d96fed0bf",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 122500,
				"cost_rp": 85750
			}]
		},
		{
			"id": "cae0bee4-029d-4ccd-8250-faf710f3c59f",
			"receipt_no": "IKN-260911-E7FBD944",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-13",
			"occurred_at": "2026-09-11T10:41:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 72e3,
			"items": [{
				"id": "2e7c1408-7493-4214-b76e-a772ffa9982e",
				"sale_id": "cae0bee4-029d-4ccd-8250-faf710f3c59f",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 72e3,
				"cost_rp": 49500
			}]
		},
		{
			"id": "0c7e057a-30bf-47a8-aacc-2c40a46fa0f0",
			"receipt_no": "IKN-260911-90A4ED67",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-12",
			"occurred_at": "2026-09-11T10:24:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "f18c2bfd-7d45-4aca-b543-d7dba8fc414c",
				"sale_id": "0c7e057a-30bf-47a8-aacc-2c40a46fa0f0",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 9e4,
				"cost_rp": 66e3
			}]
		},
		{
			"id": "cce7eaa4-16af-4fe9-91ce-aeb63ce41b67",
			"receipt_no": "IKN-260911-683E3862",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-11",
			"occurred_at": "2026-09-11T10:07:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 84500,
			"total_rp": 84500,
			"items": [{
				"id": "407d8130-7c22-4ad5-8582-f83bd6c11730",
				"sale_id": "cce7eaa4-16af-4fe9-91ce-aeb63ce41b67",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 84500,
				"cost_rp": 58500
			}]
		},
		{
			"id": "eb11d78e-c531-473a-bab3-b6cf45347aea",
			"receipt_no": "IKN-260911-2B36E871",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-10",
			"occurred_at": "2026-09-11T09:50:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 14e4,
			"total_rp": 14e4,
			"items": [{
				"id": "c9564a5b-0e09-4356-b272-40b6a17005f6",
				"sale_id": "eb11d78e-c531-473a-bab3-b6cf45347aea",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 14e4,
				"cost_rp": 101500
			}]
		},
		{
			"id": "e153a539-16af-470b-8369-d0819226484a",
			"receipt_no": "IKN-260911-2317F13A",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-9",
			"occurred_at": "2026-09-11T09:33:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 78750,
			"items": [{
				"id": "c430ccbd-f906-43a0-979d-c132479fb88b",
				"sale_id": "e153a539-16af-470b-8369-d0819226484a",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 78750,
				"cost_rp": 55125
			}]
		},
		{
			"id": "e225ded8-3fd3-4104-b9ce-cb5a92b46a79",
			"receipt_no": "IKN-260911-EC7D7950",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-8",
			"occurred_at": "2026-09-11T09:16:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "d3bae734-8952-4f8a-9caf-07242a645e2d",
				"sale_id": "e225ded8-3fd3-4104-b9ce-cb5a92b46a79",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "7c5e367b-8436-4bc1-81e0-e817dd0e9573",
			"receipt_no": "IKN-260911-21C2339A",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-7",
			"occurred_at": "2026-09-11T08:59:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 195e3,
			"total_rp": 195e3,
			"items": [{
				"id": "17173ce6-8058-45f5-87b6-4c81b4e484cb",
				"sale_id": "7c5e367b-8436-4bc1-81e0-e817dd0e9573",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 195e3,
				"cost_rp": 143e3
			}]
		},
		{
			"id": "bb20c92f-00e5-4e95-a570-dd0e47db9461",
			"receipt_no": "IKN-260911-AEFFFC40",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-6",
			"occurred_at": "2026-09-11T08:42:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 91e3,
			"total_rp": 91e3,
			"items": [{
				"id": "a66bb477-f4ac-42de-9b41-d4d48f723274",
				"sale_id": "bb20c92f-00e5-4e95-a570-dd0e47db9461",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 91e3,
				"cost_rp": 63e3
			}]
		},
		{
			"id": "febc38a3-f1e2-433e-9576-5933da9a9f16",
			"receipt_no": "IKN-260911-60A8A56F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-5",
			"occurred_at": "2026-09-11T08:25:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "46725e04-6884-4cee-90eb-b21233cf76c8",
				"sale_id": "febc38a3-f1e2-433e-9576-5933da9a9f16",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "b22695dd-dfb2-44e9-811b-0a1c2bb2cf12",
			"receipt_no": "IKN-260911-8EAEBBA5",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-4",
			"occurred_at": "2026-09-11T08:08:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "d42d5ed5-ade4-4374-93ff-cca3c52d7145",
				"sale_id": "b22695dd-dfb2-44e9-811b-0a1c2bb2cf12",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "99511e6d-fb19-4437-ac8e-285de20b46cd",
			"receipt_no": "IKN-260911-83A362F2",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-3",
			"occurred_at": "2026-09-11T07:51:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "7f26eb12-646b-4391-9e07-465d9c7bc399",
				"sale_id": "99511e6d-fb19-4437-ac8e-285de20b46cd",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "20b78d7c-598f-42b7-8d5b-6ae852ea3739",
			"receipt_no": "IKN-260911-5E5E6649",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-2",
			"occurred_at": "2026-09-11T07:34:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "7f47419b-a787-4999-b145-af9469f7457a",
				"sale_id": "20b78d7c-598f-42b7-8d5b-6ae852ea3739",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "4618886c-b9f0-4fd1-9cb2-58c16086f1d4",
			"receipt_no": "IKN-260911-5E7A8FC8",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-1",
			"occurred_at": "2026-09-11T07:17:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "340d3989-93a4-4950-8abe-10ffba534b10",
				"sale_id": "4618886c-b9f0-4fd1-9cb2-58c16086f1d4",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "d1d3d99e-a750-440b-ae20-fb717f4e191a",
			"receipt_no": "IKN-260911-467AC119",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--4-0",
			"occurred_at": "2026-09-11T07:00:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "c98ce0e3-535f-463d-9c2d-3767fc2b2aa1",
				"sale_id": "d1d3d99e-a750-440b-ae20-fb717f4e191a",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "359d4602-9876-483a-873a-d7bd65635e9b",
			"receipt_no": "IKN-260910-077E2F86",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-24",
			"occurred_at": "2026-09-10T13:48:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "5f235d3d-c875-41cd-bd38-6b9d8448181e",
				"sale_id": "359d4602-9876-483a-873a-d7bd65635e9b",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "864e2c45-3c08-4103-a702-a768d01f13e7",
			"receipt_no": "IKN-260910-8E1D182F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-23",
			"occurred_at": "2026-09-10T13:31:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 195e3,
			"total_rp": 195e3,
			"items": [{
				"id": "4907782d-20cd-468f-944f-0298b9f266ab",
				"sale_id": "864e2c45-3c08-4103-a702-a768d01f13e7",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 195e3,
				"cost_rp": 143e3
			}]
		},
		{
			"id": "a89b7e53-01b4-44af-a4aa-6f0692c08fea",
			"receipt_no": "IKN-260910-8F2BE5CE",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-22",
			"occurred_at": "2026-09-10T13:14:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 91e3,
			"total_rp": 91e3,
			"items": [{
				"id": "9743af58-3bce-4a23-a4a3-0f0838e52b7f",
				"sale_id": "a89b7e53-01b4-44af-a4aa-6f0692c08fea",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 91e3,
				"cost_rp": 63e3
			}]
		},
		{
			"id": "86656a20-6581-4ca1-be18-6c0bab645187",
			"receipt_no": "IKN-260910-C4A846C7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-21",
			"occurred_at": "2026-09-10T12:57:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "31faebd0-f057-4f26-8405-e0c0f6d6f13f",
				"sale_id": "86656a20-6581-4ca1-be18-6c0bab645187",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "9d07e915-476c-495e-a521-f96a51af881a",
			"receipt_no": "IKN-260910-0372EDBC",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-20",
			"occurred_at": "2026-09-10T12:40:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "f68ce92f-a15e-4ca4-b61d-60a77edd44f6",
				"sale_id": "9d07e915-476c-495e-a521-f96a51af881a",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "7ddbd1e7-68d8-4450-a49d-8b3967d253e3",
			"receipt_no": "IKN-260910-E89C90B5",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-19",
			"occurred_at": "2026-09-10T12:23:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "dc27e39d-9bc7-4261-adf5-5a5ea498ba49",
				"sale_id": "7ddbd1e7-68d8-4450-a49d-8b3967d253e3",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "dca19454-1f4b-4a12-9af8-86e0ffcfdd3e",
			"receipt_no": "IKN-260910-5DBF0795",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-18",
			"occurred_at": "2026-09-10T12:06:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "c47d4f20-b947-47b7-bd4a-29f0697d14ad",
				"sale_id": "dca19454-1f4b-4a12-9af8-86e0ffcfdd3e",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "50a4a668-a159-4e4d-865f-576815428c10",
			"receipt_no": "IKN-260910-63925674",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-17",
			"occurred_at": "2026-09-10T11:49:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "4376d69a-1987-47fb-9440-dcbbe4a32e1e",
				"sale_id": "50a4a668-a159-4e4d-865f-576815428c10",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "22d2e4a5-eea9-4e52-b32f-fa27d745394a",
			"receipt_no": "IKN-260910-6F1C3F3C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-16",
			"occurred_at": "2026-09-10T11:32:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "5970a05c-5515-447a-99f7-31cfa75cc976",
				"sale_id": "22d2e4a5-eea9-4e52-b32f-fa27d745394a",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "31ca0b33-1980-4d0c-b819-746131db6a2b",
			"receipt_no": "IKN-260910-B9AAE675",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-15",
			"occurred_at": "2026-09-10T11:15:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "794a9824-06d6-480b-95de-ef8190debd39",
				"sale_id": "31ca0b33-1980-4d0c-b819-746131db6a2b",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "c85217ed-2dac-419c-af46-44c3380d3b73",
			"receipt_no": "IKN-260910-312A49A8",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-14",
			"occurred_at": "2026-09-10T10:58:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "ead29cab-f929-401c-863b-185517625c14",
				"sale_id": "c85217ed-2dac-419c-af46-44c3380d3b73",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "cfc6be09-3871-49e7-9014-f557a212cacc",
			"receipt_no": "IKN-260910-7DE41D25",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-13",
			"occurred_at": "2026-09-10T10:41:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "f86c1935-5f9e-4523-9238-e1f7041f2a95",
				"sale_id": "cfc6be09-3871-49e7-9014-f557a212cacc",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "b3df1bc2-f570-4fb1-bac0-651a3bf7219e",
			"receipt_no": "IKN-260910-28CC0B03",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-12",
			"occurred_at": "2026-09-10T10:24:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "5e5177e1-323d-44cd-9882-24c50421230f",
				"sale_id": "b3df1bc2-f570-4fb1-bac0-651a3bf7219e",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "7dc96032-31e1-4492-8238-64a235519783",
			"receipt_no": "IKN-260910-340BBE2D",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-11",
			"occurred_at": "2026-09-10T10:07:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 13e4,
			"total_rp": 13e4,
			"items": [{
				"id": "9ae8e0b8-d1fd-4d17-9fde-87c1e1f0d0fa",
				"sale_id": "7dc96032-31e1-4492-8238-64a235519783",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 13e4,
				"cost_rp": 94250
			}]
		},
		{
			"id": "691dda17-5b50-4ebb-95d9-b28c1244949f",
			"receipt_no": "IKN-260910-F8B090BB",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-10",
			"occurred_at": "2026-09-10T09:50:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 122500,
			"total_rp": 122500,
			"items": [{
				"id": "810a959b-c3b6-47f6-b4f9-1cadce354e8d",
				"sale_id": "691dda17-5b50-4ebb-95d9-b28c1244949f",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 122500,
				"cost_rp": 85750
			}]
		},
		{
			"id": "25050a7b-8e8b-4d92-babe-79623a43759d",
			"receipt_no": "IKN-260910-2C530479",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-9",
			"occurred_at": "2026-09-10T09:33:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 72e3,
			"items": [{
				"id": "206909ea-535a-4798-9e8a-1402a2f57a37",
				"sale_id": "25050a7b-8e8b-4d92-babe-79623a43759d",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 72e3,
				"cost_rp": 49500
			}]
		},
		{
			"id": "a501e4b1-551e-46a9-bec7-e66addd76707",
			"receipt_no": "IKN-260910-66CAB4C3",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-8",
			"occurred_at": "2026-09-10T09:16:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "3fcf0d96-d260-4cdd-a513-15378c54b9b2",
				"sale_id": "a501e4b1-551e-46a9-bec7-e66addd76707",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 9e4,
				"cost_rp": 66e3
			}]
		},
		{
			"id": "94bdbf5e-0fdd-4740-801f-eca48d50fe3a",
			"receipt_no": "IKN-260910-93F62C67",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-7",
			"occurred_at": "2026-09-10T08:59:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 84500,
			"total_rp": 84500,
			"items": [{
				"id": "782c6eab-c0df-415c-9808-14eb43b840e7",
				"sale_id": "94bdbf5e-0fdd-4740-801f-eca48d50fe3a",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 84500,
				"cost_rp": 58500
			}]
		},
		{
			"id": "ac42fb9e-c354-4a7e-845e-f967b08cd836",
			"receipt_no": "IKN-260910-2FAD0AB8",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-6",
			"occurred_at": "2026-09-10T08:42:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 14e4,
			"total_rp": 14e4,
			"items": [{
				"id": "38ae7adb-e1ff-4b7e-b24d-12e330cf4210",
				"sale_id": "ac42fb9e-c354-4a7e-845e-f967b08cd836",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 14e4,
				"cost_rp": 101500
			}]
		},
		{
			"id": "97c6044e-e7a9-40de-b912-0633aa534420",
			"receipt_no": "IKN-260910-88E6B9B4",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-5",
			"occurred_at": "2026-09-10T08:25:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 78750,
			"items": [{
				"id": "9791014c-c467-4073-9c84-0e77b5d4cc90",
				"sale_id": "97c6044e-e7a9-40de-b912-0633aa534420",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 78750,
				"cost_rp": 55125
			}]
		},
		{
			"id": "024363d8-4c7f-4bd5-87ef-331a30c6a80d",
			"receipt_no": "IKN-260910-DE90665E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-4",
			"occurred_at": "2026-09-10T08:08:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "135da969-afdf-4d05-999e-e70a90c9c859",
				"sale_id": "024363d8-4c7f-4bd5-87ef-331a30c6a80d",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "860293e8-8438-4f37-bcad-2c9f22a091d3",
			"receipt_no": "IKN-260910-27594271",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-3",
			"occurred_at": "2026-09-10T07:51:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 195e3,
			"total_rp": 195e3,
			"items": [{
				"id": "82a4f0b2-b455-4c0b-8cb0-18042239bc25",
				"sale_id": "860293e8-8438-4f37-bcad-2c9f22a091d3",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 195e3,
				"cost_rp": 143e3
			}]
		},
		{
			"id": "a77bde9e-ca2a-4138-aa90-97dfc9067ff7",
			"receipt_no": "IKN-260910-238B5515",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-2",
			"occurred_at": "2026-09-10T07:34:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 91e3,
			"total_rp": 91e3,
			"items": [{
				"id": "c7ae5ea8-6747-4c19-992b-993f5c248b6c",
				"sale_id": "a77bde9e-ca2a-4138-aa90-97dfc9067ff7",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 91e3,
				"cost_rp": 63e3
			}]
		},
		{
			"id": "4fa1fa9f-c453-47c7-b535-86ad19b6e444",
			"receipt_no": "IKN-260910-A108412F",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-1",
			"occurred_at": "2026-09-10T07:17:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "07c3c810-67fb-43c2-9d3c-8f0098a3936b",
				"sale_id": "4fa1fa9f-c453-47c7-b535-86ad19b6e444",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "bfc26de0-a970-4f7a-88d5-7a934eb320f7",
			"receipt_no": "IKN-260910-D0FA1F8C",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--5-0",
			"occurred_at": "2026-09-10T07:00:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "485270ac-9724-4823-8d04-28959d7d34c8",
				"sale_id": "bfc26de0-a970-4f7a-88d5-7a934eb320f7",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "17f72f87-9442-4e44-ba8e-cdb93f9d3018",
			"receipt_no": "IKN-260909-D31C5B28",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-20",
			"occurred_at": "2026-09-09T12:40:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "38f9b6fb-8228-430e-abad-440d36e2f7a0",
				"sale_id": "17f72f87-9442-4e44-ba8e-cdb93f9d3018",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		},
		{
			"id": "94e550bc-e06f-452b-a1ef-cbc5764ba9e1",
			"receipt_no": "IKN-260909-32ABC0F7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-19",
			"occurred_at": "2026-09-09T12:23:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 195e3,
			"total_rp": 195e3,
			"items": [{
				"id": "b76f767e-69a9-4625-911f-3d0ec131d930",
				"sale_id": "94e550bc-e06f-452b-a1ef-cbc5764ba9e1",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 195e3,
				"cost_rp": 143e3
			}]
		},
		{
			"id": "f97a1cf4-cf49-4ef4-8ce2-b3a5370795a1",
			"receipt_no": "IKN-260909-3059D41E",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-18",
			"occurred_at": "2026-09-09T12:06:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 91e3,
			"total_rp": 91e3,
			"items": [{
				"id": "654c13d2-592b-42ab-b84d-c0a8bb5ed415",
				"sale_id": "f97a1cf4-cf49-4ef4-8ce2-b3a5370795a1",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 91e3,
				"cost_rp": 63e3
			}]
		},
		{
			"id": "30796aba-886b-46bc-b617-b95abfe32598",
			"receipt_no": "IKN-260909-EC17A7BA",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-17",
			"occurred_at": "2026-09-09T11:49:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "cc132ee8-a67a-454d-b0f6-bd2dbfae6f3a",
				"sale_id": "30796aba-886b-46bc-b617-b95abfe32598",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 9e4,
				"cost_rp": 65250
			}]
		},
		{
			"id": "d1a6356b-e846-4faa-b737-217f4f12445a",
			"receipt_no": "IKN-260909-88919CC4",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-16",
			"occurred_at": "2026-09-09T11:32:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 52500,
			"items": [{
				"id": "8f4bd27d-e1a0-4f9f-acbc-e61fbaa56983",
				"sale_id": "d1a6356b-e846-4faa-b737-217f4f12445a",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 52500,
				"cost_rp": 36750
			}]
		},
		{
			"id": "4e973518-5fbb-48f8-8381-68d08dc6ea0f",
			"receipt_no": "IKN-260909-469621BC",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-15",
			"occurred_at": "2026-09-09T11:15:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 104e3,
			"total_rp": 104e3,
			"items": [{
				"id": "8138e56b-8bff-4e13-8ca1-f44ac0ea7204",
				"sale_id": "4e973518-5fbb-48f8-8381-68d08dc6ea0f",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 104e3,
				"cost_rp": 71500
			}]
		},
		{
			"id": "1cfc7c06-b87a-4507-8e3c-c365ff869ad7",
			"receipt_no": "IKN-260909-53F324C7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-14",
			"occurred_at": "2026-09-09T10:58:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 21e4,
			"total_rp": 21e4,
			"items": [{
				"id": "509c3bba-fba5-4b02-9c7f-edba64e6288c",
				"sale_id": "1cfc7c06-b87a-4507-8e3c-c365ff869ad7",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 21e4,
				"cost_rp": 154e3
			}]
		},
		{
			"id": "c8db694f-03b7-41ec-8d05-89a51a767ec6",
			"receipt_no": "IKN-260909-CDAFA331",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-13",
			"occurred_at": "2026-09-09T10:41:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 58500,
			"items": [{
				"id": "4a90f781-e0d0-4e9c-bcd8-d1e2f006bfc6",
				"sale_id": "c8db694f-03b7-41ec-8d05-89a51a767ec6",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 58500,
				"cost_rp": 40500
			}]
		},
		{
			"id": "8943ccd3-8a4c-446a-afa2-bf0343718410",
			"receipt_no": "IKN-260909-3D9B01AC",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-12",
			"occurred_at": "2026-09-09T10:24:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 6e4,
			"total_rp": 6e4,
			"items": [{
				"id": "8311f05a-d4dc-4dd1-bda7-72f1ff27ced8",
				"sale_id": "8943ccd3-8a4c-446a-afa2-bf0343718410",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 6e4,
				"cost_rp": 43500
			}]
		},
		{
			"id": "52bf9ac7-d4da-416f-b319-dcb9851281d4",
			"receipt_no": "IKN-260909-4E6FF115",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-11",
			"occurred_at": "2026-09-09T10:07:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "transfer",
			"paid_rp": 113750,
			"total_rp": 113750,
			"items": [{
				"id": "72da97d4-1fde-40a6-8f53-30d2596de2ed",
				"sale_id": "52bf9ac7-d4da-416f-b319-dcb9851281d4",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 113750,
				"cost_rp": 79625
			}]
		},
		{
			"id": "a2885398-7151-45f4-b144-7faef6c9186a",
			"receipt_no": "IKN-260909-5E5ADB92",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-10",
			"occurred_at": "2026-09-09T09:50:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "qris",
			"paid_rp": 112e3,
			"total_rp": 112e3,
			"items": [{
				"id": "fe6ff3bb-209b-4afb-81ce-e45b2bbcbb8b",
				"sale_id": "a2885398-7151-45f4-b144-7faef6c9186a",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 112e3,
				"cost_rp": 77e3
			}]
		},
		{
			"id": "7432395a-e677-4f22-8896-c974898b8314",
			"receipt_no": "IKN-260909-3A850FB3",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-9",
			"occurred_at": "2026-09-09T09:33:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "cash",
			"paid_rp": 14e4,
			"total_rp": 135e3,
			"items": [{
				"id": "d3107d14-5780-4b39-99b9-91853fbb5f36",
				"sale_id": "7432395a-e677-4f22-8896-c974898b8314",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 135e3,
				"cost_rp": 99e3
			}]
		},
		{
			"id": "099ea634-b183-4eee-9ed7-8c9c741b8803",
			"receipt_no": "IKN-260909-7834C684",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-8",
			"occurred_at": "2026-09-09T09:16:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "cash",
			"paid_rp": 4e4,
			"total_rp": 39e3,
			"items": [{
				"id": "0b7b37c0-2944-4570-aa90-8501821c5195",
				"sale_id": "099ea634-b183-4eee-9ed7-8c9c741b8803",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 39e3,
				"cost_rp": 27e3
			}]
		},
		{
			"id": "c540ea65-6956-4124-a0ef-a1f270f4c236",
			"receipt_no": "IKN-260909-BD3F6B29",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-7",
			"occurred_at": "2026-09-09T08:59:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "transfer",
			"paid_rp": 13e4,
			"total_rp": 13e4,
			"items": [{
				"id": "c9213a97-fe67-4c0f-8175-29f03235dec6",
				"sale_id": "c540ea65-6956-4124-a0ef-a1f270f4c236",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 13e4,
				"cost_rp": 94250
			}]
		},
		{
			"id": "2401d885-19c4-45fc-bb0e-835e80254269",
			"receipt_no": "IKN-260909-C71FD206",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-6",
			"occurred_at": "2026-09-09T08:42:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "qris",
			"paid_rp": 122500,
			"total_rp": 122500,
			"items": [{
				"id": "3a38dd7f-8d54-4f96-bf30-c109c9e21521",
				"sale_id": "2401d885-19c4-45fc-bb0e-835e80254269",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 122500,
				"cost_rp": 85750
			}]
		},
		{
			"id": "c1c4f984-2ac9-4ada-bc06-bd3aa9ebf6ec",
			"receipt_no": "IKN-260909-1A118B0A",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-5",
			"occurred_at": "2026-09-09T08:25:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Wati",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 72e3,
			"items": [{
				"id": "da1c6693-ad49-48af-9845-0dd729a2b5eb",
				"sale_id": "c1c4f984-2ac9-4ada-bc06-bd3aa9ebf6ec",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 72e3,
				"cost_rp": 49500
			}]
		},
		{
			"id": "48e70dcd-ce3d-4a20-a62c-90c097c3dabd",
			"receipt_no": "IKN-260909-0FFB58A0",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-4",
			"occurred_at": "2026-09-09T08:08:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Agus",
			"payment_method": "cash",
			"paid_rp": 9e4,
			"total_rp": 9e4,
			"items": [{
				"id": "0e5f017d-509c-4d5b-90bf-ec5e256c2100",
				"sale_id": "48e70dcd-ce3d-4a20-a62c-90c097c3dabd",
				"product_id": "c5d84a3c-0a4d-41d5-b2f1-3b1de0e950f7",
				"product_name": "Gurame",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 6e4,
				"line_total_rp": 9e4,
				"cost_rp": 66e3
			}]
		},
		{
			"id": "af0ee8cd-5a46-4683-bd7e-985ecf09821f",
			"receipt_no": "IKN-260909-D2331330",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-3",
			"occurred_at": "2026-09-09T07:51:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Warung Bu Rini",
			"payment_method": "transfer",
			"paid_rp": 84500,
			"total_rp": 84500,
			"items": [{
				"id": "874ca764-ec57-49cd-82ee-7c2e709ce264",
				"sale_id": "af0ee8cd-5a46-4683-bd7e-985ecf09821f",
				"product_id": "729b932d-7e94-446e-aa5a-f737f1959d87",
				"product_name": "Lele",
				"grams": 3250,
				"pieces": 6,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 26e3,
				"line_total_rp": 84500,
				"cost_rp": 58500
			}]
		},
		{
			"id": "33cce615-1fc7-417c-b792-6feb835d3217",
			"receipt_no": "IKN-260909-8A6F61B7",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-2",
			"occurred_at": "2026-09-09T07:34:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pelanggan umum",
			"payment_method": "qris",
			"paid_rp": 14e4,
			"total_rp": 14e4,
			"items": [{
				"id": "081931d0-da73-402b-93ad-920091dc6614",
				"sale_id": "33cce615-1fc7-417c-b792-6feb835d3217",
				"product_id": "490d2340-32d9-4cec-bd77-c96a63bf8339",
				"product_name": "Bawal",
				"grams": 3500,
				"pieces": 7,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 4e4,
				"line_total_rp": 14e4,
				"cost_rp": 101500
			}]
		},
		{
			"id": "df78944f-e826-4609-a8c4-09586d1d7e68",
			"receipt_no": "IKN-260909-CABC56C8",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-1",
			"occurred_at": "2026-09-09T07:17:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Pak Dedi",
			"payment_method": "cash",
			"paid_rp": 8e4,
			"total_rp": 78750,
			"items": [{
				"id": "6970baa0-161c-4698-a704-55b78947df27",
				"sale_id": "df78944f-e826-4609-a8c4-09586d1d7e68",
				"product_id": "5e6b8d01-c5c7-411b-92ca-2d5370b550b9",
				"product_name": "Nila",
				"grams": 2250,
				"pieces": 4,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 35e3,
				"line_total_rp": 78750,
				"cost_rp": 55125
			}]
		},
		{
			"id": "8eaafd45-c27c-4480-bb4c-0311e723a6d6",
			"receipt_no": "IKN-260909-524ABBC2",
			"cashier_id": "848d76a7-1d9a-43f5-ad49-ac39e46562bd",
			"request_key": "sample--6-0",
			"occurred_at": "2026-09-09T07:00:00+07:00",
			"recorded_at": "2026-09-15T18:32:48+07:00",
			"customer_label": "Ibu Sari",
			"payment_method": "cash",
			"paid_rp": 5e4,
			"total_rp": 48e3,
			"items": [{
				"id": "afd20ddf-a00c-4419-aaff-f4f167915494",
				"sale_id": "8eaafd45-c27c-4480-bb4c-0311e723a6d6",
				"product_id": "7ae2f8b3-d0d4-4e11-8ae8-0959194c28e9",
				"product_name": "Patin",
				"grams": 1500,
				"pieces": 3,
				"weight_source": "measured",
				"estimated_grams_each": null,
				"unit_price_kg_rp": 32e3,
				"line_total_rp": 48e3,
				"cost_rp": 33e3
			}]
		}
	],
	as_of: "2026-09-15T18:32:48+07:00",
	seed_date: "2026-09-15"
};
function productOf(state, id) {
	return state.products.find((p) => p.id === id);
}
function activeBatches(state, id, asOf = todayWIB()) {
	return state.batches.filter((b) => b.product_id === id && b.remaining_grams > 0 && b.expires_on >= asOf);
}
function stockOf(state, id, asOf = todayWIB()) {
	return activeBatches(state, id, asOf).reduce((s, b) => s + b.remaining_grams, 0);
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
		const day = s.occurred_at.slice(0, 10);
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
function shiftDemo(sample, today) {
	const days = Math.round((Date.parse(today + "T12:00:00Z") - Date.parse(sample.seed_date + "T12:00:00Z")) / 864e5);
	const next = structuredClone(sample);
	if (days) {
		for (const b of next.batches) {
			b.received_on = dateShift(b.received_on, days);
			b.expires_on = dateShift(b.expires_on, days);
		}
		for (const s of next.sales) {
			s.occurred_at = dateShift(s.occurred_at.slice(0, 10), days) + s.occurred_at.slice(10);
			s.receipt_no = s.receipt_no.replace(/^IKN-\d{6}/, "IKN-" + s.occurred_at.slice(2, 10).replaceAll("-", ""));
		}
	}
	next.seed_date = today;
	return next;
}
function freshDemo(today = todayWIB()) {
	return shiftDemo(demoSeed, today);
}
function saveDemo(next, storageKey) {
	try {
		const previous = localStorage.getItem(storageKey);
		if (previous) {
			let snapshots = [];
			try {
				snapshots = JSON.parse(localStorage.getItem(storageKey + ".backups") || "[]");
			} catch {
				snapshots = [];
			}
			snapshots.push({
				at: (/* @__PURE__ */ new Date()).toISOString(),
				data: JSON.parse(previous)
			});
			localStorage.setItem(storageKey + ".backups", JSON.stringify(snapshots.slice(-3)));
		}
		localStorage.setItem(storageKey, JSON.stringify(next));
	} catch {
		throw new Error("Penyimpanan browser tidak tersedia atau penuh. Perubahan belum disimpan. Unduh backup dan kosongkan ruang sebelum mencoba lagi.");
	}
}
function loadStored(storageKey) {
	try {
		const raw = localStorage.getItem(storageKey);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed.version !== 1 || !Array.isArray(parsed.products) || !Array.isArray(parsed.sales) || !Array.isArray(parsed.batches)) return null;
		return parsed;
	} catch {
		return null;
	}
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
	if (payload.received_on > today || payload.expires_on < payload.received_on) throw new Error("Tanggal masuk atau batas simpan tidak valid.");
	const code = payload.batch_code || "B-" + today.replaceAll("-", "") + "-" + uid().slice(0, 5).toUpperCase();
	if (next.batches.some((b) => b.batch_code === code)) throw new Error("Kode batch sudah dipakai.");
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
		created_at: (/* @__PURE__ */ new Date()).toISOString()
	});
	return next;
}
function checkoutSale(state, payload, today = todayWIB()) {
	const next = structuredClone(state);
	const existing = next.sales.find((s) => s.request_key === payload.request_key);
	if (existing) return {
		state,
		sale: existing
	};
	if (!payload.items.length) throw new Error("Keranjang kosong.");
	const lines = [];
	for (const item of payload.items) {
		const p = next.products.find((x) => x.id === item.product_id);
		if (!p?.active) throw new Error("Ada ikan yang sudah tidak aktif.");
		if (!Number.isSafeInteger(item.grams) || item.grams < 1 || item.grams > 1e9) throw new Error("Berat tidak valid.");
		const saleDay = payload.occurred_at.slice(0, 10);
		const candidates = next.batches.filter((b) => b.product_id === p.id && b.remaining_grams > 0 && b.expires_on >= today && b.received_on <= saleDay).sort((a, b) => a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id));
		if (candidates.reduce((a, b) => a + b.remaining_grams, 0) < item.grams) throw new Error(`Stok ${p.name} tidak cukup pada tanggal pilihan.`);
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
			cost_rp: cost
		});
	}
	const total = lines.reduce((a, i) => a + i.line_total_rp, 0);
	if (payload.expected_total_rp !== total) throw new Error("Harga berubah. Periksa ulang pesanan.");
	if (payload.paid_rp < total) throw new Error("Uang diterima belum mencukupi.");
	const sale = {
		id: uid(),
		receipt_no: "PIS-" + today.replaceAll("-", "").slice(2) + "-" + uid().slice(0, 5).toUpperCase(),
		request_key: payload.request_key,
		occurred_at: payload.occurred_at,
		recorded_at: (/* @__PURE__ */ new Date()).toISOString(),
		customer_label: payload.customer_label,
		payment_method: payload.payment_method,
		paid_rp: payload.paid_rp,
		total_rp: total,
		items: lines
	};
	next.sales.push(sale);
	next.sales.sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
	return {
		state: next,
		sale
	};
}
function cartGrams(cart, id) {
	return cart.filter((x) => x.product_id === id).reduce((s, x) => s + x.grams, 0);
}
function cartTotal(state, cart) {
	return cart.reduce((s, x) => {
		const p = productOf(state, x.product_id);
		return s + lineTotal(x.grams, p?.price_per_kg_rp || 0);
	}, 0);
}
var STORAGE = "ikanin.demo.v2";
function persist(shop) {
	saveDemo(shop, STORAGE);
}
var useIkanin = create((set, get) => ({
	hydrated: false,
	shop: freshDemo(),
	role: "admin",
	period: "today",
	cart: [],
	customer: "",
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
	periodFrom: "",
	periodTo: "",
	hydrate: () => {
		const stored = typeof window === "undefined" ? null : loadStored(STORAGE);
		set({
			hydrated: true,
			shop: stored?.sales?.length ? stored : freshDemo(),
			saleDate: nowLocal(),
			saleKey: uid()
		});
	},
	setRole: (role) => set({
		role,
		query: "",
		filter: "all"
	}),
	setPeriod: (period) => set({ period }),
	setPeriodRange: (periodFrom, periodTo) => set({
		period: "range",
		periodFrom: periodFrom && periodTo && periodFrom > periodTo ? periodTo : periodFrom,
		periodTo: periodFrom && periodTo && periodFrom > periodTo ? periodFrom : periodTo
	}),
	setChartProduct: (chartProduct) => set({ chartProduct }),
	setChartDays: (chartDays) => set({ chartDays }),
	setChartMetric: (chartMetric) => set({ chartMetric }),
	setChartRange: (chartFrom, chartTo) => set({
		chartDays: "range",
		chartFrom: chartFrom && chartTo && chartFrom > chartTo ? chartTo : chartFrom,
		chartTo: chartFrom && chartTo && chartFrom > chartTo ? chartFrom : chartTo
	}),
	setQuery: (query) => set({ query }),
	setFilter: (filter) => set({ filter }),
	setHistoryDate: (historyDate) => set({ historyDate }),
	setCustomer: (customer) => set({ customer }),
	setSaleDate: (saleDate) => set({
		saleDate,
		saleKey: uid()
	}),
	setPayment: (payment) => set({ payment }),
	openModal: (modal) => set({ modal }),
	closeModal: () => set({ modal: { kind: "none" } }),
	showToast: (toast) => {
		set({ toast });
		window.setTimeout(() => {
			if (get().toast === toast) set({ toast: null });
		}, 4200);
	},
	persistShop: (shop) => {
		persist(shop);
		set({ shop });
	},
	saveProduct: (payload) => {
		const shop = upsertProduct(get().shop, payload);
		persist(shop);
		set({
			shop,
			modal: { kind: "none" }
		});
	},
	toggleProduct: (id) => {
		const current = get().shop.products.find((p) => p.id === id);
		if (!current) throw new Error("Ikan tidak ditemukan.");
		const shop = setProductActive(get().shop, id, !current.active);
		persist(shop);
		set({
			shop,
			modal: { kind: "none" }
		});
	},
	receiveBatch: (payload) => {
		const shop = addBatch(get().shop, payload, todayWIB());
		persist(shop);
		set({
			shop,
			modal: { kind: "none" }
		});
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
	completeSale: (payload) => {
		const { state, sale } = checkoutSale(get().shop, payload, todayWIB());
		persist(state);
		set({
			shop: state,
			cart: [],
			customer: "",
			saleDate: nowLocal(),
			saleKey: uid(),
			payment: "cash",
			modal: {
				kind: "receipt",
				saleId: sale.id
			}
		});
		return sale.id;
	},
	resetDemo: () => {
		const shop = freshDemo();
		persist(shop);
		set({
			shop,
			cart: [],
			customer: "",
			saleDate: nowLocal(),
			saleKey: uid(),
			modal: { kind: "none" },
			query: "",
			filter: "all",
			historyDate: ""
		});
	},
	backupJson: () => JSON.stringify(get().shop, null, 2)
}));
//#endregion
export { stockOf as C, statsOf as S, useIkanin as T, periodBounds as _, dateShift as a, rp as b, expiresSoon as c, kg as d, lineTotal as f, paymentLabel as g, num as h, dailySeries as i, fmtTime as l, nowLocal as m, cartTotal as n, dateText as o, lowProducts as p, dailyProductSeries as r, displayProducts as s, cartGrams as t, isPhotoDataUrl as u, productOf as v, todayWIB as w, rpShort as x, rangeSales as y };
