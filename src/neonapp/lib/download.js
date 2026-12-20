// @ts-nocheck
import { rp, dateText, fmtTime, todayWIB, kg, paymentLabel } from "./store.js";
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function rowsOf(sales, role) {
  return {
    header: [
      "No struk",
      "Tanggal",
      "Waktu",
      "Pelanggan",
      "Kasir",
      "Ikan",
      "Berat gram",
      "Jumlah ekor",
      "Harga per kg Rp",
      "Nilai Rp",
      "Pembayaran",
      "Foto bukti",
      ...(role === "admin" ? ["Harga pokok Rp"] : []),
    ],
    body: sales.flatMap((s) =>
      s.items.map((i) => [
        s.receipt_no,
        s.occurred_at.slice(0, 10),
        fmtTime(s.occurred_at),
        s.customer_label || "Pelanggan umum",
        s.cashier_name || "",
        i.product_name,
        i.grams,
        i.pieces ?? "",
        i.unit_price_kg_rp,
        i.line_total_rp,
        paymentLabel(s.payment_method),
        String(s.photos?.length || 0),
        ...(role === "admin" ? [i.cost_rp] : []),
      ]),
    ),
  };
}
function xml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
function exportSalesXls(sales, role) {
  const { header, body } = rowsOf(sales, role);
  const rowXml = (values, numeric) =>
    "<Row>" +
    values
      .map((value, i) =>
        numeric[i]
          ? `<Cell><Data ss:Type="Number">${Number(value) || 0}</Data></Cell>`
          : `<Cell><Data ss:Type="String">${xml(value)}</Data></Cell>`,
      )
      .join("") +
    "</Row>";
  const numeric = header.map((h) => /Rp|gram|ekor|Foto/.test(h));
  const xls = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Worksheet ss:Name="Penjualan"><Table>${
    rowXml(
      header,
      header.map(() => false),
    ) + body.map((r) => rowXml(r, numeric)).join("")
  }</Table></Worksheet>
</Workbook>`;
  downloadBlob(
    new Blob([xls], {
      type: "application/vnd.ms-excel",
    }),
    "penjualan-sidiq-" + todayWIB() + ".xls",
  );
}
function exportSalesPdf(sales, role) {
  const total = sales.reduce((a, s) => a + s.total_rp, 0);
  const rows = sales
    .map((s) => {
      const items = s.items
        .map((i) => `${i.product_name} ${kg(i.grams)}`)
        .join(", ");
      return `<tr>
        <td>${xml(s.receipt_no)}</td>
        <td>${xml(
          dateText(s.occurred_at, {
            day: "numeric",
            month: "short",
          }),
        )} ${xml(fmtTime(s.occurred_at))}</td>
        <td>${xml(s.customer_label || "Umum")}<br/><small>${xml(s.cashier_name || "")}</small></td>
        <td>${xml(items)}</td>
        <td>${xml(paymentLabel(s.payment_method))}</td>
        <td style="text-align:right">${xml(rp(s.total_rp))}</td>
        ${role === "admin" ? `<td style="text-align:right">${xml(String(s.photos?.length || 0))} foto</td>` : `<td>${xml(String(s.photos?.length || 0))}</td>`}
      </tr>`;
    })
    .join("");
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Laporan penjualan</title>
    <style>
      body{font:13px/1.5 Inter,Segoe UI,Arial,sans-serif;color:#102c43;padding:24px}
      h1{font-size:20px;margin:0 0 4px}
      p{margin:0 0 16px;color:#617383}
      table{width:100%;border-collapse:collapse}
      th,td{border-bottom:1px solid #e3eaf0;padding:8px 6px;text-align:left;vertical-align:top}
      th{font-size:11px;text-transform:uppercase;color:#617383}
      tfoot td{font-weight:700}
      @media print { button{display:none} }
    </style></head><body>
    <h1>Penjualan Ikan Sidiq</h1>
    <p>Perikanan Sabak Sentral · ${sales.length} transaksi · Total ${xml(rp(total))}</p>
    <table>
      <thead><tr><th>Struk</th><th>Waktu</th><th>Pelanggan</th><th>Ikan</th><th>Bayar</th><th>Total</th><th>Bukti</th></tr></thead>
      <tbody>${rows || `<tr><td colspan="7">Tidak ada transaksi.</td></tr>`}</tbody>
      <tfoot><tr><td colspan="5">Total</td><td style="text-align:right">${xml(rp(total))}</td><td></td></tr></tfoot>
    </table>
    <p style="margin-top:18px"><button onclick="window.print()">Cetak / simpan PDF</button></p>
    <script>window.addEventListener('load',()=>setTimeout(()=>window.print(),200))<\/script>
    </body></html>`;
  const w = window.open("", "laporan-pdf", "width=900,height=720");
  if (!w) {
    downloadBlob(
      new Blob([html], {
        type: "text/html;charset=utf-8",
      }),
      "penjualan-sidiq-" + todayWIB() + ".html",
    );
    return;
  }
  w.document.write(html);
  w.document.close();
}
export function receiptText(sale) {
  const no = String(sale.receipt_no || "").replace(/^IKN-/, "PIS-");
  const lines = ["*PENJUALAN IKAN SIDIQ*", "Perikanan Sabak Sentral", ""];
  lines.push("No. struk : " + no);
  lines.push("Tanggal   : " + dateText(sale.occurred_at, { weekday: "long" }) + " " + fmtTime(sale.occurred_at) + " WIB");
  if (sale.customer_label) {
    lines.push("Pelanggan : " + sale.customer_label + (sale.customer_phone ? " (" + sale.customer_phone + ")" : ""));
  }
  lines.push("");
  for (const item of sale.items || []) {
    const name = String(item.product_name || "Ikan").padEnd(8, " ");
    lines.push(
      name +
        " " +
        kg(item.grams).replace(" kg", "") +
        " kg x " +
        rp(item.unit_price_kg_rp).replace(" ", "") +
        " = " +
        rp(item.line_total_rp).replace(" ", ""),
    );
  }
  lines.push("------------------------------");
  lines.push("Total     : " + rp(sale.total_rp).replace(" ", ""));
  const debt = sale.payment_method === "hutang" && !sale.debt_cleared_at;
  if (!debt) {
    lines.push("Dibayar   : " + rp(sale.paid_rp).replace(" ", ""));
    lines.push("Kembalian : " + rp(Math.max(0, (sale.paid_rp || 0) - (sale.total_rp || 0))).replace(" ", ""));
  }
  const status = debt ? "Hutang · Belum lunas" : sale.debt_cleared_at ? "Hutang · Lunas" : paymentLabel(sale.payment_method) + " · Lunas";
  lines.push("Bayar     : " + status);
  if (sale.pic_name) lines.push("PJ        : " + sale.pic_name);
  if (sale.cashier_name) lines.push("Kasir     : " + sale.cashier_name);
  if (sale.scale_note) lines.push("Ket.      : " + sale.scale_note);
  lines.push("");
  lines.push("Foto bukti timbangan terlampir.");
  lines.push("Terima kasih 🙏");
  return lines.join("\n");
}

export function waHref(sale) {
  let phone = String(sale.customer_phone || "").replace(/\D/g, "");
  if (phone.startsWith("0")) phone = "62" + phone.slice(1);
  if (phone.startsWith("8")) phone = "62" + phone;
  return "https://wa.me/" + phone + "?text=" + encodeURIComponent(receiptText(sale));
}

export async function downloadReceiptImage(sale) {
  const width = 1080;
  const photos = [];
  for (const src of sale.photos || []) {
    photos.push(
      await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      }),
    );
  }
  const rows = receiptText(sale).replaceAll("*", "").split("\n");
  const photoH = photos.filter(Boolean).reduce((n, img) => n + Math.round((width - 80) * (img.height / img.width)) + 24, 0);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = 180 + rows.length * 42 + photoH + 48;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#111111";
  ctx.textAlign = "center";
  ctx.font = "700 54px sans-serif";
  ctx.fillText("Penjualan Ikan Sidiq", width / 2, 90);
  ctx.font = "400 32px sans-serif";
  ctx.fillText("Perikanan Sabak Sentral", width / 2, 140);
  ctx.textAlign = "left";
  ctx.font = "32px sans-serif";
  let y = 210;
  for (const row of rows) {
    ctx.fillText(row, 60, y);
    y += 42;
  }
  y += 20;
  for (const img of photos) {
    if (!img) continue;
    const h = Math.round((width - 80) * (img.height / img.width));
    ctx.drawImage(img, 40, y, width - 80, h);
    y += h + 24;
  }
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
  downloadBlob(blob, "struk-" + String(sale.receipt_no || "nota").replace(/^IKN-/, "PIS-") + ".jpg");
}

export { exportSalesPdf, exportSalesXls, downloadBlob };
