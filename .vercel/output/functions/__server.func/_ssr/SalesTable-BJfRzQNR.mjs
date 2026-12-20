import "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as paymentLabel, N as rp, T as payStatus, V as useIkanin, _ as fmtTime, b as kg, f as dateText } from "./ReferenceArt-MnEen3_m.mjs";
import { E as Pencil, F as Images, S as Printer, p as Trash2 } from "../_libs/lucide-react.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function SalesTable({ sales, recent = false }) {
	const openModal = useIkanin((s) => s.openModal);
	if (recent) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "#" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Pelanggan" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Pesanan" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
			className: "align-right",
			children: "Total"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" })
	] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: sales.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "row-button transaction-id",
			type: "button",
			onClick: () => openModal({
				kind: "receipt",
				saleId: s.id
			}),
			children: s.receipt_no.replace(/^IKN-/, "PIS-")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "mobile-sub",
			children: [
				s.customer_label || "Pelanggan umum",
				" · ",
				fmtTime(s.occurred_at)
			]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: s.customer_label || "Pelanggan umum" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [s.items.map((i) => i.product_name).join(", "), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "subline",
			children: kg(s.items.reduce((t, i) => t + i.grams, 0))
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
			className: "align-right money",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(s.total_rp) })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "pill " + (payStatus(s) === "Hutang" ? "warn" : "paid"),
			children: payStatus(s)
		}) })
	] }, s.id)) })] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
		className: "history-table",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Transaksi" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Waktu" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Pesanan" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
				className: "align-right",
				children: "Total"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Pembayaran" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "PJ" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Aksi" })
		] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: sales.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "row-button transaction-id",
					type: "button",
					onClick: () => openModal({
						kind: "receipt",
						saleId: s.id
					}),
					children: s.receipt_no.replace(/^IKN-/, "PIS-")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "subline",
					children: s.customer_label || "Pelanggan umum"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "mobile-sub",
					children: [
						fmtTime(s.occurred_at),
						" · ",
						dateText(s.occurred_at, {
							day: "numeric",
							month: "short"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						s.items.map((i) => i.product_name).join(", "),
						" · ",
						kg(s.items.reduce((t, i) => t + i.grams, 0)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						paymentLabel(s.payment_method),
						" · ",
						payStatus(s),
						s.pic_name ? " · PJ " + s.pic_name : "",
						s.scale_note ? " · " + s.scale_note : ""
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [fmtTime(s.occurred_at), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "subline",
				children: dateText(s.occurred_at, {
					day: "numeric",
					month: "short"
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [s.items.map((i) => i.product_name).join(", "), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "subline",
				children: kg(s.items.reduce((t, i) => t + i.grams, 0))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
				className: "align-right money",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(s.total_rp) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mobile-sub",
					children: paymentLabel(s.payment_method)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pill " + (payStatus(s) === "Hutang" ? "warn" : "paid"),
				children: payStatus(s)
			}), s.scale_note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "subline",
				children: s.scale_note
			}) : null] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: s.pic_name || "—" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowActions, { sale: s }) })
		] }, s.id)) })]
	});
}
function RowActions({ sale }) {
	const openModal = useIkanin((s) => s.openModal);
	const settleDebt = useIkanin((s) => s.settleDebt);
	const role = useIkanin((s) => s.session)?.role;
	const debt = sale.payment_method === "hutang" && !sale.debt_cleared_at;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "row-actions",
		children: [
			debt && role !== "cashier" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button small-btn",
				type: "button",
				onClick: () => settleDebt(sale.id, true),
				children: "Lunas"
			}) : null,
			sale.photos?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button icon-only small-btn",
				type: "button",
				"aria-label": "Lihat foto " + sale.receipt_no,
				onClick: () => openModal({
					kind: "sale-photos",
					saleId: sale.id
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Foto" })]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button icon-only small-btn",
				type: "button",
				"aria-label": "Ubah " + sale.receipt_no,
				onClick: () => openModal({
					kind: "sale-edit",
					saleId: sale.id
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ubah" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button icon-only small-btn",
				type: "button",
				"aria-label": "Hapus " + sale.receipt_no,
				onClick: () => openModal({
					kind: "sale-delete",
					saleId: sale.id
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hapus" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button icon-only small-btn",
				type: "button",
				"aria-label": "Buka struk " + sale.receipt_no,
				onClick: () => openModal({
					kind: "receipt",
					saleId: sale.id
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Struk" })]
			})
		]
	});
}
function EmptyState({ message, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "empty",
		children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: message })]
	});
}
//#endregion
export { SalesTable as n, EmptyState as t };
