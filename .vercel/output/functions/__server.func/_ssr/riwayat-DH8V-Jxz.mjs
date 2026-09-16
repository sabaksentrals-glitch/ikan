import { z as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as useIkanin, w as todayWIB } from "./store-CpqDlSxZ.mjs";
import { N as Download, d as Search, m as ReceiptText } from "../_libs/lucide-react.mjs";
import { a as SalesTable, n as PageHeading, t as EmptyState } from "./sales-table-jdc_FXDY.mjs";
import { n as exportSalesCsv } from "./download-kxcu1i0G.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/riwayat-DH8V-Jxz.js
var import_jsx_runtime = require_jsx_runtime();
function HistoryPage() {
	const shop = useIkanin((s) => s.shop);
	const query = useIkanin((s) => s.query);
	const historyDate = useIkanin((s) => s.historyDate);
	const role = useIkanin((s) => s.role);
	const setQuery = useIkanin((s) => s.setQuery);
	const setHistoryDate = useIkanin((s) => s.setHistoryDate);
	const showToast = useIkanin((s) => s.showToast);
	const list = shop.sales.filter((s) => (!historyDate || s.occurred_at.startsWith(historyDate)) && `${s.receipt_no} ${s.customer_label} ${s.items.map((i) => i.product_name).join(" ")}`.toLowerCase().includes(query.toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Riwayat transaksi",
			sub: "Temukan penjualan sebelumnya dan cetak ulang struk.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button",
				type: "button",
				onClick: () => {
					exportSalesCsv(list, role);
					showToast("Laporan CSV berhasil disiapkan.");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mobile-hide",
					children: "Ekspor"
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "toolbar",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "search-box",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "search",
						placeholder: "Cari struk, pelanggan, atau ikan…",
						value: query,
						"aria-label": "Cari transaksi",
						onChange: (e) => setQuery(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "history-date",
					className: "history-date",
					type: "date",
					"aria-label": "Tanggal transaksi",
					max: todayWIB(),
					value: historyDate,
					onChange: (e) => setHistoryDate(e.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button small-btn subtle",
					type: "button",
					onClick: () => setHistoryDate(""),
					children: "Semua tanggal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "result-count",
					children: [list.length, " transaksi"]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "panel table-wrap",
			children: list.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalesTable, { sales: list }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				message: "Tidak ada transaksi yang cocok.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptText, {})
			})
		})
	] });
}
//#endregion
export { HistoryPage as component };
