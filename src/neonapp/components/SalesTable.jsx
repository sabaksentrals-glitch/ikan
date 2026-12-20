// @ts-nocheck
import * as React from "react";
import {
  useIkanin,
  rp,
  dateText,
  fmtTime,
  kg,
  paymentLabel,
  payStatus,
} from "../lib/store.js";
import { Images, Pencil, Trash2, Printer } from "lucide-react";
function SalesTable({ sales, recent = false }) {
  const openModal = useIkanin((s) => s.openModal);
  if (recent)
    return (
      <table>
        <thead>
          <tr>
            <th>{"#"}</th>
            <th>{"Pelanggan"}</th>
            <th>{"Pesanan"}</th>
            <th className="align-right">{"Total"}</th>
            <th>{"Status"}</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id}>
              <td>
                <button
                  className="row-button transaction-id"
                  type="button"
                  onClick={() =>
                    openModal({
                      kind: "receipt",
                      saleId: s.id,
                    })
                  }
                >
                  {s.receipt_no.replace(/^IKN-/, "PIS-")}
                </button>
                <span className="mobile-sub">
                  {s.customer_label || "Pelanggan umum"}
                  {" · "}
                  {fmtTime(s.occurred_at)}
                </span>
              </td>
              <td>{s.customer_label || "Pelanggan umum"}</td>
              <td>
                {s.items.map((i) => i.product_name).join(", ")}
                <span className="subline">
                  {kg(s.items.reduce((t, i) => t + i.grams, 0))}
                </span>
              </td>
              <td className="align-right money">
                <strong>{rp(s.total_rp)}</strong>
              </td>
              <td>
                <span className={"pill " + (payStatus(s) === "Hutang" ? "warn" : "paid")}>{payStatus(s)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  return (
    <table className="history-table">
      <thead>
        <tr>
          <th>{"Transaksi"}</th>
          <th>{"Waktu"}</th>
          <th>{"Pesanan"}</th>
          <th className="align-right">{"Total"}</th>
          <th>{"Pembayaran"}</th>
          <th>{"PJ"}</th>
          <th>{"Aksi"}</th>
        </tr>
      </thead>
      <tbody>
        {sales.map((s) => (
          <tr key={s.id}>
            <td>
              <button
                className="row-button transaction-id"
                type="button"
                onClick={() =>
                  openModal({
                    kind: "receipt",
                    saleId: s.id,
                  })
                }
              >
                {s.receipt_no.replace(/^IKN-/, "PIS-")}
              </button>
              <span className="subline">
                {s.customer_label || "Pelanggan umum"}
              </span>
              <span className="mobile-sub">
                {fmtTime(s.occurred_at)}
                {" · "}
                {dateText(s.occurred_at, {
                  day: "numeric",
                  month: "short",
                })}
                <br />
                {s.items.map((i) => i.product_name).join(", ")}
                {" · "}
                {kg(s.items.reduce((t, i) => t + i.grams, 0))}
                <br />
                {paymentLabel(s.payment_method)}
                {" · "}
                {payStatus(s)}
                {s.pic_name ? " · PJ " + s.pic_name : ""}
                {s.scale_note ? " · " + s.scale_note : ""}
              </span>
            </td>
            <td>
              {fmtTime(s.occurred_at)}
              <span className="subline">
                {dateText(s.occurred_at, {
                  day: "numeric",
                  month: "short",
                })}
              </span>
            </td>
            <td>
              {s.items.map((i) => i.product_name).join(", ")}
              <span className="subline">
                {kg(s.items.reduce((t, i) => t + i.grams, 0))}
              </span>
            </td>
            <td className="align-right money">
              <strong>{rp(s.total_rp)}</strong>
              <span className="mobile-sub">
                {paymentLabel(s.payment_method)}
              </span>
            </td>
            <td>
              <span className={"pill " + (payStatus(s) === "Hutang" ? "warn" : "paid")}>
                {payStatus(s)}
              </span>
              {s.scale_note ? <span className="subline">{s.scale_note}</span> : null}
            </td>
            <td>{s.pic_name || "—"}</td>
            <td>
              <RowActions sale={s} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function RowActions({ sale }) {
  const openModal = useIkanin((s) => s.openModal);
  const settleDebt = useIkanin((s) => s.settleDebt);
  const role = useIkanin((s) => s.session)?.role;
  const debt = sale.payment_method === "hutang" && !sale.debt_cleared_at;
  return (
    <div className="row-actions">
      {debt && role !== "cashier" ? (
        <button className="button small-btn" type="button" onClick={() => settleDebt(sale.id, true)}>
          Lunas
        </button>
      ) : null}
      {sale.photos?.length ? (
        <button
          className="button icon-only small-btn"
          type="button"
          aria-label={"Lihat foto " + sale.receipt_no}
          onClick={() =>
            openModal({
              kind: "sale-photos",
              saleId: sale.id,
            })
          }
        >
          <Images /><span>Foto</span>
        </button>
      ) : null}
      <button
        className="button icon-only small-btn"
        type="button"
        aria-label={"Ubah " + sale.receipt_no}
        onClick={() =>
          openModal({
            kind: "sale-edit",
            saleId: sale.id,
          })
        }
      >
        <Pencil /><span>Ubah</span>
      </button>
      <button
        className="button icon-only small-btn"
        type="button"
        aria-label={"Hapus " + sale.receipt_no}
        onClick={() =>
          openModal({
            kind: "sale-delete",
            saleId: sale.id,
          })
        }
      >
        <Trash2 /><span>Hapus</span>
      </button>
      <button
        className="button icon-only small-btn"
        type="button"
        aria-label={"Buka struk " + sale.receipt_no}
        onClick={() =>
          openModal({
            kind: "receipt",
            saleId: sale.id,
          })
        }
      >
        <Printer /><span>Struk</span>
      </button>
    </div>
  );
}
function EmptyState({ message, icon }) {
  return (
    <div className="empty">
      {icon}
      <span>{message}</span>
    </div>
  );
}
export { SalesTable, EmptyState };
