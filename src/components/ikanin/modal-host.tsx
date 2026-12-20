import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Banknote,
  Check,
  CircleUserRound,
  Download,
  HandCoins,
  Images,
  Info,
  Landmark,
  LayoutDashboard,
  LogOut,
  Pencil,
  Plus,
  Printer,
  QrCode,
  Repeat2,
  RotateCcw,
  Send,
  Settings,
  Store,
  Trash2,
  Weight,
} from "lucide-react";
import { AttentionList } from "./attention";
import { FishThumb } from "./fish-art";
import { NativeDialog, ModalHeader } from "./native-dialog";
import { OfficerSelect } from "./officer-select";
import { PhotoAttach } from "./photo-attach";
import { PhotoZoom } from "./photo-zoom";
import { TierMiniTable } from "./tier-mini";
import { compressImage } from "@/lib/ikanin/photos";
import { downloadReceipt, printReceipt, ReceiptView, sendReceiptWhatsApp } from "./receipt";
import { phoneText, whatsAppPhone } from "@/lib/ikanin/phone";
import { needsDeletePin, shopPin } from "@/lib/ikanin/access";
import { cartGrams, cartPrice, cartTotal, logKindLabel, logPhotos, pondBalances, priceForKg, priceTierNotes, productOf, stockOf } from "@/lib/ikanin/engine";
import { downloadBlob } from "@/lib/ikanin/download";
import { dateShift, dateText, formatRpInput, kg, lineTotal, nowLocal, num, parseRp, rp, todayWIB } from "@/lib/ikanin/format";
import { shopLossReasons, canOpenCashier, roleLabel, type LossReason } from "@/lib/ikanin/types";
import { requireScaleMatch } from "@/lib/ikanin/scale-read";
import { activePonds, pondOf } from "@/lib/ikanin/ponds";
import { useIkanin } from "@/lib/ikanin/store";
import type { PaymentMethod, Product, WeightSource } from "@/lib/ikanin/types";

export function ModalHost() {
  const modal = useIkanin((s) => s.modal);
  const closeModal = useIkanin((s) => s.closeModal);
  const shop = useIkanin((s) => s.shop);
  const open = modal.kind !== "none";

  return (
    <NativeDialog open={open} onClose={closeModal}>
      {modal.kind === "product-form" ? (
        <ProductForm product={modal.productId ? productOf(shop, modal.productId) : undefined} />
      ) : null}
      {modal.kind === "batch-form" ? (
        <BatchForm productId={modal.productId} pondId={modal.pondId} batchId={modal.batchId} />
      ) : null}
      {modal.kind === "batch-delete" ? <BatchDeleteForm batchId={modal.batchId} /> : null}
      {modal.kind === "product-detail" && modal.productId ? <ProductDetail id={modal.productId} /> : null}
      {modal.kind === "toggle-product" && modal.productId ? <ToggleProduct id={modal.productId} /> : null}
      {modal.kind === "add-cart" && modal.productId ? <AddCart id={modal.productId} /> : null}
      {modal.kind === "checkout" ? <CheckoutForm /> : null}
      {modal.kind === "receipt" ? <ReceiptModal id={modal.saleId} /> : null}
      {modal.kind === "account" ? <AccountModal /> : null}
      {modal.kind === "notifications" ? <NotificationsModal /> : null}
      {modal.kind === "cart" ? <CartModal /> : null}
      {modal.kind === "scale" ? <ScaleModal /> : null}
      {modal.kind === "reset-demo" ? <ResetModal /> : null}
      {modal.kind === "sale-edit" ? <SaleEditForm id={modal.saleId} /> : null}
      {modal.kind === "sale-delete" ? <SaleDeleteForm id={modal.saleId} /> : null}
      {modal.kind === "sale-photos" ? <SalePhotos id={modal.saleId} /> : null}
      {modal.kind === "pond-form" ? <PondForm pondId={modal.pondId} /> : null}
      {modal.kind === "pond-delete" ? <PondDeleteForm pondId={modal.pondId} /> : null}
      {modal.kind === "pond-stock" ? <PondStockForm pondId={modal.pondId} productId={modal.productId} /> : null}
      {modal.kind === "loss-form" ? <LossForm lossId={modal.lossId} pondId={modal.pondId} /> : null}
      {modal.kind === "loss-delete" ? <LossDeleteForm lossId={modal.lossId} /> : null}
      {modal.kind === "stock-log-detail" ? <StockLogDetail logId={modal.logId} /> : null}
      {modal.kind === "stock-log-delete" ? <StockLogDeleteForm logId={modal.logId} /> : null}
    </NativeDialog>
  );
}

function FormError({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="form-error" role="alert">
      {message}
    </div>
  );
}

function isScalePhotoError(message: string) {
  return message.startsWith("Foto tidak menampilkan") || message.startsWith("Angka timbangan terbaca");
}

export function MoneyInput({
  id,
  name,
  value,
  defaultValue,
  required,
  min = 0,
  onValue,
  onBlurValue,
}: {
  id: string;
  name?: string;
  value?: string | number;
  defaultValue?: string | number;
  required?: boolean;
  min?: number;
  onValue?: (n: number) => void;
  onBlurValue?: (n: number) => void;
}) {
  const [text, setText] = useState(() => formatRpInput(value ?? defaultValue ?? ""));
  const numeric = parseRp(text);
  useEffect(() => {
    if (value !== undefined) setText(formatRpInput(value));
  }, [value]);
  return (
    <>
      <input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        required={required}
        value={text}
        placeholder="0"
        onChange={(e) => {
          const next = formatRpInput(e.target.value);
          setText(next);
          onValue?.(parseRp(next));
        }}
        onBlur={() => onBlurValue?.(numeric)}
      />
      {name ? <input type="hidden" name={name} value={numeric >= min ? numeric : ""} /> : null}
    </>
  );
}

function PinField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="field">
      <label htmlFor="delete-pin">PIN hapus data</label>
      <input
        id="delete-pin"
        inputMode="numeric"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Masukkan PIN"
        required
      />
      <small>Staf wajib pakai PIN. Admin mengubah PIN di Pengaturan.</small>
    </div>
  );
}

function assertDeletePin(pin: string, shop: { delete_pin?: string }, role?: string | null) {
  if (!needsDeletePin(role)) return;
  if (pin.trim() !== shopPin(shop)) throw new Error("PIN salah.");
}

function CashPad({ total, paid, onPaid }: { total: number; paid: string; onPaid: (value: string) => void }) {
  const value = Number(paid) || 0;
  const change = value - total;
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "000", "0", "⌫"];

  function tap(key: string) {
    if (key === "⌫") {
      onPaid(paid.slice(0, -1));
      return;
    }
    if (key === "000") {
      onPaid((paid || "") + "000");
      return;
    }
    onPaid((paid === "0" ? "" : paid) + key);
  }

  return (
    <div className="cash-pad">
      <div className="cash-pad-row">
        <div>
          <p>Total belanja</p>
          <strong>{rp(total)}</strong>
        </div>
        <div>
          <p>Uang pembeli</p>
          <strong>{paid ? rp(value) : "Rp 0"}</strong>
        </div>
      </div>
      <div className={"cash-change" + (change < 0 ? " short" : "")}>
        <span>{change < 0 ? "Kurang" : "Kembalian"}</span>
        <strong>{rp(Math.abs(change))}</strong>
      </div>
      <div className="cash-quick">
        <button type="button" className="cash-exact" onClick={() => onPaid(String(total))}>
          Uang pas
        </button>
        {[20000, 50000, 100000].map((n) => (
          <button key={n} type="button" onClick={() => onPaid(String(n))}>
            <small>Rp</small>
            <span>{n.toLocaleString("id-ID")}</span>
          </button>
        ))}
      </div>
      <div className="cash-keys">
        {keys.map((key) => (
          <button key={key} type="button" onClick={() => tap(key)}>
            {key}
          </button>
        ))}
      </div>
      <button className="button subtle" type="button" onClick={() => onPaid("")}>
        Hapus angka
      </button>
    </div>
  );
}

function ProductForm({ product }: { product?: Product }) {
  const shop = useIkanin((s) => s.shop);
  const saveProduct = useIkanin((s) => s.saveProduct);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const [photo, setPhoto] = useState(product?.photo || "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [tiers, setTiers] = useState(() => {
    const existing = (product?.price_tiers || []).filter((item) => item.min_kg > 0);
    const rows = existing.map((item) => ({ min_kg: String(item.min_kg), price: formatRpInput(item.price_per_kg_rp) }));
    if (!rows.length) {
      rows.push({ min_kg: "5", price: "" }, { min_kg: "10", price: "" });
    }
    return rows;
  });
  const [basePrice, setBasePrice] = useState(product?.price_per_kg_rp || 0);
  const previewNotes = priceTierNotes(
    {
      price_per_kg_rp: basePrice || product?.price_per_kg_rp || 0,
      price_tiers: tiers
        .map((item) => ({ min_kg: Number(item.min_kg), price_per_kg_rp: parseRp(item.price) }))
        .filter((item) => item.min_kg > 0 && item.price_per_kg_rp > 0),
    },
    shop,
  );
  const ponds = activePonds(shop);
  const currentStock = product ? stockOf(shop, product.id) : 0;
  const balances = product ? pondBalances(shop, product.id) : [];

  async function onFile(file?: File) {
    if (!file) return;
    try {
      setPhoto(await compressImage(file));
      setError("");
    } catch {
      setError("Foto tidak dapat dibaca.");
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      const name = String(fd.get("name") || "").trim();
      const category = String(fd.get("category") || "").trim();
      if (!name || !category) throw new Error("Nama dan kategori tidak boleh kosong.");
      setBusy(true);
      await saveProduct({
        id: product?.id || null,
        name,
        category,
        price_per_kg_rp: Number(fd.get("price")),
        price_tiers: tiers
          .map((item) => ({ min_kg: Number(item.min_kg), price_per_kg_rp: parseRp(item.price) }))
          .filter((item) => item.min_kg > 0 && item.price_per_kg_rp > 0)
          .sort((a, b) => a.min_kg - b.min_kg),
        low_stock_grams: Math.round(Number(fd.get("low")) * 1000),
        average_grams_each: Number(fd.get("average")),
        photo,
        stock_grams: Math.round(Number(fd.get("stock")) * 1000),
        pond_id: String(fd.get("pond_id") || ponds[0]?.id || "pond-1"),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <ModalHeader
        title={product ? "Edit jenis ikan" : "Tambah jenis ikan"}
        sub="Ubah harga dasar, rentang berat, stok, dan foto."
      />
      <FormError message={error} />
      <form className="catalog-form" onSubmit={onSubmit}>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="p-name">Nama ikan</label>
            <input id="p-name" name="name" maxLength={60} defaultValue={product?.name || ""} placeholder="Contoh: Nila merah" required />
          </div>
          <div className="field">
            <label htmlFor="p-category">Kategori</label>
            <input id="p-category" name="category" maxLength={60} defaultValue={product?.category || "Air tawar"} required />
          </div>
        </div>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="p-price">Harga per kg</label>
            <MoneyInput
              id="p-price"
              name="price"
              defaultValue={product?.price_per_kg_rp || ""}
              required
              min={1}
              onValue={setBasePrice}
            />
            <small>Harga dasar. Rentang di bawah bisa diganti.</small>
          </div>
          <div className="field">
            <label htmlFor="p-stock">Stok siap jual (kg)</label>
            <input id="p-stock" name="stock" type="number" inputMode="decimal" min={0} max={1000000} step={0.001} defaultValue={currentStock / 1000} required />
            <small>Sekarang {kg(currentStock)}.</small>
          </div>
        </div>
        <div className="field">
          <span className="field-label">Rentang harga</span>
          <p className="muted small">Berat dan harga per kg bisa diedit. Kasir melihat hasilnya.</p>
          <div className="tier-rows">
            {tiers.map((row, i) => (
              <div className="tier-row" key={i}>
                <div className="field">
                  <label htmlFor={"tier-min-" + i}>Dari (kg)</label>
                  <input
                    id={"tier-min-" + i}
                    inputMode="decimal"
                    placeholder="5"
                    value={row.min_kg}
                    onChange={(e) => setTiers(tiers.map((item, j) => (j === i ? { ...item, min_kg: e.target.value.replace(",", ".") } : item)))}
                  />
                </div>
                <div className="field">
                  <label htmlFor={"tier-price-" + i}>Harga / kg</label>
                  <MoneyInput
                    id={"tier-price-" + i}
                    value={row.price}
                    onValue={(n) => setTiers(tiers.map((item, j) => (j === i ? { ...item, price: formatRpInput(n) } : item)))}
                  />
                </div>
                <button
                  className="button icon-only small-btn subtle tier-del"
                  type="button"
                  aria-label="Hapus rentang"
                  onClick={() => setTiers(tiers.filter((_, j) => j !== i))}
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          </div>
          <button className="button tier-add" type="button" onClick={() => setTiers([...tiers, { min_kg: "", price: "" }])}>
            <Plus /> Tambah rentang
          </button>
          {previewNotes.length ? (
            <div className="tier-preview">
              <strong>Pratinjau di kasir</strong>
              <ul className="price-note-list">
                {previewNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor="p-pond">Kolam untuk stok tambahan</label>
          <select id="p-pond" name="pond_id" defaultValue={ponds[0]?.id}>
            {ponds.map((pond) => (
              <option key={pond.id} value={pond.id}>
                {pond.name}
                {product ? ` · ${kg(balances.find((row) => row.pond.id === pond.id)?.grams || 0)}` : ""}
              </option>
            ))}
          </select>
        </div>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="p-low">Stok rendah (kg)</label>
            <input id="p-low" name="low" type="number" inputMode="decimal" min={0} max={1000000} step={0.001} defaultValue={(product?.low_stock_grams ?? 10000) / 1000} required />
            <small>Tanda stok menipis, bukan jumlah stok.</small>
          </div>
          <div className="field">
            <label htmlFor="p-average">Berat per ekor (g)</label>
            <input id="p-average" name="average" type="number" inputMode="numeric" min={1} max={1000000} step={1} defaultValue={product?.average_grams_each || 500} required />
            <small>Perkiraan rata-rata satu ekor.</small>
          </div>
        </div>
        <div className="field">
          <span className="field-label">Foto ikan (opsional)</span>
          {photo ? <PhotoZoom photos={[photo]} alt="Foto ikan" className="photo-gallery catalog-zoom" /> : null}
          <label className="button gallery-pick">
            <Images /> {photo ? "Ganti dari galeri" : "Pilih dari galeri"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.jpg,.jpeg,.png,.webp"
              onChange={(e) => {
                void onFile(e.target.files?.[0]);
                e.currentTarget.value = "";
              }}
            />
          </label>
          <small>Ambil dari galeri HP, bukan kamera.</small>
        </div>
        <div className="modal-actions">
          <button type="button" className="button" onClick={closeModal}>
            Batal
          </button>
          <button type="submit" className="button primary" disabled={busy}>
            {busy ? "Menyimpan ke database…" : "Simpan ikan"}
          </button>
        </div>
      </form>
    </>
  );
}

function BatchForm({ productId, pondId, batchId }: { productId?: string; pondId?: string; batchId?: string }) {
  const shop = useIkanin((s) => s.shop);
  const receiveBatch = useIkanin((s) => s.receiveBatch);
  const updateBatchRecord = useIkanin((s) => s.updateBatchRecord);
  const picName = useIkanin((s) => s.picName);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const batch = batchId ? shop.batches.find((b) => b.id === batchId) : undefined;
  const [error, setError] = useState("");
  const [photos, setPhotos] = useState<string[]>(batch?.photos || []);
  const [busy, setBusy] = useState(false);
  const suppliers = useMemo(
    () => [...new Set(shop.batches.map((b) => b.supplier_name).filter(Boolean))] as string[],
    [shop.batches],
  );
  const active = shop.products.filter((p) => p.active);
  const ponds = activePonds(shop);
  const today = todayWIB();
  const sold = batch ? batch.initial_grams - batch.remaining_grams : 0;
  const lockSold = sold > 0;
  const lockPond = Boolean(pondId) && !batch;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      if (!photos.length) throw new Error("Ambil foto kamera stok masuk.");
      const pic = String(fd.get("pic_name") || picName || "").trim();
      if (!pic) throw new Error("Pilih penanggung jawab dulu.");
      setBusy(true);
      const payload = {
        product_id: String(fd.get("product_id")),
        pond_id: String(fd.get("pond_id")),
        initial_grams: Math.round(Number(fd.get("weight")) * 1000),
        cost_per_kg_rp: Number(fd.get("cost") || 0) || 0,
        supplier_name: String(fd.get("supplier_name") || "").trim(),
        received_on: String(fd.get("received_on")),
        expires_on: String(fd.get("expires_on")),
        batch_code: String(fd.get("batch_code") || "").trim(),
        photos,
        pic_name: pic,
      };
      if (batch) {
        await updateBatchRecord(batch.id, payload);
      } else {
        await receiveBatch(payload);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <ModalHeader
        title={batch ? "Edit pembelian supplier" : "Stok masuk"}
        sub={batch ? "Ubah data stok masuk dari supplier." : "Catat satu jenis ikan untuk setiap penerimaan."}
      />
      <FormError message={error} />
      <form className="catalog-form" onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="b-product">Jenis ikan</label>
          <select id="b-product" name="product_id" required defaultValue={batch?.product_id || productId || active[0]?.id} disabled={lockSold}>
            {active.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          {lockSold && batch ? <input type="hidden" name="product_id" value={batch.product_id} /> : null}
        </div>
        <div className="field">
          <label htmlFor="b-pond">Kolam bioflok</label>
          <select id="b-pond" name="pond_id" required defaultValue={batch?.pond_id || pondId || ponds[0]?.id} disabled={lockPond || lockSold}>
            {ponds.map((pond) => (
              <option key={pond.id} value={pond.id}>
                {pond.name}
              </option>
            ))}
          </select>
          {lockPond ? <input type="hidden" name="pond_id" value={pondId} /> : null}
          {lockSold && batch ? <input type="hidden" name="pond_id" value={batch.pond_id || ponds[0]?.id} /> : null}
        </div>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="b-weight">Berat masuk (kg)</label>
            <input
              id="b-weight"
              name="weight"
              type="number"
              inputMode="decimal"
              min={0.001}
              max={1000000}
              step={0.001}
              defaultValue={batch ? batch.initial_grams / 1000 : ""}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="b-cost">Biaya per kg (opsional)</label>
            <MoneyInput id="b-cost" name="cost" defaultValue={batch?.cost_per_kg_rp || ""} min={0} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="b-supplier">Supplier (opsional)</label>
          <input
            id="b-supplier"
            name="supplier_name"
            maxLength={80}
            placeholder="Nama pemasok"
            list="supplier-names"
            defaultValue={batch?.supplier_name || ""}
          />
          <datalist id="supplier-names">
            {suppliers.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
        </div>
        <OfficerSelect id="batch-pic" />
        <div className="field-grid">
          <div className="field">
            <label htmlFor="b-in">Tanggal masuk</label>
            <input id="b-in" name="received_on" type="date" max={today} defaultValue={batch?.received_on || today} required />
          </div>
          <div className="field">
            <label htmlFor="b-exp">Batas simpan</label>
            <input id="b-exp" name="expires_on" type="date" defaultValue={batch?.expires_on || dateShift(today, 90)} required />
          </div>
        </div>
        <PhotoAttach photos={photos} onChange={setPhotos} required={!photos.length} gallery label="Foto pembelian" />
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button primary" type="submit" disabled={!active.length || busy}>
            {busy ? "Menyimpan ke database…" : batch ? "Simpan perubahan" : "Simpan stok masuk"}
          </button>
        </div>
      </form>
    </>
  );
}

function BatchDeleteForm({ batchId }: { batchId: string }) {
  const shop = useIkanin((s) => s.shop);
  const session = useIkanin((s) => s.session);
  const deleteBatchRecord = useIkanin((s) => s.deleteBatchRecord);
  const closeModal = useIkanin((s) => s.closeModal);
  const batch = shop.batches.find((b) => b.id === batchId);
  const [error, setError] = useState("");
  const [pin, setPin] = useState("");
  if (!batch) return null;
  const sold = batch.initial_grams - batch.remaining_grams;
  const pinNeeded = needsDeletePin(session?.role);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      assertDeletePin(pin, shop, session?.role);
      deleteBatchRecord(batchId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus pembelian.");
    }
  }

  return (
    <>
      <ModalHeader title="Hapus pembelian supplier" sub="Data stok masuk ini akan dihapus." />
      <FormError message={error} />
      <p>
        {batch.supplier_name || "Tanpa supplier"} · {productOf(shop, batch.product_id)?.name} · {kg(batch.initial_grams)}.
        {sold > 0
          ? ` ${kg(sold)} sudah terjual, sisa ${kg(batch.remaining_grams)} akan dihapus dari stok.`
          : " Seluruh stok sisa batch ini akan dihapus."}
      </p>
      <form onSubmit={onSubmit}>
        {pinNeeded ? <PinField value={pin} onChange={setPin} /> : null}
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button danger" type="submit">
            Hapus pembelian
          </button>
        </div>
      </form>
    </>
  );
}

function ProductDetail({ id }: { id: string }) {
  const shop = useIkanin((s) => s.shop);
  const openModal = useIkanin((s) => s.openModal);
  const closeModal = useIkanin((s) => s.closeModal);
  const p = productOf(shop, id);
  if (!p) return null;
  const batches = shop.batches.filter((b) => b.product_id === id && b.remaining_grams > 0).length;
  return (
    <>
      <ModalHeader title={p.name} sub={p.category} />
      <div className="sale-input-header">
        <FishThumb product={p} />
        <div>
          <strong>{rp(p.price_per_kg_rp)} / kg</strong>
          <p>Stok siap jual {kg(stockOf(shop, id))}</p>
        </div>
      </div>
      <TierMiniTable product={p} shop={shop} />
      <div className="receipt-line">
        <span>Stok minimum</span>
        <strong>{kg(p.low_stock_grams)}</strong>
      </div>
      <div className="receipt-line">
        <span>Estimasi per ekor</span>
        <strong>{p.average_grams_each.toLocaleString("id-ID")} gram</strong>
      </div>
      <div className="receipt-line">
        <span>Batch siap jual</span>
        <strong>{batches}</strong>
      </div>
      <div className="modal-actions">
        <button className="button" type="button" onClick={closeModal}>
          Tutup
        </button>
        <button className="button primary" type="button" onClick={() => openModal({ kind: "product-form", productId: id })}>
          Edit ikan
        </button>
      </div>
    </>
  );
}

function ToggleProduct({ id }: { id: string }) {
  const shop = useIkanin((s) => s.shop);
  const toggleProduct = useIkanin((s) => s.toggleProduct);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const p = productOf(shop, id);
  if (!p) return null;
  return (
    <>
      <ModalHeader title={p.active ? "Nonaktifkan ikan?" : "Aktifkan ikan?"} />
      <p className="muted" style={{ fontSize: ".875rem", lineHeight: 1.7 }}>
        {p.name} {p.active ? "akan disembunyikan dari kasir. Stok dan riwayat transaksi tetap tersimpan." : "akan kembali tersedia untuk penjualan sesuai stok."}
      </p>
      <div className="modal-actions">
        <button className="button" type="button" onClick={closeModal}>
          Batal
        </button>
        <button
          className="button primary"
          type="button"
          onClick={() => {
            toggleProduct(id);
            showToast("Status ikan berhasil diperbarui.");
          }}
        >
          {p.active ? "Nonaktifkan" : "Aktifkan"}
        </button>
      </div>
    </>
  );
}

function AddCart({ id }: { id: string }) {
  const shop = useIkanin((s) => s.shop);
  const cart = useIkanin((s) => s.cart);
  const addToCart = useIkanin((s) => s.addToCart);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const p = productOf(shop, id);
  const [mode, setMode] = useState<WeightSource>("measured");
  const [kgVal, setKgVal] = useState("");
  const [pieces, setPieces] = useState("");
  const [average, setAverage] = useState(String(p?.average_grams_each ?? 500));
  const [error, setError] = useState("");
  const balances = pondBalances(shop, id).filter((row) => row.grams - cartGrams(cart, id, row.pond.id) > 0);
  const [pondId, setPondId] = useState(balances[0]?.pond.id || "");
  const [price, setPrice] = useState(formatRpInput(p?.price_per_kg_rp ?? ""));
  const grams = p
    ? mode === "measured"
      ? Math.round(Number(kgVal || 0) * 1000)
      : (Number(pieces) || 0) * (Number(average) || 0)
    : 0;
  useEffect(() => {
    if (!p || grams <= 0) return;
    setPrice(formatRpInput(priceForKg(p, grams / 1000, shop)));
  }, [grams, p]);
  if (!p) return null;
  const available = stockOf(shop, id, todayWIB(), pondId) - cartGrams(cart, id, pondId);
  const unitPrice = parseRp(price) || p.price_per_kg_rp;
  const total = lineTotal(grams, unitPrice);
  const suggested = grams > 0 ? priceForKg(p, grams / 1000, shop) : p.price_per_kg_rp;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      if (!pondId) throw new Error("Pilih kolam yang akan dijual.");
      if (grams <= 0 || grams > available) throw new Error("Berat harus lebih dari nol dan tidak melebihi stok kolam.");
      if (!(parseRp(price) > 0)) throw new Error("Harga jual harus lebih dari nol.");
      addToCart({
        product_id: id,
        pond_id: pondId,
        grams,
        pieces: Number(pieces) || null,
        estimated_grams_each: mode === "estimated" ? Number(average) || null : null,
        weight_source: mode,
        unit_price_kg_rp: parseRp(price),
      });
      showToast(p!.name + " ditambahkan ke keranjang.");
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
            Harga dasar {rp(p.price_per_kg_rp)} / kg · tersedia {kg(available)}
          </p>
          <TierMiniTable product={p} shop={shop} />
        </div>
      </div>
      <form onSubmit={onSubmit} style={{ marginTop: 4 }}>
        <div className="field">
          <label htmlFor="sale-pond">Jual dari kolam</label>
          <select id="sale-pond" value={pondId} required onChange={(e) => setPondId(e.target.value)}>
            {balances.length ? (
              balances.map((row) => (
                <option key={row.pond.id} value={row.pond.id}>
                  {row.pond.name} · sisa {kg(row.grams - cartGrams(cart, id, row.pond.id))}
                </option>
              ))
            ) : (
              <option value="">Stok kolam habis</option>
            )}
          </select>
        </div>
      <div className="tabs" role="group" aria-label="Dasar input penjualan">
        <button className={"tab" + (mode === "measured" ? " active" : "")} type="button" aria-pressed={mode === "measured"} onClick={() => setMode("measured")}>
          Berat timbangan
        </button>
        <button className={"tab" + (mode === "estimated" ? " active" : "")} type="button" aria-pressed={mode === "estimated"} onClick={() => setMode("estimated")}>
          Jumlah ekor
        </button>
      </div>
      <div style={{ marginTop: 16 }}>
        {mode === "measured" ? (
          <div className="field-grid">
            <div className="field">
              <label htmlFor="w-kg">Berat bersih (kg)</label>
              <div className="input-unit">
                <input id="w-kg" name="kg" type="number" inputMode="decimal" min={0.001} max={1000000} step={0.001} required autoFocus value={kgVal} onChange={(e) => setKgVal(e.target.value)} />
                <span>kg</span>
              </div>
            </div>
            <div className="field">
              <label htmlFor="w-count">Jumlah ekor (opsional)</label>
              <input id="w-count" name="pieces" type="number" inputMode="numeric" min={1} max={1000000} step={1} placeholder="Contoh: 5" value={pieces} onChange={(e) => setPieces(e.target.value)} />
            </div>
          </div>
        ) : (
          <>
            <div className="field-grid">
              <div className="field">
                <label htmlFor="w-count">Jumlah ekor</label>
                <input id="w-count" name="pieces" type="number" inputMode="numeric" min={1} max={1000000} step={1} required autoFocus value={pieces} onChange={(e) => setPieces(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="w-average">Estimasi gram per ekor</label>
                <input id="w-average" name="average" type="number" inputMode="numeric" min={1} max={1000000} step={1} required value={average} onChange={(e) => setAverage(e.target.value)} />
              </div>
            </div>
            <div className="info-callout warn">
              <Info />
              Harga tetap per kilogram. Jumlah ekor × estimasi berat menjadi dasar tagihan dan pengurangan stok. Gunakan berat timbangan untuk hasil akurat.
            </div>
          </>
        )}
        <div className="field" style={{ marginTop: 12 }}>
          <label htmlFor="w-price">Harga jual (Rp / kg)</label>
          <MoneyInput id="w-price" value={price} required min={1} onValue={(n) => setPrice(formatRpInput(n))} />
          <small>
            {grams > 0
              ? `Untuk ${num(grams / 1000, 3)} kg, harga rentang ${rp(suggested)} / kg. Kasir masih boleh ubah.`
              : `Harga dasar ${rp(p.price_per_kg_rp)} / kg. Isi berat, harga rentang menyesuaikan.`}
          </small>
        </div>
        <div className="calculated-total">
          <span>Subtotal</span>
          <strong>{rp(total)}</strong>
        </div>
        <div className="modal-actions spread">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button primary" type="submit">
            <Plus /> Tambah pesanan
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
  const saleDate = useIkanin((s) => s.saleDate);
  const setCustomer = useIkanin((s) => s.setCustomer);
  const setCustomerPhone = useIkanin((s) => s.setCustomerPhone);
  const setSaleDate = useIkanin((s) => s.setSaleDate);
  const removeCart = useIkanin((s) => s.removeCart);
  const openModal = useIkanin((s) => s.openModal);
  const total = cartTotal(shop, cart);
  let phoneOk = false;
  try {
    if (customerPhone.trim()) {
      whatsAppPhone(customerPhone);
      phoneOk = true;
    }
  } catch {
    phoneOk = false;
  }

  if (!cart.length) {
    return (
      <div className="cart-empty">
        <Store />
        <p>
          Keranjang masih kosong.
          <br />
          Pilih ikan untuk memulai transaksi.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="cart-items">
        {cart.map((x, i) => {
          const p = productOf(shop, x.product_id);
          const unit = cartPrice(shop, x);
          return (
            <div className="cart-item" key={i}>
              <FishThumb product={p} />
              <div>
                <strong>{p?.name}</strong>
                <p>
                  {kg(x.grams)}
                  {x.pieces ? " · " + x.pieces + " ekor" : ""}
                  {x.pond_id ? " · " + (shop.ponds?.find((pond) => pond.id === x.pond_id)?.name || "Kolam") : ""}
                  <br />
                  {rp(unit)}/kg
                  {unit !== (p?.price_per_kg_rp || 0) ? " · beda dari dasar" : ""}
                  {x.weight_source === "estimated" ? (
                    <>
                      <br />
                      <span className="pill warn">Berat estimasi</span>
                    </>
                  ) : null}
                </p>
              </div>
              <div className="cart-item-right">
                <strong className="money">{rp(lineTotal(x.grams, unit))}</strong>
                <button type="button" aria-label={"Hapus " + (p?.name || "") + " dari keranjang"} onClick={() => removeCart(i)}>
                  <Trash2 />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="cart-meta">
        <div className="field">
          <label htmlFor="customer">Pelanggan</label>
          <input
            id="customer"
            maxLength={80}
            placeholder="Nama pelanggan"
            value={customer}
            required
            list="customer-book"
            onChange={(e) => {
              const name = e.target.value;
              setCustomer(name);
              const known = (shop.customers || []).find((item) => item.name.trim().toLowerCase() === name.trim().toLowerCase());
              if (known?.phone) setCustomerPhone(phoneText(known.phone));
            }}
          />
          <datalist id="customer-book">
            {(shop.customers || []).map((item) => (
              <option key={item.id} value={item.name}>
                {phoneText(item.phone)}
              </option>
            ))}
          </datalist>
        </div>
        <div className="field">
          <label htmlFor="customer-wa">Nomor WhatsApp</label>
          <input
            id="customer-wa"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            placeholder="08xxxxxxxxxx"
            value={customerPhone}
            required
            onChange={(e) => setCustomerPhone(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="sale-date">Tanggal transaksi · WIB</label>
          <input id="sale-date" type="datetime-local" value={saleDate} max={nowLocal()} required onChange={(e) => setSaleDate(e.target.value)} />
        </div>
      </div>
      <div className="cart-total">
        <div className="subtotal">
          <span>Total berat</span>
          <strong>{kg(cart.reduce((s, x) => s + x.grams, 0))}</strong>
        </div>
        <div className="grand-total">
          <span>Total bayar</span>
          <strong className="money">{rp(total)}</strong>
        </div>
        <button className="button primary block" type="button" disabled={!customer.trim() || !phoneOk} onClick={() => openModal({ kind: "checkout" })}>
          Bayar sekarang <ArrowRight />
        </button>
        {!customer.trim() ? <p className="muted small">Isi nama pelanggan dulu.</p> : null}
        {customer.trim() && !phoneOk ? <p className="muted small">Isi nomor WhatsApp, contoh 081234567890.</p> : null}
        <p className="cart-footer">Harga per kg · pengambilan stok otomatis FIFO</p>
      </div>
    </>
  );
}

export function CartPanel() {
  const cart = useIkanin((s) => s.cart);
  return (
    <section className="panel cart">
      <div className="panel-head">
        <div className="panel-title">
          <h2>Keranjang</h2>
          <p>Pesanan baru</p>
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
  const customerPhone = useIkanin((s) => s.customerPhone);
  const saleDate = useIkanin((s) => s.saleDate);
  const payment = useIkanin((s) => s.payment);
  const saleKey = useIkanin((s) => s.saleKey);
  const session = useIkanin((s) => s.session);
  const picName = useIkanin((s) => s.picName);
  const setPayment = useIkanin((s) => s.setPayment);
  const completeSale = useIkanin((s) => s.completeSale);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const total = cartTotal(shop, cart);
  const [paid, setPaid] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [verifyPhoto, setVerifyPhoto] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!cart.length) return;
    if (!saleDate || saleDate > nowLocal()) {
      setError("Tanggal transaksi harus valid dan tidak di masa depan.");
      return;
    }
    if (!verifyPhoto) {
      setError("Foto terakhir wajib dari kamera untuk verifikasi.");
      return;
    }
    if (!picName.trim()) {
      setError("Pilih penanggung jawab dulu.");
      return;
    }
    if (!customer.trim()) {
      setError("Nama pelanggan wajib diisi.");
      return;
    }
    let phone = "";
    try {
      phone = whatsAppPhone(customerPhone);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nomor WhatsApp tidak valid.");
      return;
    }
    if (payment === "cash" && Number(paid) < total) {
      setError("Uang pembeli masih kurang. Kembalian belum bisa dihitung.");
      return;
    }
    setBusy(true);
    try {
      const scaleNote = await requireScaleMatch(
        [verifyPhoto],
        cart.map((item) => item.grams),
      );
      await completeSale({
        request_key: saleKey,
        customer_label: customer.trim(),
        customer_phone: phone,
        occurred_at: saleDate + ":00+07:00",
        payment_method: payment,
        paid_rp: payment === "hutang" ? 0 : payment === "cash" ? Number(paid) : total,
        expected_total_rp: total,
        items: cart,
        photos: [...photos, verifyPhoto],
        cashier_name: session?.displayName || session?.username || "",
        pic_name: picName,
        scale_note: scaleNote,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Transaksi gagal.");
    } finally {
      setBusy(false);
    }
  }

  const methods: { v: PaymentMethod; icon: typeof Banknote; l: string }[] = [
    { v: "cash", icon: Banknote, l: "Tunai" },
    { v: "qris", icon: QrCode, l: "QRIS" },
    { v: "transfer", icon: Landmark, l: "Transfer" },
    { v: "hutang", icon: HandCoins, l: "Hutang" },
  ];

  return (
    <>
      <ModalHeader title="Selesaikan pembayaran" sub={`${cart.length} jenis ikan · ${kg(cart.reduce((s, x) => s + x.grams, 0))}`} />
      <FormError message={isScalePhotoError(error) ? "" : error} />
      <div className="payment-amount">
        <p>Total yang perlu dibayar</p>
        <strong>{rp(total)}</strong>
      </div>
      <div className="tier-preview">
        <strong>Rincian pembelian</strong>
        {cart.map((item, i) => {
          const product = productOf(shop, item.product_id);
          if (!product) return null;
          const unit = cartPrice(shop, item);
          const pond = item.pond_id ? shop.ponds?.find((row) => row.id === item.pond_id)?.name : "";
          const line = lineTotal(item.grams, unit);
          return (
            <div className="checkout-price-note" key={item.product_id + i}>
              <p>
                <strong>{product.name}</strong>
              </p>
              <p>
                {kg(item.grams)} × {rp(unit)}/kg
                {pond ? " · " + pond : ""}
              </p>
              <p>
                <strong className="money">{rp(line)}</strong>
              </p>
            </div>
          );
        })}
        <p>
          <strong>Total {rp(total)}</strong>
        </p>
      </div>
      <form onSubmit={onSubmit}>
        <OfficerSelect id="checkout-pic" />
        <div className="field-label">Metode pembayaran</div>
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
        <div className="info-callout" hidden={payment === "cash" || payment === "hutang"}>
          <Info />
          Konfirmasikan pembayaran pada rekening atau aplikasi pembayaran toko. Aplikasi ini mencatat pembayaran yang sudah diterima.
        </div>
        <div className="info-callout" hidden={payment !== "hutang"}>
          <Info />
          Dicatat sebagai hutang atas nama pelanggan. Belum masuk uang kas. Admin atau staf mencentang nanti jika sudah lunas.
        </div>
        <div hidden={payment !== "cash"}>
          <div className="field-label">Uang pembeli</div>
          <CashPad total={total} paid={paid} onPaid={setPaid} />
        </div>
        <label className="payment-confirm">
          <input type="checkbox" required />{" "}
          {payment === "hutang"
            ? "Nama pelanggan benar dan barang sudah dibawa. Ini transaksi hutang."
            : "Pembayaran sudah diterima dan pesanan sudah benar."}
        </label>
        <PhotoAttach
          photos={photos}
          onChange={setPhotos}
          required
          verify
          verifyPhoto={verifyPhoto}
          onVerify={setVerifyPhoto}
          label="Dokumentasi penjualan"
          hint="Angka dicek hanya pada foto kamera. Angka itu tidak harus sama dengan berat penjualan."
        />
        <FormError message={isScalePhotoError(error) ? error : ""} />
        <div className="modal-actions spread">
          <button type="button" className="button" onClick={closeModal}>
            Kembali
          </button>
          <button type="submit" className="button primary" disabled={busy}>
            <Check /> {busy ? "Membaca angka timbangan…" : "Simpan transaksi"}
          </button>
        </div>
      </form>
    </>
  );
}

function ReceiptModal({ id }: { id: string }) {
  const shop = useIkanin((s) => s.shop);
  const closeModal = useIkanin((s) => s.closeModal);
  const openModal = useIkanin((s) => s.openModal);
  const saveCustomer = useIkanin((s) => s.saveCustomer);
  const sale = shop.sales.find((s) => s.id === id);
  const known = (shop.customers || []).find(
    (item) => item.name.trim().toLowerCase() === (sale?.customer_label || "").trim().toLowerCase(),
  );
  const storedPhone = sale?.customer_phone ? phoneText(sale.customer_phone) : known ? phoneText(known.phone) : "";
  const [wa, setWa] = useState(storedPhone);
  const [waError, setWaError] = useState("");
  const [waBusy, setWaBusy] = useState(false);
  if (!sale) return <p>Transaksi tidak ditemukan.</p>;
  const printed = sale.customer_phone || !known?.phone ? sale : { ...sale, customer_phone: known.phone };
  const book = [...(shop.customers || [])].sort((a, b) => a.name.localeCompare(b.name, "id"));

  async function sendWa() {
    setWaBusy(true);
    setWaError("");
    try {
      await saveCustomer({ name: sale!.customer_label, phone: wa, note: "" });
      sendReceiptWhatsApp(sale!, wa);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setWaError(err instanceof Error ? err.message : "Gagal membuka WhatsApp.");
    } finally {
      setWaBusy(false);
    }
  }

  return (
    <>
      <ModalHeader title="Struk transaksi" sub="Transaksi telah tersimpan." />
      <ReceiptView sale={printed} />
      <div className="receipt-actions">
        <div className="wa-send">
          <label htmlFor="receipt-wa">Nomor WhatsApp</label>
          <div className="wa-send-row">
            <input
              id="receipt-wa"
              inputMode="tel"
              autoComplete="tel"
              placeholder="08xxxxxxxxxx"
              value={wa}
              onChange={(e) => setWa(e.target.value)}
            />
            <button className="button wa-btn" type="button" onClick={() => void sendWa()} disabled={waBusy}>
              <Send /> {waBusy ? "Mengirim…" : "Kirim"}
            </button>
          </div>
          {book.length ? (
            <select
              aria-label="Pilih pelanggan tersimpan"
              value={book.find((item) => phoneText(item.phone) === wa)?.id || ""}
              onChange={(e) => {
                const hit = book.find((item) => item.id === e.target.value);
                if (hit) setWa(phoneText(hit.phone));
              }}
            >
              <option value="">Pilih dari data pelanggan</option>
              {book.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} · {phoneText(item.phone)}
                </option>
              ))}
            </select>
          ) : null}
        </div>
        <FormError message={waError} />
        <div className="receipt-actions-grid">
          <button className="button" type="button" onClick={closeModal}>
            Tutup
          </button>
          {sale.photos?.length ? (
            <button className="button" type="button" onClick={() => openModal({ kind: "sale-photos", saleId: sale.id })}>
              <Images /> Foto
            </button>
          ) : (
            <button className="button" type="button" disabled>
              <Images /> Foto
            </button>
          )}
          <button className="button" type="button" onClick={() => openModal({ kind: "sale-edit", saleId: sale.id })}>
            <Pencil /> Ubah
          </button>
          <button className="button danger" type="button" onClick={() => openModal({ kind: "sale-delete", saleId: sale.id })}>
            <Trash2 /> Hapus
          </button>
        </div>
        <button
          className="button primary receipt-print-btn"
          type="button"
          onClick={() => {
            const ok = printReceipt(printed);
            if (!ok) downloadReceipt(printed);
          }}
        >
          <Printer /> Cetak struk
        </button>
        <button className="button receipt-download-btn" type="button" onClick={() => downloadReceipt(printed)}>
          <Download /> Unduh JPEG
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
  const canSwitch = canOpenCashier(session?.role);

  function switchRole() {
    const home = session?.role === "staff" ? "staff" : "admin";
    const next = role === "cashier" ? home : "cashier";
    setRole(next);
    closeModal();
    void navigate({ to: next === "cashier" ? "/penjualan" : "/" });
  }

  function onLogout() {
    logout();
    closeModal();
    void navigate({ to: "/login" });
  }

  return (
    <>
      <ModalHeader title="Akun & penyimpanan" />
      <div className="info-callout">
        <CircleUserRound />
        <div>
          <strong>
            {session?.displayName || "Pengguna"} · {roleLabel(role)}
          </strong>
          <br />
          Masuk sebagai <code>{session?.username}</code>. Data toko{" "}
          {cloud === "ok"
            ? "tersimpan ke database"
            : cloud === "off"
              ? "belum tersimpan ke database"
              : "sedang disimpan ke database"}
          .
        </div>
      </div>
      {canSwitch ? (
        <button className="button block" type="button" onClick={switchRole}>
          <Repeat2 /> {role === "cashier" ? "Kembali ke " + roleLabel(session?.role) : "Buka layar kasir"}
        </button>
      ) : null}
      {session?.role === "admin" ? (
        <button
          className="button block"
          style={{ marginTop: 10 }}
          type="button"
          onClick={() => {
            closeModal();
            void navigate({ to: "/pengaturan" });
          }}
        >
          <Settings /> Pengaturan pengguna
        </button>
      ) : null}
      {role === "admin" ? (
        <button
          className="button block"
          style={{ marginTop: 10 }}
          type="button"
          onClick={() => {
            downloadBlob(new Blob([backupJson()], { type: "application/json" }), "ikanin-sidiq-backup-" + todayWIB() + ".json");
            showToast("Backup toko berhasil disiapkan.");
          }}
        >
          <Download /> Unduh backup JSON
        </button>
      ) : null}
      {session?.role === "admin" || session?.role === "staff" ? (
        <button className="button block subtle" style={{ marginTop: 10 }} type="button" onClick={() => openModal({ kind: "reset-demo" })}>
          <RotateCcw /> Kosongkan stok & penjualan
        </button>
      ) : null}
      <button className="button block" style={{ marginTop: 12 }} type="button" onClick={onLogout}>
        <LogOut /> Keluar
      </button>
      <button className="button block subtle" style={{ marginTop: 10 }} type="button" onClick={closeModal}>
        <LayoutDashboard /> Tutup
      </button>
    </>
  );
}

function NotificationsModal() {
  const shop = useIkanin((s) => s.shop);
  return (
    <>
      <ModalHeader title="Peringatan stok" sub="Stok rendah dan batas simpan batch." />
      <AttentionList shop={shop} />
    </>
  );
}

function ScaleModal() {
  const closeModal = useIkanin((s) => s.closeModal);
  return (
    <>
      <ModalHeader title="Timbangan digital" sub="Input manual selalu tersedia." />
      <div className="info-callout">
        <Weight />
        Timbangan belum terhubung. Integrasi perangkat memerlukan tipe koneksi, merek, model, dan format data timbangan.
      </div>
      <p className="muted" style={{ fontSize: ".875rem", lineHeight: 1.75 }}>
        Untuk timbangan yang mengirim angka seperti keyboard, arahkan kursor ke kolom berat bersih. Timbangan serial atau Bluetooth memerlukan adapter perangkat khusus.
      </p>
      <div className="modal-actions">
        <button className="button primary" type="button" onClick={closeModal}>
          Gunakan input manual
        </button>
      </div>
    </>
  );
}

function ResetModal() {
  const shop = useIkanin((s) => s.shop);
  const resetDemo = useIkanin((s) => s.resetDemo);
  const closeModal = useIkanin((s) => s.closeModal);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      if (pin.trim() !== shopPin(shop)) throw new Error("PIN salah.");
      resetDemo();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengosongkan data.");
    }
  }

  return (
    <>
      <ModalHeader title="Kosongkan stok & penjualan?" />
      <p className="muted" style={{ fontSize: ".875rem", lineHeight: 1.7 }}>
        Semua penjualan, stok kolam, riwayat stok, dan ikan bermasalah jadi nol. Katalog, kolam, akun, dan harga tetap.
      </p>
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        <PinField value={pin} onChange={setPin} />
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button danger" type="submit">
            Ya, nolkan semua
          </button>
        </div>
      </form>
    </>
  );
}

function SaleEditForm({ id }: { id: string }) {
  const shop = useIkanin((s) => s.shop);
  const closeModal = useIkanin((s) => s.closeModal);
  const updateSaleRecord = useIkanin((s) => s.updateSaleRecord);
  const showToast = useIkanin((s) => s.showToast);
  const sale = shop.sales.find((s) => s.id === id);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [customer, setCustomer] = useState(sale?.customer_label || "");
  const [when, setWhen] = useState(sale ? sale.occurred_at.slice(0, 16) : nowLocal());
  const [payment, setPayment] = useState<PaymentMethod>(sale?.payment_method || "cash");
  const [paid, setPaid] = useState(String(sale?.paid_rp || 0));
  const saved = sale?.photos || [];
  const [photos, setPhotos] = useState<string[]>(saved.length > 1 ? saved.slice(0, -1) : []);
  const [verifyPhoto, setVerifyPhoto] = useState(saved.at(-1) || "");
  const [items, setItems] = useState(sale?.items.map((i) => ({ product_id: i.product_id, name: i.product_name, grams: i.grams, pieces: i.pieces, pond_id: i.pond_id })) || []);
  if (!sale) return <p>Transaksi tidak ditemukan.</p>;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    void (async () => {
      try {
        if (!customer.trim()) throw new Error("Nama pelanggan wajib diisi.");
        if (!verifyPhoto) throw new Error("Foto terakhir wajib dari kamera untuk verifikasi.");
        const scaleNote = await requireScaleMatch(
          [verifyPhoto],
          items.map((item) => Number(item.grams)),
        );
        updateSaleRecord(id, {
          customer_label: customer.trim(),
          occurred_at: when.length === 16 ? when + ":00+07:00" : when,
          payment_method: payment,
          paid_rp: payment === "hutang" ? 0 : Number(paid),
          photos: [...photos, verifyPhoto],
          items: items.map((i) => ({ product_id: i.product_id, grams: Number(i.grams), pieces: i.pieces, pond_id: i.pond_id })),
        });
        if (scaleNote) showToast("Angka timbangan terbaca: " + scaleNote);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Gagal mengubah transaksi.");
        setBusy(false);
      }
    })();
  }

  const methods: { v: PaymentMethod; l: string }[] = [
    { v: "cash", l: "Tunai" },
    { v: "qris", l: "QRIS" },
    { v: "transfer", l: "Transfer" },
    { v: "hutang", l: "Hutang" },
  ];

  return (
    <>
      <ModalHeader title="Ubah transaksi" sub={sale.receipt_no.replace(/^IKN-/, "PIS-")} />
      <FormError message={isScalePhotoError(error) ? "" : error} />
      <form onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="edit-customer">Pelanggan</label>
          <input id="edit-customer" value={customer} maxLength={80} required placeholder="Nama pelanggan" onChange={(e) => setCustomer(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="edit-when">Waktu transaksi</label>
          <input id="edit-when" type="datetime-local" value={when} max={nowLocal()} required onChange={(e) => setWhen(e.target.value)} />
        </div>
        <div className="field-label">Metode pembayaran</div>
        <div className="payment-methods">
          {methods.map((m) => (
            <button key={m.v} type="button" className={"payment-option" + (payment === m.v ? " active" : "")} onClick={() => setPayment(m.v)}>
              {m.l}
            </button>
          ))}
        </div>
        {payment === "hutang" ? (
          <p className="muted small">Transaksi hutang. Centang lunas di Riwayat setelah pelanggan membayar.</p>
        ) : (
          <div className="field">
            <label htmlFor="edit-paid">Uang diterima (Rp)</label>
            <MoneyInput id="edit-paid" defaultValue={sale.paid_rp} required min={0} onValue={(n) => setPaid(String(n))} />
          </div>
        )}
        {items.map((item, i) => (
          <div className="field-grid" key={item.product_id + i}>
            <div className="field">
              <label>{item.name} (gram)</label>
              <input
                type="number"
                min={1}
                value={item.grams}
                onChange={(e) =>
                  setItems((rows) => rows.map((row, idx) => (idx === i ? { ...row, grams: Number(e.target.value) } : row)))
                }
              />
            </div>
            <div className="field">
              <label>Ekor</label>
              <input
                type="number"
                min={0}
                value={item.pieces ?? 0}
                onChange={(e) =>
                  setItems((rows) =>
                    rows.map((row, idx) => (idx === i ? { ...row, pieces: Number(e.target.value) || null } : row)),
                  )
                }
              />
            </div>
          </div>
        ))}
        <PhotoAttach
          photos={photos}
          onChange={setPhotos}
          required
          verify
          verifyPhoto={verifyPhoto}
          onVerify={setVerifyPhoto}
          label="Dokumentasi penjualan"
          hint="Angka dicek hanya pada foto kamera. Angka itu tidak harus sama dengan berat penjualan."
        />
        <FormError message={isScalePhotoError(error) ? error : ""} />
        <div className="modal-actions spread">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button primary" type="submit" disabled={busy}>
            Simpan
          </button>
        </div>
      </form>
    </>
  );
}

function SaleDeleteForm({ id }: { id: string }) {
  const shop = useIkanin((s) => s.shop);
  const session = useIkanin((s) => s.session);
  const closeModal = useIkanin((s) => s.closeModal);
  const deleteSaleRecord = useIkanin((s) => s.deleteSaleRecord);
  const sale = shop.sales.find((s) => s.id === id);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  if (!sale) return <p>Transaksi tidak ditemukan.</p>;
  const pinNeeded = needsDeletePin(session?.role);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      assertDeletePin(pin, shop, session?.role);
      deleteSaleRecord(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus.");
    }
  }

  return (
    <>
      <ModalHeader title="Hapus transaksi?" />
      <p className="muted" style={{ fontSize: ".875rem", lineHeight: 1.7 }}>
        Struk {sale.receipt_no.replace(/^IKN-/, "PIS-")} akan dihapus dan stok ikan dikembalikan.
        {pinNeeded ? " Staf wajib masukkan PIN." : ""}
      </p>
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        {pinNeeded ? <PinField value={pin} onChange={setPin} /> : null}
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button danger" type="submit">
            Ya, hapus
          </button>
        </div>
      </form>
    </>
  );
}

function StockLogDetail({ logId }: { logId: string }) {
  const shop = useIkanin((s) => s.shop);
  const closeModal = useIkanin((s) => s.closeModal);
  const log = (shop.stock_logs || []).find((item) => item.id === logId);
  if (!log) return <p>Catatan tidak ditemukan.</p>;
  const photos = logPhotos(shop, log);
  const down = log.grams < 0;
  const batch = log.batch_id ? shop.batches.find((item) => item.id === log.batch_id) : undefined;
  const supplier = log.supplier_name || batch?.supplier_name;
  const cost = log.cost_per_kg_rp ?? batch?.cost_per_kg_rp;
  return (
    <>
      <ModalHeader title="Detail perubahan stok" sub={logKindLabel(log.kind)} />
      <div className="receipt-line">
        <span>Waktu</span>
        <strong>
          {dateText(log.at.slice(0, 10))} · {log.at.slice(11, 16)} WIB
        </strong>
      </div>
      <div className="receipt-line">
        <span>Perubahan</span>
        <strong className={down ? "negative" : "positive"}>
          {down ? "−" : "+"}
          {kg(Math.abs(log.grams))}
        </strong>
      </div>
      <div className="receipt-line">
        <span>Ikan</span>
        <strong>{log.product_name}</strong>
      </div>
      <div className="receipt-line">
        <span>Kolam</span>
        <strong>{log.pond_name}</strong>
      </div>
      <div className="receipt-line">
        <span>PJ</span>
        <strong>{log.pic_name || "—"}</strong>
      </div>
      <div className="receipt-line">
        <span>Petugas</span>
        <strong>{log.actor || "—"}</strong>
      </div>
      {supplier ? (
        <div className="receipt-line">
          <span>Supplier</span>
          <strong>{supplier}</strong>
        </div>
      ) : null}
      {cost ? (
        <div className="receipt-line">
          <span>Biaya / kg</span>
          <strong>{rp(cost)}</strong>
        </div>
      ) : null}
      {log.note ? (
        <div className="receipt-line">
          <span>Keterangan</span>
          <strong>{log.note}</strong>
        </div>
      ) : null}
      <div className="field-label" style={{ marginTop: 16 }}>
        Foto dokumentasi
      </div>
      {photos.length ? (
        <PhotoZoom photos={photos} alt="Foto stok" />
      ) : (
        <p className="muted">Tidak ada foto pada catatan ini.</p>
      )}
      <div className="modal-actions">
        <button className="button primary" type="button" onClick={closeModal}>
          Tutup
        </button>
      </div>
    </>
  );
}

function StockLogDeleteForm({ logId }: { logId: string }) {
  const shop = useIkanin((s) => s.shop);
  const session = useIkanin((s) => s.session);
  const closeModal = useIkanin((s) => s.closeModal);
  const deleteStockLogRecord = useIkanin((s) => s.deleteStockLogRecord);
  const log = (shop.stock_logs || []).find((item) => item.id === logId);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  if (!log) return <p>Riwayat tidak ditemukan.</p>;
  const pinNeeded = needsDeletePin(session?.role);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      assertDeletePin(pin, shop, session?.role);
      deleteStockLogRecord(logId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus.");
    }
  }

  return (
    <>
      <ModalHeader title="Hapus riwayat stok?" sub={logKindLabel(log.kind)} />
      <p className="muted" style={{ fontSize: ".875rem", lineHeight: 1.7 }}>
        Catatan {log.product_name} di {log.pond_name} pindah ke pemulihan 7 hari. Stok kolam tidak diubah.
        {pinNeeded ? " Staf wajib masukkan PIN." : ""}
      </p>
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        {pinNeeded ? <PinField value={pin} onChange={setPin} /> : null}
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button danger" type="submit">
            Ya, hapus
          </button>
        </div>
      </form>
    </>
  );
}

function SalePhotos({ id }: { id: string }) {
  const shop = useIkanin((s) => s.shop);
  const closeModal = useIkanin((s) => s.closeModal);
  const sale = shop.sales.find((s) => s.id === id);
  if (!sale) return <p>Transaksi tidak ditemukan.</p>;
  return (
    <>
      <ModalHeader title="Bukti foto" sub={sale.receipt_no.replace(/^IKN-/, "PIS-")} />
      {sale.photos?.length ? (
        <PhotoZoom photos={sale.photos} alt="Bukti foto" />
      ) : (
        <p className="muted">Transaksi ini belum punya foto bukti.</p>
      )}
      <div className="modal-actions">
        <button className="button" type="button" onClick={closeModal}>
          Tutup
        </button>
      </div>
    </>
  );
}

function PondForm({ pondId }: { pondId?: string }) {
  const shop = useIkanin((s) => s.shop);
  const addPond = useIkanin((s) => s.addPond);
  const renamePond = useIkanin((s) => s.renamePond);
  const closeModal = useIkanin((s) => s.closeModal);
  const pond = pondId ? pondOf(shop, pondId) : undefined;
  const [error, setError] = useState("");
  const [name, setName] = useState(pond?.name || "");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      if (pondId) renamePond(pondId, name);
      else addPond(name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan kolam.");
    }
  }

  return (
    <>
      <ModalHeader
        title={pondId ? "Ubah nama kolam" : "Kolam baru"}
        sub={pondId ? "Nama baru berlaku di stok, kasir, dan laporan." : "Tambah kolam bioflok untuk stok terpisah."}
      />
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="pond-name">Nama kolam</label>
          <input id="pond-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Kolam 5" required />
        </div>
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button primary" type="submit">
            {pondId ? "Simpan nama" : "Simpan kolam"}
          </button>
        </div>
      </form>
    </>
  );
}

function PondDeleteForm({ pondId }: { pondId: string }) {
  const shop = useIkanin((s) => s.shop);
  const session = useIkanin((s) => s.session);
  const removePond = useIkanin((s) => s.removePond);
  const closeModal = useIkanin((s) => s.closeModal);
  const pond = pondOf(shop, pondId);
  const leftover = shop.batches
    .filter((b) => (b.pond_id || "pond-1") === pondId && b.remaining_grams > 0)
    .reduce((n, b) => n + b.remaining_grams, 0);
  const [error, setError] = useState("");
  const [pin, setPin] = useState("");
  const pinNeeded = needsDeletePin(session?.role);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      assertDeletePin(pin, shop, session?.role);
      removePond(pondId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus kolam.");
    }
  }

  return (
    <>
      <ModalHeader title={"Hapus " + (pond?.name || "kolam")} sub="Kolam hilang dari filter stok dan kasir." />
      <FormError message={error} />
      <p>
        {leftover ? `Stok sisa ${kg(leftover)} di kolam ini akan dikosongkan.` : "Kolam ini tidak punya stok sisa."} Minimal satu kolam harus tetap ada.
      </p>
      <form onSubmit={onSubmit}>
        {pinNeeded ? <PinField value={pin} onChange={setPin} /> : null}
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button danger" type="submit">
            Hapus kolam
          </button>
        </div>
      </form>
    </>
  );
}

function PondStockForm({ pondId, productId }: { pondId: string; productId?: string }) {
  const shop = useIkanin((s) => s.shop);
  const setPondStock = useIkanin((s) => s.setPondStock);
  const closeModal = useIkanin((s) => s.closeModal);
  const pond = pondOf(shop, pondId);
  const products = shop.products.filter((p) => p.active && (!productId || p.id === productId));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(products.map((p) => [p.id, String(stockOf(shop, p.id, todayWIB(), pondId) / 1000)])),
  );

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      if (!useIkanin.getState().picName.trim()) throw new Error("Pilih penanggung jawab dulu.");
      setBusy(true);
      await setPondStock(
        pondId,
        products.map((p) => ({
          product_id: p.id,
          grams: Math.round(Number(values[p.id] || 0) * 1000),
        })),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan stok kolam.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <ModalHeader title={"Edit stok " + (pond?.name || "kolam")} sub="Ubah stok siap jual per jenis ikan di kolam ini." />
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        <OfficerSelect id="pond-stock-pic" />
        {products.map((p) => (
          <div className="field" key={p.id}>
            <label htmlFor={"pond-stock-" + p.id}>
              {p.name} <small>sekarang {kg(stockOf(shop, p.id, todayWIB(), pondId))}</small>
            </label>
            <div className="input-unit">
              <input
                id={"pond-stock-" + p.id}
                type="number"
                inputMode="decimal"
                min={0}
                max={1000000}
                step={0.001}
                required
                value={values[p.id] ?? "0"}
                onChange={(e) => setValues((cur) => ({ ...cur, [p.id]: e.target.value }))}
              />
              <span>kg</span>
            </div>
          </div>
        ))}
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button primary" type="submit" disabled={busy}>
            {busy ? "Menyimpan ke database…" : "Simpan stok kolam"}
          </button>
        </div>
      </form>
    </>
  );
}

function LossForm({ lossId, pondId }: { lossId?: string; pondId?: string }) {
  const shop = useIkanin((s) => s.shop);
  const saveLoss = useIkanin((s) => s.saveLoss);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const loss = lossId ? (shop.losses || []).find((item) => item.id === lossId) : undefined;
  const active = shop.products.filter((p) => p.active);
  const ponds = activePonds(shop);
  const today = todayWIB();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [photos, setPhotos] = useState<string[]>(loss?.photos || []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      if (!photos.length) throw new Error("Ambil foto kamera dokumentasi.");
      setBusy(true);
      await saveLoss({
        id: loss?.id,
        product_id: String(fd.get("product_id")),
        pond_id: String(fd.get("pond_id")),
        grams: Math.round(Number(fd.get("weight")) * 1000),
        reason: String(fd.get("reason")) as LossReason,
        note: String(fd.get("note") || "").trim(),
        occurred_on: String(fd.get("occurred_on")),
        photos,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <ModalHeader
        title={loss ? "Edit ikan bermasalah" : "Catat ikan bermasalah"}
        sub="Stok kolam berkurang sesuai berat yang dicatat."
      />
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="loss-product">Jenis ikan</label>
          <select id="loss-product" name="product_id" required defaultValue={loss?.product_id || active[0]?.id}>
            {active.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="loss-pond">Kolam</label>
          <select id="loss-pond" name="pond_id" required defaultValue={loss?.pond_id || pondId || ponds[0]?.id}>
            {ponds.map((pond) => (
              <option key={pond.id} value={pond.id}>
                {pond.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="loss-weight">Berat (kg)</label>
            <input
              id="loss-weight"
              name="weight"
              type="number"
              inputMode="decimal"
              min={0.001}
              max={1000000}
              step={0.001}
              defaultValue={loss ? loss.grams / 1000 : ""}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="loss-date">Tanggal</label>
            <input id="loss-date" name="occurred_on" type="date" max={today} defaultValue={loss?.occurred_on || today} required />
          </div>
        </div>
        <div className="field">
          <label htmlFor="loss-reason">Kategori</label>
          <select id="loss-reason" name="reason" required defaultValue={loss?.reason || shopLossReasons(shop)[0]?.id}>
            {shopLossReasons(shop).map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="loss-note">Keterangan</label>
          <input id="loss-note" name="note" maxLength={120} defaultValue={loss?.note || ""} placeholder="Contoh: mati mendadak kolam 1" />
        </div>
        <PhotoAttach photos={photos} onChange={setPhotos} required />
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button primary" type="submit" disabled={!active.length || busy}>
            {busy ? "Menyimpan ke database…" : "Simpan catatan"}
          </button>
        </div>
      </form>
    </>
  );
}

function LossDeleteForm({ lossId }: { lossId: string }) {
  const shop = useIkanin((s) => s.shop);
  const session = useIkanin((s) => s.session);
  const removeLoss = useIkanin((s) => s.removeLoss);
  const closeModal = useIkanin((s) => s.closeModal);
  const loss = (shop.losses || []).find((item) => item.id === lossId);
  const [error, setError] = useState("");
  const [pin, setPin] = useState("");
  if (!loss) return <p>Catatan tidak ditemukan.</p>;
  const pinNeeded = needsDeletePin(session?.role);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      assertDeletePin(pin, shop, session?.role);
      removeLoss(lossId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus.");
    }
  }

  return (
    <>
      <ModalHeader title="Hapus catatan?" sub="Stok kolam akan dikembalikan." />
      <FormError message={error} />
      <p>
        {productOf(shop, loss.product_id)?.name} · {pondOf(shop, loss.pond_id)?.name} · {kg(loss.grams)} akan dikembalikan ke stok.
      </p>
      <form onSubmit={onSubmit}>
        {pinNeeded ? <PinField value={pin} onChange={setPin} /> : null}
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button danger" type="submit">
            Hapus catatan
          </button>
        </div>
      </form>
    </>
  );
}
