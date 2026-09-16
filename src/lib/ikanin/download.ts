import type { Role, Sale } from "./types";
import { todayWIB } from "./format";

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

export function exportSalesCsv(rows: Sale[], role: Role) {
  const cell = (v: unknown) =>
    '"' +
    String(v ?? "")
      .replace(/^[=+@-]/, "'$&")
      .replaceAll('"', '""') +
    '"';
  const header = [
    "No struk",
    "Tanggal WIB",
    "Pelanggan",
    "Ikan",
    "Berat gram",
    "Jumlah ekor",
    "Sumber berat",
    "Harga per kg Rp",
    "Nilai Rp",
    ...(role === "admin" ? ["Harga pokok Rp"] : []),
  ];
  const body = rows.flatMap((s) =>
    s.items.map((i) => [
      s.receipt_no,
      s.occurred_at,
      s.customer_label,
      i.product_name,
      i.grams,
      i.pieces,
      i.weight_source,
      i.unit_price_kg_rp,
      i.line_total_rp,
      ...(role === "admin" ? [i.cost_rp] : []),
    ]),
  );
  const csv = [header, ...body].map((r) => r.map(cell).join(",")).join("\r\n");
  downloadBlob(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }), "ikanin-penjualan-" + todayWIB() + ".csv");
}
