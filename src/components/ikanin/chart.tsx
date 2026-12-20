import { useMemo, useState } from "react";
import { CalendarDays, Fish } from "lucide-react";
import { PeriodMenu } from "@/components/ikanin/heading";
import type { ShopState } from "@/lib/ikanin/types";
import { dailyProductSeries, displayProducts } from "@/lib/ikanin/engine";
import { dateShift, dateText, num, rp, rpShort, todayWIB } from "@/lib/ikanin/format";
import { useIkanin } from "@/lib/ikanin/store";

export function Sparkline({ values }: { values: number[] }) {
  const max = Math.max(1, ...values);
  const pts = values.map((v, i) => {
    const x = values.length <= 1 ? 33 : (i / (values.length - 1)) * 66;
    const y = 24 - (v / max) * 20;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return (
    <svg className="stat-spark" viewBox="0 0 66 27" aria-hidden="true">
      <polyline fill="none" stroke="#7ee0ea" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" points={pts.join(" ")} />
    </svg>
  );
}

function niceMax(value: number, metric: "kg" | "revenue") {
  if (metric === "kg") return Math.max(10, Math.ceil(value / 10) * 10);
  const step = value > 5_000_000 ? 1_000_000 : value > 1_000_000 ? 250_000 : 50_000;
  return Math.max(step, Math.ceil(value / step) * step);
}

export function TrendChart({ shop }: { shop: ShopState }) {
  const storedProduct = useIkanin((s) => s.chartProduct);
  const days = useIkanin((s) => s.chartDays);
  const metric = useIkanin((s) => s.chartMetric);
  const chartFrom = useIkanin((s) => s.chartFrom);
  const chartTo = useIkanin((s) => s.chartTo);
  const setChartProduct = useIkanin((s) => s.setChartProduct);
  const setChartDays = useIkanin((s) => s.setChartDays);
  const setChartMetric = useIkanin((s) => s.setChartMetric);
  const setChartRange = useIkanin((s) => s.setChartRange);
  const products = displayProducts(shop).filter((p) => p.active);
  const nila = products.find((p) => p.name === "Nila");
  const productId = storedProduct || nila?.id || "all";
  const asOf = todayWIB();
  const rangeFrom = days === "range" ? chartFrom || dateShift(asOf, -6) : dateShift(asOf, -((days as number) - 1));
  const rangeTo = days === "range" ? chartTo || asOf : asOf;
  const series = useMemo(
    () => dailyProductSeries(shop, productId, rangeFrom, rangeTo),
    [shop, productId, rangeFrom, rangeTo],
  );
  const selected = products.find((p) => p.id === productId);
  const values = series.map((d) => (metric === "kg" ? d.grams / 1000 : d.total));
  const max = niceMax(Math.max(0, ...values), metric);
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? (series.length ? series.length - 1 : 0);
  const W = 680;
  const H = 250;
  const left = 54;
  const right = 36;
  const top = 28;
  const bottom = 38;
  const innerW = W - left - right;
  const innerH = H - top - bottom;
  const points = series.map((d, i) => {
    const x = left + (series.length === 1 ? innerW / 2 : (i / (series.length - 1)) * innerW);
    const y = top + innerH - (values[i] / max) * innerH;
    return { x, y, ...d, value: values[i] };
  });
  const line = points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
  const last = points[points.length - 1] || { x: left, y: top + innerH };
  const first = points[0] || last;
  const area = points.length
    ? `${line} L${last.x.toFixed(2)},${(top + innerH).toFixed(2)} L${first.x.toFixed(2)},${(top + innerH).toFixed(2)} Z`
    : "";
  const tip = points[active];
  const from = series[0]?.date;
  const until = series[series.length - 1]?.date;
  const label = selected ? selected.name : "Semua ikan";
  const rangeLabel =
    from && until
      ? `${dateText(from, { day: "numeric", month: "short" })} – ${dateText(until, { day: "numeric", month: "short" })}`
      : "";
  const formatValue = (v: number) => (metric === "kg" ? `${num(v)} kg` : rp(v));
  const labelStep = series.length <= 8 ? 1 : Math.ceil(series.length / 7);

  function onSpan(value: string) {
    setChartDays(Number(value) as 1 | 7 | 14 | 30);
  }

  const chartLabel =
    days === "range"
      ? `${dateText(rangeFrom, { day: "numeric", month: "short" })} – ${dateText(rangeTo, { day: "numeric", month: "short" })}`
      : days === 1
        ? `Hari ini · ${dateText(asOf, { day: "numeric", month: "short" })}`
        : `${days} hari terakhir`;

  return (
    <div className="trend-chart">
      <div className="chart-filters">
        <label className="chart-field">
          <span>
            <Fish /> Jenis ikan
          </span>
          <select
            aria-label="Jenis ikan pada grafik"
            value={productId}
            onChange={(e) => setChartProduct(e.target.value)}
          >
            <option value="all">Semua ikan</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <div className="chart-field">
          <span>
            <CalendarDays /> Periode
          </span>
          <PeriodMenu
            value={String(days)}
            label={chartLabel}
            options={[
              { value: "1", label: "Hari ini · " + dateText(asOf, { day: "numeric", month: "short", year: "numeric" }) },
              { value: "7", label: "7 hari terakhir" },
              { value: "14", label: "14 hari terakhir" },
              { value: "30", label: "30 hari terakhir" },
              { value: "range", label: "Rentang tanggal" },
            ]}
            from={rangeFrom}
            to={rangeTo}
            max={asOf}
            onPreset={onSpan}
            onRange={setChartRange}
            ariaLabel="Periode grafik"
          />
        </div>
        <div className="metric-toggle" role="group" aria-label="Satuan grafik">
          <button type="button" className={metric === "kg" ? "active" : ""} onClick={() => setChartMetric("kg")}>
            Berat (kg)
          </button>
          <button type="button" className={metric === "revenue" ? "active" : ""} onClick={() => setChartMetric("revenue")}>
            Pendapatan
          </button>
        </div>
      </div>
      <p className="chart-caption">
        {label} · {rangeLabel}
      </p>
      <div className="chart-wrap trend-wrap">
        <svg
          className="sales-chart omzet-chart"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Tren ${metric === "kg" ? "berat" : "pendapatan"} ${label} ${rangeLabel}`}
          onMouseLeave={() => setHover(null)}
        >
          <text className="axis-title" x="14" y="132" textAnchor="middle" transform="rotate(-90 14 132)">
            {metric === "kg" ? "Berat (kg)" : "Rp"}
          </text>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const y = top + innerH - (innerH * i) / 5;
            const tick = (max * i) / 5;
            return (
              <g key={i}>
                <line x1={left} y1={y} x2={W - right} y2={y} stroke="#e6eef6" />
                <text x={left - 8} y={y + 4} textAnchor="end">
                  {metric === "kg" ? num(tick, 0) : rpShort(tick)}
                </text>
              </g>
            );
          })}
          {area ? <path d={area} fill="#00bfff" fillOpacity="0.16" /> : null}
          {points.length ? (
            <path d={line} fill="none" stroke="#00bfff" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
          ) : null}
          {points.map((p, i) => (
            <g key={p.date} onMouseEnter={() => setHover(i)}>
              <circle cx={p.x} cy={p.y} r={i === active ? 7 : 5} fill="#fff" stroke="#00bfff" strokeWidth="2.4" />
              <text x={p.x} y={H - 10} textAnchor="middle">
                {i === 0 || i === series.length - 1 || i % labelStep === 0
                  ? dateText(p.date, { day: "numeric", month: "short" })
                  : ""}
              </text>
            </g>
          ))}
        </svg>
        {tip ? (
          <div
            className="chart-tip"
            style={{
              left: `${(tip.x / W) * 100}%`,
              top: `${(tip.y / H) * 100}%`,
            }}
          >
            <small>{dateText(tip.date, { day: "numeric", month: "short" })}</small>
            <strong>{formatValue(tip.value)}</strong>
          </div>
        ) : null}
      </div>
    </div>
  );
}
