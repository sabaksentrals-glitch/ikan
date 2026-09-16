import { z as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as statsOf, T as useIkanin, _ as periodBounds, b as rp, d as kg, f as lineTotal, w as todayWIB, y as rangeSales } from "./store-CpqDlSxZ.mjs";
import { N as Download, S as PackagePlus, i as Truck, o as TrendingUp, r as Wallet } from "../_libs/lucide-react.mjs";
import { i as PeriodSelect, n as PageHeading, t as EmptyState } from "./sales-table-jdc_FXDY.mjs";
import { r as FISH_COLORS } from "./types-B2sj4DVo.mjs";
import { n as exportSalesCsv } from "./download-kxcu1i0G.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/laporan-Dpmx8Wwq.js
var import_jsx_runtime = require_jsx_runtime();
function ReportsPage() {
	const shop = useIkanin((s) => s.shop);
	const period = useIkanin((s) => s.period);
	const periodFrom = useIkanin((s) => s.periodFrom);
	const periodTo = useIkanin((s) => s.periodTo);
	const role = useIkanin((s) => s.role);
	const showToast = useIkanin((s) => s.showToast);
	const asOf = todayWIB();
	const sales = rangeSales(shop, period, asOf, periodFrom, periodTo);
	const s = statsOf(sales);
	const { from, to } = periodBounds(period, asOf, periodFrom, periodTo);
	const incoming = shop.batches.filter((b) => b.received_on >= from && b.received_on <= to);
	const purchases = incoming.reduce((a, b) => a + lineTotal(b.initial_grams, b.cost_per_kg_rp), 0);
	const categories = shop.products.map((p) => ({
		name: p.name,
		total: sales.reduce((a, t) => a + t.items.filter((i) => i.product_id === p.id).reduce((v, i) => v + i.line_total_rp, 0), 0)
	})).sort((a, b) => b.total - a.total);
	const suppliers = [...new Set(incoming.map((b) => b.supplier_name || "Tanpa supplier"))].map((name) => {
		const rows = incoming.filter((b) => (b.supplier_name || "Tanpa supplier") === name);
		return {
			name,
			count: rows.length,
			grams: rows.reduce((a, b) => a + b.initial_grams, 0),
			total: rows.reduce((a, b) => a + lineTotal(b.initial_grams, b.cost_per_kg_rp), 0)
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Laporan usaha",
			sub: "Lihat penjualan, biaya ikan terjual, dan pembelian stok.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeriodSelect, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button",
				type: "button",
				onClick: () => {
					exportSalesCsv(sales, role);
					showToast("Laporan CSV berhasil disiapkan.");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mobile-hide",
					children: "Ekspor CSV"
				})]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mini-stats",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-stat",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "stat-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pendapatan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(s.total) })] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-stat",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "stat-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Laba kotor" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "positive",
						children: rp(s.total - s.cost)
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-stat",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "stat-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackagePlus, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pembelian stok" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(purchases) })] })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "report-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-head",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Laba rugi sederhana" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Biaya ikan memakai batch FIFO yang terjual." })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "report-metrics",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "report-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pendapatan penjualan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(s.total) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "report-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Harga pokok ikan terjual" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(s.cost) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "report-row total",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Laba kotor" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(s.total - s.cost) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "report-note",
								children: "Laba kotor belum mengurangi biaya operasional, pajak, dan susut ikan. Pembelian stok ditampilkan terpisah dan tidak dikurangkan dua kali dari laba."
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-head",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Pendapatan per jenis" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Kontribusi setiap ikan terhadap penjualan." })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "category-bars",
						children: categories.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "category-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "category-row-head",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(c.total) })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "stock-track",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
									width: `${s.total ? c.total / s.total * 100 : 0}%`,
									background: FISH_COLORS[i % FISH_COLORS.length]
								} })
							})]
						}, c.name))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel report-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Pembelian dari supplier" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Berdasarkan tanggal stok masuk pada periode pilihan." })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "pill",
							children: [incoming.length, " batch"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "table-wrap",
						style: { marginTop: 18 },
						children: suppliers.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Supplier" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Batch" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Berat masuk" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "align-right",
								children: "Biaya masuk"
							})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: suppliers.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: x.name }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: x.count }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: kg(x.grams) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "align-right money",
								children: rp(x.total)
							})
						] }, x.name)) })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							message: "Belum ada stok masuk pada periode ini.",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, {})
						})
					})]
				})
			]
		})
	] });
}
//#endregion
export { ReportsPage as component };
