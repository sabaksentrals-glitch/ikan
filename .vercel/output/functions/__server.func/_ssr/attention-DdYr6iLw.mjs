import { y as useNavigate, z as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as stockOf, T as useIkanin, c as expiresSoon, d as kg, o as dateText, p as lowProducts, v as productOf, w as todayWIB } from "./store-CpqDlSxZ.mjs";
import { P as Clock3, W as ArrowRight, w as PackageMinus } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/attention-DdYr6iLw.js
var import_jsx_runtime = require_jsx_runtime();
function AttentionList({ shop, limit = 99 }) {
	const openModal = useIkanin((s) => s.openModal);
	const navigate = useNavigate();
	const asOf = todayWIB();
	const lows = lowProducts(shop, asOf).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "alert-row",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "alert-icon",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageMinus, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
				p.name,
				" · stok ",
				stockOf(shop, p.id, asOf) ? "menipis" : "habis"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Tersisa ",
				kg(stockOf(shop, p.id, asOf)),
				". Batas minimum ",
				kg(p.low_stock_grams),
				"."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "text-button",
				type: "button",
				onClick: () => openModal({
					kind: "batch-form",
					productId: p.id
				}),
				children: ["Tambah stok ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
			})
		] })]
	}, "low-" + p.id));
	const exps = expiresSoon(shop, asOf).map((b) => {
		const name = productOf(shop, b.product_id)?.name;
		const label = b.expires_on < asOf ? "kedaluwarsa" : b.expires_on === asOf ? "batas simpan hari ini" : "segera kedaluwarsa";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "alert-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "alert-icon expiry",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
					name,
					" · ",
					label
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					b.batch_code,
					" · ",
					kg(b.remaining_grams),
					" · ",
					dateText(b.expires_on)
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "text-button",
					type: "button",
					onClick: () => navigate({ to: "/stok" }),
					children: ["Periksa batch ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				})
			] })]
		}, "exp-" + b.id);
	});
	const rows = [...lows, ...exps].slice(0, limit);
	if (!rows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "alert-empty",
		children: "Stok cukup dan tidak ada batch mendekati batas simpan."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: rows });
}
//#endregion
export { AttentionList as t };
