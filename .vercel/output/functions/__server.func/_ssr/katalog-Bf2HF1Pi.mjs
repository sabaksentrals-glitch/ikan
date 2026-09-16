import { z as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as stockOf, T as useIkanin, b as rp, d as kg } from "./store-CpqDlSxZ.mjs";
import { _ as Plus, b as Pencil, d as Search, k as Info, x as Pause, y as Play } from "../_libs/lucide-react.mjs";
import { r as ProductImage } from "./fish-art-CAF1dWaZ.mjs";
import { n as PageHeading, t as EmptyState } from "./sales-table-jdc_FXDY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/katalog-Bf2HF1Pi.js
var import_jsx_runtime = require_jsx_runtime();
function CatalogPage() {
	const shop = useIkanin((s) => s.shop);
	const query = useIkanin((s) => s.query);
	const filter = useIkanin((s) => s.filter);
	const setQuery = useIkanin((s) => s.setQuery);
	const setFilter = useIkanin((s) => s.setFilter);
	const openModal = useIkanin((s) => s.openModal);
	const list = shop.products.filter((p) => {
		const matchFilter = filter === "all" || filter === "active" && p.active || filter === "inactive" && !p.active || filter === "low" && p.active && stockOf(shop, p.id) <= p.low_stock_grams;
		const matchQuery = `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase());
		return matchFilter && matchQuery;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Katalog ikan",
			sub: "Atur jenis, harga, dan ketersediaan ikan.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button primary",
				type: "button",
				onClick: () => openModal({ kind: "product-form" }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Jenis baru" })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "toolbar",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "search-box",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "search",
						placeholder: "Cari nama atau kategori…",
						value: query,
						"aria-label": "Cari ikan",
						onChange: (e) => setQuery(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "tabs",
					role: "group",
					"aria-label": "Filter katalog",
					children: [
						["all", "Semua"],
						["active", "Aktif"],
						["inactive", "Nonaktif"]
					].map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "tab" + (filter === v ? " active" : ""),
						type: "button",
						"aria-pressed": filter === v,
						onClick: () => setFilter(v),
						children: l
					}, v))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "result-count",
					children: [list.length, " jenis ikan"]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "catalog-grid",
			id: "products-list",
			children: list.length ? list.map((p) => {
				const g = stockOf(shop, p.id);
				const low = g <= p.low_stock_grams;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "product-card" + (p.active ? "" : " inactive"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, { product: p }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "product-content",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "product-top",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: p.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p.category })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "button icon-only small-btn subtle",
										type: "button",
										"aria-label": "Detail " + p.name,
										onClick: () => openModal({
											kind: "product-detail",
											productId: p.id
										}),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "product-price",
									children: [
										rp(p.price_per_kg_rp),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "/ kg" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "stock-line",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "muted",
										children: "Stok siap jual"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: low ? "negative" : "",
										children: kg(g)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "stock-track" + (low ? " low" : ""),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${Math.min(100, g / Math.max(p.low_stock_grams * 5, 1e4) * 100)}%` } })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "product-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "button small-btn",
								type: "button",
								onClick: () => openModal({
									kind: "product-form",
									productId: p.id
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), " Edit"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "button small-btn subtle",
								type: "button",
								onClick: () => openModal({
									kind: "toggle-product",
									productId: p.id
								}),
								children: [p.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), p.active ? "Nonaktifkan" : "Aktifkan"]
							})]
						})
					]
				}, p.id);
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				message: "Tidak ada ikan yang cocok.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {})
			})
		})
	] });
}
//#endregion
export { CatalogPage as component };
