// @ts-nocheck
import { FishIcon } from "../components/FishIcon.jsx";
import * as React from "react";
import { useNavigate } from "./../lib/router.jsx";
import {
  useIkanin,
  statsOf,
  rpShort,
  stockOf,
  rp,
  dailyProductSeries,
  periodBounds,
  dateText,
  lowProducts,
  todayWIB,
  displayProducts,
  dailySeries,
  kg,
  dateShift,
  num,
  rangeSales,
  wibDay,
} from "../lib/store.js";
import {
  ChartColumn,
  Fish,
  ArrowDownUp,
  PackageOpen,
  ArrowUpRight,
  ArrowRight,
  TrendingDown,
  ReceiptText,
  TriangleAlert,
  CalendarDays,
  Wallet,
  TrendingUp,
  Plus,
  Coins,
  Database,
  Info,
  Boxes,
  FishSymbol,
  Box,
  Check,
} from "lucide-react";
import { AttentionList } from "../components/Attention.jsx";
import { FishVisual } from "../components/FishArt.jsx";
import {
  PeriodMenu,
  PeriodSelect,
  PageHeading,
} from "../components/Heading.jsx";
import { SalesTable, EmptyState } from "../components/SalesTable.jsx";
function Sparkline({ values }) {
  const max = Math.max(1, ...values);
  const pts = values.map((v, i) => {
    const x = values.length <= 1 ? 33 : (i / (values.length - 1)) * 66;
    const y = 24 - (v / max) * 20;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return (
    <svg className="stat-spark" viewBox="0 0 66 27" aria-hidden="true">
      <polyline
        fill="none"
        stroke="#7ee0ea"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={pts.join(" ")}
      />
    </svg>
  );
}
function niceMax(value, metric) {
  if (metric === "kg") return Math.max(10, Math.ceil(value / 10) * 10);
  const step = value > 5e6 ? 1e6 : value > 1e6 ? 25e4 : 5e4;
  return Math.max(step, Math.ceil(value / step) * step);
}
function TrendChart({ shop }) {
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
  const rangeFrom =
    days === "range"
      ? chartFrom || dateShift(asOf, -6)
      : dateShift(asOf, -(days - 1));
  const rangeTo = days === "range" ? chartTo || asOf : asOf;
  const series = React.useMemo(
    () => dailyProductSeries(shop, productId, rangeFrom, rangeTo),
    [shop, productId, rangeFrom, rangeTo],
  );
  const selected = products.find((p) => p.id === productId);
  const values = series.map((d) => (metric === "kg" ? d.grams / 1e3 : d.total));
  const max = niceMax(Math.max(0, ...values), metric);
  const [hover, setHover] = React.useState(null);
  const active = hover;
  const W = 680;
  const H = 250;
  const left = 54;
  const innerW = 590;
  const innerH = 184;
  const points = series.map((d, i) => {
    return {
      x:
        left +
        (series.length === 1 ? innerW / 2 : (i / (series.length - 1)) * innerW),
      y: 212 - (values[i] / max) * innerH,
      ...d,
      value: values[i],
    };
  });
  const line = points
    .map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(2)},${p.y.toFixed(2)}`)
    .join(" ");
  const last = points[points.length - 1] || {
    x: left,
    y: 212,
  };
  const first = points[0] || last;
  const area = points.length
    ? `${line} L${last.x.toFixed(2)},${(212).toFixed(2)} L${first.x.toFixed(2)},${(212).toFixed(2)} Z`
    : "";
  const tip = points[active];
  const from = series[0]?.date;
  const until = series[series.length - 1]?.date;
  const label = selected ? selected.name : "Semua ikan";
  const rangeLabel =
    from && until
      ? `${dateText(from, {
          day: "numeric",
          month: "short",
        })} – ${dateText(until, {
          day: "numeric",
          month: "short",
        })}`
      : "";
  const formatValue = (v) => (metric === "kg" ? `${num(v)} kg` : rp(v));
  const labelStep = series.length <= 8 ? 1 : Math.ceil(series.length / 7);
  function onSpan(value) {
    setChartDays(Number(value));
  }
  const chartLabel =
    days === "range"
      ? `${dateText(rangeFrom, {
          day: "numeric",
          month: "short",
        })} – ${dateText(rangeTo, {
          day: "numeric",
          month: "short",
        })}`
      : days === 1
        ? `Hari ini · ${dateText(asOf, {
            day: "numeric",
            month: "short",
          })}`
        : `${days} hari terakhir`;
  return (
    <div className="trend-chart">
      <div className="chart-filters">
        <label className="chart-field">
          <span>
            <Fish />
            {" Jenis ikan"}
          </span>
          <select
            aria-label="Jenis ikan pada grafik"
            value={productId}
            onChange={(e) => setChartProduct(e.target.value)}
          >
            <option value="all">{"Semua ikan"}</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <div className="chart-field">
          <span>
            <CalendarDays />
            {" Periode"}
          </span>
          <PeriodMenu
            value={String(days)}
            label={chartLabel}
            options={[
              {
                value: "1",
                label:
                  "Hari ini · " +
                  dateText(asOf, {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  }),
              },
              {
                value: "7",
                label: "7 hari terakhir",
              },
              {
                value: "14",
                label: "14 hari terakhir",
              },
              {
                value: "30",
                label: "30 hari terakhir",
              },
              {
                value: "range",
                label: "Rentang tanggal",
              },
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
          <button
            type="button"
            className={metric === "kg" ? "active" : ""}
            onClick={() => setChartMetric("kg")}
          >
            {"Berat (kg)"}
          </button>
          <button
            type="button"
            className={metric === "revenue" ? "active" : ""}
            onClick={() => setChartMetric("revenue")}
          >
            {"Pendapatan"}
          </button>
        </div>
      </div>
      <p className="chart-caption">
        {label}
        {" · "}
        {rangeLabel}
      </p>
      <div className="chart-wrap trend-wrap">
        <svg
          className="sales-chart omzet-chart"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Tren ${metric === "kg" ? "berat" : "pendapatan"} ${label} ${rangeLabel}`}
          onMouseLeave={() => setHover(null)}
        >
          <defs>
            <linearGradient id="sales-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#009cff" stopOpacity=".58" />
              <stop offset="1" stopColor="#0b42d0" stopOpacity=".12" />
            </linearGradient>
          </defs>
          <text
            className="axis-title"
            x="14"
            y="132"
            textAnchor="middle"
            transform="rotate(-90 14 132)"
          >
            {metric === "kg" ? "Berat (kg)" : "Rp"}
          </text>
          {[0, 1, 2, 3, 4].map((i) => {
            const y = 212 - (innerH * i) / 4;
            const tick = (max * i) / 4;
            return (
              <g key={i}>
                <line x1={left} y1={y} x2={644} y2={y} stroke="#e6eef6" />
                <text x={46} y={y + 4} textAnchor="end">
                  {metric === "kg" ? num(tick, 0) : rpShort(tick)}
                </text>
              </g>
            );
          })}
          {area ? <path className="chart-area" d={area} fill="url(#sales-area)" /> : null}
          {points.length ? (
            <path
              d={line}
              fill="none"
              stroke="#1a73e8"
              strokeWidth="2.6"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ) : null}
          {points.map((p, i) => (
            <g key={p.date} onMouseEnter={() => setHover(i)}>
              <line className="chart-grid-vertical" x1={p.x} y1={28} x2={p.x} y2={212} />
              <circle
                cx={p.x}
                cy={p.y}
                r={i === active ? 7 : 5}
                fill="#fff"
                stroke="#1a73e8"
                strokeWidth="2.4"
              />
              {(i === 0 || i === series.length - 1 || i % labelStep === 0) && <text className="chart-point-label" x={p.x} y={p.y - 13} textAnchor={i === 0 ? "start" : i === series.length - 1 ? "end" : "middle"}>{metric === "kg" ? num(p.value) : rpShort(p.value)}</text>}
              <text x={p.x} y={240} textAnchor="middle">
                {i === 0 || i === series.length - 1 || i % labelStep === 0
                  ? dateText(p.date, {
                      day: "numeric",
                      month: "short",
                    })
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
            <small>
              {dateText(tip.date, {
                day: "numeric",
                month: "short",
              })}
            </small>
            <strong>{formatValue(tip.value)}</strong>
          </div>
        ) : null}
      </div>
    </div>
  );
}
function BelumSetor({ shop }) {
  const [day, setDay] = React.useState(todayWIB());
  const [pj, setPj] = React.useState("");
  const norm = (value) => String(value || "").trim().toLowerCase();
  const heldOf = (sale) => (sale.payment_method === "cash" ? Number(sale.paid_rp) || Number(sale.total_rp) || 0 : 0);
  const officers = (shop.officers || []).filter((row) => row.active !== false);
  const daySales = (shop.sales || []).filter((sale) => wibDay(sale.occurred_at) === day);
  const dayCash = (shop.cash_deposits || []).filter((row) => wibDay(row.occurred_on || row.created_at) === day);
  const labels = new Map();
  const remember = (name) => {
    const key = norm(name);
    if (key && !labels.has(key)) labels.set(key, String(name).trim());
  };
  officers.forEach((row) => remember(row.name));
  daySales.forEach((sale) => remember(sale.pic_name));
  dayCash.forEach((row) => remember(row.from_name));
  const rows = [...labels.entries()]
    .map(([key, label]) => {
      const held = daySales.reduce((n, sale) => (norm(sale.pic_name) === key ? n + heldOf(sale) : n), 0);
      const setor = dayCash.reduce((n, row) => (norm(row.from_name) === key ? n + (Number(row.amount_rp) || 0) : n), 0);
      return { key, label, belum: held - setor };
    })
    .filter((row) => (pj ? row.key === norm(pj) : officers.some((o) => norm(o.name) === row.key) || row.belum))
    .sort((a, b) => a.label.localeCompare(b.label, "id"));
  const total = rows.reduce((n, row) => n + row.belum, 0);
  return (
    <section className="panel belum-panel" aria-label="Jumlah belum disetor">
      <div className="panel-head">
        <div className="panel-title">
          <h2>{"Belum disetor"}</h2>
        </div>
      </div>
      <div className="setor-filters">
        <div className="field">
          <label htmlFor="dash-setor-day">{"Hari"}</label>
          <input id="dash-setor-day" type="date" value={day} onChange={(e) => setDay(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="dash-setor-pj">{"PJ"}</label>
          <select id="dash-setor-pj" value={pj} onChange={(e) => setPj(e.target.value)}>
            <option value="">{"Semua PJ"}</option>
            {[...labels.entries()].map(([key, label]) => (
              <option key={key} value={label}>{label}</option>
            ))}
          </select>
        </div>
      </div>
      <p className="belum-total">
        <span>{pj ? "Belum disetor PJ ini" : "Jumlah belum disetor"}</span>
        <strong>{rp(total)}</strong>
      </p>
      <div className="setor-cards">
        {rows.length ? rows.map((row) => (
          <article key={row.key} className={"setor-card" + (row.belum === 0 ? " zero" : " due")}>
            <span>{row.label}</span>
            <strong>{rp(row.belum)}</strong>
            <p>{row.belum === 0 ? "Sudah setor." : "Belum disetor."}</p>
          </article>
        )) : <p className="muted">{"Tidak ada PJ untuk filter ini."}</p>}
      </div>
    </section>
  );
}
function DashboardPage() {
  const shop = useIkanin((s) => s.shop);
  const session = useIkanin((s) => s.session);
  const setKasir = useIkanin((s) => s.setKasir);
  const kasirOn = shop.kasir_open !== false;
  const isAdmin = session?.role === "admin";
  const period = useIkanin((s) => s.period);
  const chartMetric = useIkanin((s) => s.chartMetric);
  const periodFrom = useIkanin((s) => s.periodFrom);
  const periodTo = useIkanin((s) => s.periodTo);
  const openModal = useIkanin((s) => s.openModal);
  const navigate = useNavigate();
  const asOf = todayWIB();
  const bounds = periodBounds(period, asOf, periodFrom, periodTo);
  const sales = rangeSales(shop, period, asOf, periodFrom, periodTo);
  const s = statsOf(sales);
  const totalStock = shop.products.reduce(
    (a, p) => a + stockOf(shop, p.id, asOf),
    0,
  );
  const low = lowProducts(shop, asOf).length;
  const days =
    Math.round(
      (Date.parse(bounds.to + "T12:00:00Z") -
        Date.parse(bounds.from + "T12:00:00Z")) /
        864e5,
    ) + 1;
  const priorTo = dateShift(bounds.from, -1);
  const priorFrom = dateShift(priorTo, -(days - 1));
  const prior = statsOf(
    shop.sales.filter((x) => {
      const day = x.occurred_at.slice(0, 10);
      return day >= priorFrom && day <= priorTo;
    }),
  );
  const change = prior.total
    ? Math.round(((s.total - prior.total) / prior.total) * 100)
    : null;
  const tiles = displayProducts(shop)
    .filter((p) => p.active)
    .slice(0, 5);
  const spark = dailySeries(shop, 7, asOf).map((d) => d.total);
  return (
    <>
      <PageHeading
        title="Ringkasan toko"
        sub={dateText(asOf, {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
        eyebrow="SELAMAT DATANG KEMBALI"
        actions={
          <>
            <PeriodSelect />
            <button
              className="button primary"
              type="button"
              onClick={() =>
                openModal({
                  kind: "batch-form",
                })
              }
            >
              <Plus />
              <span className="mobile-hide">{"Stok masuk"}</span>
            </button>
          </>
        }
      />
      {isAdmin ? (
        <section className={"kasir-switch" + (kasirOn ? "" : " off")} aria-label="Saklar kasir">
          <div>
            <strong>{kasirOn ? "Kasir hidup" : "Kasir mati"}</strong>
            <span>{kasirOn ? "Penjualan bisa dicatat. Hanya admin yang bisa mematikan." : "Penjualan dan fungsi staf dikunci. Hanya admin yang bisa menghidupkan."}</span>
          </div>
          <button className={"button" + (kasirOn ? " danger" : " primary")} type="button" onClick={() => setKasir(!kasirOn)}>
            {kasirOn ? "Matikan kasir" : "Hidupkan kasir"}
          </button>
        </section>
      ) : null}
      <section className="stats-grid" aria-label="Ringkasan penjualan">
        <article className="stat featured">
          <div className="stat-head">
            <div className="stat-icon"><Database /></div>
            <span>{"Pendapatan"}</span>
            <div className="stat-secondary"><Wallet /></div>
          </div>
          <div className="stat-value">{rp(s.total)}</div>
          <div className={"stat-foot" + (change > 0 ? " positive" : "")}>
            {change !== null && change < 0 ? <TrendingDown /> : <TrendingUp />}
            {change === null
              ? "Belum ada pembanding"
              : `${change > 0 ? "+" : ""}${change}% ${period === "today" ? "dari kemarin" : "dari periode sebelumnya"}`}
          </div>
          <Sparkline values={spark} />
        </article>
        <article className="stat">
          <div className="stat-head">
            <div className="stat-icon"><FishIcon /></div>
            <span>{"Ikan terjual"}</span>
            <div className="stat-secondary"><Fish /></div>
          </div>
          <div className="stat-value">
            {num(s.grams / 1e3)} <span className="unit">{"kg"}</span>
          </div>
          <div className="stat-foot">
            <Check />
            {num(s.pieces, 0)}
            {" ekor tercatat"}
          </div>
        </article>
        <article className="stat">
          <div className="stat-head">
            <div className="stat-icon"><ReceiptText /></div>
            <span>{"Transaksi"}</span>
            <div className="stat-secondary"><ReceiptText /></div>
          </div>
          <div className="stat-value">
            {sales.length} <span className="unit">{"struk"}</span>
          </div>
          <div className="stat-foot"><Check />{"Semua lunas"}</div>
        </article>
        <article className="stat">
          <div className="stat-head">
            <div className="stat-icon"><Box /></div>
            <span>{"Stok siap jual"}</span>
            <div className="stat-secondary"><Boxes /></div>
          </div>
          <div className="stat-value">
            {num(totalStock / 1e3)} <span className="unit">{"kg"}</span>
          </div>
          <div className={"stat-foot" + (low ? " stock-warning" : "")}>
            {low ? <TriangleAlert /> : null}
            {low ? `${low} jenis stok rendah` : "Semua stok cukup"}
          </div>
        </article>
      </section>
      <BelumSetor shop={shop} />
      <div className="dashboard-grid">
        <section className="panel trend-panel">
          <div className="panel-head">
            <div className="panel-title">
              <h2>
                <ChartColumn />
                {" Tren penjualan"}
              </h2>
            </div>
            <span className="chart-unit">{chartMetric === "kg" ? "kg" : "Rp"}</span>
          </div>
          <TrendChart shop={shop} />
        </section>
        <section className="panel attention-panel">
          <div className="panel-head">
            <div className="panel-title">
              <h2>{"Perlu perhatian"}</h2>
            </div>
            <button
              className="text-button"
              type="button"
              onClick={() =>
                navigate({
                  to: "/stok",
                })
              }
            >
              {"Lihat semua "}
              <ArrowRight />
            </button>
          </div>
          <div className="attention-list">
            <AttentionList shop={shop} limit={3} />
          </div>
          <div className="fifo-strip">
            <Info />
            <span>
              <strong>{"FIFO aktif"}</strong>
              {"Batch lama diprioritaskan"}
            </span>
          </div>
        </section>
        <section className="panel recent-panel">
          <div className="panel-head">
            <div className="panel-title">
              <h2>{"Transaksi terbaru"}</h2>
            </div>
            <button
              className="text-button"
              type="button"
              onClick={() => {
                navigate({
                  to: "/riwayat",
                });
              }}
            >
              {"Lihat semua "}
              <ArrowUpRight />
            </button>
          </div>
          <div className="table-wrap recent-table">
            {sales.length ? (
              <SalesTable sales={sales.slice(0, 3)} recent={true} />
            ) : (
              <EmptyState
                message="Belum ada penjualan pada periode ini."
                icon={<ReceiptText />}
              />
            )}
          </div>
        </section>
      </div>
      <section className="stock-overview">
        <div className="section-head">
          <h2>{"Stok ikan saat ini"}</h2>
          <button
            className="text-button"
            type="button"
            onClick={() =>
              navigate({
                to: "/katalog",
              })
            }
          >
            {"Lihat semua "}
            <ArrowRight />
          </button>
        </div>
        <div className="stock-tiles">
          {tiles.map((p) => {
            const g = stockOf(shop, p.id);
            const isLow = g <= p.low_stock_grams;
            return (
              <button
                key={p.id}
                className="stock-tile"
                type="button"
                onClick={() =>
                  openModal({
                    kind: "product-detail",
                    productId: p.id,
                  })
                }
              >
                <div className="stock-photo">
                  <FishVisual product={p} />
                  {isLow ? (
                    <span className="pill warn">{"Stok menipis"}</span>
                  ) : null}
                </div>
                <div>
                  <strong>{p.name}</strong>
                  <p>{kg(g)}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
      <button
        className="mobile-stok-cta button primary"
        type="button"
        onClick={() =>
          openModal({
            kind: "batch-form",
          })
        }
      >
        <Plus />
        {" Stok masuk"}
      </button>
    </>
  );
}
export { DashboardPage };
