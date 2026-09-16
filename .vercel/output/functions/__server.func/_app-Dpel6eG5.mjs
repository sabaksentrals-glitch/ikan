import { i as __toESM } from "./_runtime.mjs";
import { B as require_react, y as useNavigate, z as require_jsx_runtime } from "./_libs/@tanstack/react-router+[...].mjs";
import { C as stockOf, S as statsOf, T as useIkanin, _ as periodBounds, a as dateShift, b as rp, d as kg, h as num, i as dailySeries, o as dateText, p as lowProducts, r as dailyProductSeries, s as displayProducts, w as todayWIB, x as rpShort, y as rangeSales } from "./_ssr/store-CpqDlSxZ.mjs";
import { B as CalendarDays, C as PackageOpen, G as ArrowDownUp, M as Fish, U as ArrowUpRight, W as ArrowRight, _ as Plus, a as TriangleAlert, m as ReceiptText, o as TrendingUp, r as Wallet, s as TrendingDown, z as ChartColumn } from "./_libs/lucide-react.mjs";
import { n as FishVisual } from "./_ssr/fish-art-CAF1dWaZ.mjs";
import { t as AttentionList } from "./_ssr/attention-DdYr6iLw.mjs";
import { a as SalesTable, i as PeriodSelect, n as PageHeading, r as PeriodMenu, t as EmptyState } from "./_ssr/sales-table-jdc_FXDY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app-Dpel6eG5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Sparkline({ values }) {
	const max = Math.max(1, ...values);
	const pts = values.map((v, i) => {
		const x = values.length <= 1 ? 33 : i / (values.length - 1) * 66;
		const y = 24 - v / max * 20;
		return `${x.toFixed(1)},${y.toFixed(1)}`;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: "stat-spark",
		viewBox: "0 0 66 27",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
			fill: "none",
			stroke: "#7ee0ea",
			strokeWidth: "2",
			strokeLinejoin: "round",
			strokeLinecap: "round",
			points: pts.join(" ")
		})
	});
}
function niceMax(value, metric) {
	if (metric === "kg") return Math.max(10, Math.ceil(value / 10) * 10);
	const step = value > 5e6 ? 1e6 : value > 1e6 ? 25e4 : 5e4;
	return Math.max(step, Math.ceil(value / step) * step);
}
function TrendChart({ shop }) {
	const storedProduct = useIkanin((s) => s.chartProduct);
	const days = useIkanin((s) => s.chartDays);
	const metric = useIkanin((s) => s.chartMetric);
	const chartFrom = useIkanin((s) => s.chartFrom);
	const chartTo = useIkanin((s) => s.chartTo);
	const setChartProduct = useIkanin((s) => s.setChartProduct);
	const setChartDays = useIkanin((s) => s.setChartDays);
	const setChartMetric = useIkanin((s) => s.setChartMetric);
	const setChartRange = useIkanin((s) => s.setChartRange);
	const products = displayProducts(shop).filter((p) => p.active);
	const nila = products.find((p) => p.name === "Nila");
	const productId = storedProduct || nila?.id || "all";
	const asOf = todayWIB();
	const rangeFrom = days === "range" ? chartFrom || dateShift(asOf, -6) : dateShift(asOf, -(days - 1));
	const rangeTo = days === "range" ? chartTo || asOf : asOf;
	const series = (0, import_react.useMemo)(() => dailyProductSeries(shop, productId, rangeFrom, rangeTo), [
		shop,
		productId,
		rangeFrom,
		rangeTo
	]);
	const selected = products.find((p) => p.id === productId);
	const values = series.map((d) => metric === "kg" ? d.grams / 1e3 : d.total);
	const max = niceMax(Math.max(0, ...values), metric);
	const [hover, setHover] = (0, import_react.useState)(null);
	const active = hover ?? (series.length ? series.length - 1 : 0);
	const W = 680;
	const H = 250;
	const left = 54;
	const innerW = 590;
	const innerH = 184;
	const points = series.map((d, i) => {
		return {
			x: left + (series.length === 1 ? innerW / 2 : i / (series.length - 1) * innerW),
			y: 212 - values[i] / max * innerH,
			...d,
			value: values[i]
		};
	});
	const line = points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
	const last = points[points.length - 1] || {
		x: left,
		y: 212
	};
	const first = points[0] || last;
	const area = points.length ? `${line} L${last.x.toFixed(2)},${212 .toFixed(2)} L${first.x.toFixed(2)},${212 .toFixed(2)} Z` : "";
	const tip = points[active];
	const from = series[0]?.date;
	const until = series[series.length - 1]?.date;
	const label = selected ? selected.name : "Semua ikan";
	const rangeLabel = from && until ? `${dateText(from, {
		day: "numeric",
		month: "short"
	})} – ${dateText(until, {
		day: "numeric",
		month: "short"
	})}` : "";
	const formatValue = (v) => metric === "kg" ? `${num(v)} kg` : rp(v);
	const labelStep = series.length <= 8 ? 1 : Math.ceil(series.length / 7);
	function onSpan(value) {
		setChartDays(Number(value));
	}
	const chartLabel = days === "range" ? `${dateText(rangeFrom, {
		day: "numeric",
		month: "short"
	})} – ${dateText(rangeTo, {
		day: "numeric",
		month: "short"
	})}` : `${days} hari terakhir`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "trend-chart",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "chart-filters",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "chart-field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {}), " Jenis ikan"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							"aria-label": "Jenis ikan pada grafik",
							value: productId,
							onChange: (e) => setChartProduct(e.target.value),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "Semua ikan"
							}), products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: p.id,
								children: p.name
							}, p.id))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "chart-field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {}), " Periode"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeriodMenu, {
							value: String(days),
							label: chartLabel,
							options: [
								{
									value: "7",
									label: "7 hari terakhir"
								},
								{
									value: "14",
									label: "14 hari terakhir"
								},
								{
									value: "30",
									label: "30 hari terakhir"
								},
								{
									value: "range",
									label: "Rentang tanggal"
								}
							],
							from: rangeFrom,
							to: rangeTo,
							max: asOf,
							onPreset: onSpan,
							onRange: setChartRange,
							ariaLabel: "Periode grafik"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "metric-toggle",
						role: "group",
						"aria-label": "Satuan grafik",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: metric === "kg" ? "active" : "",
							onClick: () => setChartMetric("kg"),
							children: "Berat (kg)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: metric === "revenue" ? "active" : "",
							onClick: () => setChartMetric("revenue"),
							children: "Pendapatan"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "chart-caption",
				children: [
					label,
					" · ",
					rangeLabel
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "chart-wrap trend-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					className: "sales-chart omzet-chart",
					viewBox: `0 0 ${W} ${H}`,
					role: "img",
					"aria-label": `Tren ${metric === "kg" ? "berat" : "pendapatan"} ${label} ${rangeLabel}`,
					onMouseLeave: () => setHover(null),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							className: "axis-title",
							x: "14",
							y: "132",
							textAnchor: "middle",
							transform: "rotate(-90 14 132)",
							children: metric === "kg" ? "Berat (kg)" : "Rp"
						}),
						[
							0,
							1,
							2,
							3,
							4,
							5
						].map((i) => {
							const y = 212 - innerH * i / 5;
							const tick = max * i / 5;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: left,
								y1: y,
								x2: 644,
								y2: y,
								stroke: "#e6eef6"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: 46,
								y: y + 4,
								textAnchor: "end",
								children: metric === "kg" ? num(tick, 0) : rpShort(tick)
							})] }, i);
						}),
						area ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: area,
							fill: "#1a73e8",
							fillOpacity: "0.08"
						}) : null,
						points.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: line,
							fill: "none",
							stroke: "#1a73e8",
							strokeWidth: "2.6",
							strokeLinejoin: "round",
							strokeLinecap: "round"
						}) : null,
						points.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							onMouseEnter: () => setHover(i),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: p.x,
								cy: p.y,
								r: i === active ? 7 : 5,
								fill: "#fff",
								stroke: "#1a73e8",
								strokeWidth: "2.4"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: p.x,
								y: 240,
								textAnchor: "middle",
								children: i === 0 || i === series.length - 1 || i % labelStep === 0 ? dateText(p.date, {
									day: "numeric",
									month: "short"
								}) : ""
							})]
						}, p.date))
					]
				}), tip ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "chart-tip",
					style: {
						left: `${tip.x / W * 100}%`,
						top: `${tip.y / H * 100}%`
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: dateText(tip.date, {
						day: "numeric",
						month: "short"
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatValue(tip.value) })]
				}) : null]
			})
		]
	});
}
function DashboardPage() {
	const shop = useIkanin((s) => s.shop);
	const period = useIkanin((s) => s.period);
	const periodFrom = useIkanin((s) => s.periodFrom);
	const periodTo = useIkanin((s) => s.periodTo);
	const openModal = useIkanin((s) => s.openModal);
	const setRole = useIkanin((s) => s.setRole);
	const navigate = useNavigate();
	const asOf = todayWIB();
	const bounds = periodBounds(period, asOf, periodFrom, periodTo);
	const sales = rangeSales(shop, period, asOf, periodFrom, periodTo);
	const s = statsOf(sales);
	const totalStock = shop.products.reduce((a, p) => a + stockOf(shop, p.id, asOf), 0);
	const low = lowProducts(shop, asOf).length;
	const days = Math.round((Date.parse(bounds.to + "T12:00:00Z") - Date.parse(bounds.from + "T12:00:00Z")) / 864e5) + 1;
	const priorTo = dateShift(bounds.from, -1);
	const priorFrom = dateShift(priorTo, -(days - 1));
	const prior = statsOf(shop.sales.filter((x) => {
		const day = x.occurred_at.slice(0, 10);
		return day >= priorFrom && day <= priorTo;
	}));
	const change = prior.total ? Math.round((s.total - prior.total) / prior.total * 100) : null;
	const tiles = displayProducts(shop).filter((p) => p.active).slice(0, 5);
	const spark = dailySeries(shop, 7, asOf).map((d) => d.total);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Ringkasan toko",
			sub: dateText(asOf, {
				weekday: "long",
				day: "numeric",
				month: "long",
				year: "numeric"
			}),
			eyebrow: "",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeriodSelect, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button primary",
				type: "button",
				onClick: () => openModal({ kind: "batch-form" }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mobile-hide",
					children: "Stok masuk"
				})]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "stats-grid",
			"aria-label": "Ringkasan penjualan",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "stat featured",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pendapatan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "stat-icon",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "stat-value",
							children: rp(s.total)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-foot",
							children: [change !== null && change < 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {}), change === null ? "Belum ada pembanding" : `${change > 0 ? "+" : ""}${change}% ${period === "today" ? "dari kemarin" : "dari periode sebelumnya"}`]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkline, { values: spark })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "stat",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ikan terjual" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "stat-icon",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-value",
							children: [
								num(s.grams / 1e3),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "unit",
									children: "kg"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-foot",
							children: [num(s.pieces, 0), " ekor tercatat"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "stat",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Transaksi" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "stat-icon",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptText, {})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-value",
							children: [
								sales.length,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "unit",
									children: "struk"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "stat-foot",
							children: "Semua lunas"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "stat",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stok siap jual" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "stat-icon",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageOpen, {})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-value",
							children: [
								num(totalStock / 1e3),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "unit",
									children: "kg"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-foot",
							children: [low ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {}) : null, low ? `${low} jenis stok rendah` : "Semua stok cukup"]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "dashboard-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel trend-panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel-head",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "panel-title",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {}), " Tren penjualan"] })
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChart, { shop })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel attention-panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "panel-title",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Perlu perhatian" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "text-button",
								type: "button",
								onClick: () => navigate({ to: "/stok" }),
								children: ["Lihat semua ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "attention-list",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttentionList, {
								shop,
								limit: 2
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "fifo-strip",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownUp, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "FIFO aktif" }), "Batch lama diprioritaskan"] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "panel recent-panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "panel-title",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Transaksi terbaru" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "text-button",
							type: "button",
							onClick: () => {
								setRole("cashier");
								navigate({ to: "/riwayat" });
							},
							children: ["Lihat semua ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "table-wrap recent-table",
						children: sales.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalesTable, {
							sales: sales.slice(0, 3),
							recent: true
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							message: "Belum ada penjualan pada periode ini.",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptText, {})
						})
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "stock-overview",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-head",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Stok ikan saat ini" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "text-button",
					type: "button",
					onClick: () => navigate({ to: "/katalog" }),
					children: ["Lihat semua ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "stock-tiles",
				children: tiles.map((p) => {
					const g = stockOf(shop, p.id);
					const isLow = g <= p.low_stock_grams;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "stock-tile",
						type: "button",
						onClick: () => openModal({
							kind: "product-detail",
							productId: p.id
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stock-photo",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishVisual, { product: p }), isLow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pill warn",
								children: "Stok menipis"
							}) : null]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: p.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: kg(g) })] })]
					}, p.id);
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "mobile-stok-cta button primary",
			type: "button",
			onClick: () => openModal({ kind: "batch-form" }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Stok masuk"]
		})
	] });
}
//#endregion
export { DashboardPage as component };
