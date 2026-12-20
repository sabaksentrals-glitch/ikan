#!/usr/bin/env python3
"""Build Excel (.xls) and PDF backup of Kasir Ikan Sidiq shop JSON (no passwords/photos)."""
from __future__ import annotations

import datetime
import json
import sys
from pathlib import Path
from xml.sax.saxutils import escape


def rp(n: float) -> str:
    return "Rp " + f"{int(round(n or 0)):,}".replace(",", ".")


def kg(g: float) -> str:
    return f"{(g or 0) / 1000:.3f} kg".replace(".", ",")


def xml(v: object) -> str:
    return escape(str(v or ""))


def cell(v: object, number: bool = False) -> str:
    if number:
        try:
            return f"<Cell><Data ss:Type=\"Number\">{float(v or 0)}</Data></Cell>"
        except Exception:
            return f"<Cell><Data ss:Type=\"Number\">0</Data></Cell>"
    return f"<Cell><Data ss:Type=\"String\">{xml(v)}</Data></Cell>"


def sheet(name: str, headers: list[str], rows: list[list[object]], numeric: set[int] | None = None) -> str:
    numeric = numeric or set()
    head = "<Row>" + "".join(cell(h) for h in headers) + "</Row>"
    body = []
    for row in rows:
        body.append("<Row>" + "".join(cell(v, i in numeric) for i, v in enumerate(row)) + "</Row>")
    return f'<Worksheet ss:Name="{xml(name)}"><Table>{head}{"".join(body)}</Table></Worksheet>'


def build_xls(shop: dict) -> str:
    products = {p["id"]: p for p in shop.get("products") or []}
    ponds = {p["id"]: p for p in shop.get("ponds") or []}
    sales = shop.get("sales") or []
    batches = shop.get("batches") or []
    logs = shop.get("stock_logs") or []
    losses = shop.get("losses") or []

    sale_rows = []
    for s in sales:
        for i in s.get("items") or []:
            sale_rows.append(
                [
                    s.get("receipt_no"),
                    (s.get("occurred_at") or "")[:10],
                    s.get("customer_label"),
                    s.get("pic_name") or s.get("cashier_name"),
                    i.get("product_name"),
                    (i.get("grams") or 0) / 1000,
                    i.get("unit_price_kg_rp") or 0,
                    i.get("line_total_rp") or 0,
                    s.get("payment_method"),
                ]
            )
    stock_rows = []
    for b in batches:
        fish = products.get(b.get("product_id") or "", {})
        pond = ponds.get(b.get("pond_id") or "", {})
        stock_rows.append(
            [
                pond.get("name") or b.get("pond_id"),
                fish.get("name") or b.get("product_id"),
                b.get("batch_code"),
                b.get("supplier_name") or "",
                b.get("received_on"),
                (b.get("remaining_grams") or 0) / 1000,
                (b.get("initial_grams") or 0) / 1000,
                b.get("cost_per_kg_rp") or 0,
            ]
        )
    log_rows = [
        [
            (l.get("created_at") or "")[:16],
            products.get(l.get("product_id") or "", {}).get("name"),
            ponds.get(l.get("pond_id") or "", {}).get("name"),
            l.get("kind"),
            (l.get("grams") or 0) / 1000,
            l.get("pic_name") or l.get("actor"),
            l.get("note"),
        ]
        for l in logs
    ]
    loss_rows = [
        [
            l.get("occurred_on"),
            products.get(l.get("product_id") or "", {}).get("name"),
            ponds.get(l.get("pond_id") or "", {}).get("name"),
            l.get("reason"),
            (l.get("grams") or 0) / 1000,
            l.get("pic_name") or l.get("actor"),
            l.get("note"),
        ]
        for l in losses
    ]
    catalog_rows = [
        [
            p.get("name"),
            p.get("category"),
            p.get("price_per_kg_rp") or 0,
            "aktif" if p.get("active") else "nonaktif",
        ]
        for p in shop.get("products") or []
    ]
    parts = [
        sheet("Penjualan", ["Struk", "Tanggal", "Pelanggan", "PJ", "Ikan", "Kg", "Harga/kg", "Total Rp", "Bayar"], sale_rows, {5, 6, 7}),
        sheet("Stok", ["Kolam", "Ikan", "Batch", "Supplier", "Masuk", "Sisa kg", "Awal kg", "Biaya/kg"], stock_rows, {5, 6, 7}),
        sheet("Riwayat stok", ["Waktu", "Ikan", "Kolam", "Jenis", "Kg", "PJ", "Catatan"], log_rows, {4}),
        sheet("Ikan bermasalah", ["Tanggal", "Ikan", "Kolam", "Alasan", "Kg", "PJ", "Catatan"], loss_rows, {4}),
        sheet("Katalog", ["Ikan", "Kategori", "Harga dasar", "Status"], catalog_rows, {2}),
    ]
    return (
        '<?xml version="1.0"?>\n<?mso-application progid="Excel.Sheet"?>\n'
        '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" '
        'xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">'
        + "".join(parts)
        + "</Workbook>"
    )


def pdf_escape(s: str) -> str:
    return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def build_pdf(shop: dict) -> bytes:
    products = {p["id"]: p for p in shop.get("products") or []}
    ponds = {p["id"]: p for p in shop.get("ponds") or []}
    sales = shop.get("sales") or []
    batches = shop.get("batches") or []
    total = sum(s.get("total_rp") or 0 for s in sales)
    grams = sum((b.get("remaining_grams") or 0) for b in batches)
    day = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))).strftime("%d %b %Y %H.%M")
    lines = [
        "KASIR IKAN SIDIQ — BACKUP",
        f"Dibuat {day} WIB",
        f"Penjualan {len(sales)} transaksi · {rp(total)}",
        f"Stok siap jual {kg(grams)}",
        "",
        "STOK PER KOLAM / IKAN",
    ]
    by_pond: dict[str, dict[str, int]] = {}
    for b in batches:
        pond = ponds.get(b.get("pond_id") or "", {}).get("name") or b.get("pond_id") or "-"
        fish = products.get(b.get("product_id") or "", {}).get("name") or "-"
        by_pond.setdefault(pond, {})
        by_pond[pond][fish] = by_pond[pond].get(fish, 0) + (b.get("remaining_grams") or 0)
    if not by_pond:
        lines.append("(stok kosong)")
    for pond, items in sorted(by_pond.items()):
        lines.append(pond)
        for fish, g in sorted(items.items()):
            lines.append(f"  {fish}: {kg(g)}")
    lines += ["", "PENJUALAN"]
    if not sales:
        lines.append("(belum ada penjualan)")
    for s in sales[:80]:
        items = ", ".join(f"{i.get('product_name')} {kg(i.get('grams') or 0)}" for i in s.get("items") or [])
        lines.append(
            f"{(s.get('occurred_at') or '')[:10]} {s.get('receipt_no')} {s.get('pic_name') or ''} {items} {rp(s.get('total_rp') or 0)}"
        )
    if len(sales) > 80:
        lines.append(f"... {len(sales) - 80} transaksi lain di file Excel")

    pages: list[list[str]] = []
    chunk: list[str] = []
    for line in lines:
        chunk.append(line[:110])
        if len(chunk) >= 48:
            pages.append(chunk)
            chunk = []
    if chunk:
        pages.append(chunk)

    objects = ["", "<< /Type /Catalog /Pages 2 0 R >>"]
    kids = []
    content_ids = []
    # object 1 catalog, 2 pages, 3 font, then pairs of page+content
    font_id = 3
    objects.append("")  # placeholder pages
    objects.append("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")

    def add_obj(s: str) -> int:
        objects.append(s)
        return len(objects)

    for page_lines in pages:
        y_cmds = ["BT /F1 11 Tf 40 800 Td 14 TL"]
        for i, line in enumerate(page_lines):
            if i:
                y_cmds.append("T*")
            y_cmds.append(f"({pdf_escape(line)}) Tj")
        y_cmds.append("ET")
        stream = "\n".join(y_cmds).encode("latin-1", "replace")
        content_id = add_obj(f"<< /Length {len(stream)} >>\nstream\n{stream.decode('latin-1')}\nendstream")
        page_id = add_obj(
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 {font_id} 0 R >> >> /Contents {content_id} 0 R >>"
        )
        kids.append(f"{page_id} 0 R")
        content_ids.append(content_id)

    objects[1] = f"<< /Type /Pages /Count {len(kids)} /Kids [{' '.join(kids)}] >>"
    # catalog is obj 1 (index 0), pages obj 2 (index 1)
    out = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for i, obj in enumerate(objects, start=1):
        offsets.append(len(out))
        out += f"{i} 0 obj\n{obj}\nendobj\n".encode("latin-1", "replace")
    xref = len(out)
    out += f"xref\n0 {len(objects)+1}\n0000000000 65535 f \n".encode()
    for off in offsets[1:]:
        out += f"{off:010d} 00000 n \n".encode()
    out += (
        f"trailer << /Size {len(objects)+1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode()
    )
    return bytes(out)


def main() -> None:
    src = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/shop.json")
    dest = Path(sys.argv[2] if len(sys.argv) > 2 else "/home/workdir/artifacts")
    dest.mkdir(parents=True, exist_ok=True)
    shop = json.loads(src.read_text())
    day = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))).strftime("%Y-%m-%d")
    xls = dest / f"kasir-ikan-sidiq-backup-{day}.xls"
    pdf = dest / f"kasir-ikan-sidiq-backup-{day}.pdf"
    xls.write_text(build_xls(shop), encoding="utf-8")
    pdf.write_bytes(build_pdf(shop))
    print(xls)
    print(pdf)


if __name__ == "__main__":
    main()
