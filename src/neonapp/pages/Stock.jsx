// @ts-nocheck
import * as React from "react";
import {
  useIkanin,
  productOf,
  stockOf,
  pondOf,
  dateText,
  lowProducts,
  todayWIB,
  groupedPonds,
  kg,
  dateShift,
  expiresSoon,
} from "../lib/store.js";
import {
  AlarmClock,
  PackageMinus,
  ArrowDownUp,
  Layers,
  Search,
  Plus,
  Waves,
} from "lucide-react";
import { PageHeading } from "../components/Heading.jsx";
import { EmptyState } from "../components/SalesTable.jsx";
import { FishThumb } from "../components/FishArt.jsx";
import { PondPanel, LossPanel, LogPanel } from "./Ops.jsx";
import { useSearchParams } from "react-router-dom";
function StockPage() {
  const shop = useIkanin((s) => s.shop);
  const query = useIkanin((s) => s.query);
  const filter = useIkanin((s) => s.filter);
  const setQuery = useIkanin((s) => s.setQuery);
  const setFilter = useIkanin((s) => s.setFilter);
  const openModal = useIkanin((s) => s.openModal);
  const editBatch = useIkanin((s) => s.editBatch);
  const deleteBatchRecord = useIkanin((s) => s.deleteBatchRecord);
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") || "batch";
  const [pin, setPin] = React.useState("");
  const [editing, setEditing] = React.useState(null);
  const [pondFilter, setPondFilter] = React.useState("all");
  const asOf = todayWIB();
  const soon = dateShift(asOf, 2);
  const groups = groupedPonds(shop);
  const mergePonds = useIkanin((s) => s.mergePonds);
  const duplicated = groups.some((group) => group.ids.length > 1);
  const batches = shop.batches
    .filter((b) => {
      const selected = groups.find((group) => group.key === pondFilter);
      const matchPond =
        pondFilter === "all" || (selected ? selected.ids.includes(b.pond_id || "pond-1") : (b.pond_id || "pond-1") === pondFilter);
      const matchFilter =
        filter === "all" ||
        (filter === "low" &&
          stockOf(shop, b.product_id) <=
            (productOf(shop, b.product_id)?.low_stock_grams ?? 0)) ||
        (filter === "expiry" && b.remaining_grams > 0 && b.expires_on <= soon);
      const name = productOf(shop, b.product_id)?.name ?? "";
      const matchQuery =
        `${b.batch_code} ${name} ${pondOf(shop, b.pond_id)?.name || ""}`
          .toLowerCase()
          .includes(query.toLowerCase());
      return matchPond && matchFilter && matchQuery;
    })
    .sort(
      (a, b) =>
        a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id),
    );
  return (
    <>
      <PageHeading
        title="Stok & batch"
        sub="Pantau stok masuk, supplier, dan batas simpan."
        actions={
          <>
            <button className="button" type="button" onClick={() => openModal({ kind: "pond-form" })}>
              <Plus />
              {" Kolam"}
            </button>
            <button className="button primary keep-mobile" type="button" onClick={() => openModal({ kind: "batch-form" })}>
              <Plus />
              {" Stok masuk"}
            </button>
          </>
        }
      />
      <div className="tabs" role="tablist" aria-label="Bagian stok">
        {[
          ["batch", "Batch"],
          ["pond", "Kolam"],
          ["loss", "Masalah"],
          ["log", "Riwayat stok"],
        ].map(([id, label]) => (
          <button key={id} className={"tab" + (tab === id ? " active" : "")} type="button" onClick={() => setParams({ tab: id })}>
            {label}
          </button>
        ))}
      </div>
      {tab === "pond" ? <PondPanel /> : null}
      {tab === "loss" ? <LossPanel /> : null}
      {tab === "log" ? <LogPanel /> : null}
      {tab === "batch" ? (
      <>
      <div className="mini-stats">
        <div className="mini-stat">
          <div className="stat-icon">
            <Layers />
          </div>
          <div>
            <p>{"Batch siap jual"}</p>
            <strong>
              {
                shop.batches.filter(
                  (b) => b.remaining_grams > 0 && b.expires_on >= asOf,
                ).length
              }
              {" batch"}
            </strong>
          </div>
        </div>
        <div className="mini-stat">
          <div className="stat-icon">
            <PackageMinus />
          </div>
          <div>
            <p>{"Jenis stok rendah"}</p>
            <strong>
              {lowProducts(shop).length}
              {" jenis"}
            </strong>
          </div>
        </div>
        <div className="mini-stat">
          <div className="stat-icon">
            <AlarmClock />
          </div>
          <div>
            <p>{"Perlu cek batas simpan"}</p>
            <strong>
              {expiresSoon(shop).length}
              {" batch"}
            </strong>
          </div>
        </div>
      </div>
      <div className="pond-grid">
        <button type="button" className={"pond-card" + (pondFilter === "all" ? " active" : "")} onClick={() => setPondFilter("all")}>
          <Waves /><div><strong>Semua kolam</strong><p>{kg(shop.batches.filter(b => b.remaining_grams > 0 && b.expires_on >= asOf).reduce((n,b) => n + b.remaining_grams,0))}</p></div>
        </button>
        {groups.map((group) => {
          const grams = shop.batches
            .filter(
              (b) =>
                group.ids.includes(b.pond_id || "pond-1") &&
                b.remaining_grams > 0 &&
                b.expires_on >= asOf,
            )
            .reduce((n, b) => n + b.remaining_grams, 0);
          return (
            <button
              key={group.key}
              type="button"
              className={
                "pond-card" + (pondFilter === group.key ? " active" : "")
              }
              onClick={() =>
                setPondFilter(pondFilter === group.key ? "all" : group.key)
              }
            >
              <Waves /><div><strong>{group.name}</strong><p>{kg(grams)}</p></div>
            </button>
          );
        })}
      </div>
      {duplicated ? (
        <p className="info-callout">
          Beberapa kolam punya nama yang sama. Kartu ini sudah menjumlahkan stoknya.{" "}
          <button className="button small-btn" type="button" onClick={() => {
            if (window.confirm("Gabungkan kolam bernama sama? Batch dipindah ke satu id. Id lain tidak dihapus, hanya dinonaktifkan.")) mergePonds();
          }}>Gabungkan kolam yang sama</button>
        </p>
      ) : null}
      <div className="info-callout stock-explanation">
        <ArrowDownUp />
        <div>
          {"Stok per kolam · Pengambilan stok mengikuti FIFO"}
        </div>
      </div>
      <div className="toolbar">
        <label className="search-box">
          <Search />
          <input
            id="search"
            placeholder="Cari ikan atau kode batch…"
            value={query}
            aria-label="Cari batch"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="tabs" role="group" aria-label="Filter batch">
          {[
            ["all", "Semua batch"],
            ["low", "Stok rendah"],
            ["expiry", "Batas simpan"],
          ].map(([v, l]) => (
            <button
              key={v}
              className={"tab" + (filter === v ? " active" : "")}
              type="button"
              aria-pressed={filter === v}
              onClick={() => setFilter(v)}
            >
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
                <th>{"Ikan / batch"}</th>
                <th>{"Kolam"}</th>
                <th>{"Sisa stok"}</th>
                <th>{"Tanggal masuk"}</th>
                <th>{"Batas simpan"}</th>
                <th>{"Status"}</th>
                <th>{"Supplier"}</th>
                <th>{"Aksi"}</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((b) => {
                const expired = b.expires_on < asOf;
                const soonFlag = b.expires_on <= soon;
                const pill = !b.remaining_grams
                  ? ""
                  : expired
                    ? "bad"
                    : soonFlag
                      ? "warn"
                      : "good";
                const label = !b.remaining_grams
                  ? "Habis"
                  : expired
                    ? "Kedaluwarsa"
                    : soonFlag
                      ? "Periksa segera"
                      : "Siap jual";
                return (
                  <tr key={b.id}>
                    <td className="batch-fish" data-label="Ikan / batch">
                      <FishThumb product={productOf(shop, b.product_id)} />
                      <div><strong>{productOf(shop, b.product_id)?.name}</strong>
                      <div className="batch-detail">{b.batch_code}</div></div>
                    </td>
                    <td data-label="Kolam">{pondOf(shop, b.pond_id)?.name || "Kolam 1"}</td>
                    <td data-label="Sisa stok">
                      <strong>{kg(b.remaining_grams)}</strong>
                      <div className="batch-detail">
                        {"dari "}
                        {kg(b.initial_grams)}
                      </div>
                      <div className="batch-progress">
                        <div className="stock-track">
                          <span
                            style={{
                              width: `${(b.remaining_grams / b.initial_grams) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td data-label="Tanggal masuk">{dateText(b.received_on)}</td>
                    <td data-label="Batas simpan">{dateText(b.expires_on)}</td>
                    <td data-label="Status">
                      <span className={"pill " + pill}>{label}</span>
                    </td>
                    <td data-label="Supplier">{b.supplier_name || "—"}</td>
                    <td data-label="Aksi">
                      <button className="button small-btn" type="button" onClick={() => setEditing(b)}>Ubah</button>{" "}
                      <button className="button small-btn danger" type="button" onClick={() => deleteBatchRecord(b.id, pin)}>Hapus</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <EmptyState
            message="Tidak ada batch pada filter ini."
            icon={<Layers />}
          />
        )}
      </section>
      <div className="field" style={{ marginTop: 12 }}>
        <label>PIN untuk hapus batch</label>
        <input value={pin} onChange={(e) => setPin(e.target.value)} inputMode="numeric" placeholder="PIN" />
      </div>
      {editing ? (
        <form className="panel user-form" style={{ padding: 16, marginTop: 12 }} onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          editBatch({
            id: editing.id,
            product_id: data.get("product_id"),
            pond_id: data.get("pond_id"),
            initial_grams: Math.round(Number(data.get("kg")) * 1000),
            cost_per_kg_rp: Number(data.get("cost") || 0),
            supplier_name: data.get("supplier") || "",
            received_on: data.get("received_on"),
            expires_on: data.get("expires_on"),
            batch_code: editing.batch_code,
            pic_name: data.get("pic_name") || "",
          });
          setEditing(null);
        }}>
          <h2>Ubah batch {editing.batch_code}</h2>
          <div className="field-grid">
            <div className="field"><label>Ikan</label><select name="product_id" defaultValue={editing.product_id}>{shop.products.filter((p) => p.active).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
            <div className="field"><label>Kolam</label><select name="pond_id" defaultValue={editing.pond_id}>{!groups.some((g) => g.canonicalId === editing.pond_id) ? <option value={editing.pond_id}>{pondOf(shop, editing.pond_id)?.name}</option> : null}{groups.map((p) => <option key={p.canonicalId} value={p.canonicalId}>{p.name}</option>)}</select></div>
            <div className="field"><label>Berat masuk (kg)</label><input name="kg" type="number" step="0.001" min="0.001" defaultValue={editing.initial_grams / 1000} required /></div>
            <div className="field"><label>Biaya/kg</label><input name="cost" type="number" min="0" defaultValue={editing.cost_per_kg_rp || 0} /></div>
            <div className="field"><label>Supplier</label><input name="supplier" defaultValue={editing.supplier_name || ""} /></div>
            <div className="field"><label>Masuk</label><input name="received_on" type="date" defaultValue={editing.received_on} required /></div>
            <div className="field"><label>Batas simpan</label><input name="expires_on" type="date" defaultValue={editing.expires_on} required /></div>
            <div className="field"><label>PJ</label><select name="pic_name" defaultValue={editing.created_by || ""}>{(shop.officers || []).filter((o) => o.active !== false).map((o) => <option key={o.id}>{o.name}</option>)}</select></div>
          </div>
          <button className="button primary" type="submit">Simpan batch</button>{" "}
          <button className="button" type="button" onClick={() => setEditing(null)}>Batal</button>
        </form>
      ) : null}
      </>
      ) : null}
    </>
  );
}
export { StockPage };
