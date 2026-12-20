import type { ReactNode } from "react";
import { Images, Pencil, Printer, Trash2 } from "lucide-react";
import type { Sale } from "@/lib/ikanin/types";
import { dateText, fmtTime, isOpenDebt, kg, paymentLabel, rp, salePayStatus } from "@/lib/ikanin/format";
import { isOfficeRole } from "@/lib/ikanin/types";
import { useIkanin } from "@/lib/ikanin/store";

export function SalesTable({ sales, recent = false }: { sales: Sale[]; recent?: boolean }) {
  const openModal = useIkanin((s) => s.openModal);
  const role = useIkanin((s) => s.role);
  const settleDebt = useIkanin((s) => s.settleDebt);
  if (recent) {
    return (
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Pelanggan</th>
            <th>Pesanan</th>
            <th className="align-right">Total</th>
            <th>PJ</th>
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
                  <br />
                  PJ: {s.pic_name || "—"}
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
                <span className="pill">{s.pic_name || "—"}</span>
              </td>
              <td>
                <span className={"pill" + (isOpenDebt(s) ? " debt" : " paid")}>{salePayStatus(s)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return (
    <div className="sale-card-list">
      {sales.map((s) => (
        <article className="sale-card" key={s.id}>
          <div className="sale-card-head">
            <div>
              <button className="row-button transaction-id" type="button" onClick={() => openModal({ kind: "receipt", saleId: s.id })}>
                {s.receipt_no.replace(/^IKN-/, "PIS-")}
              </button>
              <span className="subline">{s.customer_label || "Pelanggan umum"}</span>
            </div>
            <strong className="num-box">{rp(s.total_rp)}</strong>
          </div>
          <div className="sale-lines">
            <div className="sale-lines-head">
              <span>Ikan</span>
              <span>Berat</span>
              <span>Harga</span>
            </div>
            {s.items.map((item, index) => (
              <div className="sale-line" key={item.product_id + index}>
                <span className="sale-line-name">{item.product_name}</span>
                <span className="num-box">{kg(item.grams)}</span>
                <span className="num-box">{rp(item.line_total_rp)}</span>
              </div>
            ))}
          </div>
          <dl className="sale-meta">
            <div>
              <dt>Waktu</dt>
              <dd>
                {fmtTime(s.occurred_at)} · {dateText(s.occurred_at, { day: "numeric", month: "short" })}
              </dd>
            </div>
            <div>
              <dt>Bayar</dt>
              <dd>
                <span className={"pill" + (isOpenDebt(s) ? " debt" : " paid")}>{salePayStatus(s)}</span>
              </dd>
            </div>
            <div>
              <dt>PJ</dt>
              <dd>{s.pic_name || s.cashier_name || "—"}</dd>
            </div>
          </dl>
          {isOfficeRole(role) && s.payment_method === "hutang" ? (
            <label className="debt-check">
              <input
                type="checkbox"
                checked={!isOpenDebt(s)}
                onChange={(e) => settleDebt(s.id, e.target.checked)}
              />
              {isOpenDebt(s) ? "Centang jika hutang sudah lunas" : "Hutang sudah lunas"}
            </label>
          ) : null}
          <RowActions sale={s} />
        </article>
      ))}
    </div>
  );
}

function RowActions({ sale }: { sale: Sale }) {
  const openModal = useIkanin((s) => s.openModal);
  return (
    <div className="row-actions">
      {sale.photos?.length ? (
        <button className="button icon-only small-btn" type="button" aria-label={"Lihat foto " + sale.receipt_no} onClick={() => openModal({ kind: "sale-photos", saleId: sale.id })}>
          <Images />
        </button>
      ) : null}
      <button className="button icon-only small-btn" type="button" aria-label={"Ubah " + sale.receipt_no} onClick={() => openModal({ kind: "sale-edit", saleId: sale.id })}>
        <Pencil />
      </button>
      <button className="button icon-only small-btn" type="button" aria-label={"Hapus " + sale.receipt_no} onClick={() => openModal({ kind: "sale-delete", saleId: sale.id })}>
        <Trash2 />
      </button>
      <button className="button icon-only small-btn" type="button" aria-label={"Buka struk " + sale.receipt_no} onClick={() => openModal({ kind: "receipt", saleId: sale.id })}>
        <Printer />
      </button>
    </div>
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
