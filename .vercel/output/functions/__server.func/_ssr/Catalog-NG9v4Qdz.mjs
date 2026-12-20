import "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as priceTiersOf, L as stockOf, N as rp, V as useIkanin, b as kg } from "./ReferenceArt-MnEen3_m.mjs";
import { C as Plus, E as Pencil, P as Info, T as Play, _ as Search, ot as Ban, rt as Box } from "../_libs/lucide-react.mjs";
import { r as ProductImage } from "./FishArt-CQuYlpOR.mjs";
import { t as PageHeading } from "./Heading-Dt1T-9eq.mjs";
import { t as EmptyState } from "./SalesTable-BJfRzQNR.mjs";
require_react();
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
				className: "button primary keep-mobile",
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
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: p.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p.category }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "catalog-status pill " + (p.active ? "good" : ""),
											children: p.active ? "● Aktif" : "Nonaktif"
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "tier-list",
									children: priceTiersOf(p, shop).map((tier) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										tier.min,
										" kg ",
										rp(tier.price)
									] }, tier.min))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "stock-line",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "muted",
										children: "Stok siap jual"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: low ? "negative" : "",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {}), kg(g)]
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
								children: [p.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}), p.active ? "Nonaktifkan" : "Aktifkan"]
							})]
						})
					]
				}, p.id);
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				message: "Tidak ada ikan yang cocok.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "mobile-stok-cta button primary",
			type: "button",
			onClick: () => openModal({ kind: "product-form" }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Tambah jenis ikan"]
		})
	] });
}
//#endregion
export { CatalogPage };
