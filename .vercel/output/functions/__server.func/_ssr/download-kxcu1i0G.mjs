import { w as todayWIB } from "./store-CpqDlSxZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/download-kxcu1i0G.js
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
function exportSalesCsv(rows, role) {
	const cell = (v) => "\"" + String(v ?? "").replace(/^[=+@-]/, "'$&").replaceAll("\"", "\"\"") + "\"";
	const csv = [[
		"No struk",
		"Tanggal WIB",
		"Pelanggan",
		"Ikan",
		"Berat gram",
		"Jumlah ekor",
		"Sumber berat",
		"Harga per kg Rp",
		"Nilai Rp",
		...role === "admin" ? ["Harga pokok Rp"] : []
	], ...rows.flatMap((s) => s.items.map((i) => [
		s.receipt_no,
		s.occurred_at,
		s.customer_label,
		i.product_name,
		i.grams,
		i.pieces,
		i.weight_source,
		i.unit_price_kg_rp,
		i.line_total_rp,
		...role === "admin" ? [i.cost_rp] : []
	]))].map((r) => r.map(cell).join(",")).join("\r\n");
	downloadBlob(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }), "ikanin-penjualan-" + todayWIB() + ".csv");
}
//#endregion
export { exportSalesCsv as n, downloadBlob as t };
