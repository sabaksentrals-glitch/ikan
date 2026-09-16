import type { ReactNode } from "react";
import { Printer } from "lucide-react";
import type { Sale } from "@/lib/ikanin/types";
import { dateText, fmtTime, kg, paymentLabel, rp } from "@/lib/ikanin/format";
import { useIkanin } from "@/lib/ikanin/store";

export function SalesTable({ sales, recent = false }: { sales: Sale[]; recent?: boolean }) {
  const openModal = useIkanin((s) => s.openModal);
  if (recent) {
    return (
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Pelanggan</th>
            <th>Pesanan</th>
            <th className="align-right">Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id}>
              <td>
                <button className="row-button transaction-id" type="button" onClick={() => openModal({ kind: "receipt", saleId: s.id })}>
                  {s.receipt_no.replace(/^IKN-/, "PIS-")}
                </button>
                <span className="mobile-sub">
                  {s.customer_label || "Pelanggan umum"} · {fmtTime(s.occurred_at)}
                </span>
              </td>
              <td>{s.customer_label || "Pelanggan umum"}</td>
              <td>
                {s.items.map((i) => i.product_name).join(", ")}
                <span className="subline">{kg(s.items.reduce((t, i) => t + i.grams, 0))}</span>
              </td>
              <td className="align-right money">
                <strong>{rp(s.total_rp)}</strong>
              </td>
              <td>
                <span className="pill paid">Lunas</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return (
    <table className="history-table">
      <thead>
        <tr>
          <th>Transaksi</th>
          <th>Waktu</th>
          <th>Pesanan</th>
          <th className="align-right">Total</th>
          <th>Pembayaran</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {sales.map((s) => (
          <tr key={s.id}>
            <td>
              <button className="row-button transaction-id" type="button" onClick={() => openModal({ kind: "receipt", saleId: s.id })}>
                {s.receipt_no.replace(/^IKN-/, "PIS-")}
              </button>
              <span className="subline">{s.customer_label || "Pelanggan umum"}</span>
              <span className="mobile-sub">
                {fmtTime(s.occurred_at)} · {s.items.length} jenis ikan
              </span>
            </td>
            <td>
              {fmtTime(s.occurred_at)}
              <span className="subline">{dateText(s.occurred_at, { day: "numeric", month: "short" })}</span>
            </td>
            <td>
              {s.items.map((i) => i.product_name).join(", ")}
              <span className="subline">{kg(s.items.reduce((t, i) => t + i.grams, 0))}</span>
            </td>
            <td className="align-right money">
              <strong>{rp(s.total_rp)}</strong>
              <span className="mobile-sub">Lunas · {paymentLabel(s.payment_method)}</span>
            </td>
            <td>
              <span className="pill paid">{paymentLabel(s.payment_method)}</span>
            </td>
            <td>
              <button
                className="button icon-only small-btn subtle"
                type="button"
                aria-label={"Buka struk " + s.receipt_no}
                onClick={() => openModal({ kind: "receipt", saleId: s.id })}
              >
                <Printer />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function EmptyState({ message, icon }: { message: ReactNode; icon: ReactNode }) {
  return (
    <div className="empty">
      {icon}
      <span>{message}</span>
    </div>
  );
}
