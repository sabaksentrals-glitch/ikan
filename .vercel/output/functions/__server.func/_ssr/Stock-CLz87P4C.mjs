import { o as __toESM } from "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { L as stockOf, O as pondOf, R as todayWIB, S as lowProducts, V as useIkanin, b as kg, d as dateShift, f as dateText, g as expiresSoon, j as productOf, v as groupedPonds } from "./ReferenceArt-MnEen3_m.mjs";
import { C as Plus, M as Layers, O as PackageMinus, _ as Search, lt as ArrowDownUp, r as Waves, ut as AlarmClock } from "../_libs/lucide-react.mjs";
import { t as FishThumb } from "./FishArt-CQuYlpOR.mjs";
import { t as PageHeading } from "./Heading-Dt1T-9eq.mjs";
import { t as EmptyState } from "./SalesTable-BJfRzQNR.mjs";
import { t as require_dist } from "../_libs/react-router-dom.mjs";
import { LogPanel, LossPanel, PondPanel } from "./Ops-CgYpsUaS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Stock-CLz87P4C.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_dist = require_dist();
function StockPage() {
	const shop = useIkanin((s) => s.shop);
	const query = useIkanin((s) => s.query);
	const filter = useIkanin((s) => s.filter);
	const setQuery = useIkanin((s) => s.setQuery);
	const setFilter = useIkanin((s) => s.setFilter);
	const openModal = useIkanin((s) => s.openModal);
	const editBatch = useIkanin((s) => s.editBatch);
	const deleteBatchRecord = useIkanin((s) => s.deleteBatchRecord);
	const [params, setParams] = (0, import_dist.useSearchParams)();
	const tab = params.get("tab") || "batch";
	const [pin, setPin] = import_react.useState("");
	const [editing, setEditing] = import_react.useState(null);
	const [pondFilter, setPondFilter] = import_react.useState("all");
	const asOf = todayWIB();
	const soon = dateShift(asOf, 2);
	const groups = groupedPonds(shop);
	const mergePonds = useIkanin((s) => s.mergePonds);
	const duplicated = groups.some((group) => group.ids.length > 1);
	const batches = shop.batches.filter((b) => {
		const selected = groups.find((group) => group.key === pondFilter);
		const matchPond = pondFilter === "all" || (selected ? selected.ids.includes(b.pond_id || "pond-1") : (b.pond_id || "pond-1") === pondFilter);
		const matchFilter = filter === "all" || filter === "low" && stockOf(shop, b.product_id) <= (productOf(shop, b.product_id)?.low_stock_grams ?? 0) || filter === "expiry" && b.remaining_grams > 0 && b.expires_on <= soon;
		const name = productOf(shop, b.product_id)?.name ?? "";
		const matchQuery = `${b.batch_code} ${name} ${pondOf(shop, b.pond_id)?.name || ""}`.toLowerCase().includes(query.toLowerCase());
		return matchPond && matchFilter && matchQuery;
	}).sort((a, b) => a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Stok & batch",
			sub: "Pantau stok masuk, supplier, dan batas simpan.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button",
				type: "button",
				onClick: () => openModal({ kind: "pond-form" }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Kolam"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button primary keep-mobile",
				type: "button",
				onClick: () => openModal({ kind: "batch-form" }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Stok masuk"]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "tabs",
			role: "tablist",
			"aria-label": "Bagian stok",
			children: [
				["batch", "Batch"],
				["pond", "Kolam"],
				["loss", "Masalah"],
				["log", "Riwayat stok"]
			].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "tab" + (tab === id ? " active" : ""),
				type: "button",
				onClick: () => setParams({ tab: id }),
				children: label
			}, id))
		}),
		tab === "pond" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PondPanel, {}) : null,
		tab === "loss" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LossPanel, {}) : null,
		tab === "log" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogPanel, {}) : null,
		tab === "batch" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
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
				className: "pond-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "pond-card" + (pondFilter === "all" ? " active" : ""),
					onClick: () => setPondFilter("all"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waves, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Semua kolam" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: kg(shop.batches.filter((b) => b.remaining_grams > 0 && b.expires_on >= asOf).reduce((n, b) => n + b.remaining_grams, 0)) })] })]
				}), groups.map((group) => {
					const grams = shop.batches.filter((b) => group.ids.includes(b.pond_id || "pond-1") && b.remaining_grams > 0 && b.expires_on >= asOf).reduce((n, b) => n + b.remaining_grams, 0);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "pond-card" + (pondFilter === group.key ? " active" : ""),
						onClick: () => setPondFilter(pondFilter === group.key ? "all" : group.key),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waves, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: group.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: kg(grams) })] })]
					}, group.key);
				})]
			}),
			duplicated ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "info-callout",
				children: [
					"Beberapa kolam punya nama yang sama. Kartu ini sudah menjumlahkan stoknya.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button small-btn",
						type: "button",
						onClick: () => {
							if (window.confirm("Gabungkan kolam bernama sama? Batch dipindah ke satu id. Id lain tidak dihapus, hanya dinonaktifkan.")) mergePonds();
						},
						children: "Gabungkan kolam yang sama"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "info-callout stock-explanation",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownUp, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "Stok per kolam · Pengambilan stok mengikuti FIFO" })]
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Kolam" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Sisa stok" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Tanggal masuk" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Batas simpan" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Supplier" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Aksi" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: batches.map((b) => {
					const expired = b.expires_on < asOf;
					const soonFlag = b.expires_on <= soon;
					const pill = !b.remaining_grams ? "" : expired ? "bad" : soonFlag ? "warn" : "good";
					const label = !b.remaining_grams ? "Habis" : expired ? "Kedaluwarsa" : soonFlag ? "Periksa segera" : "Siap jual";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "batch-fish",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishThumb, { product: productOf(shop, b.product_id) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: productOf(shop, b.product_id)?.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "batch-detail",
								children: b.batch_code
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: pondOf(shop, b.pond_id)?.name || "Kolam 1" }),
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: b.supplier_name || "—" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "button small-btn",
								type: "button",
								onClick: () => setEditing(b),
								children: "Ubah"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "button small-btn danger",
								type: "button",
								onClick: () => deleteBatchRecord(b.id, pin),
								children: "Hapus"
							})
						] })
					] }, b.id);
				}) })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					message: "Tidak ada batch pada filter ini.",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				style: { marginTop: 12 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "PIN untuk hapus batch" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: pin,
					onChange: (e) => setPin(e.target.value),
					inputMode: "numeric",
					placeholder: "PIN"
				})]
			}),
			editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "panel user-form",
				style: {
					padding: 16,
					marginTop: 12
				},
				onSubmit: (e) => {
					e.preventDefault();
					const data = new FormData(e.currentTarget);
					editBatch({
						id: editing.id,
						product_id: data.get("product_id"),
						pond_id: data.get("pond_id"),
						initial_grams: Math.round(Number(data.get("kg")) * 1e3),
						cost_per_kg_rp: Number(data.get("cost") || 0),
						supplier_name: data.get("supplier") || "",
						received_on: data.get("received_on"),
						expires_on: data.get("expires_on"),
						batch_code: editing.batch_code,
						pic_name: data.get("pic_name") || ""
					});
					setEditing(null);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Ubah batch ", editing.batch_code] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field-grid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Ikan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "product_id",
									defaultValue: editing.product_id,
									children: shop.products.filter((p) => p.active).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p.id,
										children: p.name
									}, p.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Kolam" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									name: "pond_id",
									defaultValue: editing.pond_id,
									children: [!groups.some((g) => g.canonicalId === editing.pond_id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: editing.pond_id,
										children: pondOf(shop, editing.pond_id)?.name
									}) : null, groups.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p.canonicalId,
										children: p.name
									}, p.canonicalId))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Berat masuk (kg)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "kg",
									type: "number",
									step: "0.001",
									min: "0.001",
									defaultValue: editing.initial_grams / 1e3,
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Biaya/kg" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "cost",
									type: "number",
									min: "0",
									defaultValue: editing.cost_per_kg_rp || 0
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Supplier" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "supplier",
									defaultValue: editing.supplier_name || ""
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Masuk" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "received_on",
									type: "date",
									defaultValue: editing.received_on,
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Batas simpan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "expires_on",
									type: "date",
									defaultValue: editing.expires_on,
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "PJ" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "pic_name",
									defaultValue: editing.created_by || "",
									children: (shop.officers || []).filter((o) => o.active !== false).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: o.name }, o.id))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button primary",
						type: "submit",
						children: "Simpan batch"
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button",
						type: "button",
						onClick: () => setEditing(null),
						children: "Batal"
					})
				]
			}) : null
		] }) : null
	] });
}
//#endregion
export { StockPage };
