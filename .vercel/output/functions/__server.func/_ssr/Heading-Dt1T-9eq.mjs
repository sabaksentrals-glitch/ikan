import { o as __toESM } from "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { R as todayWIB, V as useIkanin, d as dateShift, f as dateText, t as HeaderArt } from "./ReferenceArt-MnEen3_m.mjs";
import { X as ChevronDown, Z as Check, tt as CalendarDays } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Heading-Dt1T-9eq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PageHeading({ title, sub, actions, eyebrow = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-heading",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderArt, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "eyebrow",
					children: eyebrow
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: sub })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "heading-actions",
				children: actions
			})
		]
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
	const [open, setOpen] = import_react.useState(false);
	const [draftFrom, setDraftFrom] = import_react.useState(from);
	const [draftTo, setDraftTo] = import_react.useState(to);
	const [pickingRange, setPickingRange] = import_react.useState(value === "range");
	const root = import_react.useRef(null);
	const panelId = import_react.useId();
	import_react.useEffect(() => {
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
	import_react.useEffect(() => {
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
//#endregion
export { PeriodMenu as n, PeriodSelect as r, PageHeading as t };
