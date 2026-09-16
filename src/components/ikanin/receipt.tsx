import type { Sale } from "@/lib/ikanin/types";
import { dateText, fmtTime, kg, paymentLabel, rp } from "@/lib/ikanin/format";

export function ReceiptView({ sale }: { sale: Sale }) {
  return (
    <div className="receipt">
      <div className="receipt-head">
        <img className="receipt-logo" src="/logo-mark.png" alt="" />
        <h3>Penjualan Ikan Sidiq</h3>
        <p>
          Perikanan Sabak Sentral
          <br />
          STRUK DEMO · DATA CONTOH
          <br />
          {sale.receipt_no.replace(/^IKN-/, "PIS-")}
          <br />
          {dateText(sale.occurred_at)} · {fmtTime(sale.occurred_at)} WIB
        </p>
      </div>
      <div className="receipt-line">
        <span>Pelanggan</span>
        <span>{sale.customer_label || "Umum"}</span>
      </div>
      {sale.items.map((i, idx) => (
        <div className="receipt-item" key={idx}>
          <div>
            <strong>{i.product_name}</strong>
            <strong>{rp(i.line_total_rp)}</strong>
          </div>
          <small>
            {kg(i.grams)} × {rp(i.unit_price_kg_rp)}/kg
            {i.pieces ? " · " + i.pieces + " ekor" : ""}
            {i.weight_source === "estimated" ? " · berat estimasi" : ""}
          </small>
        </div>
      ))}
      <div className="receipt-total">
        <div className="receipt-line">
          <span>Total</span>
          <span>{rp(sale.total_rp)}</span>
        </div>
        <div className="receipt-line">
          <span>{paymentLabel(sale.payment_method)}</span>
          <span>{rp(sale.paid_rp)}</span>
        </div>
        <div className="receipt-line">
          <span>Kembalian</span>
          <span>{rp(sale.paid_rp - sale.total_rp)}</span>
        </div>
      </div>
      <div className="receipt-note">
        Terima kasih sudah berbelanja.
        <br />
        Sampai bertemu kembali!
      </div>
    </div>
  );
}

export function printReceipt(sale: Sale) {
  const root = document.getElementById("receipt-print");
  if (!root) return;
  const w = window.open("", "struk", "width=420,height=640");
  if (!w) {
    window.print();
    return;
  }
  w.document.write(`<!doctype html><html><head><title>${sale.receipt_no}</title>
    <style>
      body{font:13px/1.5 Inter,Segoe UI,Arial,sans-serif;color:#102c43;padding:18px;max-width:320px;margin:auto}
      h3{margin:0;font-size:22px;letter-spacing:-.04em;text-align:center}
      p,small{color:#617383}
      .head{text-align:center;border-bottom:1px dashed #c1cfd7;padding-bottom:14px;margin-bottom:10px}
      .line,.item>div{display:flex;justify-content:space-between;gap:12px}
      .item{padding:10px 0;border-bottom:1px dashed #d5e0e6}
      .total{padding-top:12px;font-weight:700}
      .note{text-align:center;font-size:12px;margin-top:18px;color:#617383}
    </style></head><body>`);
  w.document.write(root.innerHTML);
  w.document.write("</body></html>");
  w.document.close();
  w.focus();
  w.print();
}
