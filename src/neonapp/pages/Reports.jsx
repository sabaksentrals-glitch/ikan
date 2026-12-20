// @ts-nocheck
import * as React from "react";
import {
  useIkanin,
  statsOf,
  rp,
  periodBounds,
  todayWIB,
  lineTotal,
  kg,
  rangeSales,
  wibDay,
} from "../lib/store.js";
import {
  FileText,
  FileSpreadsheet,
  Truck,
  Wallet,
  TrendingUp,
  PackagePlus,
} from "lucide-react";
import { PeriodSelect, PageHeading } from "../components/Heading.jsx";
import { EmptyState } from "../components/SalesTable.jsx";
import { FISH_COLORS } from "../lib/navigation.js";
import { exportSalesPdf, exportSalesXls } from "../lib/download.js";
function ReportsPage() {
  const shop = useIkanin((s) => s.shop);
  const period = useIkanin((s) => s.period);
  const periodFrom = useIkanin((s) => s.periodFrom);
  const periodTo = useIkanin((s) => s.periodTo);
  const role = useIkanin((s) => s.role);
  const markFeePaid = useIkanin((s) => s.markFeePaid);
  const showToast = useIkanin((s) => s.showToast);
  const asOf = todayWIB();
  const sales = rangeSales(shop, period, asOf, periodFrom, periodTo);
  const s = statsOf(sales);
  const { from, to } = periodBounds(period, asOf, periodFrom, periodTo);
  const incoming = shop.batches.filter(
    (b) => b.received_on >= from && b.received_on <= to,
  );
  const purchases = incoming.reduce(
    (a, b) => a + lineTotal(b.initial_grams, b.cost_per_kg_rp),
    0,
  );
  const paidSales = sales.reduce(
    (n, sale) => n + (sale.payment_method === "hutang" && !sale.debt_cleared_at ? 0 : Number(sale.paid_rp) || 0),
    0,
  );
  const expenseTotal = (shop.expenses || [])
    .filter((row) => row.occurred_on >= from && row.occurred_on <= to)
    .reduce((n, row) => n + (Number(row.amount_rp) || 0), 0);
  const cashIn = (shop.cash_deposits || [])
    .filter((row) => {
      const day = wibDay(row.occurred_on || row.created_at);
      return day >= from && day <= to;
    })
    .reduce((n, row) => n + (Number(row.amount_rp) || 0), 0);
  const netCash = paidSales + cashIn - expenseTotal;
  const feeRate = Number(shop.pj_fee_rate_rp) || 0;
  const picRows = Object.values(
    sales.reduce((map, sale) => {
      const name = sale.pic_name || "Tanpa PJ";
      const grams = (sale.items || []).reduce((n, item) => n + (Number(item.grams) || 0), 0);
      const slot = map[name] || { name, grams: 0, total: 0 };
      slot.grams += grams;
      slot.total += Number(sale.total_rp) || 0;
      map[name] = slot;
      return map;
    }, {}),
  );
  const categories = shop.products
    .map((p) => ({
      name: p.name,
      total: sales.reduce(
        (a, t) =>
          a +
          t.items
            .filter((i) => i.product_id === p.id)
            .reduce((v, i) => v + i.line_total_rp, 0),
        0,
      ),
    }))
    .sort((a, b) => b.total - a.total);
  const suppliers = [
    ...new Set(incoming.map((b) => b.supplier_name || "Tanpa supplier")),
  ].map((name) => {
    const rows = incoming.filter(
      (b) => (b.supplier_name || "Tanpa supplier") === name,
    );
    return {
      name,
      count: rows.length,
      grams: rows.reduce((a, b) => a + b.initial_grams, 0),
      total: rows.reduce(
        (a, b) => a + lineTotal(b.initial_grams, b.cost_per_kg_rp),
        0,
      ),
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
              aria-label="Unduh Excel"
              onClick={() => {
                exportSalesXls(sales, role);
                showToast("File Excel siap diunduh.");
              }}
            >
              <FileSpreadsheet />
              <span className="mobile-hide">{"Excel"}</span>
            </button>
            <button
              className="button"
              type="button"
              aria-label="Cetak atau simpan PDF"
              onClick={() => {
                exportSalesPdf(sales, role);
                showToast("Laporan PDF dibuka. Pilih simpan atau cetak.");
              }}
            >
              <FileText />
              <span className="mobile-hide">{"PDF"}</span>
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
            <p>{"Pendapatan"}</p>
            <strong>{rp(s.total)}</strong>
          </div>
        </div>
        <div className="mini-stat">
          <div className="stat-icon">
            <TrendingUp />
          </div>
          <div>
            <p>{"Laba kotor"}</p>
            <strong className="positive">{rp(s.total - s.cost)}</strong>
          </div>
        </div>
        <div className="mini-stat">
          <div className="stat-icon">
            <PackagePlus />
          </div>
          <div>
            <p>{"Pembelian stok"}</p>
            <strong>{rp(purchases)}</strong>
          </div>
        </div>
      </div>
      <div className="report-grid">
        <section className="panel">
          <div className="panel-head">
            <div className="panel-title">
              <h2>{"Laba rugi sederhana"}</h2>
              <p>{"Biaya ikan memakai batch FIFO yang terjual."}</p>
            </div>
          </div>
          <div className="report-metrics">
            <div className="report-row">
              <span>{"Pendapatan penjualan"}</span>
              <strong>{rp(s.total)}</strong>
            </div>
            <div className="report-row">
              <span>{"Harga pokok ikan terjual"}</span>
              <strong>{rp(s.cost)}</strong>
            </div>
            <div className="report-row total">
              <span>{"Laba kotor"}</span>
              <strong>{rp(s.total - s.cost)}</strong>
            </div>
            <div className="report-note">
              {
                "Laba kotor belum mengurangi biaya operasional, pajak, dan susut ikan. Pembelian stok ditampilkan terpisah dan tidak dikurangkan dua kali dari laba."
              }
            </div>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">
            <div className="panel-title">
              <h2>{"Pendapatan per jenis"}</h2>
              <p>{"Kontribusi setiap ikan terhadap penjualan."}</p>
            </div>
          </div>
          <div className="category-bars">
            {categories.map((c, i) => (
              <div key={c.name} className="category-row">
                <div className="category-row-head">
                  <span>{c.name}</span>
                  <strong>{rp(c.total)}</strong>
                </div>
                <div className="stock-track">
                  <span
                    style={{
                      width: `${s.total ? (c.total / s.total) * 100 : 0}%`,
                      background: FISH_COLORS[i % FISH_COLORS.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="panel report-full">
          <div className="panel-head">
            <div className="panel-title">
              <h2>{"Pembelian dari supplier"}</h2>
              <p>{"Berdasarkan tanggal stok masuk pada periode pilihan."}</p>
            </div>
            <span className="pill">
              {incoming.length}
              {" batch"}
            </span>
          </div>
          <div
            className="table-wrap"
            style={{
              marginTop: 18,
            }}
          >
            {suppliers.length ? (
              <table>
                <thead>
                  <tr>
                    <th>{"Supplier"}</th>
                    <th>{"Batch"}</th>
                    <th>{"Berat masuk"}</th>
                    <th className="align-right">{"Biaya masuk"}</th>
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
              <EmptyState
                message="Belum ada stok masuk pada periode ini."
                icon={<Truck />}
              />
            )}
          </div>
        </section>
        <section className="panel report-full">
          <div className="panel-head">
            <div className="panel-title">
              <h2>Kas bersih</h2>
              <p>Dibayar + setoran uang − pengeluaran pada periode ini. Setoran gaji tidak masuk kas.</p>
            </div>
            <a className="text-button" href="/setoran">Setoran</a>
          </div>
          <div className="mini-stats">
            <div className="mini-stat"><div><p>Dibayar</p><strong>{rp(paidSales)}</strong></div></div>
            <div className="mini-stat"><div><p>Setoran uang</p><strong>{rp(cashIn)}</strong></div></div>
            <div className="mini-stat"><div><p>Pengeluaran</p><strong>{rp(expenseTotal)}</strong></div></div>
            <div className="mini-stat"><div><p>Kas bersih</p><strong>{rp(netCash)}</strong></div></div>
          </div>
        </section>
        <section className="panel report-full">
          <div className="panel-head">
            <div className="panel-title">
              <h2>Upah penanggung jawab</h2>
              <p>{rp(feeRate)} per kg pada periode ini.</p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>PJ</th><th>Berat</th><th>Omzet</th><th>Upah</th><th /></tr></thead>
              <tbody>
                {picRows.map((row) => {
                  const fee = Math.round((row.grams / 1000) * feeRate);
                  const key = from + "|" + to + "|" + row.name.toLowerCase();
                  const paid = shop.fee_marks?.[key]?.paid;
                  return (
                    <tr key={row.name}>
                      <td>{row.name}</td>
                      <td>{kg(row.grams)}</td>
                      <td>{rp(row.total)}</td>
                      <td>{rp(fee)}</td>
                      <td>
                        {paid ? "Sudah dibayar" : (
                          <button className="button small-btn" type="button" onClick={() => markFeePaid(key, fee)}>Tandai sudah dibayar</button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {picRows.length ? null : <p className="muted" style={{ padding: 16 }}>Tidak ada penjualan pada periode ini, jadi upah kosong.</p>}
          </div>
        </section>
      </div>
    </>
  );
}
export { ReportsPage };
