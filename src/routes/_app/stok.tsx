import { createFileRoute } from "@tanstack/react-router";
import { AlarmClock, ArrowDownUp, Layers3, PackageMinus, Plus, Search } from "lucide-react";
import { PageHeading } from "@/components/ikanin/heading";
import { EmptyState } from "@/components/ikanin/sales-table";
import { dateShift, dateText, kg, todayWIB } from "@/lib/ikanin/format";
import { expiresSoon, lowProducts, productOf, stockOf } from "@/lib/ikanin/engine";
import { useIkanin } from "@/lib/ikanin/store";

export const Route = createFileRoute("/_app/stok")({
  component: StockPage,
});

function StockPage() {
  const shop = useIkanin((s) => s.shop);
  const query = useIkanin((s) => s.query);
  const filter = useIkanin((s) => s.filter);
  const setQuery = useIkanin((s) => s.setQuery);
  const setFilter = useIkanin((s) => s.setFilter);
  const openModal = useIkanin((s) => s.openModal);
  const asOf = todayWIB();
  const soon = dateShift(asOf, 2);

  const batches = shop.batches
    .filter((b) => {
      const matchFilter =
        filter === "all" ||
        (filter === "low" && stockOf(shop, b.product_id) <= (productOf(shop, b.product_id)?.low_stock_grams ?? 0)) ||
        (filter === "expiry" && b.remaining_grams > 0 && b.expires_on <= soon);
      const name = productOf(shop, b.product_id)?.name ?? "";
      const matchQuery = `${b.batch_code} ${name}`.toLowerCase().includes(query.toLowerCase());
      return matchFilter && matchQuery;
    })
    .sort((a, b) => a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id));

  return (
    <>
      <PageHeading
        title="Stok & batch"
        sub="Pantau stok masuk, supplier, dan batas simpan."
        actions={
          <button className="button primary" type="button" onClick={() => openModal({ kind: "batch-form" })}>
            <Plus /> Stok masuk
          </button>
        }
      />
      <div className="mini-stats">
        <div className="mini-stat">
          <div className="stat-icon">
            <Layers3 />
          </div>
          <div>
            <p>Batch siap jual</p>
            <strong>{shop.batches.filter((b) => b.remaining_grams > 0 && b.expires_on >= asOf).length} batch</strong>
          </div>
        </div>
        <div className="mini-stat">
          <div className="stat-icon">
            <PackageMinus />
          </div>
          <div>
            <p>Jenis stok rendah</p>
            <strong>{lowProducts(shop).length} jenis</strong>
          </div>
        </div>
        <div className="mini-stat">
          <div className="stat-icon">
            <AlarmClock />
          </div>
          <div>
            <p>Perlu cek batas simpan</p>
            <strong>{expiresSoon(shop).length} batch</strong>
          </div>
        </div>
      </div>
      <div className="info-callout">
        <ArrowDownUp />
        <div>
          <strong>Ikan masuk lebih dulu, dijual lebih dulu.</strong> FIFO memilih batch berdasarkan tanggal masuk. Batch yang sudah kedaluwarsa tidak dapat dijual; tanggal simpan ditentukan toko sesuai kondisi penyimpanan.
        </div>
      </div>
      <div className="toolbar">
        <label className="search-box">
          <Search />
          <input id="search" placeholder="Cari ikan atau kode batch…" value={query} aria-label="Cari batch" onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div className="tabs" role="group" aria-label="Filter batch">
          {(
            [
              ["all", "Semua batch"],
              ["low", "Stok rendah"],
              ["expiry", "Batas simpan"],
            ] as const
          ).map(([v, l]) => (
            <button key={v} className={"tab" + (filter === v ? " active" : "")} type="button" aria-pressed={filter === v} onClick={() => setFilter(v)}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <section className="panel table-wrap batch-table">
        {batches.length ? (
          <table>
            <thead>
              <tr>
                <th>Ikan / batch</th>
                <th>Sisa stok</th>
                <th>Tanggal masuk</th>
                <th>Batas simpan</th>
                <th>Status</th>
                <th>Supplier</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((b) => {
                const expired = b.expires_on < asOf;
                const soonFlag = b.expires_on <= soon;
                const pill = !b.remaining_grams ? "" : expired ? "bad" : soonFlag ? "warn" : "good";
                const label = !b.remaining_grams ? "Habis" : expired ? "Kedaluwarsa" : soonFlag ? "Periksa segera" : "Siap jual";
                return (
                  <tr key={b.id}>
                    <td>
                      <strong>{productOf(shop, b.product_id)?.name}</strong>
                      <div className="batch-detail">{b.batch_code}</div>
                    </td>
                    <td>
                      <strong>{kg(b.remaining_grams)}</strong>
                      <div className="batch-detail">dari {kg(b.initial_grams)}</div>
                      <div className="batch-progress">
                        <div className="stock-track">
                          <span style={{ width: `${(b.remaining_grams / b.initial_grams) * 100}%` }} />
                        </div>
                      </div>
                    </td>
                    <td>{dateText(b.received_on)}</td>
                    <td>{dateText(b.expires_on)}</td>
                    <td>
                      <span className={"pill " + pill}>{label}</span>
                    </td>
                    <td>{b.supplier_name || "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <EmptyState message="Tidak ada batch pada filter ini." icon={<Layers3 />} />
        )}
      </section>
    </>
  );
}
