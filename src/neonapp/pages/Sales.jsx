// @ts-nocheck
import * as React from "react";
import { useIkanin, stockOf, rp, kg, cartGrams, priceTiersOf } from "../lib/store.js";
import { PlugZap, Weight, Search, Plus } from "lucide-react";
import { ProductImage } from "../components/FishArt.jsx";
import { PageHeading } from "../components/Heading.jsx";
import { EmptyState } from "../components/SalesTable.jsx";
import { CartPanel } from "../components/ModalHost.jsx";
function SalesPage() {
  const shop = useIkanin((s) => s.shop);
  const query = useIkanin((s) => s.query);
  const cart = useIkanin((s) => s.cart);
  const setQuery = useIkanin((s) => s.setQuery);
  const openModal = useIkanin((s) => s.openModal);
  const savedUntil = useIkanin((s) => s.checkoutSavedUntil);
  const [, setTick] = React.useState(0);
  const showSaved = savedUntil > Date.now();
  React.useEffect(() => {
    if (!showSaved) return;
    const timer = setTimeout(() => setTick((n) => n + 1), Math.max(0, savedUntil - Date.now()));
    return () => clearTimeout(timer);
  }, [showSaved, savedUntil]);
  const items = shop.products.filter(
    (p) =>
      p.active &&
      `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()),
  );
  const kasirOn = shop.kasir_open !== false;
  return (
    <>
      <PageHeading
        title="Penjualan"
        sub={kasirOn ? "Pilih ikan, timbang, lalu selesaikan pembayaran." : "Kasir dimatikan. Penjualan tidak bisa dicatat."}
        eyebrow="SIAP MELAYANI"
        actions={<span className={"pill " + (kasirOn ? "blue" : "bad")}>{kasirOn ? "Kasir hidup" : "Kasir mati"}</span>}
      />
      {showSaved ? <p className="form-success" role="status">Transaksi telah tersimpan.</p> : null}
      {kasirOn ? null : (
        <p className="info-callout warn">Kasir dimatikan oleh admin. Minta admin menghidupkan kasir sebelum berjualan.</p>
      )}
      <div className="cashier-grid">
        <div>
          <div className="scale-status">
            <Weight />
            {"Input berat manual"}
            <button
              className="button small-btn"
              type="button"
              onClick={() =>
                openModal({
                  kind: "scale",
                })
              }
            >
              <PlugZap />
              {" Timbangan"}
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
                    onClick={() =>
                      openModal({
                        kind: "add-cart",
                        productId: p.id,
                      })
                    }
                  >
                    <ProductImage product={p} />
                    <div className="product-content">
                      <h3>{p.name}</h3>
                      <div className="product-price">
                        {rp(p.price_per_kg_rp)} <small>{"/ kg"}</small>
                      </div>
                      <div className="tier-list">
                        {priceTiersOf(p, shop).map((tier) => (
                          <span key={tier.min}>{tier.min} kg {rp(tier.price)}</span>
                        ))}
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
export { SalesPage };
