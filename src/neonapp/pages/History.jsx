// @ts-nocheck
import * as React from "react";
import { useIkanin, todayWIB, rp, kg } from "../lib/store.js";
import { FileText, FileSpreadsheet, ReceiptText, Search } from "lucide-react";
import { PageHeading } from "../components/Heading.jsx";
import { SalesTable, EmptyState } from "../components/SalesTable.jsx";
import { exportSalesPdf, exportSalesXls } from "../lib/download.js";
function HistoryPage() {
  const shop = useIkanin((s) => s.shop);
  const shopReady = useIkanin((s) => s.shopReady);
  const query = useIkanin((s) => s.query);
  const historyDate = useIkanin((s) => s.historyDate);
  const role = useIkanin((s) => s.role);
  const setQuery = useIkanin((s) => s.setQuery);
  const setHistoryDate = useIkanin((s) => s.setHistoryDate);
  const showToast = useIkanin((s) => s.showToast);
  const list = shop.sales.filter(
    (s) =>
      (!historyDate || s.occurred_at.startsWith(historyDate)) &&
      `${s.receipt_no} ${s.customer_label} ${s.items.map((i) => i.product_name).join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const nota = list.length;
  const omzet = list.reduce((n, sale) => n + (Number(sale.total_rp) || 0), 0);
  const dibayar = list.reduce((n, sale) => {
    const total = Math.max(0, Number(sale.total_rp) || 0);
    const paid = Math.max(0, Number(sale.paid_rp) || 0);
    const lunas = sale.payment_method === "hutang" && sale.debt_cleared_at;
    return n + (lunas ? total : Math.min(paid, total));
  }, 0);
  const grams = list.reduce(
    (n, sale) => n + (sale.items || []).reduce((g, item) => g + (Number(item.grams) || 0), 0),
    0,
  );
  const hutang = list.reduce(
    (n, sale) =>
      n + (sale.payment_method === "hutang" && !sale.debt_cleared_at ? Number(sale.total_rp) || 0 : 0),
    0,
  );
  return (
    <>
      <PageHeading
        title="Riwayat transaksi"
        sub="Cek struk, foto bukti, lalu ubah atau hapus jika perlu."
        actions={
          <>
            <button
              className="button"
              type="button"
              aria-label="Unduh Excel"
              onClick={() => {
                exportSalesXls(list, role);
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
                exportSalesPdf(list, role);
                showToast("Laporan PDF dibuka. Pilih simpan atau cetak.");
              }}
            >
              <FileText />
              <span className="mobile-hide">{"PDF"}</span>
            </button>
          </>
        }
      />
      <div className="toolbar history-toolbar">
        <label className="search-box">
          <Search />
          <input
            id="search"
            placeholder="Cari struk, pelanggan, atau ikan…"
            value={query}
            aria-label="Cari transaksi"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label className="date-field history-date-field">
          <span>{"Tanggal"}</span>
          <input
            id="history-date"
            className="history-date"
            type="date"
            aria-label="Tanggal transaksi"
            max={todayWIB()}
            value={historyDate}
            onChange={(e) => setHistoryDate(e.target.value)}
          />
        </label>
        <button
          className="button small-btn subtle"
          type="button"
          onClick={() => setHistoryDate("")}
        >
          {"Semua tanggal"}
        </button>
        <span className="result-count">
          {list.length}
          {" transaksi"}
        </span>
      </div>
      <section className="history-summary" aria-label="Ringkasan filter aktif" aria-busy={shopReady ? "false" : "true"}>
        {shopReady ? (
          <>
        <div>
          <span>Jumlah nota</span>
          <strong>{nota}</strong>
        </div>
        <div>
          <span>Total omzet</span>
          <strong>{rp(omzet)}</strong>
        </div>
        <div>
          <span>Total dibayar</span>
          <strong>{rp(dibayar)}</strong>
        </div>
        <div>
          <span>Total kg</span>
          <strong>{kg(grams)}</strong>
        </div>
        <div className="debt">
          <span>Sisa hutang belum lunas</span>
          <strong>{rp(hutang)}</strong>
        </div>
          </>
        ) : (
          <div>
            <span>Ringkasan</span>
            <strong>Memuat…</strong>
          </div>
        )}
      </section>
      <section className="panel table-wrap">
        {list.length ? (
          <SalesTable sales={list} />
        ) : (
          <EmptyState
            message="Tidak ada transaksi yang cocok."
            icon={<ReceiptText />}
          />
        )}
      </section>
    </>
  );
}
export { HistoryPage };
