import { createFileRoute } from "@tanstack/react-router";
import { Info, Pause, Pencil, Play, Plus, Search } from "lucide-react";
import { ProductImage } from "@/components/ikanin/fish-art";
import { PageHeading } from "@/components/ikanin/heading";
import { EmptyState } from "@/components/ikanin/sales-table";
import { kg, rp } from "@/lib/ikanin/format";
import { stockOf } from "@/lib/ikanin/engine";
import { useIkanin } from "@/lib/ikanin/store";

export const Route = createFileRoute("/_app/katalog")({
  component: CatalogPage,
});

function CatalogPage() {
  const shop = useIkanin((s) => s.shop);
  const query = useIkanin((s) => s.query);
  const filter = useIkanin((s) => s.filter);
  const setQuery = useIkanin((s) => s.setQuery);
  const setFilter = useIkanin((s) => s.setFilter);
  const openModal = useIkanin((s) => s.openModal);

  const list = shop.products.filter((p) => {
    const matchFilter =
      filter === "all" ||
      (filter === "active" && p.active) ||
      (filter === "inactive" && !p.active) ||
      (filter === "low" && p.active && stockOf(shop, p.id) <= p.low_stock_grams);
    const matchQuery = `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase());
    return matchFilter && matchQuery;
  });

  return (
    <>
      <PageHeading
        title="Katalog ikan"
        sub="Atur jenis, harga, dan ketersediaan ikan."
        actions={
          <button className="button primary" type="button" onClick={() => openModal({ kind: "product-form" })}>
            <Plus />
            <span>Jenis baru</span>
          </button>
        }
      />
      <div className="toolbar">
        <label className="search-box">
          <Search />
          <input
            id="search"
            placeholder="Cari nama atau kategori…"
            value={query}
            aria-label="Cari ikan"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="tabs" role="group" aria-label="Filter katalog">
          {(
            [
              ["all", "Semua"],
              ["active", "Aktif"],
              ["inactive", "Nonaktif"],
            ] as const
          ).map(([v, l]) => (
            <button key={v} className={"tab" + (filter === v ? " active" : "")} type="button" aria-pressed={filter === v} onClick={() => setFilter(v)}>
              {l}
            </button>
          ))}
        </div>
        <span className="result-count">{list.length} jenis ikan</span>
      </div>
      <div className="catalog-grid" id="products-list">
        {list.length ? (
          list.map((p) => {
            const g = stockOf(shop, p.id);
            const low = g <= p.low_stock_grams;
            return (
              <article className={"product-card" + (p.active ? "" : " inactive")} key={p.id}>
                <ProductImage product={p} />
                <div className="product-content">
                  <div className="product-top">
                    <div>
                      <h3>{p.name}</h3>
                      <p>{p.category}</p>
                    </div>
                    <button className="button icon-only small-btn subtle" type="button" aria-label={"Detail " + p.name} onClick={() => openModal({ kind: "product-detail", productId: p.id })}>
                      <Info />
                    </button>
                  </div>
                  <div className="product-price">
                    {rp(p.price_per_kg_rp)} <small>/ kg</small>
                  </div>
                  <div className="stock-line">
                    <span className="muted">Stok siap jual</span>
                    <strong className={low ? "negative" : ""}>{kg(g)}</strong>
                  </div>
                  <div className={"stock-track" + (low ? " low" : "")}>
                    <span style={{ width: `${Math.min(100, (g / Math.max(p.low_stock_grams * 5, 10000)) * 100)}%` }} />
                  </div>
                </div>
                <div className="product-actions">
                  <button className="button small-btn" type="button" onClick={() => openModal({ kind: "product-form", productId: p.id })}>
                    <Pencil /> Edit
                  </button>
                  <button className="button small-btn subtle" type="button" onClick={() => openModal({ kind: "toggle-product", productId: p.id })}>
                    {p.active ? <Pause /> : <Play />}
                    {p.active ? "Nonaktifkan" : "Aktifkan"}
                  </button>
                </div>
              </article>
            );
          })
        ) : (
          <EmptyState message="Tidak ada ikan yang cocok." icon={<Search />} />
        )}
      </div>
    </>
  );
}
