import { createFileRoute } from "@tanstack/react-router";
import { Download, ReceiptText, Search } from "lucide-react";
import { PageHeading } from "@/components/ikanin/heading";
import { EmptyState, SalesTable } from "@/components/ikanin/sales-table";
import { todayWIB } from "@/lib/ikanin/format";
import { exportSalesCsv } from "@/lib/ikanin/download";
import { useIkanin } from "@/lib/ikanin/store";

export const Route = createFileRoute("/_app/riwayat")({
  component: HistoryPage,
});

function HistoryPage() {
  const shop = useIkanin((s) => s.shop);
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

  return (
    <>
      <PageHeading
        title="Riwayat transaksi"
        sub="Temukan penjualan sebelumnya dan cetak ulang struk."
        actions={
          <button
            className="button"
            type="button"
            onClick={() => {
              exportSalesCsv(list, role);
              showToast("Laporan CSV berhasil disiapkan.");
            }}
          >
            <Download />
            <span className="mobile-hide">Ekspor</span>
          </button>
        }
      />
      <div className="toolbar">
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
        <input
          id="history-date"
          className="history-date"
          type="date"
          aria-label="Tanggal transaksi"
          max={todayWIB()}
          value={historyDate}
          onChange={(e) => setHistoryDate(e.target.value)}
        />
        <button className="button small-btn subtle" type="button" onClick={() => setHistoryDate("")}>
          Semua tanggal
        </button>
        <span className="result-count">{list.length} transaksi</span>
      </div>
      <section className="panel table-wrap">
        {list.length ? <SalesTable sales={list} /> : <EmptyState message="Tidak ada transaksi yang cocok." icon={<ReceiptText />} />}
      </section>
    </>
  );
}
