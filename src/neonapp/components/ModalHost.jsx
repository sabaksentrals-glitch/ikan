// @ts-nocheck
import * as React from "react";
import { useNavigate } from "./../lib/router.jsx";
import {
  useIkanin,
  productOf,
  stockOf,
  rp,
  nowLocal,
  dateText,
  fmtTime,
  cartTotal,
  todayWIB,
  lineTotal,
  kg,
  cartGrams,
  paymentLabel,
  priceForKg,
  groupedPonds,
} from "../lib/store.js";
import {
  Landmark,
  LogOut,
  Camera,
  Images,
  LayoutDashboard,
  Pencil,
  Check,
  CircleUserRound,
  Banknote,
  ArrowRight,
  QrCode,
  Settings,
  Repeat2,
  Info,
  Trash2,
  RotateCcw,
  Weight,
  X,
  Store,
  Printer,
  Plus,
  Download,
} from "lucide-react";
import exifr from "exifr";
import piexif from "piexifjs";
import { AttentionList } from "./Attention.jsx";
import { FishThumb } from "./FishArt.jsx";
import { downloadBlob, receiptText, waHref, downloadReceiptImage } from "../lib/download.js";
function NativeDialog({ open, onClose, children }) {
  const ref = React.useRef(null);
  const pending = useIkanin((s) => s.pending);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {open ? (
        <fieldset className="form-fieldset" disabled={pending}>
          {children}
        </fieldset>
      ) : null}
    </dialog>
  );
}
function ModalHeader({ title, sub }) {
  const closeModal = useIkanin((s) => s.closeModal);
  return (
    <div className="modal-header">
      <div>
        <h2 id="modal-title">{title}</h2>
        {sub ? <p>{sub}</p> : null}
      </div>
      <button
        className="modal-close"
        type="button"
        onClick={closeModal}
        aria-label="Tutup dialog"
      >
        <X />
      </button>
    </div>
  );
}
var MAX_EDGE = 1600;
var MAX_PHOTOS = 4;
function photoLimit() {
  return MAX_PHOTOS;
}
const OFFSET_TAG = 36881;
if (!piexif.TAGS.Exif[OFFSET_TAG]) piexif.TAGS.Exif[OFFSET_TAG] = { name: "OffsetTimeOriginal", type: "Ascii" };
function withOriginalExif(jpeg, stamp) {
  const exif = { [piexif.ExifIFD.DateTimeOriginal]: stamp.dateTime };
  if (stamp.offset) exif[OFFSET_TAG] = stamp.offset;
  const dump = piexif.dump({ "0th": {}, Exif: exif, GPS: {}, "1st": {} });
  return piexif.insert(dump, jpeg);
}
async function compressImage(file, stamp) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Foto tidak bisa dibaca."));
      image.src = url;
    });
    let width = img.naturalWidth || img.width;
    let height = img.naturalHeight || img.height;
    if (!width || !height) throw new Error("Foto tidak valid.");
    if (width > MAX_EDGE || height > MAX_EDGE) {
      const scale = Math.min(MAX_EDGE / width, MAX_EDGE / height);
      width = Math.round(width * scale);
      height = Math.round(height * scale);
    }
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Gagal memproses foto.");
    ctx.drawImage(img, 0, 0, width, height);
    if (stamp?.dateTime) {
      const jpeg = canvas.toDataURL("image/jpeg", 0.8);
      return withOriginalExif(jpeg, stamp);
    }
    const webp = canvas.toDataURL("image/webp", 0.8);
    return webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/jpeg", 0.8);
  } finally {
    URL.revokeObjectURL(url);
  }
}
const PHOTO_TOO_OLD = "Foto harus diambil langsung dari kamera (maks. 10 menit).";
function exifTakenAt(parsed) {
  const raw = parsed?.DateTimeOriginal;
  if (!raw) return null;
  const offset = typeof parsed.OffsetTimeOriginal === "string" && /^[+-]\d{2}:\d{2}$/.test(parsed.OffsetTimeOriginal)
    ? parsed.OffsetTimeOriginal
    : "+07:00";
  const match = String(raw).match(/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/);
  if (!match) return null;
  const at = Date.parse(`${match[1]}-${match[2]}-${match[3]}T${match[4]}:${match[5]}:${match[6]}${offset}`);
  return Number.isNaN(at) ? null : at;
}
async function filesToPhotos(files, current) {
  const next = [...current];
  const rejected = [];
  for (const file of Array.from(files)) {
    if (next.length >= MAX_PHOTOS) break;
    if (!file.type.startsWith("image/")) throw new Error("File bukan foto.");
    let taken = null;
    let stamp = null;
    try {
      const parsed = await exifr.parse(file, {
        pick: ["DateTimeOriginal", "OffsetTimeOriginal"],
        reviveValues: false,
      });
      taken = exifTakenAt(parsed);
      const dateTime = String(parsed?.DateTimeOriginal || "");
      if (/^\d{4}:\d{2}:\d{2}[ T]\d{2}:\d{2}:\d{2}/.test(dateTime)) {
        const offset = typeof parsed?.OffsetTimeOriginal === "string" && /^[+-]\d{2}:\d{2}$/.test(parsed.OffsetTimeOriginal)
          ? parsed.OffsetTimeOriginal
          : "";
        stamp = { dateTime: dateTime.slice(0, 19).replace("T", " "), offset };
      }
    } catch {
      taken = null;
    }
    if (taken != null && Date.now() - taken > 10 * 60 * 1000) {
      rejected.push(PHOTO_TOO_OLD);
      continue;
    }
    if (taken == null && Date.now() - (file.lastModified || 0) > 3e5)
      throw new Error("Foto harus baru dari kamera. Jangan ambil dari galeri.");
    next.push(await compressImage(file, stamp));
  }
  return { next, rejected };
}
function PhotoAttach({ photos, onChange, required = false, serverRejection = null }) {
  const cameraRef = React.useRef(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const [rejected, setRejected] = React.useState([]);
  const limit = photoLimit();
  React.useEffect(() => {
    if (!serverRejection?.id) return;
    setRejected((prev) => {
      if (prev.some((item) => String(item.id || "").startsWith(serverRejection.id))) return prev;
      const count = serverRejection.count || 1;
      const slots = Array.from({ length: count }, (_, n) => ({
        id: serverRejection.id + "-" + n,
        message: serverRejection.message,
      }));
      return [...prev, ...slots];
    });
  }, [serverRejection]);
  async function addFiles(list) {
    if (!list?.length) return;
    setBusy(true);
    setError("");
    try {
      const result = await filesToPhotos(list, photos);
      onChange(result.next);
      if (result.rejected.length) setRejected((prev) => [...prev, ...result.rejected]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Foto ditolak. Gunakan kamera.",
      );
    } finally {
      setBusy(false);
      if (cameraRef.current) cameraRef.current.value = "";
    }
  }
  return (
    <div className="photo-attach">
      <div className="field-label">
        {"Dokumentasi kamera "}
        {required ? "*" : ""}
      </div>
      <p className="muted small">
        {"Wajib foto langsung dari kamera, bukan galeri. "}
        {photos.length}
        {"/"}
        {limit}
        {" foto."}
      </p>
      <div className="photo-actions">
        <button
          className="button primary"
          type="button"
          disabled={busy || photos.length >= limit}
          onClick={() => cameraRef.current?.click()}
        >
          <Camera />
          {" Ambil foto kamera"}
        </button>
      </div>
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden={true}
        onChange={(e) => void addFiles(e.target.files)}
      />
      {error ? <p className="form-error">{error}</p> : null}
      {photos.length || rejected.length ? (
        <div className="photo-grid">
          {photos.map((src, i) => (
            <div key={i} className="photo-chip">
              <img src={src} alt={"Bukti kamera " + (i + 1)} loading="lazy" decoding="async" />
              <button
                type="button"
                className="photo-remove"
                aria-label={"Hapus foto " + (i + 1)}
                onClick={() => onChange(photos.filter((_, j) => j !== i))}
              >
                <X />
              </button>
            </div>
          ))}
          {rejected.map((item, i) => {
            const message = typeof item === "string" ? item : item.message;
            return (
            <div key={item.id || "rejected-" + i} className="photo-chip is-error" role="alert">
              <p>{message}</p>
              <button
                type="button"
                className="photo-remove"
                aria-label="Tutup pesan foto"
                onClick={() => setRejected((prev) => prev.filter((_, j) => j !== i))}
              >
                <X />
              </button>
            </div>
            );
          })}
        </div>
      ) : (
        <p className="muted small">{"Belum ada foto kamera."}</p>
      )}
    </div>
  );
}
function ReceiptView({ sale }) {
  return (
    <div className="receipt">
      <div className="receipt-head">
        <img className="receipt-logo" src="/logo-mark-192.png" alt="" width="48" height="48" />
        <h3>{"Penjualan Ikan Sidiq"}</h3>
        <p>
          {"Perikanan Sabak Sentral"}
          <br />
          {sale.receipt_no.replace(/^IKN-/, "PIS-")}
          <br />
          {dateText(sale.occurred_at)}
          {" · "}
          {fmtTime(sale.occurred_at)}
          {" WIB"}
          {sale.cashier_name ? (
            <>
              <br />
              {"Kasir: "}
              {sale.cashier_name}
            </>
          ) : null}
          {sale.pic_name ? (
            <>
              <br />
              {"PJ: "}
              {sale.pic_name}
            </>
          ) : null}
          {sale.scale_note ? (
            <>
              <br />
              {sale.scale_note}
            </>
          ) : null}
        </p>
      </div>
      <div className="receipt-line">
        <span>{"Pelanggan"}</span>
        <span>
          {sale.customer_label || "Umum"}
          {sale.customer_phone ? " · " + sale.customer_phone : ""}
        </span>
      </div>
      {sale.items.map((i, idx) => (
        <div key={idx} className="receipt-item">
          <div>
            <strong>{i.product_name}</strong>
            <strong>{rp(i.line_total_rp)}</strong>
          </div>
          <small>
            {kg(i.grams)}
            {" × "}
            {rp(i.unit_price_kg_rp)}
            {"/kg"}
            {i.pieces ? " · " + i.pieces + " ekor" : ""}
            {i.pond_name ? " · " + i.pond_name : ""}
            {i.weight_source === "estimated" ? " · berat estimasi" : ""}
          </small>
        </div>
      ))}
      <div className="receipt-total">
        <div className="receipt-line">
          <span>{"Total"}</span>
          <span>{rp(sale.total_rp)}</span>
        </div>
        {sale.payment_method === "hutang" && !sale.debt_cleared_at ? null : (
          <>
            <div className="receipt-line">
              <span>{"Dibayar"}</span>
              <span>{rp(sale.paid_rp)}</span>
            </div>
            <div className="receipt-line">
              <span>{"Kembalian"}</span>
              <span>{rp(Math.max(0, (sale.paid_rp || 0) - (sale.total_rp || 0)))}</span>
            </div>
          </>
        )}
        <div className="receipt-line">
          <span>{"Status"}</span>
          <span>
            {sale.payment_method === "hutang"
              ? sale.debt_cleared_at
                ? "Hutang · Lunas"
                : "Hutang · Belum lunas"
              : paymentLabel(sale.payment_method) + " · Lunas"}
          </span>
        </div>
      </div>
      <div className="receipt-note">
        {"Terima kasih sudah berbelanja."}
        <br />
        {"Sampai bertemu kembali!"}
      </div>
      {sale.photos?.length ? (
        <div className="receipt-photos">
          {sale.photos.map((src, i) => (
            <img key={i} src={src} alt={"Bukti foto " + (i + 1)} loading="lazy" decoding="async" />
          ))}
        </div>
      ) : null}
    </div>
  );
}
function receiptHtml(sale) {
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
      @media print { .no-print{display:none} }
    </style></head><body>
    <div class="head">
      <h3>Penjualan Ikan Sidiq</h3>
      <p>Perikanan Sabak Sentral<br>${esc(sale.receipt_no.replace(/^IKN-/, "PIS-"))}<br>
      ${esc(dateText(sale.occurred_at))} · ${esc(fmtTime(sale.occurred_at))} WIB
      ${sale.cashier_name ? "<br>Kasir: " + esc(sale.cashier_name) : ""}</p>
    </div>
    <div class="line"><span>Pelanggan</span><span>${esc(sale.customer_label || "Umum")}</span></div>
    ${items}
    <div class="total">
      <div class="line"><span>Total</span><span>${esc(rp(sale.total_rp))}</span></div>
      <div class="line"><span>${esc(paymentLabel(sale.payment_method))}</span><span>${esc(rp(sale.paid_rp))}</span></div>
      <div class="line"><span>Kembalian</span><span>${esc(rp(sale.paid_rp - sale.total_rp))}</span></div>
    </div>
    <p class="note">Terima kasih sudah berbelanja.</p>
    </body></html>`;
}
function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
function printReceipt(sale) {
  const html = receiptHtml(sale);
  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.style.cssText =
    "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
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
  window.setTimeout(() => {
    try {
      win.focus();
      win.print();
    } catch {
      downloadReceipt(sale);
    }
    window.setTimeout(() => iframe.remove(), 1500);
  }, 300);
  return true;
}
function downloadReceipt(sale) {
  downloadBlob(
    new Blob([receiptHtml(sale)], {
      type: "text/html;charset=utf-8",
    }),
    sale.receipt_no.replace(/^IKN-/, "PIS-") + ".html",
  );
}
function ModalHost() {
  const modal = useIkanin((s) => s.modal);
  const closeModal = useIkanin((s) => s.closeModal);
  const shop = useIkanin((s) => s.shop);
  const open = modal.kind !== "none";
  return (
    <NativeDialog open={open} onClose={closeModal}>
      {modal.kind === "product-form" ? (
        <ProductForm
          product={modal.productId ? productOf(shop, modal.productId) : void 0}
        />
      ) : null}
      {modal.kind === "batch-form" ? (
        <BatchForm productId={modal.productId} />
      ) : null}
      {modal.kind === "product-detail" && modal.productId ? (
        <ProductDetail id={modal.productId} />
      ) : null}
      {modal.kind === "toggle-product" && modal.productId ? (
        <ToggleProduct id={modal.productId} />
      ) : null}
      {modal.kind === "add-cart" && modal.productId ? (
        <AddCart id={modal.productId} />
      ) : null}
      {modal.kind === "checkout" ? <CheckoutForm /> : null}
      {modal.kind === "receipt" ? <ReceiptModal id={modal.saleId} /> : null}
      {modal.kind === "account" ? <AccountModal /> : null}
      {modal.kind === "notifications" ? <NotificationsModal /> : null}
      {modal.kind === "cart" ? <CartModal /> : null}
      {modal.kind === "scale" ? <ScaleModal /> : null}
      {modal.kind === "reset-demo" ? <ResetModal /> : null}
      {modal.kind === "sale-edit" ? <SaleEditForm id={modal.saleId} /> : null}
      {modal.kind === "sale-delete" ? (
        <SaleDeleteForm id={modal.saleId} />
      ) : null}
      {modal.kind === "sale-photos" ? <SalePhotos id={modal.saleId} /> : null}
      {modal.kind === "pond-form" ? <PondForm /> : null}
    </NativeDialog>
  );
}
function FormError({ message }) {
  if (!message) return null;
  return (
    <div className="form-error" role="alert">
      {message}
    </div>
  );
}
function ProductForm({ product }) {
  const shop = useIkanin((s) => s.shop);
  const saveProduct = useIkanin((s) => s.saveProduct);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const [photo, setPhoto] = React.useState(product?.photo || "");
  const [error, setError] = React.useState("");
  async function onFile(file) {
    if (!file) return;
    try {
      setPhoto(await compressImage(file));
      setError("");
    } catch {
      setError("Foto tidak dapat dibaca.");
    }
  }
  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      const name = String(fd.get("name") || "").trim();
      const category = String(fd.get("category") || "").trim();
      if (!name || !category)
        throw new Error("Nama dan kategori tidak boleh kosong.");
      const breaks = (shop.price_breaks || [1, 5, 10]).map(Number).filter((n) => n > 0).sort((a, b) => a - b);
      const tiers = breaks.slice(1).map((min) => ({
        min_kg: min,
        price_per_kg_rp: Number(fd.get("tier-" + min)) || Number(fd.get("price")),
      }));
      await saveProduct({
        id: product?.id || null,
        name,
        category,
        price_per_kg_rp: Number(fd.get("price")),
        price_tiers: tiers,
        low_stock_grams: Math.round(Number(fd.get("low")) * 1e3),
        average_grams_each: Number(fd.get("average")),
        photo,
      });
      showToast("Katalog berhasil diperbarui.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan.");
    }
  }
  return (
    <>
      <ModalHeader
        title={product ? "Edit jenis ikan" : "Tambah jenis ikan"}
        sub="Harga dan batas minimum stok dapat diubah kapan saja."
      />
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="p-name">{"Nama ikan"}</label>
            <input
              id="p-name"
              name="name"
              maxLength={60}
              defaultValue={product?.name || ""}
              placeholder="Contoh: Nila merah"
              required={true}
            />
          </div>
          <div className="field">
            <label htmlFor="p-category">{"Kategori"}</label>
            <input
              id="p-category"
              name="category"
              maxLength={60}
              defaultValue={product?.category || "Air tawar"}
              required={true}
            />
          </div>
        </div>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="p-price">{"Harga per kg (Rp)"}</label>
            <input
              id="p-price"
              name="price"
              inputMode="numeric"
              type="number"
              min={1}
              max={1e8}
              step={1}
              defaultValue={product?.price_per_kg_rp || ""}
              required={true}
            />
          </div>
          <div className="field">
            <label htmlFor="p-low">{"Stok minimum (kg)"}</label>
            <input
              id="p-low"
              name="low"
              type="number"
              inputMode="decimal"
              min={0}
              max={1e6}
              step={0.001}
              defaultValue={(product?.low_stock_grams ?? 1e4) / 1e3}
              required={true}
            />
          </div>
        </div>
        {(shop.price_breaks || [1, 5, 10]).slice(1).map((min) => (
          <div className="field" key={min}>
            <label htmlFor={"tier-" + min}>{"Harga /kg mulai " + min + " kg"}</label>
            <input
              id={"tier-" + min}
              name={"tier-" + min}
              type="number"
              min={0}
              step={1}
              defaultValue={(product?.price_tiers || []).find((row) => Number(row.min_kg) === Number(min))?.price_per_kg_rp || ""}
            />
          </div>
        ))}
        <div className="field">
          <label htmlFor="p-average">{"Estimasi berat per ekor (gram)"}</label>
          <input
            id="p-average"
            name="average"
            type="number"
            inputMode="numeric"
            min={1}
            max={1e6}
            step={1}
            defaultValue={product?.average_grams_each || 500}
            required={true}
          />
          <small>
            {
              "Dipakai hanya ketika kasir memilih mode jumlah ekor; hasilnya ditandai sebagai estimasi."
            }
          </small>
        </div>
        <div className="field">
          <label htmlFor="p-photo">{"Foto ikan (opsional)"}</label>
          <input
            id="p-photo"
            name="photo"
            type="file"
            accept="image/*"
            capture="environment"
            onChange={(e) => void onFile(e.target.files?.[0])}
          />
          <small>
            {
              "Ambil foto kamera jenis ikan. Foto lama tetap dipakai jika tidak diganti."
            }
          </small>
        </div>
        <div className="modal-actions">
          <button type="button" className="button" onClick={closeModal}>
            {"Batal"}
          </button>
          <button type="submit" className="button primary">
            {"Simpan ikan"}
          </button>
        </div>
      </form>
    </>
  );
}
function BatchForm({ productId }) {
  const shop = useIkanin((s) => s.shop);
  const receiveBatch = useIkanin((s) => s.receiveBatch);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const [error, setError] = React.useState("");
  const [photos, setPhotos] = React.useState([]);
  const suppliers = React.useMemo(
    () => [
      ...new Set(shop.batches.map((b) => b.supplier_name).filter(Boolean)),
    ],
    [shop.batches],
  );
  const active = shop.products.filter((p) => p.active);
  const groups = groupedPonds(shop);
  const today = todayWIB();
  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      if (!photos.length) throw new Error("Ambil foto kamera stok masuk.");
      await receiveBatch({
        product_id: String(fd.get("product_id")),
        pond_id: String(fd.get("pond_id")),
        initial_grams: Math.round(Number(fd.get("weight")) * 1e3),
        cost_per_kg_rp: Number(fd.get("cost") || 0),
        supplier_name: String(fd.get("supplier_name") || "").trim(),
        pic_name: String(fd.get("pic_name") || "").trim(),
        received_on: String(fd.get("received_on")),
        expires_on: String(fd.get("expires_on")),
        batch_code: String(fd.get("batch_code") || "").trim(),
        photos,
      });
      showToast("Stok masuk berhasil dicatat.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan.");
    }
  }
  return (
    <>
      <ModalHeader
        title="Stok masuk"
        sub="Catat satu jenis ikan untuk setiap batch penerimaan."
      />
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="b-product">{"Jenis ikan"}</label>
          <select
            id="b-product"
            name="product_id"
            required={true}
            defaultValue={productId || active[0]?.id}
          >
            {active.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="b-pond">{"Kolam bioflok"}</label>
          <select
            id="b-pond"
            name="pond_id"
            required={true}
            defaultValue={groups[0]?.canonicalId}
          >
            {groups.map((pond) => (
              <option key={pond.canonicalId} value={pond.canonicalId}>
                {pond.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="b-weight">{"Berat masuk (kg)"}</label>
            <input
              id="b-weight"
              name="weight"
              type="number"
              inputMode="decimal"
              min={0.001}
              max={1e6}
              step={0.001}
              required={true}
            />
          </div>
          <div className="field">
            <label htmlFor="b-cost">{"Biaya per kg (Rp)"}</label>
            <input
              id="b-cost"
              name="cost"
              type="number"
              inputMode="numeric"
              min={0}
              max={1e8}
              step={1}
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="b-pic">{"Penanggung jawab"}</label>
          <select id="b-pic" name="pic_name" required defaultValue="">
            <option value="">{"Pilih PJ"}</option>
            {(shop.officers || []).filter((o) => o.active !== false).map((o) => (
              <option key={o.id} value={o.name}>{o.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="b-supplier">{"Supplier (opsional)"}</label>
          <input
            id="b-supplier"
            name="supplier_name"
            maxLength={80}
            placeholder="Nama pemasok"
            list="supplier-names"
          />
          <datalist id="supplier-names">
            {suppliers.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
        </div>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="b-in">{"Tanggal masuk"}</label>
            <input
              id="b-in"
              name="received_on"
              type="date"
              max={today}
              defaultValue={today}
              required={true}
            />
          </div>
          <div className="field">
            <label htmlFor="b-exp">{"Batas simpan"}</label>
            <input
              id="b-exp"
              name="expires_on"
              type="date"
              min={today}
              required={true}
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="b-code">{"Kode batch (opsional)"}</label>
          <input
            id="b-code"
            name="batch_code"
            maxLength={50}
            placeholder="Dibuat otomatis jika kosong"
          />
          <small>
            {
              "Tentukan batas simpan berdasarkan kondisi ikan dan penyimpanan toko."
            }
          </small>
        </div>
        <PhotoAttach photos={photos} onChange={setPhotos} required={true} />
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            {"Batal"}
          </button>
          <button
            className="button primary"
            type="submit"
            disabled={!active.length}
          >
            {"Simpan stok masuk"}
          </button>
        </div>
      </form>
    </>
  );
}
function ProductDetail({ id }) {
  const shop = useIkanin((s) => s.shop);
  const openModal = useIkanin((s) => s.openModal);
  const closeModal = useIkanin((s) => s.closeModal);
  const p = productOf(shop, id);
  if (!p) return null;
  const batches = shop.batches.filter(
    (b) =>
      b.product_id === id &&
      b.remaining_grams > 0 &&
      b.expires_on >= todayWIB(),
  ).length;
  return (
    <>
      <ModalHeader title={p.name} sub={p.category} />
      <div className="sale-input-header">
        <FishThumb product={p} />
        <div>
          <strong>
            {rp(p.price_per_kg_rp)}
            {" / kg"}
          </strong>
          <p>
            {"Stok siap jual "}
            {kg(stockOf(shop, id))}
          </p>
        </div>
      </div>
      <div className="receipt-line">
        <span>{"Stok minimum"}</span>
        <strong>{kg(p.low_stock_grams)}</strong>
      </div>
      <div className="receipt-line">
        <span>{"Estimasi per ekor"}</span>
        <strong>
          {p.average_grams_each.toLocaleString("id-ID")}
          {" gram"}
        </strong>
      </div>
      <div className="receipt-line">
        <span>{"Batch siap jual"}</span>
        <strong>{batches}</strong>
      </div>
      <div className="modal-actions">
        <button className="button" type="button" onClick={closeModal}>
          {"Tutup"}
        </button>
        <button
          className="button primary"
          type="button"
          onClick={() =>
            openModal({
              kind: "product-form",
              productId: id,
            })
          }
        >
          {"Edit ikan"}
        </button>
      </div>
    </>
  );
}
function ToggleProduct({ id }) {
  const shop = useIkanin((s) => s.shop);
  const toggleProduct = useIkanin((s) => s.toggleProduct);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const p = productOf(shop, id);
  if (!p) return null;
  return (
    <>
      <ModalHeader title={p.active ? "Nonaktifkan ikan?" : "Aktifkan ikan?"} />
      <p
        className="muted"
        style={{
          fontSize: ".875rem",
          lineHeight: 1.7,
        }}
      >
        {p.name}{" "}
        {p.active
          ? "akan disembunyikan dari kasir. Stok dan riwayat transaksi tetap tersimpan."
          : "akan kembali tersedia untuk penjualan sesuai stok."}
      </p>
      <div className="modal-actions">
        <button className="button" type="button" onClick={closeModal}>
          {"Batal"}
        </button>
        <button
          className="button primary"
          type="button"
          onClick={async () => {
            const saved = await toggleProduct(id);
            if (saved) showToast("Status ikan berhasil diperbarui.");
          }}
        >
          {p.active ? "Nonaktifkan" : "Aktifkan"}
        </button>
      </div>
    </>
  );
}
function AddCart({ id }) {
  const shop = useIkanin((s) => s.shop);
  const cart = useIkanin((s) => s.cart);
  const addToCart = useIkanin((s) => s.addToCart);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const p = productOf(shop, id);
  const [mode, setMode] = React.useState("measured");
  const [kgVal, setKgVal] = React.useState("");
  const [pieces, setPieces] = React.useState("");
  const [average, setAverage] = React.useState(
    String(p?.average_grams_each ?? 500),
  );
  const [error, setError] = React.useState("");
  const groups = groupedPonds(shop)
    .map((group) => ({
      ...group,
      grams: group.ids.reduce(
        (sum, pond) => sum + Math.max(0, stockOf(shop, id, todayWIB(), pond) - cartGrams(cart, id, pond)),
        0,
      ),
    }))
    .filter((group) => group.grams > 0);
  const [pondKey, setPondKey] = React.useState(groups[0]?.key || "");
  if (!p) return null;
  const selected = groups.find((group) => group.key === pondKey) || groups[0];
  const available = selected?.grams || 0;
  const grams =
    mode === "measured"
      ? Math.round(Number(kgVal || 0) * 1e3)
      : (Number(pieces) || 0) * (Number(average) || 0);
  const total = lineTotal(grams, priceForKg(p, grams, shop));
  function onSubmit(e) {
    e.preventDefault();
    try {
      if (!selected) throw new Error("Pilih kolam yang akan dijual.");
      if (grams <= 0 || grams > available)
        throw new Error(
          "Berat harus lebih dari nol dan tidak melebihi stok kolam.",
        );
      let need = grams;
      const ordered = [selected.canonicalId, ...selected.ids.filter((pond) => pond !== selected.canonicalId)];
      const parts = [];
      for (const pond of ordered) {
        const left = Math.max(0, stockOf(shop, id, todayWIB(), pond) - cartGrams(cart, id, pond));
        const take = Math.min(need, left);
        if (take > 0) parts.push({ pond_id: pond, grams: take });
        need -= take;
      }
      if (need > 0) throw new Error("Stok kolam tidak cukup.");
      parts.forEach((part, index) =>
        addToCart({
          product_id: id,
          pond_id: part.pond_id,
          grams: part.grams,
          pieces: index === 0 ? Number(pieces) || null : null,
          estimated_grams_each: mode === "estimated" ? Number(average) || null : null,
          weight_source: mode,
        }),
      );
      showToast(p.name + " ditambahkan ke keranjang.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Tidak dapat menambah.");
    }
  }
  return (
    <>
      <ModalHeader title="Tambahkan ke pesanan" />
      <FormError message={error} />
      <div className="sale-input-header">
        <FishThumb product={p} />
        <div>
          <strong>{p.name}</strong>
          <p>
            {rp(priceForKg(p, grams || 1000, shop))}
            {" / kg · tersedia "}
            {kg(available)}
          </p>
        </div>
      </div>
      <form
        onSubmit={onSubmit}
        style={{
          marginTop: 4,
        }}
      >
        <div className="field">
          <label htmlFor="sale-pond">{"Jual dari kolam"}</label>
          <select
            id="sale-pond"
            value={selected?.key || ""}
            required={true}
            onChange={(e) => setPondKey(e.target.value)}
          >
            {groups.length ? (
              groups.map((row) => (
                <option key={row.key} value={row.key}>
                  {row.name}
                  {" · sisa "}
                  {kg(row.grams)}
                </option>
              ))
            ) : (
              <option value="">{"Stok kolam habis"}</option>
            )}
          </select>
        </div>
        <div className="tabs" role="group" aria-label="Dasar input penjualan">
          <button
            className={"tab" + (mode === "measured" ? " active" : "")}
            type="button"
            aria-pressed={mode === "measured"}
            onClick={() => setMode("measured")}
          >
            {"Berat timbangan"}
          </button>
          <button
            className={"tab" + (mode === "estimated" ? " active" : "")}
            type="button"
            aria-pressed={mode === "estimated"}
            onClick={() => setMode("estimated")}
          >
            {"Jumlah ekor"}
          </button>
        </div>
        <div
          style={{
            marginTop: 16,
          }}
        >
          {mode === "measured" ? (
            <div className="field-grid">
              <div className="field">
                <label htmlFor="w-kg">{"Berat bersih (kg)"}</label>
                <div className="input-unit">
                  <input
                    id="w-kg"
                    name="kg"
                    type="number"
                    inputMode="decimal"
                    min={0.001}
                    max={1e6}
                    step={0.001}
                    required={true}
                    autoFocus={true}
                    value={kgVal}
                    onChange={(e) => setKgVal(e.target.value)}
                  />
                  <span>{"kg"}</span>
                </div>
              </div>
              <div className="field">
                <label htmlFor="w-count">{"Jumlah ekor (opsional)"}</label>
                <input
                  id="w-count"
                  name="pieces"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={1e6}
                  step={1}
                  placeholder="Contoh: 5"
                  value={pieces}
                  onChange={(e) => setPieces(e.target.value)}
                />
              </div>
            </div>
          ) : (
            <>
              <div className="field-grid">
                <div className="field">
                  <label htmlFor="w-count">{"Jumlah ekor"}</label>
                  <input
                    id="w-count"
                    name="pieces"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={1e6}
                    step={1}
                    required={true}
                    autoFocus={true}
                    value={pieces}
                    onChange={(e) => setPieces(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="w-average">{"Estimasi gram per ekor"}</label>
                  <input
                    id="w-average"
                    name="average"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={1e6}
                    step={1}
                    required={true}
                    value={average}
                    onChange={(e) => setAverage(e.target.value)}
                  />
                </div>
              </div>
              <div className="info-callout warn">
                <Info />
                {
                  "Harga tetap per kilogram. Jumlah ekor × estimasi berat menjadi dasar tagihan dan pengurangan stok. Gunakan berat timbangan untuk hasil akurat."
                }
              </div>
            </>
          )}
          <div className="calculated-total">
            <span>{"Subtotal"}</span>
            <strong>{rp(total)}</strong>
          </div>
          <div className="modal-actions spread">
            <button className="button" type="button" onClick={closeModal}>
              {"Batal"}
            </button>
            <button className="button primary" type="submit">
              <Plus />
              {" Tambah pesanan"}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
function CartBody() {
  const shop = useIkanin((s) => s.shop);
  const cart = useIkanin((s) => s.cart);
  const customer = useIkanin((s) => s.customer);
  const customerPhone = useIkanin((s) => s.customerPhone);
  const picName = useIkanin((s) => s.picName);
  const scaleNote = useIkanin((s) => s.scaleNote);
  const payment = useIkanin((s) => s.payment);
  const saleDate = useIkanin((s) => s.saleDate);
  const setCustomer = useIkanin((s) => s.setCustomer);
  const setCustomerPhone = useIkanin((s) => s.setCustomerPhone);
  const setPicName = useIkanin((s) => s.setPicName);
  const setScaleNote = useIkanin((s) => s.setScaleNote);
  const setPayment = useIkanin((s) => s.setPayment);
  const setSaleDate = useIkanin((s) => s.setSaleDate);
  const removeCart = useIkanin((s) => s.removeCart);
  const openModal = useIkanin((s) => s.openModal);
  const total = cartTotal(shop, cart);
  const officers = (shop.officers || []).filter((row) => row.active !== false);
  const methods = [
    ["cash", "Tunai"],
    ["qris", "QRIS"],
    ["transfer", "Transfer"],
    ["hutang", "Hutang"],
  ];
  return (
    <>
      <div className="cart-meta">
        <div className="field">
          <label htmlFor="saved-customer">{"Pelanggan tersimpan"}</label>
          <select
            id="saved-customer"
            value=""
            onChange={(e) => {
              const row = (shop.customers || []).find((item) => item.id === e.target.value);
              if (!row) return;
              setCustomer(row.name);
              setCustomerPhone(row.phone || "");
            }}
          >
            <option value="">{"Pilih atau ketik di bawah"}</option>
            {(shop.customers || []).map((row) => (
              <option key={row.id} value={row.id}>{row.name}{row.phone ? " · " + row.phone : ""}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="customer">{"Nama pelanggan"}</label>
          <input
            id="customer"
            maxLength={80}
            placeholder="Nama pembeli atau Umum"
            value={customer}
            list="customer-names"
            onChange={(e) => {
              const name = e.target.value;
              setCustomer(name);
              const row = (shop.customers || []).find((item) => item.name === name);
              if (row?.phone) setCustomerPhone(row.phone);
            }}
          />
          <datalist id="customer-names">
            {(shop.customers || []).map((row) => (
              <option key={row.id} value={row.name}>{row.phone}</option>
            ))}
          </datalist>
        </div>
        <div className="field">
          <label htmlFor="cart-wa">{"WhatsApp"}</label>
          <input id="cart-wa" value={customerPhone || ""} placeholder="08…" onChange={(e) => setCustomerPhone(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="cart-pic">{"Penanggung jawab"}</label>
          <select id="cart-pic" value={picName || ""} onChange={(e) => setPicName(e.target.value)} required>
            <option value="">{"Pilih PJ"}</option>
            {officers.map((row) => (
              <option key={row.id} value={row.name}>{row.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>{"Metode bayar"}</label>
          <div className="payment-methods">
            {methods.map(([value, label]) => (
              <button key={value} type="button" className={"payment-option" + (payment === value ? " active" : "")} onClick={() => setPayment(value)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <label htmlFor="cart-note">{"Keterangan timbangan"}</label>
          <input id="cart-note" value={scaleNote || ""} placeholder="Contoh: dua setengah ons" onChange={(e) => setScaleNote(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="sale-date">{"Tanggal transaksi · WIB"}</label>
          <input
            id="sale-date"
            type="datetime-local"
            value={saleDate}
            max={nowLocal()}
            required={true}
            onChange={(e) => setSaleDate(e.target.value)}
          />
        </div>
      </div>
      {cart.length ? (
      <div className="cart-items">
        {cart.map((x, i) => {
          const p = productOf(shop, x.product_id);
          return (
            <div key={i} className="cart-item">
              <FishThumb product={p} />
              <div>
                <strong>{p?.name}</strong>
                <p>
                  {kg(x.grams)}
                  {x.pieces ? " · " + x.pieces + " ekor" : ""}
                  {x.pond_id
                    ? " · " +
                      (shop.ponds?.find((pond) => pond.id === x.pond_id)?.name ||
                        "Kolam")
                    : ""}
                  <br />
                  {rp(priceForKg(p, x.grams, shop))}
                  {"/kg"}
                  {x.weight_source === "estimated" ? (
                    <>
                      <br />
                      <span className="pill warn">{"Berat estimasi"}</span>
                    </>
                  ) : null}
                </p>
              </div>
              <div className="cart-item-right">
                <strong className="money">
                  {rp(lineTotal(x.grams, priceForKg(p, x.grams, shop)))}
                </strong>
                <button
                  type="button"
                  aria-label={"Hapus " + (p?.name || "") + " dari keranjang"}
                  onClick={() => removeCart(i)}
                >
                  <Trash2 />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      ) : (
        <div className="cart-empty">
          <Store />
          <p>Keranjang masih kosong. Pilih ikan untuk memulai transaksi.</p>
        </div>
      )}
      <div className="cart-total">
        <div className="subtotal">
          <span>{"Total berat"}</span>
          <strong>{kg(cart.reduce((s, x) => s + x.grams, 0))}</strong>
        </div>
        <div className="grand-total">
          <span>{"Total bayar"}</span>
          <strong className="money">{rp(total)}</strong>
        </div>
        <button
          className="button primary block"
          type="button"
          disabled={!cart.length || shop.kasir_open === false}
          onClick={() =>
            openModal({
              kind: "checkout",
            })
          }
        >
          {shop.kasir_open === false ? "Kasir dimatikan" : "Bayar sekarang "}
          {shop.kasir_open === false ? null : <ArrowRight />}
        </button>
        <p className="cart-footer">
          {"Harga per kg mengikuti berat. Stok diambil FIFO."}
        </p>
      </div>
    </>
  );
}
function CartPanel() {
  const cart = useIkanin((s) => s.cart);
  return (
    <section className="panel cart">
      <div className="panel-head">
        <div className="panel-title">
          <h2>{"Keranjang"}</h2>
          <p>{"Pesanan baru"}</p>
        </div>
        <span className="cart-count">{cart.length}</span>
      </div>
      <CartBody />
    </section>
  );
}
function CartModal() {
  return (
    <>
      <ModalHeader title="Keranjang" />
      <div className="cart-in-dialog">
        <CartPanel />
      </div>
    </>
  );
}
function CheckoutForm() {
  const shop = useIkanin((s) => s.shop);
  const cart = useIkanin((s) => s.cart);
  const customer = useIkanin((s) => s.customer);
  const saleDate = useIkanin((s) => s.saleDate);
  const payment = useIkanin((s) => s.payment);
  const saleKey = useIkanin((s) => s.saleKey);
  const session = useIkanin((s) => s.session);
  const setPayment = useIkanin((s) => s.setPayment);
  const completeSale = useIkanin((s) => s.completeSale);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const total = cartTotal(shop, cart);
  const picName = useIkanin((s) => s.picName);
  const scaleNote = useIkanin((s) => s.scaleNote);
  const customerPhone = useIkanin((s) => s.customerPhone);
  const [paid, setPaid] = React.useState(String(total));
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [photos, setPhotos] = React.useState([]);
  const [serverRejection, setServerRejection] = React.useState(null);
  const [pic, setPic] = React.useState(picName || (shop.officers || []).find((o) => o.active)?.name || "");
  const [phone, setPhone] = React.useState(
    customerPhone || (shop.customers || []).find((row) => row.name === customer)?.phone || "",
  );
  const [note, setNote] = React.useState(scaleNote || "");
  const officers = (shop.officers || []).filter((o) => o.active);
  async function onSubmit(e) {
    e.preventDefault();
    if (!cart.length) return;
    if (shop.kasir_open === false) {
      setError("Kasir dimatikan. Minta admin menghidupkan kasir.");
      return;
    }
    if (!saleDate || saleDate > nowLocal()) {
      setError("Tanggal transaksi harus valid dan tidak di masa depan.");
      return;
    }
    if (!customer.trim()) {
      setError("Nama pelanggan wajib diisi.");
      return;
    }
    if (!pic) {
      setError("Pilih penanggung jawab.");
      return;
    }
    if (!/^[0-9+\-\s]{8,20}$/.test(phone.trim())) {
      setError("Nomor WhatsApp wajib diisi.");
      return;
    }
    if (!photos.length) {
      setError("Lampirkan foto timbangan.");
      return;
    }
    setBusy(true);
    try {
      await completeSale({
        request_key: saleKey,
        payment_confirmed: true,
        customer_label: customer.trim(),
        customer_phone: phone.trim(),
        pic_name: pic,
        scale_note: note.trim(),
        occurred_at: saleDate + ":00+07:00",
        payment_method: payment,
        paid_rp: payment === "cash" ? Number(paid) : payment === "hutang" ? 0 : total,
        expected_total_rp: total,
        items: cart,
        photos,
        cashier_name: session?.displayName || session?.username || "",
      });
      showToast("Transaksi tersimpan. Stok sudah diperbarui.");
    } catch (err) {
      if (err?.code === "PHOTO_TOO_OLD") {
        const count = Math.max(1, photos.length);
        setPhotos([]);
        setServerRejection({ id: String(Date.now()), message: err.message, count });
        return;
      }
      setError(err instanceof Error ? err.message : "Transaksi gagal.");
    } finally {
      setBusy(false);
    }
  }
  const methods = [
    {
      v: "cash",
      icon: Banknote,
      l: "Tunai",
    },
    {
      v: "qris",
      icon: QrCode,
      l: "QRIS",
    },
    {
      v: "transfer",
      icon: Landmark,
      l: "Transfer",
    },
    {
      v: "hutang",
      icon: Landmark,
      l: "Hutang",
    },
  ];
  return (
    <>
      <ModalHeader
        title="Selesaikan pembayaran"
        sub={`${cart.length} jenis ikan · ${kg(cart.reduce((s, x) => s + x.grams, 0))}`}
      />
      <FormError message={error} />
      <div className="payment-amount">
        <p>{"Total yang perlu dibayar"}</p>
        <strong>{rp(total)}</strong>
      </div>
      <form onSubmit={onSubmit}>
        <div className="field-label">{"Metode pembayaran"}</div>
        <div className="payment-methods">
          {methods.map((m) => (
            <button
              key={m.v}
              type="button"
              className={"payment-option" + (m.v === payment ? " active" : "")}
              aria-pressed={m.v === payment}
              onClick={() => setPayment(m.v)}
            >
              <m.icon />
              {m.l}
            </button>
          ))}
        </div>
        <div className="field">
          <label htmlFor="pic">{"Penanggung jawab"}</label>
          <select id="pic" value={pic} onChange={(e) => setPic(e.target.value)} required>
            <option value="">{"Pilih PJ"}</option>
            {officers.map((o) => (
              <option key={o.id} value={o.name}>{o.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="wa">{"WhatsApp pelanggan"}</label>
          <input id="wa" value={phone} required minLength={8} maxLength={20} onChange={(e) => setPhone(e.target.value)} placeholder="08…" />
        </div>
        <div className="field">
          <label htmlFor="scale-note">{"Keterangan"}</label>
          <input id="scale-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Catatan timbangan" />
        </div>
        <div className="info-callout" hidden={payment === "cash"}>
          <Info />
          {payment === "hutang"
            ? "Hutang dicatat atas nama pelanggan. Belum masuk uang kas. Centang lunas nanti di Riwayat atau menu Hutang."
            : "Konfirmasikan pembayaran pada rekening atau aplikasi pembayaran toko. Aplikasi ini mencatat pembayaran yang sudah diterima."}
        </div>
        <div className="field" hidden={payment !== "cash"}>
          <label htmlFor="paid">{"Uang diterima (Rp)"}</label>
          <input
            id="paid"
            type="number"
            inputMode="numeric"
            min={total}
            max={0xe8d4a51000}
            step={1}
            value={paid}
            onChange={(e) => setPaid(e.target.value)}
          />
          <small>
            {"Kembalian: "}
            {rp(Math.max(0, Number(paid) - total))}
          </small>
        </div>
        <label className="payment-confirm">
          <input type="checkbox" required={true} />
          {payment === "hutang"
            ? " Hutang dicatat. Pesanan sudah benar."
            : " Pembayaran sudah diterima dan pesanan sudah benar."}
        </label>
        <PhotoAttach photos={photos} onChange={setPhotos} required={true} serverRejection={serverRejection} />
        <div className="modal-actions spread">
          <button type="button" className="button" onClick={closeModal}>
            {"Kembali"}
          </button>
          <button type="submit" className="button primary" disabled={busy}>
            <Check />
            {" Simpan transaksi"}
          </button>
        </div>
      </form>
    </>
  );
}
function ReceiptModal({ id }) {
  const shop = useIkanin((s) => s.shop);
  const closeModal = useIkanin((s) => s.closeModal);
  const openModal = useIkanin((s) => s.openModal);
  const savedUntil = useIkanin((s) => s.checkoutSavedUntil);
  const savedId = useIkanin((s) => s.checkoutSavedId);
  const [, setTick] = React.useState(0);
  const showSaved = savedId === id && savedUntil > Date.now();
  React.useEffect(() => {
    if (!showSaved) return;
    const timer = setTimeout(() => setTick((n) => n + 1), Math.max(0, savedUntil - Date.now()));
    return () => clearTimeout(timer);
  }, [showSaved, savedUntil]);
  const sale = shop.sales.find((s) => s.id === id);
  const header = <ModalHeader title="Struk transaksi" sub={showSaved ? "Transaksi telah tersimpan." : ""} />;
  if (!sale) return <>{header}<p>{"Transaksi tidak ditemukan."}</p></>;
  return (
    <>
      {header}
      <ReceiptView sale={sale} />
      <div className="receipt-actions">
        <div className="receipt-actions-grid">
          <button className="button" type="button" onClick={closeModal}>
            {"Tutup"}
          </button>
          {sale.photos?.length ? (
            <button
              className="button"
              type="button"
              onClick={() =>
                openModal({
                  kind: "sale-photos",
                  saleId: sale.id,
                })
              }
            >
              <Images />
              {" Foto"}
            </button>
          ) : (
            <button className="button" type="button" disabled={true}>
              <Images />
              {" Foto"}
            </button>
          )}
          <button
            className="button"
            type="button"
            onClick={() =>
              openModal({
                kind: "sale-edit",
                saleId: sale.id,
              })
            }
          >
            <Pencil />
            {" Ubah"}
          </button>
          <button
            className="button danger"
            type="button"
            onClick={() =>
              openModal({
                kind: "sale-delete",
                saleId: sale.id,
              })
            }
          >
            <Trash2 />
            {" Hapus"}
          </button>
        </div>
        <button
          className="button primary receipt-print-btn"
          type="button"
          onClick={() => {
            if (!printReceipt(sale)) downloadReceipt(sale);
          }}
        >
          <Printer />
          {" Cetak struk"}
        </button>
        <button
          className="button"
          type="button"
          onClick={() => downloadReceiptImage(sale)}
        >
          <Download />
          {" Unduh struk (gambar)"}
        </button>
        <button
          className="button"
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(receiptText(sale));
          }}
        >
          {"Salin teks"}
        </button>
        <a className="button primary" href={waHref(sale)} target="_blank" rel="noreferrer">
          {"Kirim WA"}
        </a>
        <button
          className="button receipt-download-btn"
          type="button"
          onClick={() => downloadReceipt(sale)}
        >
          <Download />
          {" Unduh struk"}
        </button>
      </div>
    </>
  );
}
function AccountModal() {
  const role = useIkanin((s) => s.role);
  const session = useIkanin((s) => s.session);
  const cloud = useIkanin((s) => s.cloud);
  const setRole = useIkanin((s) => s.setRole);
  const logout = useIkanin((s) => s.logout);
  const closeModal = useIkanin((s) => s.closeModal);
  const openModal = useIkanin((s) => s.openModal);
  const backupJson = useIkanin((s) => s.backupJson);
  const showToast = useIkanin((s) => s.showToast);
  const navigate = useNavigate();
  const canSwitch = session?.role === "admin";
  function switchRole() {
    const next = role === "admin" ? "cashier" : "admin";
    setRole(next);
    closeModal();
    navigate({
      to: next === "admin" ? "/" : "/penjualan",
    });
  }
  async function onLogout() {
    await logout();
    closeModal();
    navigate({
      to: "/login",
    });
  }
  return (
    <>
      <ModalHeader title="Akun & penyimpanan" />
      <div className="info-callout">
        <CircleUserRound />
        <div>
          <strong>
            {session?.displayName || "Pengguna"}
            {" · "}
            {role === "admin" ? "Admin" : "Kasir"}
          </strong>
          <br />
          {"Masuk sebagai "}
          <code>{session?.username}</code>
          {". Data toko"}{" "}
          {cloud === "ok"
            ? "tersimpan di database"
            : cloud === "off"
              ? "belum terhubung; coba muat ulang"
              : "sedang disinkronkan"}
          {"."}
        </div>
      </div>
      {canSwitch ? (
        <button className="button block" type="button" onClick={switchRole}>
          <Repeat2 />{" "}
          {role === "admin" ? "Buka layar kasir" : "Kembali ke admin"}
        </button>
      ) : null}
      {session?.role === "admin" ? (
        <button
          className="button block"
          style={{
            marginTop: 10,
          }}
          type="button"
          onClick={() => {
            closeModal();
            navigate({
              to: "/pengaturan",
            });
          }}
        >
          <Settings />
          {" Pengaturan pengguna"}
        </button>
      ) : null}
      {role === "admin" ? (
        <button
          className="button block"
          style={{
            marginTop: 10,
          }}
          type="button"
          onClick={async () => {
            try {
              downloadBlob(
                new Blob([await backupJson()], {
                  type: "application/json",
                }),
                "ikanin-sidiq-backup-" + todayWIB() + ".json",
              );
              showToast("Backup toko berhasil disiapkan.");
            } catch (error) {
              showToast(error.message);
            }
          }}
        >
          <Download />
          {" Unduh backup JSON"}
        </button>
      ) : null}
      <button
        className="button block"
        style={{
          marginTop: 12,
        }}
        type="button"
        onClick={onLogout}
      >
        <LogOut />
        {" Keluar"}
      </button>
      <button
        className="button block subtle"
        style={{
          marginTop: 10,
        }}
        type="button"
        onClick={closeModal}
      >
        <LayoutDashboard />
        {" Tutup"}
      </button>
    </>
  );
}
function NotificationsModal() {
  const shop = useIkanin((s) => s.shop);
  return (
    <>
      <ModalHeader
        title="Peringatan stok"
        sub="Stok rendah dan batas simpan batch."
      />
      <AttentionList shop={shop} />
    </>
  );
}
function ScaleModal() {
  const closeModal = useIkanin((s) => s.closeModal);
  return (
    <>
      <ModalHeader
        title="Timbangan digital"
        sub="Input manual selalu tersedia."
      />
      <div className="info-callout">
        <Weight />
        {
          "Timbangan belum terhubung. Integrasi perangkat memerlukan tipe koneksi, merek, model, dan format data timbangan."
        }
      </div>
      <p
        className="muted"
        style={{
          fontSize: ".875rem",
          lineHeight: 1.75,
        }}
      >
        {
          "Untuk timbangan yang mengirim angka seperti keyboard, arahkan kursor ke kolom berat bersih. Timbangan serial atau Bluetooth memerlukan adapter perangkat khusus."
        }
      </p>
      <div className="modal-actions">
        <button className="button primary" type="button" onClick={closeModal}>
          {"Gunakan input manual"}
        </button>
      </div>
    </>
  );
}
function ResetModal() {
  const resetDemo = useIkanin((s) => s.resetDemo);
  const closeModal = useIkanin((s) => s.closeModal);
  return (
    <>
      <ModalHeader title="Kosongkan data penjualan?" />
      <p
        className="muted"
        style={{
          fontSize: ".875rem",
          lineHeight: 1.7,
        }}
      >
        {
          "Semua transaksi akan dihapus dari toko dan dari database. Katalog ikan tetap ada dan stok dikembalikan utuh."
        }
      </p>
      <div className="modal-actions">
        <button className="button" type="button" onClick={closeModal}>
          {"Batal"}
        </button>
        <button
          className="button danger"
          type="button"
          onClick={async () => await resetDemo()}
        >
          {"Ya, kosongkan"}
        </button>
      </div>
    </>
  );
}
function SaleEditForm({ id }) {
  const shop = useIkanin((s) => s.shop);
  const closeModal = useIkanin((s) => s.closeModal);
  const updateSaleRecord = useIkanin((s) => s.updateSaleRecord);
  const sale = shop.sales.find((s) => s.id === id);
  const [error, setError] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [customer, setCustomer] = React.useState(sale?.customer_label || "");
  const [phone, setPhone] = React.useState(sale?.customer_phone || "");
  const [note, setNote] = React.useState(sale?.scale_note || "");
  const [pic, setPic] = React.useState(sale?.pic_name || "");
  const [when, setWhen] = React.useState(
    sale ? sale.occurred_at.slice(0, 16) : nowLocal(),
  );
  const [payment, setPayment] = React.useState(sale?.payment_method || "cash");
  const [paid, setPaid] = React.useState(String(sale?.paid_rp || 0));
  const [photos, setPhotos] = React.useState(sale?.photos || []);
  const [items, setItems] = React.useState(
    sale?.items.map((i) => ({
      line_id: i.line_id,
      product_id: i.product_id,
      name: i.product_name,
      grams: i.grams,
      pieces: i.pieces,
      pond_id: i.pond_id,
    })) || [],
  );
  if (!sale) return <p>{"Transaksi tidak ditemukan."}</p>;
  const hadPhone = Boolean(String(sale.customer_phone || "").trim());
  async function onSubmit(e) {
    e.preventDefault();
    const nextPhone = phone.trim();
    if (hadPhone && !/^[0-9+\-\s]{8,20}$/.test(nextPhone)) {
      setError("Nomor WhatsApp tidak boleh dikosongkan.");
      return;
    }
    if (!hadPhone && nextPhone && !/^[0-9+\-\s]{8,20}$/.test(nextPhone)) {
      setError("Nomor WhatsApp tidak valid.");
      return;
    }
    if (!photos.length) {
      setError("Lampirkan foto timbangan.");
      return;
    }
    setBusy(true);
    try {
      await updateSaleRecord(id, {
        customer_label: customer.trim(),
        customer_phone: nextPhone,
        pic_name: pic,
        scale_note: note.trim(),
        occurred_at: when.length === 16 ? when + ":00+07:00" : when,
        payment_method: payment,
        paid_rp: Number(paid),
        photos,
        items: items.map((i) => ({
          line_id: i.line_id,
          product_id: i.product_id,
          grams: Number(i.grams),
          pieces: i.pieces,
          pond_id: i.pond_id,
        })),
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal mengubah transaksi.",
      );
      setBusy(false);
    }
  }
  return (
    <>
      <ModalHeader
        title="Ubah transaksi"
        sub={sale.receipt_no.replace(/^IKN-/, "PIS-")}
      />
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="edit-customer">{"Pelanggan"}</label>
          <input
            id="edit-customer"
            value={customer}
            maxLength={80}
            onChange={(e) => setCustomer(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="edit-phone">{"WhatsApp"}</label>
          <input id="edit-phone" value={phone} required={hadPhone} minLength={hadPhone ? 8 : undefined} maxLength={20} onChange={(e) => setPhone(e.target.value)} placeholder="08…" />
        </div>
        <div className="field">
          <label htmlFor="edit-note">{"Keterangan"}</label>
          <input id="edit-note" value={note} maxLength={240} onChange={(e) => setNote(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="edit-pic">{"Penanggung jawab"}</label>
          <select id="edit-pic" value={pic} onChange={(e) => setPic(e.target.value)}>
            <option value="">{"Pilih PJ"}</option>
            {(shop.officers || []).filter((o) => o.active !== false).map((o) => (
              <option key={o.id} value={o.name}>{o.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="edit-when">{"Waktu transaksi"}</label>
          <input
            id="edit-when"
            type="datetime-local"
            value={when}
            max={nowLocal()}
            required={true}
            onChange={(e) => setWhen(e.target.value)}
          />
        </div>
        <div className="field-label">{"Metode pembayaran"}</div>
        <div className="payment-methods">
          {[
            {
              v: "cash",
              l: "Tunai",
            },
            {
              v: "qris",
              l: "QRIS",
            },
            {
              v: "transfer",
              l: "Transfer",
            },
            {
              v: "hutang",
              l: "Hutang",
            },
          ].map((m) => (
            <button
              key={m.v}
              type="button"
              className={"payment-option" + (payment === m.v ? " active" : "")}
              onClick={() => setPayment(m.v)}
            >
              {m.l}
            </button>
          ))}
        </div>
        <div className="field">
          <label htmlFor="edit-paid">{"Uang diterima (Rp)"}</label>
          <input
            id="edit-paid"
            type="number"
            inputMode="numeric"
            min={0}
            value={paid}
            onChange={(e) => setPaid(e.target.value)}
          />
        </div>
        {items.map((item, i) => (
          <div key={item.product_id + i} className="field-grid">
            <div className="field">
              <label>
                {item.name}
                {" (gram)"}
              </label>
              <input
                type="number"
                min={1}
                value={item.grams}
                onChange={(e) =>
                  setItems((rows) =>
                    rows.map((row, idx) =>
                      idx === i
                        ? {
                            ...row,
                            grams: Number(e.target.value),
                          }
                        : row,
                    ),
                  )
                }
              />
            </div>
            <div className="field">
              <label>{"Ekor"}</label>
              <input
                type="number"
                min={0}
                value={item.pieces ?? 0}
                onChange={(e) =>
                  setItems((rows) =>
                    rows.map((row, idx) =>
                      idx === i
                        ? {
                            ...row,
                            pieces: Number(e.target.value) || null,
                          }
                        : row,
                    ),
                  )
                }
              />
            </div>
          </div>
        ))}
        <PhotoAttach photos={photos} onChange={setPhotos} required={true} />
        <div className="modal-actions spread">
          <button className="button" type="button" onClick={closeModal}>
            {"Batal"}
          </button>
          <button className="button primary" type="submit" disabled={busy}>
            {"Simpan"}
          </button>
        </div>
      </form>
    </>
  );
}
function SaleDeleteForm({ id }) {
  const shop = useIkanin((s) => s.shop);
  const closeModal = useIkanin((s) => s.closeModal);
  const deleteSaleRecord = useIkanin((s) => s.deleteSaleRecord);
  const sale = shop.sales.find((s) => s.id === id);
  const [pin, setPin] = React.useState("");
  if (!sale) return <p>{"Transaksi tidak ditemukan."}</p>;
  return (
    <>
      <ModalHeader title="Hapus transaksi?" />
      <p className="muted" style={{ fontSize: ".875rem", lineHeight: 1.7 }}>
        {"Struk "}
        {sale.receipt_no.replace(/^IKN-/, "PIS-")}
        {" masuk tempat sampah dan stok dikembalikan. Masukkan PIN."}
      </p>
      <div className="field">
        <label htmlFor="del-pin">{"PIN"}</label>
        <input id="del-pin" inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value)} />
      </div>
      <div className="modal-actions">
        <button className="button" type="button" onClick={closeModal}>{"Batal"}</button>
        <button className="button danger" type="button" onClick={() => deleteSaleRecord(id, pin)}>{"Ya, hapus"}</button>
      </div>
    </>
  );
}
function SalePhotos({ id }) {
  const shop = useIkanin((s) => s.shop);
  const closeModal = useIkanin((s) => s.closeModal);
  const sale = shop.sales.find((s) => s.id === id);
  if (!sale) return <p>{"Transaksi tidak ditemukan."}</p>;
  return (
    <>
      <ModalHeader
        title="Bukti foto"
        sub={sale.receipt_no.replace(/^IKN-/, "PIS-")}
      />
      {sale.photos?.length ? (
        <div className="photo-gallery">
          {sale.photos.map((src, i) => (
            <img key={i} src={src} alt={"Bukti " + (i + 1)} loading="lazy" decoding="async" />
          ))}
        </div>
      ) : (
        <p className="muted">{"Transaksi ini belum punya foto bukti."}</p>
      )}
      <div className="modal-actions">
        <button className="button" type="button" onClick={closeModal}>
          {"Tutup"}
        </button>
      </div>
    </>
  );
}
function PondForm() {
  const addPond = useIkanin((s) => s.addPond);
  const closeModal = useIkanin((s) => s.closeModal);
  const [error, setError] = React.useState("");
  const [name, setName] = React.useState("");
  async function onSubmit(e) {
    e.preventDefault();
    try {
      await addPond(name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menambah kolam.");
    }
  }
  return (
    <>
      <ModalHeader
        title="Kolam baru"
        sub="Tambah kolam bioflok untuk stok terpisah."
      />
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="pond-name">{"Nama kolam"}</label>
          <input
            id="pond-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Kolam 5"
            required={true}
          />
        </div>
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            {"Batal"}
          </button>
          <button className="button primary" type="submit">
            {"Simpan kolam"}
          </button>
        </div>
      </form>
    </>
  );
}
export { ModalHost, CartPanel };
