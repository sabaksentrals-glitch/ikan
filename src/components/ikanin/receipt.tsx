import type { Sale } from "@/lib/ikanin/types";
import { dateText, fmtTime, kg, paymentLabel, rp } from "@/lib/ikanin/format";
import { downloadBlob } from "@/lib/ikanin/download";
import { whatsAppPhone, phoneText } from "@/lib/ikanin/phone";
import { PhotoZoom } from "./photo-zoom";

export function ReceiptView({ sale }: { sale: Sale }) {
  return (
    <div className="receipt">
      <div className="receipt-head">
        <img className="receipt-logo" src="/logo-mark-192.png" alt="" width="48" height="48" />
        <h3>Penjualan Ikan Sidiq</h3>
        <p>
          Perikanan Sabak Sentral
          <br />
          {sale.receipt_no.replace(/^IKN-/, "PIS-")}
          <br />
          {dateText(sale.occurred_at)} · {fmtTime(sale.occurred_at)} WIB
          {sale.pic_name ? (
            <>
              <br />
              PJ: {sale.pic_name}
            </>
          ) : null}
          {sale.cashier_name ? (
            <>
              <br />
              Kasir: {sale.cashier_name}
            </>
          ) : null}
        </p>
      </div>
      <div className="receipt-line">
        <span>Pelanggan</span>
        <span>{sale.customer_label || "Umum"}</span>
      </div>
      {sale.customer_phone ? (
        <div className="receipt-line">
          <span>WhatsApp</span>
          <span>{phoneText(sale.customer_phone)}</span>
        </div>
      ) : null}
      {sale.items.map((i, idx) => (
        <div className="receipt-item" key={idx}>
          <div>
            <strong>{i.product_name}</strong>
            <strong>{rp(i.line_total_rp)}</strong>
          </div>
          <small>
            {kg(i.grams)} × {rp(i.unit_price_kg_rp)}/kg
            {i.pieces ? " · " + i.pieces + " ekor" : ""}
            {i.pond_name ? " · " + i.pond_name : ""}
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
      {sale.scale_note ? <p className="receipt-note">Timbangan: {sale.scale_note}</p> : null}
      {sale.photos?.length ? <PhotoZoom photos={sale.photos} alt="Bukti foto" className="photo-gallery receipt-photos" /> : null}
    </div>
  );
}

export function receiptHtml(sale: Sale) {
  const items = sale.items
    .map(
      (i) => `<div class="item">
        <div><strong>${esc(i.product_name)}</strong><strong>${esc(rp(i.line_total_rp))}</strong></div>
        <small>${esc(kg(i.grams))} × ${esc(rp(i.unit_price_kg_rp))}/kg${i.pond_name ? " · " + esc(i.pond_name) : ""}</small>
      </div>`,
    )
    .join("");
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${esc(sale.receipt_no)}</title>
    <style>
      @page{size:80mm auto;margin:6mm}
      body{font:14px/1.5 Inter,Segoe UI,Arial,sans-serif;color:#102c43;padding:12px;max-width:320px;margin:auto}
      h3{margin:0;font-size:20px;letter-spacing:-.04em;text-align:center}
      p,small{color:#617383}
      .head{text-align:center;border-bottom:1px dashed #c1cfd7;padding-bottom:12px;margin-bottom:10px}
      .line,.item>div{display:flex;justify-content:space-between;gap:12px}
      .item{padding:8px 0;border-bottom:1px dashed #d5e0e6}
      .total{padding-top:12px;font-weight:700}
      .note{text-align:center;font-size:12px;margin-top:16px;color:#617383}
      .proof{display:block;width:78%;max-width:280px;margin:16px auto 0;border-radius:16px;object-fit:cover}
      @media print { .no-print{display:none} body{max-width:none} .proof{width:70mm;-webkit-print-color-adjust:exact;print-color-adjust:exact} }
    </style></head><body>
    <div class="head">
      <h3>Penjualan Ikan Sidiq</h3>
      <p>Perikanan Sabak Sentral<br>${esc(sale.receipt_no.replace(/^IKN-/, "PIS-"))}<br>
      ${esc(dateText(sale.occurred_at))} · ${esc(fmtTime(sale.occurred_at))} WIB
      ${sale.pic_name ? "<br>PJ: " + esc(sale.pic_name) : ""}
      ${sale.cashier_name ? "<br>Kasir: " + esc(sale.cashier_name) : ""}</p>
    </div>
    <div class="line"><span>Pelanggan</span><span>${esc(sale.customer_label || "Umum")}</span></div>
    ${sale.customer_phone ? `<div class="line"><span>WhatsApp</span><span>${esc(phoneText(sale.customer_phone))}</span></div>` : ""}
    ${items}
    <div class="total">
      <div class="line"><span>Total</span><span>${esc(rp(sale.total_rp))}</span></div>
      <div class="line"><span>${esc(paymentLabel(sale.payment_method))}</span><span>${esc(rp(sale.paid_rp))}</span></div>
      <div class="line"><span>Kembalian</span><span>${esc(rp(sale.paid_rp - sale.total_rp))}</span></div>
    </div>
    <p class="note">Terima kasih sudah berbelanja.<br>Sampai bertemu kembali!</p>
    ${photosHtml(sale)}
    </body></html>`;
}

function photosHtml(sale: Sale) {
  return (sale.photos || [])
    .filter(Boolean)
    .map((src) => `<img class="proof" src="${escAttr(src)}" alt="Bukti foto">`)
    .join("");
}

function esc(value: string) {
  return value.replaceAll("&", "&" + "amp;").replaceAll("<", "&" + "lt;").replaceAll(">", "&" + "gt;");
}

function escAttr(value: string) {
  return esc(value).replaceAll('"', "&" + "quot;");
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function roundedImage(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number, r: number) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.clip();
  const scale = Math.max(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  ctx.restore();
}

async function receiptJpeg(sale: Sale) {
  const photos = (await Promise.all((sale.photos || []).filter(Boolean).map(loadImage))).filter((img): img is HTMLImageElement => !!img);
  const logo = await loadImage("/logo-mark-192.png");
  const width = 800;
  const pad = 48;
  const inner = width - pad * 2;
  const photoW = Math.min(520, inner);
  const photoH = Math.round(photoW * 0.72);
  let height = 1040 + sale.items.length * 78 + photos.length * (photoH + 24);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Gagal membuat gambar struk.");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#102c43";
  ctx.textBaseline = "top";
  let y = 36;
  if (logo) {
    const lw = 92;
    ctx.drawImage(logo, (width - lw) / 2, y, lw, lw);
    y += lw + 16;
  }
  ctx.textAlign = "center";
  ctx.font = "700 40px Inter, Segoe UI, Arial, sans-serif";
  ctx.fillText("Penjualan Ikan Sidiq", width / 2, y);
  y += 52;
  ctx.font = "400 22px Inter, Segoe UI, Arial, sans-serif";
  ctx.fillStyle = "#617383";
  const meta = [
    "Perikanan Sabak Sentral",
    sale.receipt_no.replace(/^IKN-/, "PIS-"),
    dateText(sale.occurred_at) + " · " + fmtTime(sale.occurred_at) + " WIB",
    sale.pic_name ? "PJ: " + sale.pic_name : "",
    sale.cashier_name ? "Kasir: " + sale.cashier_name : "",
  ].filter(Boolean);
  for (const line of meta) {
    ctx.fillText(line, width / 2, y);
    y += 32;
  }
  y += 10;
  ctx.strokeStyle = "#c1cfd7";
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(pad, y);
  ctx.lineTo(width - pad, y);
  ctx.stroke();
  y += 22;
  ctx.setLineDash([]);
  ctx.textAlign = "left";
  ctx.font = "600 22px Inter, Segoe UI, Arial, sans-serif";
  ctx.fillStyle = "#102c43";
  ctx.fillText("Pelanggan", pad, y);
  ctx.textAlign = "right";
  ctx.font = "500 22px Inter, Segoe UI, Arial, sans-serif";
  ctx.fillText(sale.customer_label || "Umum", width - pad, y);
  y += 40;
  if (sale.customer_phone) {
    ctx.textAlign = "left";
    ctx.font = "600 22px Inter, Segoe UI, Arial, sans-serif";
    ctx.fillStyle = "#102c43";
    ctx.fillText("WhatsApp", pad, y);
    ctx.textAlign = "right";
    ctx.font = "500 22px Inter, Segoe UI, Arial, sans-serif";
    ctx.fillText(phoneText(sale.customer_phone), width - pad, y);
    y += 40;
  }
  for (const item of sale.items) {
    ctx.textAlign = "left";
    ctx.font = "700 24px Inter, Segoe UI, Arial, sans-serif";
    ctx.fillStyle = "#102c43";
    ctx.fillText(item.product_name, pad, y);
    ctx.textAlign = "right";
    ctx.fillText(rp(item.line_total_rp), width - pad, y);
    y += 32;
    ctx.textAlign = "left";
    ctx.font = "400 18px Inter, Segoe UI, Arial, sans-serif";
    ctx.fillStyle = "#617383";
    const detail =
      kg(item.grams) +
      " × " +
      rp(item.unit_price_kg_rp) +
      "/kg" +
      (item.pieces ? " · " + item.pieces + " ekor" : "") +
      (item.pond_name ? " · " + item.pond_name : "");
    ctx.fillText(detail, pad, y);
    y += 28;
    ctx.strokeStyle = "#d5e0e6";
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(width - pad, y);
    ctx.stroke();
    ctx.setLineDash([]);
    y += 18;
  }
  const totals: [string, string, boolean][] = [
    ["Total", rp(sale.total_rp), true],
    [paymentLabel(sale.payment_method), rp(sale.paid_rp), false],
    ["Kembalian", rp(sale.paid_rp - sale.total_rp), false],
  ];
  for (const [label, value, bold] of totals) {
    ctx.fillStyle = "#102c43";
    ctx.font = (bold ? "700 26px " : "500 22px ") + "Inter, Segoe UI, Arial, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(label, pad, y);
    ctx.textAlign = "right";
    ctx.fillText(value, width - pad, y);
    y += bold ? 46 : 40;
  }
  y += 18;
  ctx.textAlign = "center";
  ctx.fillStyle = "#617383";
  ctx.font = "400 20px Inter, Segoe UI, Arial, sans-serif";
  ctx.fillText("Terima kasih sudah berbelanja.", width / 2, y);
  y += 30;
  ctx.fillText("Sampai bertemu kembali!", width / 2, y);
  y += 36;
  for (const img of photos) {
    roundedImage(ctx, img, (width - photoW) / 2, y, photoW, photoH, 22);
    y += photoH + 20;
  }
  const used = Math.min(canvas.height, y + 28);
  const out = document.createElement("canvas");
  out.width = width;
  out.height = used;
  const outCtx = out.getContext("2d");
  if (!outCtx) throw new Error("Gagal membuat gambar struk.");
  outCtx.fillStyle = "#ffffff";
  outCtx.fillRect(0, 0, width, used);
  outCtx.drawImage(canvas, 0, 0);
  const blob = await new Promise<Blob | null>((resolve) => out.toBlob(resolve, "image/jpeg", 0.92));
  if (!blob) throw new Error("Gagal membuat JPEG.");
  return blob;
}

export function printReceipt(sale: Sale) {
  const html = receiptHtml(sale);
  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.style.cssText = "position:fixed;left:-10000px;top:0;width:360px;height:1200px;border:0";
  document.body.append(iframe);
  const doc = iframe.contentDocument;
  const win = iframe.contentWindow;
  if (!doc || !win) {
    iframe.remove();
    downloadReceipt(sale);
    return false;
  }
  doc.open();
  doc.write(html);
  doc.close();
  const go = () => {
    try {
      win.focus();
      win.print();
    } catch {
      void downloadReceipt(sale);
    }
    window.setTimeout(() => iframe.remove(), 1500);
  };
  const imgs = [...doc.images];
  if (!imgs.length) {
    window.setTimeout(go, 200);
    return true;
  }
  let left = imgs.length;
  let started = false;
  const done = () => {
    left -= 1;
    if (left <= 0 && !started) {
      started = true;
      window.setTimeout(go, 200);
    }
  };
  for (const img of imgs) {
    if (img.complete) done();
    else {
      img.onload = done;
      img.onerror = done;
    }
  }
  window.setTimeout(() => {
    if (!started) {
      started = true;
      go();
    }
  }, 2500);
  return true;
}

export async function downloadReceipt(sale: Sale) {
  const name = sale.receipt_no.replace(/^IKN-/, "PIS-");
  try {
    downloadBlob(await receiptJpeg(sale), name + ".jpg");
  } catch {
    downloadBlob(new Blob([receiptHtml(sale)], { type: "text/html;charset=utf-8" }), name + ".html");
  }
}

function receiptText(sale: Sale) {
  const lines = [
    "*Penjualan Ikan Sidiq*",
    "Perikanan Sabak Sentral",
    sale.receipt_no.replace(/^IKN-/, "PIS-"),
    dateText(sale.occurred_at) + ", " + fmtTime(sale.occurred_at) + " WIB",
    "",
    sale.pic_name ? "PJ: " + sale.pic_name : "",
    sale.cashier_name ? "Kasir: " + sale.cashier_name : "",
    "Pelanggan: " + (sale.customer_label || "Umum"),
    sale.customer_phone ? "WhatsApp: " + phoneText(sale.customer_phone) : "",
    "",
  ];
  for (const item of sale.items) {
    lines.push("*" + item.product_name + "*");
    lines.push(kg(item.grams));
    lines.push(rp(item.unit_price_kg_rp) + "/kg");
    if (item.pond_name) lines.push(item.pond_name);
    lines.push("*" + rp(item.line_total_rp) + "*");
    lines.push("");
  }
  lines.push("Total: " + rp(sale.total_rp));
  lines.push(paymentLabel(sale.payment_method) + ": " + rp(sale.paid_rp));
  lines.push("Kembalian: " + rp(Math.max(0, sale.paid_rp - sale.total_rp)));
  lines.push("");
  lines.push("Terima kasih sudah berbelanja.");
  return lines.filter((line, index) => line !== "" || lines[index - 1] !== "").join("\n");
}

export function sendReceiptWhatsApp(sale: Sale, rawPhone: string) {
  const phone = whatsAppPhone(rawPhone);
  window.location.assign("https://wa.me/" + phone + "?text=" + encodeURIComponent(receiptText(sale)));
}
