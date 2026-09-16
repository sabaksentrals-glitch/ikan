import { ArrowRight, Clock3, PackageMinus } from "lucide-react";
import type { ShopState } from "@/lib/ikanin/types";
import { expiresSoon, lowProducts, productOf, stockOf } from "@/lib/ikanin/engine";
import { dateText, kg, todayWIB } from "@/lib/ikanin/format";
import { useIkanin } from "@/lib/ikanin/store";
import { useNavigate } from "@tanstack/react-router";

export function AttentionList({ shop, limit = 99 }: { shop: ShopState; limit?: number }) {
  const openModal = useIkanin((s) => s.openModal);
  const navigate = useNavigate();
  const asOf = todayWIB();
  const lows = lowProducts(shop, asOf).map((p) => (
    <div className="alert-row" key={"low-" + p.id}>
      <div className="alert-icon">
        <PackageMinus />
      </div>
      <div>
        <strong>
          {p.name} · stok {stockOf(shop, p.id, asOf) ? "menipis" : "habis"}
        </strong>
        <p>
          Tersisa {kg(stockOf(shop, p.id, asOf))}. Batas minimum {kg(p.low_stock_grams)}.
        </p>
        <button className="text-button" type="button" onClick={() => openModal({ kind: "batch-form", productId: p.id })}>
          Tambah stok <ArrowRight />
        </button>
      </div>
    </div>
  ));
  const exps = expiresSoon(shop, asOf).map((b) => {
    const name = productOf(shop, b.product_id)?.name;
    const label =
      b.expires_on < asOf ? "kedaluwarsa" : b.expires_on === asOf ? "batas simpan hari ini" : "segera kedaluwarsa";
    return (
      <div className="alert-row" key={"exp-" + b.id}>
        <div className="alert-icon expiry">
          <Clock3 />
        </div>
        <div>
          <strong>
            {name} · {label}
          </strong>
          <p>
            {b.batch_code} · {kg(b.remaining_grams)} · {dateText(b.expires_on)}
          </p>
          <button className="text-button" type="button" onClick={() => navigate({ to: "/stok" })}>
            Periksa batch <ArrowRight />
          </button>
        </div>
      </div>
    );
  });
  const rows = [...lows, ...exps].slice(0, limit);
  if (!rows.length) return <div className="alert-empty">Stok cukup dan tidak ada batch mendekati batas simpan.</div>;
  return <>{rows}</>;
}
