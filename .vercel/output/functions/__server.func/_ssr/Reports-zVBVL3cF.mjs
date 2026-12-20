import "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as periodBounds, H as wibDay, I as statsOf, M as rangeSales, N as rp, R as todayWIB, V as useIkanin, b as kg, x as lineTotal } from "./ReferenceArt-MnEen3_m.mjs";
import { B as FileText, D as PackagePlus, V as FileSpreadsheet, d as TrendingUp, i as Wallet, l as Truck } from "../_libs/lucide-react.mjs";
import { r as PeriodSelect, t as PageHeading } from "./Heading-Dt1T-9eq.mjs";
import { t as EmptyState } from "./SalesTable-BJfRzQNR.mjs";
import { r as FISH_COLORS } from "./router-0jNWZBZd.mjs";
import { i as exportSalesXls, r as exportSalesPdf } from "./download-CEIx9-LA.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function ReportsPage() {
	const shop = useIkanin((s) => s.shop);
	const period = useIkanin((s) => s.period);
	const periodFrom = useIkanin((s) => s.periodFrom);
	const periodTo = useIkanin((s) => s.periodTo);
	const role = useIkanin((s) => s.role);
	const markFeePaid = useIkanin((s) => s.markFeePaid);
	const showToast = useIkanin((s) => s.showToast);
	const asOf = todayWIB();
	const sales = rangeSales(shop, period, asOf, periodFrom, periodTo);
	const s = statsOf(sales);
	const { from, to } = periodBounds(period, asOf, periodFrom, periodTo);
	const incoming = shop.batches.filter((b) => b.received_on >= from && b.received_on <= to);
	const purchases = incoming.reduce((a, b) => a + lineTotal(b.initial_grams, b.cost_per_kg_rp), 0);
	const paidSales = sales.reduce((n, sale) => n + (sale.payment_method === "hutang" && !sale.debt_cleared_at ? 0 : Number(sale.paid_rp) || 0), 0);
	const expenseTotal = (shop.expenses || []).filter((row) => row.occurred_on >= from && row.occurred_on <= to).reduce((n, row) => n + (Number(row.amount_rp) || 0), 0);
	const cashIn = (shop.cash_deposits || []).filter((row) => {
		const day = wibDay(row.occurred_on || row.created_at);
		return day >= from && day <= to;
	}).reduce((n, row) => n + (Number(row.amount_rp) || 0), 0);
	const netCash = paidSales + cashIn - expenseTotal;
	const feeRate = Number(shop.pj_fee_rate_rp) || 0;
	const picRows = Object.values(sales.reduce((map, sale) => {
		const name = sale.pic_name || "Tanpa PJ";
		const grams = (sale.items || []).reduce((n, item) => n + (Number(item.grams) || 0), 0);
		const slot = map[name] || {
			name,
			grams: 0,
			total: 0
		};
		slot.grams += grams;
		slot.total += Number(sale.total_rp) || 0;
		map[name] = slot;
		return map;
	}, {}));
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
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeriodSelect, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "button",
					type: "button",
					"aria-label": "Unduh Excel",
					onClick: () => {
						exportSalesXls(sales, role);
						showToast("File Excel siap diunduh.");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mobile-hide",
						children: "Excel"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "button",
					type: "button",
					"aria-label": "Cetak atau simpan PDF",
					onClick: () => {
						exportSalesPdf(sales, role);
						showToast("Laporan PDF dibuka. Pilih simpan atau cetak.");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mobile-hide",
						children: "PDF"
					})]
				})
			] })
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
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel report-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Kas bersih" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Dibayar + setoran uang − pengeluaran pada periode ini. Setoran gaji tidak masuk kas." })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "text-button",
							href: "/setoran",
							children: "Setoran"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mini-stats",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mini-stat",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Dibayar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(paidSales) })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mini-stat",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Setoran uang" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(cashIn) })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mini-stat",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pengeluaran" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(expenseTotal) })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mini-stat",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Kas bersih" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(netCash) })] })
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel report-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-head",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Upah penanggung jawab" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [rp(feeRate), " per kg pada periode ini."] })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "table-wrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "PJ" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Berat" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Omzet" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Upah" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
						] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: picRows.map((row) => {
							const fee = Math.round(row.grams / 1e3 * feeRate);
							const key = from + "|" + to + "|" + row.name.toLowerCase();
							const paid = shop.fee_marks?.[key]?.paid;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: kg(row.grams) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: rp(row.total) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: rp(fee) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: paid ? "Sudah dibayar" : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "button small-btn",
									type: "button",
									onClick: () => markFeePaid(key, fee),
									children: "Tandai sudah dibayar"
								}) })
							] }, row.name);
						}) })] }), picRows.length ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "muted",
							style: { padding: 16 },
							children: "Tidak ada penjualan pada periode ini, jadi upah kosong."
						})]
					})]
				})
			]
		})
	] });
}
//#endregion
export { ReportsPage };
