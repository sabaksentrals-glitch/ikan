import "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { N as rp, R as todayWIB, V as useIkanin, b as kg } from "./ReferenceArt-MnEen3_m.mjs";
import { B as FileText, V as FileSpreadsheet, _ as Search, b as ReceiptText } from "../_libs/lucide-react.mjs";
import { t as PageHeading } from "./Heading-Dt1T-9eq.mjs";
import { n as SalesTable, t as EmptyState } from "./SalesTable-BJfRzQNR.mjs";
import { i as exportSalesXls, r as exportSalesPdf } from "./download-CEIx9-LA.mjs";
require_react();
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
	const nota = list.length;
	const omzet = list.reduce((n, sale) => n + (Number(sale.total_rp) || 0), 0);
	const dibayar = list.reduce((n, sale) => n + (sale.payment_method === "hutang" && !sale.debt_cleared_at ? 0 : Number(sale.paid_rp) || 0), 0);
	const grams = list.reduce((n, sale) => n + (sale.items || []).reduce((g, item) => g + (Number(item.grams) || 0), 0), 0);
	const hutang = list.reduce((n, sale) => n + (sale.payment_method === "hutang" && !sale.debt_cleared_at ? Number(sale.total_rp) || 0 : 0), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Riwayat transaksi",
			sub: "Cek struk, foto bukti, lalu ubah atau hapus jika perlu.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button",
				type: "button",
				"aria-label": "Unduh Excel",
				onClick: () => {
					exportSalesXls(list, role);
					showToast("File Excel siap diunduh.");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mobile-hide",
					children: "Excel"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button",
				type: "button",
				"aria-label": "Cetak atau simpan PDF",
				onClick: () => {
					exportSalesPdf(list, role);
					showToast("Laporan PDF dibuka. Pilih simpan atau cetak.");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mobile-hide",
					children: "PDF"
				})]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "toolbar history-toolbar",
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "date-field history-date-field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tanggal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "history-date",
						className: "history-date",
						type: "date",
						"aria-label": "Tanggal transaksi",
						max: todayWIB(),
						value: historyDate,
						onChange: (e) => setHistoryDate(e.target.value)
					})]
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
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "history-summary",
			"aria-label": "Ringkasan filter aktif",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Jumlah nota" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: nota })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total omzet" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(omzet) })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total dibayar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(dibayar) })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total kg" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: kg(grams) })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "debt",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sisa hutang belum lunas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(hutang) })]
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
export { HistoryPage };
