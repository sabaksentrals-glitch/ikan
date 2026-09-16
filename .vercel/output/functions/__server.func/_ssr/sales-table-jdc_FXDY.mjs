import { i as __toESM } from "../_runtime.mjs";
import { B as require_react, z as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as useIkanin, a as dateShift, b as rp, d as kg, g as paymentLabel, l as fmtTime, o as dateText, w as todayWIB } from "./store-CpqDlSxZ.mjs";
import { B as CalendarDays, I as ChevronDown, L as Check, g as Printer } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sales-table-jdc_FXDY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PageHeading({ title, sub, actions, eyebrow = "OPERASIONAL TOKO" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "eyebrow",
				children: eyebrow
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: sub })
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "heading-actions",
			children: actions
		})]
	});
}
function DateRangeFields({ from, to, max, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "range-fields stacked",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "date-field",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dari tanggal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "date",
				value: from,
				max: to || max,
				onChange: (e) => onChange(e.target.value, to)
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "date-field",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sampai tanggal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "date",
				value: to,
				min: from,
				max,
				onChange: (e) => onChange(from, e.target.value)
			})]
		})]
	});
}
function PeriodMenu({ value, label, options, from, to, max, onPreset, onRange, ariaLabel, triggerId }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [draftFrom, setDraftFrom] = (0, import_react.useState)(from);
	const [draftTo, setDraftTo] = (0, import_react.useState)(to);
	const [pickingRange, setPickingRange] = (0, import_react.useState)(value === "range");
	const root = (0, import_react.useRef)(null);
	const panelId = (0, import_react.useId)();
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setDraftFrom(from);
		setDraftTo(to);
		setPickingRange(value === "range");
	}, [
		open,
		from,
		to,
		value
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onDoc = (e) => {
			if (!root.current?.contains(e.target)) setOpen(false);
		};
		const onKey = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("mousedown", onDoc);
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("mousedown", onDoc);
			document.removeEventListener("keydown", onKey);
		};
	}, [open]);
	function choose(next) {
		if (next === "range") {
			setPickingRange(true);
			return;
		}
		setPickingRange(false);
		onPreset(next);
		setOpen(false);
	}
	function applyRange() {
		if (!draftFrom || !draftTo) return;
		onRange(draftFrom, draftTo);
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "period-menu",
		ref: root,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			id: triggerId,
			className: "period-trigger",
			"aria-label": ariaLabel,
			"aria-haspopup": "dialog",
			"aria-expanded": open,
			"aria-controls": panelId,
			onClick: () => setOpen((v) => !v),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "period-backdrop",
			"aria-label": "Tutup",
			onClick: () => setOpen(false)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "period-panel",
			id: panelId,
			role: "dialog",
			"aria-label": ariaLabel,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "period-panel-title",
					children: "Pilih periode"
				}),
				options.map((opt) => {
					const active = opt.value === "range" ? pickingRange : value === opt.value && !pickingRange;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: active ? "period-option active" : "period-option",
						onClick: () => choose(opt.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.label }), active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "period-radio" })]
					}, opt.value);
				}),
				pickingRange ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "period-range-box",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateRangeFields, {
						from: draftFrom,
						to: draftTo,
						max,
						onChange: (a, b) => {
							setDraftFrom(a);
							setDraftTo(b);
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "button primary period-apply",
						onClick: applyRange,
						children: "Terapkan"
					})]
				}) : null
			]
		})] }) : null]
	});
}
var PERIOD_OPTIONS = [
	{
		value: "today",
		label: "Hari ini"
	},
	{
		value: "week",
		label: "7 hari terakhir"
	},
	{
		value: "month",
		label: "30 hari terakhir"
	},
	{
		value: "range",
		label: "Rentang tanggal"
	}
];
function PeriodSelect() {
	const period = useIkanin((s) => s.period);
	const setPeriod = useIkanin((s) => s.setPeriod);
	const periodFrom = useIkanin((s) => s.periodFrom);
	const periodTo = useIkanin((s) => s.periodTo);
	const setPeriodRange = useIkanin((s) => s.setPeriodRange);
	const asOf = todayWIB();
	const from = periodFrom || dateShift(asOf, -6);
	const to = periodTo || asOf;
	const label = period === "today" ? "Hari ini" : period === "week" ? "7 hari terakhir" : period === "month" ? "30 hari terakhir" : `${dateText(from, {
		day: "numeric",
		month: "short"
	})} – ${dateText(to, {
		day: "numeric",
		month: "short"
	})}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeriodMenu, {
		value: period,
		label,
		options: PERIOD_OPTIONS,
		from,
		to,
		max: asOf,
		onPreset: (value) => setPeriod(value),
		onRange: setPeriodRange,
		ariaLabel: "Periode ringkasan",
		triggerId: "period"
	});
}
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
			className: "pill paid",
			children: "Lunas"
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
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
						s.items.length,
						" jenis ikan"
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
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(s.total_rp) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "mobile-sub",
					children: ["Lunas · ", paymentLabel(s.payment_method)]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pill paid",
				children: paymentLabel(s.payment_method)
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button icon-only small-btn subtle",
				type: "button",
				"aria-label": "Buka struk " + s.receipt_no,
				onClick: () => openModal({
					kind: "receipt",
					saleId: s.id
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {})
			}) })
		] }, s.id)) })]
	});
}
function EmptyState({ message, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "empty",
		children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: message })]
	});
}
//#endregion
export { SalesTable as a, PeriodSelect as i, PageHeading as n, PeriodMenu as r, EmptyState as t };
