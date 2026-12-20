// @ts-nocheck
import * as React from "react";
import { useIkanin, dateText, todayWIB, dateShift } from "../lib/store.js";
import { ChevronDown, Check, CalendarDays } from "lucide-react";
import { HeaderArt } from "./ReferenceArt.jsx";
function PageHeading({ title, sub, actions, eyebrow = "" }) {
  return (
    <div className="page-heading">
      <HeaderArt />
      <div>
        {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
      <div className="heading-actions">{actions}</div>
    </div>
  );
}
function DateRangeFields({ from, to, max, onChange }) {
  return (
    <div className="range-fields stacked">
      <label className="date-field">
        <span>{"Dari tanggal"}</span>
        <input
          type="date"
          value={from}
          max={to || max}
          onChange={(e) => onChange(e.target.value, to)}
        />
      </label>
      <label className="date-field">
        <span>{"Sampai tanggal"}</span>
        <input
          type="date"
          value={to}
          min={from}
          max={max}
          onChange={(e) => onChange(from, e.target.value)}
        />
      </label>
    </div>
  );
}
function PeriodMenu({
  value,
  label,
  options,
  from,
  to,
  max,
  onPreset,
  onRange,
  ariaLabel,
  triggerId,
}) {
  const [open, setOpen] = React.useState(false);
  const [draftFrom, setDraftFrom] = React.useState(from);
  const [draftTo, setDraftTo] = React.useState(to);
  const [pickingRange, setPickingRange] = React.useState(value === "range");
  const root = React.useRef(null);
  const panelId = React.useId();
  React.useEffect(() => {
    if (!open) return;
    setDraftFrom(from);
    setDraftTo(to);
    setPickingRange(value === "range");
  }, [open, from, to, value]);
  React.useEffect(() => {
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
  return (
    <div className="period-menu" ref={root}>
      <button
        type="button"
        id={triggerId}
        className="period-trigger"
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <CalendarDays />
        <span>{label}</span>
        <ChevronDown />
      </button>
      {open ? (
        <>
          <button
            type="button"
            className="period-backdrop"
            aria-label="Tutup"
            onClick={() => setOpen(false)}
          />
          <div
            className="period-panel"
            id={panelId}
            role="dialog"
            aria-label={ariaLabel}
          >
            <p className="period-panel-title">{"Pilih periode"}</p>
            {options.map((opt) => {
              const active =
                opt.value === "range"
                  ? pickingRange
                  : value === opt.value && !pickingRange;
              return (
                <button
                  key={opt.value}
                  type="button"
                  className={active ? "period-option active" : "period-option"}
                  onClick={() => choose(opt.value)}
                >
                  <span>{opt.label}</span>
                  {active ? <Check /> : <span className="period-radio" />}
                </button>
              );
            })}
            {pickingRange ? (
              <div className="period-range-box">
                <DateRangeFields
                  from={draftFrom}
                  to={draftTo}
                  max={max}
                  onChange={(a, b) => {
                    setDraftFrom(a);
                    setDraftTo(b);
                  }}
                />
                <button
                  type="button"
                  className="button primary period-apply"
                  onClick={applyRange}
                >
                  {"Terapkan"}
                </button>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
var PERIOD_OPTIONS = [
  {
    value: "today",
    label: "Hari ini",
  },
  {
    value: "week",
    label: "7 hari terakhir",
  },
  {
    value: "month",
    label: "30 hari terakhir",
  },
  {
    value: "range",
    label: "Rentang tanggal",
  },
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
  const label =
    period === "today"
      ? "Hari ini"
      : period === "week"
        ? "7 hari terakhir"
        : period === "month"
          ? "30 hari terakhir"
          : `${dateText(from, {
              day: "numeric",
              month: "short",
            })} – ${dateText(to, {
              day: "numeric",
              month: "short",
            })}`;
  return (
    <PeriodMenu
      value={period}
      label={label}
      options={PERIOD_OPTIONS}
      from={from}
      to={to}
      max={asOf}
      onPreset={(value) => setPeriod(value)}
      onRange={setPeriodRange}
      ariaLabel="Periode ringkasan"
      triggerId="period"
    />
  );
}
export { PeriodMenu, PeriodSelect, PageHeading };
