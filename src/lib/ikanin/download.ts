import { isOfficeRole, type Customer, type Role, type Sale, type ShopState } from "./types";
import { dateText, fmtTime, kg, paymentLabel, rp, todayWIB } from "./format";
import { phoneText } from "./phone";

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function cell(v: unknown) {
  return (
    '"' +
    String(v ?? "")
      .replace(/^[=+@-]/, "'$&")
      .replaceAll('"', '""') +
    '"'
  );
}

function rowsOf(sales: Sale[], role: Role) {
  const header = [
    "No struk",
    "Tanggal",
    "Waktu",
    "Pelanggan",
    "Kasir",
    "PJ",
    "Ikan",
    "Berat gram",
    "Jumlah ekor",
    "Harga per kg Rp",
    "Nilai Rp",
    "Pembayaran",
    "Foto bukti",
    ...(isOfficeRole(role) ? ["Harga pokok Rp"] : []),
  ];
  const body = sales.flatMap((s) =>
    s.items.map((i) => [
      s.receipt_no,
      s.occurred_at.slice(0, 10),
      fmtTime(s.occurred_at),
      s.customer_label || "Pelanggan umum",
      s.cashier_name || "",
      s.pic_name || "",
      i.product_name,
      i.grams,
      i.pieces ?? "",
      i.unit_price_kg_rp,
      i.line_total_rp,
      paymentLabel(s.payment_method),
      String(s.photos?.length || 0),
      ...(isOfficeRole(role) ? [i.cost_rp] : []),
    ]),
  );
  return { header, body };
}

export function exportSalesCsv(sales: Sale[], role: Role) {
  const { header, body } = rowsOf(sales, role);
  const csv = [header, ...body].map((r) => r.map(cell).join(",")).join("\r\n");
  downloadBlob(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }), "penjualan-sidiq-" + todayWIB() + ".csv");
}

function xml(value: unknown) {
  return String(value ?? "")
    .replaceAll("&", "&")
    .replaceAll("<", "<")
    .replaceAll(">", ">");
}

export function exportSalesXls(sales: Sale[], role: Role) {
  const { header, body } = rowsOf(sales, role);
  const rowXml = (values: unknown[], numeric: boolean[]) =>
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
  const table =
    rowXml(header, header.map(() => false)) + body.map((r) => rowXml(r, numeric)).join("");
  const xls = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Worksheet ss:Name="Penjualan"><Table>${table}</Table></Worksheet>
</Workbook>`;
  downloadBlob(new Blob([xls], { type: "application/vnd.ms-excel" }), "penjualan-sidiq-" + todayWIB() + ".xls");
}

function customerRows(customers: Customer[]) {
  const header = ["Nama", "WhatsApp", "Catatan", "Diperbarui"];
  const body = customers.map((item) => [item.name, phoneText(item.phone), item.note || "", item.updated_at.slice(0, 10)]);
  return { header, body };
}

export function exportCustomersCsv(customers: Customer[]) {
  const { header, body } = customerRows(customers);
  const csv = [header, ...body].map((row) => row.map(cell).join(",")).join("\r\n");
  downloadBlob(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }), "pelanggan-sidiq-" + todayWIB() + ".csv");
}

export function exportCustomersXls(customers: Customer[]) {
  const { header, body } = customerRows(customers);
  const rowXml = (values: unknown[]) =>
    "<Row>" + values.map((value) => `<Cell><Data ss:Type="String">${xml(value)}</Data></Cell>`).join("") + "</Row>";
  const table = rowXml(header) + body.map((row) => rowXml(row)).join("");
  const xls = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
<Worksheet ss:Name="Pelanggan"><Table>${table}</Table></Worksheet>
</Workbook>`;
  downloadBlob(new Blob([xls], { type: "application/vnd.ms-excel" }), "pelanggan-sidiq-" + todayWIB() + ".xls");
}

export function exportCustomersPdf(customers: Customer[]) {
  const rows = customers
    .map(
      (item) => `<tr>
        <td>${xml(item.name)}</td>
        <td>${xml(phoneText(item.phone))}</td>
        <td>${xml(item.note || "")}</td>
        <td>${xml(item.updated_at.slice(0, 10))}</td>
      </tr>`,
    )
    .join("");
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Data pelanggan</title>
    <style>
      body{font:13px/1.5 Inter,Segoe UI,Arial,sans-serif;color:#102c43;padding:24px}
      h1{font-size:20px;margin:0 0 4px}
      p{margin:0 0 16px;color:#617383}
      table{width:100%;border-collapse:collapse}
      th,td{border-bottom:1px solid #e3eaf0;padding:8px 6px;text-align:left;vertical-align:top}
      th{font-size:11px;text-transform:uppercase;color:#617383}
      @media print { button{display:none} }
    </style></head><body>
    <h1>Data pelanggan</h1>
    <p>Penjualan Ikan Sidiq · ${customers.length} pelanggan</p>
    <table>
      <thead><tr><th>Nama</th><th>WhatsApp</th><th>Catatan</th><th>Diperbarui</th></tr></thead>
      <tbody>${rows || `<tr><td colspan="4">Belum ada pelanggan.</td></tr>`}</tbody>
    </table>
    <p style="margin-top:18px"><button onclick="window.print()">Cetak / simpan PDF</button></p>
    <script>window.addEventListener('load',()=>setTimeout(()=>window.print(),200))</script>
    </body></html>`;
  const opened = window.open("", "pelanggan-pdf", "width=900,height=720");
  if (!opened) {
    downloadBlob(new Blob([html], { type: "text/html;charset=utf-8" }), "pelanggan-sidiq-" + todayWIB() + ".html");
    return;
  }
  opened.document.write(html);
  opened.document.close();
}

export function exportSalesPdf(sales: Sale[], role: Role) {
  const total = sales.reduce((a, s) => a + s.total_rp, 0);
  const rows = sales
    .map((s) => {
      const items = s.items.map((i) => `${i.product_name} ${kg(i.grams)}`).join(", ");
      return `<tr>
        <td>${xml(s.receipt_no)}</td>
        <td>${xml(dateText(s.occurred_at, { day: "numeric", month: "short" }))} ${xml(fmtTime(s.occurred_at))}</td>
        <td>${xml(s.customer_label || "Umum")}<br/><small>${xml(s.cashier_name || "")}</small></td>
        <td>${xml(items)}</td>
        <td>${xml(paymentLabel(s.payment_method))}</td>
        <td style="text-align:right">${xml(rp(s.total_rp))}</td>
        ${isOfficeRole(role) ? `<td style="text-align:right">${xml(String(s.photos?.length || 0))} foto</td>` : `<td>${xml(String(s.photos?.length || 0))}</td>`}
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
    <script>window.addEventListener('load',()=>setTimeout(()=>window.print(),200))</script>
    </body></html>`;
  const w = window.open("", "laporan-pdf", "width=900,height=720");
  if (!w) {
    downloadBlob(new Blob([html], { type: "text/html;charset=utf-8" }), "penjualan-sidiq-" + todayWIB() + ".html");
    return;
  }
  w.document.write(html);
  w.document.close();
}

export function exportLocalBackup(shop: ShopState) {
  const stamp = todayWIB();
  const users = (shop.users || []).map((user) => ({ ...user, password: "" }));
  downloadBlob(
    new Blob([JSON.stringify({ ...shop, users }, null, 2)], { type: "application/json" }),
    "kasir-ikan-sidiq-" + stamp + ".json",
  );
  exportSalesXls(shop.sales, "admin");
}
