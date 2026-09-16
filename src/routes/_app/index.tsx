import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Fish,
  PackageOpen,
  Plus,
  ReceiptText,
  TriangleAlert,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { AttentionList } from "@/components/ikanin/attention";
import { Sparkline, TrendChart } from "@/components/ikanin/chart";
import { FishVisual } from "@/components/ikanin/fish-art";
import { PageHeading, PeriodSelect } from "@/components/ikanin/heading";
import { EmptyState, SalesTable } from "@/components/ikanin/sales-table";
import { dateShift, dateText, kg, num, rp, todayWIB } from "@/lib/ikanin/format";
import { dailySeries, displayProducts, lowProducts, periodBounds, rangeSales, statsOf, stockOf } from "@/lib/ikanin/engine";
import { useIkanin } from "@/lib/ikanin/store";

export const Route = createFileRoute("/_app/")({
  component: DashboardPage,
});

function DashboardPage() {
  const shop = useIkanin((s) => s.shop);
  const period = useIkanin((s) => s.period);
  const periodFrom = useIkanin((s) => s.periodFrom);
  const periodTo = useIkanin((s) => s.periodTo);
  const openModal = useIkanin((s) => s.openModal);
  const setRole = useIkanin((s) => s.setRole);
  const navigate = useNavigate();
  const asOf = todayWIB();
  const bounds = periodBounds(period, asOf, periodFrom, periodTo);
  const sales = rangeSales(shop, period, asOf, periodFrom, periodTo);
  const s = statsOf(sales);
  const totalStock = shop.products.reduce((a, p) => a + stockOf(shop, p.id, asOf), 0);
  const low = lowProducts(shop, asOf).length;
  const days = Math.round((Date.parse(bounds.to + "T12:00:00Z") - Date.parse(bounds.from + "T12:00:00Z")) / 86400000) + 1;
  const priorTo = dateShift(bounds.from, -1);
  const priorFrom = dateShift(priorTo, -(days - 1));
  const prior = statsOf(
    shop.sales.filter((x) => {
      const day = x.occurred_at.slice(0, 10);
      return day >= priorFrom && day <= priorTo;
    }),
  );
  const change = prior.total ? Math.round(((s.total - prior.total) / prior.total) * 100) : null;
  const tiles = displayProducts(shop).filter((p) => p.active).slice(0, 5);
  const spark = dailySeries(shop, 7, asOf).map((d) => d.total);

  return (
    <>
      <PageHeading
        title="Ringkasan toko"
        sub={dateText(asOf, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        eyebrow=""
        actions={
          <>
            <PeriodSelect />
            <button className="button primary" type="button" onClick={() => openModal({ kind: "batch-form" })}>
              <Plus />
              <span className="mobile-hide">Stok masuk</span>
            </button>
          </>
        }
      />
      <section className="stats-grid" aria-label="Ringkasan penjualan">
        <article className="stat featured">
          <div className="stat-head">
            <span>Pendapatan</span>
            <div className="stat-icon">
              <Wallet />
            </div>
          </div>
          <div className="stat-value">{rp(s.total)}</div>
          <div className="stat-foot">
            {change !== null && change < 0 ? <TrendingDown /> : <TrendingUp />}
            {change === null ? "Belum ada pembanding" : `${change > 0 ? "+" : ""}${change}% ${period === "today" ? "dari kemarin" : "dari periode sebelumnya"}`}
          </div>
          <Sparkline values={spark} />
        </article>
        <article className="stat">
          <div className="stat-head">
            <span>Ikan terjual</span>
            <div className="stat-icon">
              <Fish />
            </div>
          </div>
          <div className="stat-value">
            {num(s.grams / 1000)} <span className="unit">kg</span>
          </div>
          <div className="stat-foot">{num(s.pieces, 0)} ekor tercatat</div>
        </article>
        <article className="stat">
          <div className="stat-head">
            <span>Transaksi</span>
            <div className="stat-icon">
              <ReceiptText />
            </div>
          </div>
          <div className="stat-value">
            {sales.length} <span className="unit">struk</span>
          </div>
          <div className="stat-foot">Semua lunas</div>
        </article>
        <article className="stat">
          <div className="stat-head">
            <span>Stok siap jual</span>
            <div className="stat-icon">
              <PackageOpen />
            </div>
          </div>
          <div className="stat-value">
            {num(totalStock / 1000)} <span className="unit">kg</span>
          </div>
          <div className="stat-foot">
            {low ? <TriangleAlert /> : null}
            {low ? `${low} jenis stok rendah` : "Semua stok cukup"}
          </div>
        </article>
      </section>
      <div className="dashboard-grid">
        <section className="panel trend-panel">
          <div className="panel-head">
            <div className="panel-title">
              <h2>
                <BarChart3 /> Tren penjualan
              </h2>
            </div>
          </div>
          <TrendChart shop={shop} />
        </section>
        <section className="panel attention-panel">
          <div className="panel-head">
            <div className="panel-title">
              <h2>Perlu perhatian</h2>
            </div>
            <button className="text-button" type="button" onClick={() => navigate({ to: "/stok" })}>
              Lihat semua <ArrowRight />
            </button>
          </div>
          <div className="attention-list">
            <AttentionList shop={shop} limit={2} />
          </div>
          <div className="fifo-strip">
            <ArrowDownUp />
            <span>
              <strong>FIFO aktif</strong>
              Batch lama diprioritaskan
            </span>
          </div>
        </section>
        <section className="panel recent-panel">
          <div className="panel-head">
            <div className="panel-title">
              <h2>Transaksi terbaru</h2>
            </div>
            <button
              className="text-button"
              type="button"
              onClick={() => {
                setRole("cashier");
                void navigate({ to: "/riwayat" });
              }}
            >
              Lihat semua <ArrowUpRight />
            </button>
          </div>
          <div className="table-wrap recent-table">
            {sales.length ? (
              <SalesTable sales={sales.slice(0, 3)} recent />
            ) : (
              <EmptyState message="Belum ada penjualan pada periode ini." icon={<ReceiptText />} />
            )}
          </div>
        </section>
      </div>
      <section className="stock-overview">
        <div className="section-head">
          <h2>Stok ikan saat ini</h2>
          <button className="text-button" type="button" onClick={() => navigate({ to: "/katalog" })}>
            Lihat semua <ArrowRight />
          </button>
        </div>
        <div className="stock-tiles">
          {tiles.map((p) => {
            const g = stockOf(shop, p.id);
            const isLow = g <= p.low_stock_grams;
            return (
              <button className="stock-tile" type="button" key={p.id} onClick={() => openModal({ kind: "product-detail", productId: p.id })}>
                <div className="stock-photo">
                  <FishVisual product={p} />
                  {isLow ? <span className="pill warn">Stok menipis</span> : null}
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
      <button className="mobile-stok-cta button primary" type="button" onClick={() => openModal({ kind: "batch-form" })}>
        <Plus /> Stok masuk
      </button>
    </>
  );
}
