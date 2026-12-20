import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { CalendarDays, Check, ChevronDown } from "lucide-react";
import { dateShift, dateText, todayWIB } from "@/lib/ikanin/format";
import type { Period } from "@/lib/ikanin/types";
import { useIkanin } from "@/lib/ikanin/store";

export function DetailsPanel({
  title,
  hint,
  extra,
  children,
  defaultOpen = false,
  className = "",
}: {
  title: ReactNode;
  hint?: ReactNode;
  extra?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <details
      className={"panel details-panel " + className}
      open={open}
      onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
    >
      <summary className="panel-head">
        <div className="panel-title">
          <h2>{title}</h2>
          {hint ? <div className="panel-hint">{hint}</div> : null}
        </div>
        {extra ? (
          <div className="panel-extra" onClick={(e) => e.stopPropagation()}>
            {extra}
          </div>
        ) : null}
      </summary>
      <div className="details-body">{children}</div>
    </details>
  );
}

export function PageHeading({
  title,
  sub,
  actions,
  eyebrow = "Operasional toko",
}: {
  title: string;
  sub: string;
  actions?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
      <div className="heading-actions">{actions}</div>
    </div>
  );
}

export function DateRangeFields({
  from,
  to,
  max,
  onChange,
}: {
  from: string;
  to: string;
  max: string;
  onChange: (from: string, to: string) => void;
}) {
  return (
    <div className="range-fields stacked">
      <label className="date-field">
        <span>Dari tanggal</span>
        <input type="date" value={from} max={to || max} onChange={(e) => onChange(e.target.value, to)} />
      </label>
      <label className="date-field">
        <span>Sampai tanggal</span>
        <input type="date" value={to} min={from} max={max} onChange={(e) => onChange(from, e.target.value)} />
      </label>
    </div>
  );
}

export function PeriodMenu({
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
}: {
  value: string;
  label: string;
  options: { value: string; label: string }[];
  from: string;
  to: string;
  max: string;
  onPreset: (value: string) => void;
  onRange: (from: string, to: string) => void;
  ariaLabel: string;
  triggerId?: string;
}) {
  const [open, setOpen] = useState(false);
  const [draftFrom, setDraftFrom] = useState(from);
  const [draftTo, setDraftTo] = useState(to);
  const [pickingRange, setPickingRange] = useState(value === "range");
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    setDraftFrom(from);
    setDraftTo(to);
    setPickingRange(value === "range");
  }, [open, from, to, value]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(next: string) {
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
          <button type="button" className="period-backdrop" aria-label="Tutup" onClick={() => setOpen(false)} />
          <div className="period-panel" id={panelId} role="dialog" aria-label={ariaLabel}>
            <p className="period-panel-title">Pilih periode</p>
            {options.map((opt) => {
              const active = opt.value === "range" ? pickingRange : value === opt.value && !pickingRange;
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
                <button type="button" className="button primary period-apply" onClick={applyRange}>
                  Terapkan
                </button>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}

const PERIOD_OPTIONS = [
  { value: "today", label: "Hari ini" },
  { value: "week", label: "7 hari terakhir" },
  { value: "days14", label: "14 hari terakhir" },
  { value: "month", label: "30 hari terakhir" },
  { value: "range", label: "Rentang tanggal" },
];

export function PeriodSelect() {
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
        : period === "days14"
          ? "14 hari terakhir"
          : period === "month"
            ? "30 hari terakhir"
            : `${dateText(from, { day: "numeric", month: "short" })} – ${dateText(to, { day: "numeric", month: "short" })}`;

  return (
    <PeriodMenu
      value={period}
      label={label}
      options={PERIOD_OPTIONS}
      from={from}
      to={to}
      max={asOf}
      onPreset={(value) => setPeriod(value as Period)}
      onRange={setPeriodRange}
      ariaLabel="Periode ringkasan"
      triggerId="period"
    />
  );
}
