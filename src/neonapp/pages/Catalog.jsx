// @ts-nocheck
import * as React from "react";
import { useIkanin, stockOf, rp, kg, priceTiersOf } from "../lib/store.js";
import { Ban, Pencil, Info, Search, Play, Plus, Box } from "lucide-react";
import { ProductImage } from "../components/FishArt.jsx";
import { PageHeading } from "../components/Heading.jsx";
import { EmptyState } from "../components/SalesTable.jsx";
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
      (filter === "low" &&
        p.active &&
        stockOf(shop, p.id) <= p.low_stock_grams);
    const matchQuery = `${p.name} ${p.category}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchFilter && matchQuery;
  });
  return (
    <>
      <PageHeading
        title="Katalog ikan"
        sub="Atur jenis, harga, dan ketersediaan ikan."
        actions={
          <button
            className="button primary keep-mobile"
            type="button"
            onClick={() =>
              openModal({
                kind: "product-form",
              })
            }
          >
            <Plus />
            <span>{"Jenis baru"}</span>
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
          {[
            ["all", "Semua"],
            ["active", "Aktif"],
            ["inactive", "Nonaktif"],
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
        <span className="result-count">
          {list.length}
          {" jenis ikan"}
        </span>
      </div>
      <div className="catalog-grid" id="products-list">
        {list.length ? (
          list.map((p) => {
            const g = stockOf(shop, p.id);
            const low = g <= p.low_stock_grams;
            return (
              <article
                key={p.id}
                className={"product-card" + (p.active ? "" : " inactive")}
              >
                <ProductImage product={p} />
                <div className="product-content">
                  <div className="product-top">
                    <div>
                      <h3>{p.name}</h3>
                      <p>{p.category}</p>
                      <span className={"catalog-status pill " + (p.active ? "good" : "")}>{p.active ? "● Aktif" : "Nonaktif"}</span>
                    </div>
                    <button
                      className="button icon-only small-btn subtle"
                      type="button"
                      aria-label={"Detail " + p.name}
                      onClick={() =>
                        openModal({
                          kind: "product-detail",
                          productId: p.id,
                        })
                      }
                    >
                      <Info />
                    </button>
                  </div>
                  <div className="product-price">
                    {rp(p.price_per_kg_rp)} <small>{"/ kg"}</small>
                  </div>
                  <div className="tier-list">
                    {priceTiersOf(p, shop).map((tier) => (
                      <span key={tier.min}>{tier.min} kg {rp(tier.price)}</span>
                    ))}
                  </div>
                  <div className="stock-line">
                    <span className="muted">{"Stok siap jual"}</span>
                    <strong className={low ? "negative" : ""}><Box />{kg(g)}</strong>
                  </div>
                  <div className={"stock-track" + (low ? " low" : "")}>
                    <span
                      style={{
                        width: `${Math.min(100, (g / Math.max(p.low_stock_grams * 5, 1e4)) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="product-actions">
                  <button
                    className="button small-btn"
                    type="button"
                    onClick={() =>
                      openModal({
                        kind: "product-form",
                        productId: p.id,
                      })
                    }
                  >
                    <Pencil />
                    {" Edit"}
                  </button>
                  <button
                    className="button small-btn subtle"
                    type="button"
                    onClick={() =>
                      openModal({
                        kind: "toggle-product",
                        productId: p.id,
                      })
                    }
                  >
                    {p.active ? <Ban /> : <Play />}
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
      <button
        className="mobile-stok-cta button primary"
        type="button"
        onClick={() =>
          openModal({
            kind: "product-form",
          })
        }
      >
        <Plus />
        {" Tambah jenis ikan"}
      </button>
    </>
  );
}
export { CatalogPage };
