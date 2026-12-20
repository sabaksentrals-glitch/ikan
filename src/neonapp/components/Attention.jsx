// @ts-nocheck
import * as React from "react";
import { useNavigate } from "./../lib/router.jsx";
import {
  useIkanin,
  productOf,
  stockOf,
  dateText,
  lowProducts,
  todayWIB,
  kg,
  expiresSoon,
  dateShift,
} from "../lib/store.js";
import { Clock3, Box, TriangleAlert, ArrowRight } from "lucide-react";
function AttentionList({ shop, limit = 99 }) {
  const openModal = useIkanin((s) => s.openModal);
  const navigate = useNavigate();
  const asOf = todayWIB();
  const weekFrom = dateShift(asOf, -6);
  const weekLosses = (shop.losses || []).filter((loss) => loss.occurred_on >= weekFrom);
  const lossRow = weekLosses.length ? (
    <div key="losses" className="alert-row">
      <div className="alert-icon expiry"><TriangleAlert /></div>
      <div>
        <strong>{weekLosses.length} ikan bermasalah minggu ini</strong>
        <p>{kg(weekLosses.reduce((sum, loss) => sum + Number(loss.grams || 0), 0))}</p>
        <button className="text-button" type="button" onClick={() => navigate({ to: "/stok?tab=loss" })}>
          {"Lihat "}
          <ArrowRight />
        </button>
      </div>
    </div>
  ) : null;
  const lows = lowProducts(shop, asOf).map((p) => (
    <div key={"low-" + p.id} className="alert-row">
      <div className="alert-icon">
        <Box />
      </div>
      <div>
        <strong>
          {p.name}
          {" · stok "}
          {stockOf(shop, p.id, asOf) ? "menipis" : "habis"}
        </strong>
        <p>
          {"Sisa "}
          {kg(stockOf(shop, p.id, asOf))}
          {". Minimum "}
          {kg(p.low_stock_grams)}
          {"."}
        </p>
        <button
          className="text-button"
          type="button"
          onClick={() =>
            openModal({
              kind: "batch-form",
              productId: p.id,
            })
          }
        >
          {"Tambah stok "}
          <ArrowRight />
        </button>
      </div>
    </div>
  ));
  const exps = expiresSoon(shop, asOf).map((b) => {
    const name = productOf(shop, b.product_id)?.name;
    const label =
      b.expires_on < asOf
        ? "kedaluwarsa"
        : b.expires_on === asOf
          ? "batas simpan hari ini"
          : "segera kedaluwarsa";
    return (
      <div key={"exp-" + b.id} className="alert-row">
        <div className="alert-icon expiry">
          {b.expires_on < asOf ? <Clock3 /> : <TriangleAlert />}
        </div>
        <div>
          <strong>
            {name}
            {" · "}
            {label}
          </strong>
          <p>
            {b.batch_code}
            {" · "}
            {kg(b.remaining_grams)}
            <span className="expiry-date">{" · "}{dateText(b.expires_on)}</span>
          </p>
          <button
            className="text-button"
            type="button"
            onClick={() =>
              navigate({
                to: "/stok",
              })
            }
          >
            {"Periksa batch "}
            <ArrowRight />
          </button>
        </div>
      </div>
    );
  });
  const rows = [lossRow, ...lows, ...exps].filter(Boolean).slice(0, limit);
  if (!rows.length)
    return (
      <div className="alert-empty">
        {"Stok cukup dan tidak ada batch mendekati batas simpan."}
      </div>
    );
  return <>{rows}</>;
}
export { AttentionList };
