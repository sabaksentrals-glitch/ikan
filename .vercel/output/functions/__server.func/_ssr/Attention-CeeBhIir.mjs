import "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { L as stockOf, R as todayWIB, S as lowProducts, V as useIkanin, b as kg, d as dateShift, f as dateText, g as expiresSoon, j as productOf } from "./ReferenceArt-MnEen3_m.mjs";
import { ct as ArrowRight, q as Clock3, rt as Box, u as TriangleAlert } from "../_libs/lucide-react.mjs";
import { s as useNavigate$1 } from "./router-0jNWZBZd.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function AttentionList({ shop, limit = 99 }) {
	const openModal = useIkanin((s) => s.openModal);
	const navigate = useNavigate$1();
	const asOf = todayWIB();
	const weekFrom = dateShift(asOf, -6);
	const weekLosses = (shop.losses || []).filter((loss) => loss.occurred_on >= weekFrom);
	const lossRow = weekLosses.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "alert-row",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "alert-icon expiry",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [weekLosses.length, " ikan bermasalah minggu ini"] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: kg(weekLosses.reduce((sum, loss) => sum + Number(loss.grams || 0), 0)) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "text-button",
				type: "button",
				onClick: () => navigate({ to: "/stok?tab=loss" }),
				children: ["Lihat ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
			})
		] })]
	}, "losses") : null;
	const lows = lowProducts(shop, asOf).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "alert-row",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "alert-icon",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
				p.name,
				" · stok ",
				stockOf(shop, p.id, asOf) ? "menipis" : "habis"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Sisa ",
				kg(stockOf(shop, p.id, asOf)),
				". Minimum ",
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
				children: b.expires_on < asOf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {})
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "expiry-date",
						children: [" · ", dateText(b.expires_on)]
					})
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
	const rows = [
		lossRow,
		...lows,
		...exps
	].filter(Boolean).slice(0, limit);
	if (!rows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "alert-empty",
		children: "Stok cukup dan tidak ada batch mendekati batas simpan."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: rows });
}
//#endregion
export { AttentionList as t };
