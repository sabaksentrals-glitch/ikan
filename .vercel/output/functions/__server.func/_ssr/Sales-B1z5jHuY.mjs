import "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as priceTiersOf, L as stockOf, N as rp, V as useIkanin, b as kg, o as cartGrams } from "./ReferenceArt-MnEen3_m.mjs";
import { C as Plus, _ as Search, n as Weight, w as PlugZap } from "../_libs/lucide-react.mjs";
import { r as ProductImage } from "./FishArt-CQuYlpOR.mjs";
import { t as PageHeading } from "./Heading-Dt1T-9eq.mjs";
import { t as EmptyState } from "./SalesTable-BJfRzQNR.mjs";
import { CartPanel } from "./ModalHost-BanKP4s3.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function SalesPage() {
	const shop = useIkanin((s) => s.shop);
	const query = useIkanin((s) => s.query);
	const cart = useIkanin((s) => s.cart);
	const setQuery = useIkanin((s) => s.setQuery);
	const openModal = useIkanin((s) => s.openModal);
	const items = shop.products.filter((p) => p.active && `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()));
	const kasirOn = shop.kasir_open !== false;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Penjualan",
			sub: kasirOn ? "Pilih ikan, timbang, lalu selesaikan pembayaran." : "Kasir dimatikan. Penjualan tidak bisa dicatat.",
			eyebrow: "SIAP MELAYANI",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pill " + (kasirOn ? "blue" : "bad"),
				children: kasirOn ? "Kasir hidup" : "Kasir mati"
			})
		}),
		kasirOn ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "info-callout warn",
			children: "Kasir dimatikan oleh admin. Minta admin menghidupkan kasir sebelum berjualan."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cashier-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "scale-status",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Weight, {}),
						"Input berat manual",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button small-btn",
							type: "button",
							onClick: () => openModal({ kind: "scale" }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlugZap, {}), " Timbangan"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "toolbar",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "search-box",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "search",
							placeholder: "Cari ikan untuk dijual…",
							value: query,
							"aria-label": "Cari ikan",
							onChange: (e) => setQuery(e.target.value)
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "cashier-products",
					children: items.length ? items.map((p) => {
						const left = stockOf(shop, p.id) - cartGrams(cart, p.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "sale-product",
							type: "button",
							disabled: left <= 0,
							onClick: () => openModal({
								kind: "add-cart",
								productId: p.id
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, { product: p }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "product-content",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: p.name }),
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
											children: kg(Math.max(0, left))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "add-circle",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
										})]
									})
								]
							})]
						}, p.id);
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						message: "Ikan tidak ditemukan.",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {})
					})
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartPanel, {})]
		})
	] });
}
//#endregion
export { SalesPage };
