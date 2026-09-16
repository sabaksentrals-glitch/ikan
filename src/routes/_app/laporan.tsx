import { createFileRoute } from "@tanstack/react-router";
import { Download, PackagePlus, TrendingUp, Truck, Wallet } from "lucide-react";
import { PageHeading, PeriodSelect } from "@/components/ikanin/heading";
import { EmptyState } from "@/components/ikanin/sales-table";
import { kg, lineTotal, rp, todayWIB } from "@/lib/ikanin/format";
import { periodBounds, rangeSales, statsOf } from "@/lib/ikanin/engine";
import { exportSalesCsv } from "@/lib/ikanin/download";
import { useIkanin } from "@/lib/ikanin/store";
import { FISH_COLORS } from "@/lib/ikanin/types";

export const Route = createFileRoute("/_app/laporan")({
  component: ReportsPage,
});

function ReportsPage() {
  const shop = useIkanin((s) => s.shop);
  const period = useIkanin((s) => s.period);
  const periodFrom = useIkanin((s) => s.periodFrom);
  const periodTo = useIkanin((s) => s.periodTo);
  const role = useIkanin((s) => s.role);
  const showToast = useIkanin((s) => s.showToast);
  const asOf = todayWIB();
  const sales = rangeSales(shop, period, asOf, periodFrom, periodTo);
  const s = statsOf(sales);
  const { from, to } = periodBounds(period, asOf, periodFrom, periodTo);
  const incoming = shop.batches.filter((b) => b.received_on >= from && b.received_on <= to);
  const purchases = incoming.reduce((a, b) => a + lineTotal(b.initial_grams, b.cost_per_kg_rp), 0);
  const categories = shop.products
    .map((p) => ({
      name: p.name,
      total: sales.reduce((a, t) => a + t.items.filter((i) => i.product_id === p.id).reduce((v, i) => v + i.line_total_rp, 0), 0),
    }))
    .sort((a, b) => b.total - a.total);
  const suppliers = [...new Set(incoming.map((b) => b.supplier_name || "Tanpa supplier"))].map((name) => {
    const rows = incoming.filter((b) => (b.supplier_name || "Tanpa supplier") === name);
    return {
      name,
      count: rows.length,
      grams: rows.reduce((a, b) => a + b.initial_grams, 0),
      total: rows.reduce((a, b) => a + lineTotal(b.initial_grams, b.cost_per_kg_rp), 0),
    };
  });

  return (
    <>
      <PageHeading
        title="Laporan usaha"
        sub="Lihat penjualan, biaya ikan terjual, dan pembelian stok."
        actions={
          <>
            <PeriodSelect />
            <button
              className="button"
              type="button"
              onClick={() => {
                exportSalesCsv(sales, role);
                showToast("Laporan CSV berhasil disiapkan.");
              }}
            >
              <Download />
              <span className="mobile-hide">Ekspor CSV</span>
            </button>
          </>
        }
      />
      <div className="mini-stats">
        <div className="mini-stat">
          <div className="stat-icon">
            <Wallet />
          </div>
          <div>
            <p>Pendapatan</p>
            <strong>{rp(s.total)}</strong>
          </div>
        </div>
        <div className="mini-stat">
          <div className="stat-icon">
            <TrendingUp />
          </div>
          <div>
            <p>Laba kotor</p>
            <strong className="positive">{rp(s.total - s.cost)}</strong>
          </div>
        </div>
        <div className="mini-stat">
          <div className="stat-icon">
            <PackagePlus />
          </div>
          <div>
            <p>Pembelian stok</p>
            <strong>{rp(purchases)}</strong>
          </div>
        </div>
      </div>
      <div className="report-grid">
        <section className="panel">
          <div className="panel-head">
            <div className="panel-title">
              <h2>Laba rugi sederhana</h2>
              <p>Biaya ikan memakai batch FIFO yang terjual.</p>
            </div>
          </div>
          <div className="report-metrics">
            <div className="report-row">
              <span>Pendapatan penjualan</span>
              <strong>{rp(s.total)}</strong>
            </div>
            <div className="report-row">
              <span>Harga pokok ikan terjual</span>
              <strong>{rp(s.cost)}</strong>
            </div>
            <div className="report-row total">
              <span>Laba kotor</span>
              <strong>{rp(s.total - s.cost)}</strong>
            </div>
            <div className="report-note">
              Laba kotor belum mengurangi biaya operasional, pajak, dan susut ikan. Pembelian stok ditampilkan terpisah dan tidak dikurangkan dua kali dari laba.
            </div>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <div className="panel-title">
              <h2>Pendapatan per jenis</h2>
              <p>Kontribusi setiap ikan terhadap penjualan.</p>
            </div>
          </div>
          <div className="category-bars">
            {categories.map((c, i) => (
              <div className="category-row" key={c.name}>
                <div className="category-row-head">
                  <span>{c.name}</span>
                  <strong>{rp(c.total)}</strong>
                </div>
                <div className="stock-track">
                  <span style={{ width: `${s.total ? (c.total / s.total) * 100 : 0}%`, background: FISH_COLORS[i % FISH_COLORS.length] }} />
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="panel report-full">
          <div className="panel-head">
            <div className="panel-title">
              <h2>Pembelian dari supplier</h2>
              <p>Berdasarkan tanggal stok masuk pada periode pilihan.</p>
            </div>
            <span className="pill">{incoming.length} batch</span>
          </div>
          <div className="table-wrap" style={{ marginTop: 18 }}>
            {suppliers.length ? (
              <table>
                <thead>
                  <tr>
                    <th>Supplier</th>
                    <th>Batch</th>
                    <th>Berat masuk</th>
                    <th className="align-right">Biaya masuk</th>
                  </tr>
                </thead>
                <tbody>
                  {suppliers.map((x) => (
                    <tr key={x.name}>
                      <td>
                        <strong>{x.name}</strong>
                      </td>
                      <td>{x.count}</td>
                      <td>{kg(x.grams)}</td>
                      <td className="align-right money">{rp(x.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <EmptyState message="Belum ada stok masuk pada periode ini." icon={<Truck />} />
            )}
          </div>
        </section>
      </div>
    </>
  );
}
