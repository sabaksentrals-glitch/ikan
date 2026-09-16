import { createFileRoute } from "@tanstack/react-router";
import { PlugZap, Plus, Search, Weight } from "lucide-react";
import { ProductImage } from "@/components/ikanin/fish-art";
import { PageHeading } from "@/components/ikanin/heading";
import { CartPanel } from "@/components/ikanin/modal-host";
import { EmptyState } from "@/components/ikanin/sales-table";
import { kg, rp } from "@/lib/ikanin/format";
import { cartGrams, stockOf } from "@/lib/ikanin/engine";
import { useIkanin } from "@/lib/ikanin/store";

export const Route = createFileRoute("/_app/penjualan")({
  component: SalesPage,
});

function SalesPage() {
  const shop = useIkanin((s) => s.shop);
  const query = useIkanin((s) => s.query);
  const cart = useIkanin((s) => s.cart);
  const setQuery = useIkanin((s) => s.setQuery);
  const openModal = useIkanin((s) => s.openModal);
  const items = shop.products.filter(
    (p) => p.active && `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <PageHeading
        title="Penjualan"
        sub="Pilih ikan, timbang, lalu selesaikan pembayaran."
        eyebrow="SIAP MELAYANI"
        actions={<span className="pill blue">Kasir · Demo</span>}
      />
      <div className="cashier-grid">
        <div>
          <div className="scale-status">
            <Weight />
            Input berat manual
            <button className="button small-btn" type="button" onClick={() => openModal({ kind: "scale" })}>
              <PlugZap /> Timbangan
            </button>
          </div>
          <div className="toolbar">
            <label className="search-box">
              <Search />
              <input
                id="search"
                placeholder="Cari ikan untuk dijual…"
                value={query}
                aria-label="Cari ikan"
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
          <div className="cashier-products">
            {items.length ? (
              items.map((p) => {
                const left = stockOf(shop, p.id) - cartGrams(cart, p.id);
                return (
                  <button
                    key={p.id}
                    className="sale-product"
                    type="button"
                    disabled={left <= 0}
                    onClick={() => openModal({ kind: "add-cart", productId: p.id })}
                  >
                    <ProductImage product={p} />
                    <div className="product-content">
                      <h3>{p.name}</h3>
                      <div className="product-price">
                        {rp(p.price_per_kg_rp)} <small>/ kg</small>
                      </div>
                      <div className="stock-line">
                        <span className="muted">{kg(Math.max(0, left))}</span>
                        <span className="add-circle">
                          <Plus />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })
            ) : (
              <EmptyState message="Ikan tidak ditemukan." icon={<Search />} />
            )}
          </div>
        </div>
        <CartPanel />
      </div>
    </>
  );
}
