import { z as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as stockOf, T as useIkanin, a as dateShift, c as expiresSoon, d as kg, o as dateText, p as lowProducts, v as productOf, w as todayWIB } from "./store-CpqDlSxZ.mjs";
import { D as Layers, G as ArrowDownUp, K as AlarmClock, _ as Plus, d as Search, w as PackageMinus } from "../_libs/lucide-react.mjs";
import { n as PageHeading, t as EmptyState } from "./sales-table-jdc_FXDY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stok-UNrog2Tq.js
var import_jsx_runtime = require_jsx_runtime();
function StockPage() {
	const shop = useIkanin((s) => s.shop);
	const query = useIkanin((s) => s.query);
	const filter = useIkanin((s) => s.filter);
	const setQuery = useIkanin((s) => s.setQuery);
	const setFilter = useIkanin((s) => s.setFilter);
	const openModal = useIkanin((s) => s.openModal);
	const asOf = todayWIB();
	const soon = dateShift(asOf, 2);
	const batches = shop.batches.filter((b) => {
		const matchFilter = filter === "all" || filter === "low" && stockOf(shop, b.product_id) <= (productOf(shop, b.product_id)?.low_stock_grams ?? 0) || filter === "expiry" && b.remaining_grams > 0 && b.expires_on <= soon;
		const name = productOf(shop, b.product_id)?.name ?? "";
		const matchQuery = `${b.batch_code} ${name}`.toLowerCase().includes(query.toLowerCase());
		return matchFilter && matchQuery;
	}).sort((a, b) => a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Stok & batch",
			sub: "Pantau stok masuk, supplier, dan batas simpan.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button primary",
				type: "button",
				onClick: () => openModal({ kind: "batch-form" }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Stok masuk"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mini-stats",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-stat",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "stat-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Batch siap jual" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [shop.batches.filter((b) => b.remaining_grams > 0 && b.expires_on >= asOf).length, " batch"] })] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-stat",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "stat-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageMinus, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Jenis stok rendah" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [lowProducts(shop).length, " jenis"] })] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-stat",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "stat-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlarmClock, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Perlu cek batas simpan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [expiresSoon(shop).length, " batch"] })] })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "info-callout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownUp, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Ikan masuk lebih dulu, dijual lebih dulu." }), " FIFO memilih batch berdasarkan tanggal masuk. Batch yang sudah kedaluwarsa tidak dapat dijual; tanggal simpan ditentukan toko sesuai kondisi penyimpanan."] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "toolbar",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "search-box",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "search",
					placeholder: "Cari ikan atau kode batch…",
					value: query,
					"aria-label": "Cari batch",
					onChange: (e) => setQuery(e.target.value)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "tabs",
				role: "group",
				"aria-label": "Filter batch",
				children: [
					["all", "Semua batch"],
					["low", "Stok rendah"],
					["expiry", "Batas simpan"]
				].map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "tab" + (filter === v ? " active" : ""),
					type: "button",
					"aria-pressed": filter === v,
					onClick: () => setFilter(v),
					children: l
				}, v))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "panel table-wrap batch-table",
			children: batches.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Ikan / batch" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Sisa stok" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Tanggal masuk" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Batas simpan" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Supplier" })
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: batches.map((b) => {
				const expired = b.expires_on < asOf;
				const soonFlag = b.expires_on <= soon;
				const pill = !b.remaining_grams ? "" : expired ? "bad" : soonFlag ? "warn" : "good";
				const label = !b.remaining_grams ? "Habis" : expired ? "Kedaluwarsa" : soonFlag ? "Periksa segera" : "Siap jual";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: productOf(shop, b.product_id)?.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "batch-detail",
						children: b.batch_code
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: kg(b.remaining_grams) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "batch-detail",
							children: ["dari ", kg(b.initial_grams)]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "batch-progress",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "stock-track",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${b.remaining_grams / b.initial_grams * 100}%` } })
							})
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: dateText(b.received_on) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: dateText(b.expires_on) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "pill " + pill,
						children: label
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: b.supplier_name || "—" })
				] }, b.id);
			}) })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				message: "Tidak ada batch pada filter ini.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {})
			})
		})
	] });
}
//#endregion
export { StockPage as component };
