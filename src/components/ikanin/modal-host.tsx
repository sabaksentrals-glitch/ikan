import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Banknote,
  Check,
  CircleUserRound,
  Download,
  Info,
  Landmark,
  LayoutDashboard,
  Plus,
  Printer,
  QrCode,
  Repeat2,
  RotateCcw,
  Store,
  Trash2,
  Weight,
} from "lucide-react";
import { AttentionList } from "./attention";
import { FishThumb } from "./fish-art";
import { NativeDialog, ModalHeader } from "./native-dialog";
import { ReceiptView } from "./receipt";
import { cartGrams, cartTotal, productOf, stockOf } from "@/lib/ikanin/engine";
import { downloadBlob } from "@/lib/ikanin/download";
import { kg, lineTotal, nowLocal, rp, todayWIB } from "@/lib/ikanin/format";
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
      {modal.kind === "batch-form" ? <BatchForm productId={modal.productId} /> : null}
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

function ProductForm({ product }: { product?: Product }) {
  const saveProduct = useIkanin((s) => s.saveProduct);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const [photo, setPhoto] = useState(product?.photo || "");
  const [error, setError] = useState("");

  function onFile(file?: File) {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 250000) {
      setError("Pilih JPG, PNG, atau WebP maksimal 250 KB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result));
    reader.onerror = () => setError("Foto tidak dapat dibaca.");
    reader.readAsDataURL(file);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      const name = String(fd.get("name") || "").trim();
      const category = String(fd.get("category") || "").trim();
      if (!name || !category) throw new Error("Nama dan kategori tidak boleh kosong.");
      saveProduct({
        id: product?.id || null,
        name,
        category,
        price_per_kg_rp: Number(fd.get("price")),
        low_stock_grams: Math.round(Number(fd.get("low")) * 1000),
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
            <label htmlFor="p-price">Harga per kg (Rp)</label>
            <input id="p-price" name="price" inputMode="numeric" type="number" min={1} max={100000000} step={1} defaultValue={product?.price_per_kg_rp || ""} required />
          </div>
          <div className="field">
            <label htmlFor="p-low">Stok minimum (kg)</label>
            <input id="p-low" name="low" type="number" inputMode="decimal" min={0} max={1000000} step={0.001} defaultValue={(product?.low_stock_grams ?? 10000) / 1000} required />
          </div>
        </div>
        <div className="field">
          <label htmlFor="p-average">Estimasi berat per ekor (gram)</label>
          <input id="p-average" name="average" type="number" inputMode="numeric" min={1} max={1000000} step={1} defaultValue={product?.average_grams_each || 500} required />
          <small>Dipakai hanya ketika kasir memilih mode jumlah ekor; hasilnya ditandai sebagai estimasi.</small>
        </div>
        <div className="field">
          <label htmlFor="p-photo">Foto ikan (opsional)</label>
          <input id="p-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => onFile(e.target.files?.[0])} />
          <small>JPG, PNG, atau WebP, maksimal 250 KB.{product?.photo ? " Foto lama tetap dipakai jika tidak diganti." : ""}</small>
        </div>
        <div className="modal-actions">
          <button type="button" className="button" onClick={closeModal}>
            Batal
          </button>
          <button type="submit" className="button primary">
            Simpan ikan
          </button>
        </div>
      </form>
    </>
  );
}

function BatchForm({ productId }: { productId?: string }) {
  const shop = useIkanin((s) => s.shop);
  const receiveBatch = useIkanin((s) => s.receiveBatch);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const [error, setError] = useState("");
  const suppliers = useMemo(
    () => [...new Set(shop.batches.map((b) => b.supplier_name).filter(Boolean))] as string[],
    [shop.batches],
  );
  const active = shop.products.filter((p) => p.active);
  const today = todayWIB();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      receiveBatch({
        product_id: String(fd.get("product_id")),
        initial_grams: Math.round(Number(fd.get("weight")) * 1000),
        cost_per_kg_rp: Number(fd.get("cost")),
        supplier_name: String(fd.get("supplier_name") || "").trim(),
        received_on: String(fd.get("received_on")),
        expires_on: String(fd.get("expires_on")),
        batch_code: String(fd.get("batch_code") || "").trim(),
      });
      showToast("Stok masuk berhasil dicatat.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan.");
    }
  }

  return (
    <>
      <ModalHeader title="Stok masuk" sub="Catat satu jenis ikan untuk setiap batch penerimaan." />
      <FormError message={error} />
      <form onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="b-product">Jenis ikan</label>
          <select id="b-product" name="product_id" required defaultValue={productId || active[0]?.id}>
            {active.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="b-weight">Berat masuk (kg)</label>
            <input id="b-weight" name="weight" type="number" inputMode="decimal" min={0.001} max={1000000} step={0.001} required />
          </div>
          <div className="field">
            <label htmlFor="b-cost">Biaya per kg (Rp)</label>
            <input id="b-cost" name="cost" type="number" inputMode="numeric" min={0} max={100000000} step={1} required />
          </div>
        </div>
        <div className="field">
          <label htmlFor="b-supplier">Supplier</label>
          <input id="b-supplier" name="supplier_name" maxLength={80} placeholder="Nama pemasok" list="supplier-names" required />
          <datalist id="supplier-names">
            {suppliers.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
        </div>
        <div className="field-grid">
          <div className="field">
            <label htmlFor="b-in">Tanggal masuk</label>
            <input id="b-in" name="received_on" type="date" max={today} defaultValue={today} required />
          </div>
          <div className="field">
            <label htmlFor="b-exp">Batas simpan</label>
            <input id="b-exp" name="expires_on" type="date" min={today} required />
          </div>
        </div>
        <div className="field">
          <label htmlFor="b-code">Kode batch (opsional)</label>
          <input id="b-code" name="batch_code" maxLength={50} placeholder="Dibuat otomatis jika kosong" />
          <small>Tentukan batas simpan berdasarkan kondisi ikan dan penyimpanan toko.</small>
        </div>
        <div className="modal-actions">
          <button className="button" type="button" onClick={closeModal}>
            Batal
          </button>
          <button className="button primary" type="submit" disabled={!active.length}>
            Simpan stok masuk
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
  const batches = shop.batches.filter((b) => b.product_id === id && b.remaining_grams > 0 && b.expires_on >= todayWIB()).length;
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
  if (!p) return null;
  const available = stockOf(shop, id) - cartGrams(cart, id);
  const grams = mode === "measured" ? Math.round(Number(kgVal || 0) * 1000) : (Number(pieces) || 0) * (Number(average) || 0);
  const total = lineTotal(grams, p.price_per_kg_rp);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      if (grams <= 0 || grams > available) throw new Error("Berat harus lebih dari nol dan tidak melebihi stok siap jual.");
      addToCart({
        product_id: id,
        grams,
        pieces: Number(pieces) || null,
        estimated_grams_each: mode === "estimated" ? Number(average) || null : null,
        weight_source: mode,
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
            {rp(p.price_per_kg_rp)} / kg · tersedia {kg(available)}
          </p>
        </div>
      </div>
      <div className="tabs" role="group" aria-label="Dasar input penjualan">
        <button className={"tab" + (mode === "measured" ? " active" : "")} type="button" aria-pressed={mode === "measured"} onClick={() => setMode("measured")}>
          Berat timbangan
        </button>
        <button className={"tab" + (mode === "estimated" ? " active" : "")} type="button" aria-pressed={mode === "estimated"} onClick={() => setMode("estimated")}>
          Jumlah ekor
        </button>
      </div>
      <form onSubmit={onSubmit} style={{ marginTop: 20 }}>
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
      </form>
    </>
  );
}

function CartBody() {
  const shop = useIkanin((s) => s.shop);
  const cart = useIkanin((s) => s.cart);
  const customer = useIkanin((s) => s.customer);
  const saleDate = useIkanin((s) => s.saleDate);
  const setCustomer = useIkanin((s) => s.setCustomer);
  const setSaleDate = useIkanin((s) => s.setSaleDate);
  const removeCart = useIkanin((s) => s.removeCart);
  const openModal = useIkanin((s) => s.openModal);
  const total = cartTotal(shop, cart);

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
          return (
            <div className="cart-item" key={i}>
              <FishThumb product={p} />
              <div>
                <strong>{p?.name}</strong>
                <p>
                  {kg(x.grams)}
                  {x.pieces ? " · " + x.pieces + " ekor" : ""}
                  <br />
                  {rp(p?.price_per_kg_rp || 0)}/kg
                  {x.weight_source === "estimated" ? (
                    <>
                      <br />
                      <span className="pill warn">Berat estimasi</span>
                    </>
                  ) : null}
                </p>
              </div>
              <div className="cart-item-right">
                <strong className="money">{rp(lineTotal(x.grams, p?.price_per_kg_rp || 0))}</strong>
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
          <label htmlFor="customer">
            Pelanggan <span className="muted small">(opsional)</span>
          </label>
          <input id="customer" maxLength={80} placeholder="Pelanggan umum" value={customer} onChange={(e) => setCustomer(e.target.value)} />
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
        <button className="button primary block" type="button" onClick={() => openModal({ kind: "checkout" })}>
          Bayar sekarang <ArrowRight />
        </button>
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
  const saleDate = useIkanin((s) => s.saleDate);
  const payment = useIkanin((s) => s.payment);
  const saleKey = useIkanin((s) => s.saleKey);
  const setPayment = useIkanin((s) => s.setPayment);
  const completeSale = useIkanin((s) => s.completeSale);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  const total = cartTotal(shop, cart);
  const [paid, setPaid] = useState(String(total));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!cart.length) return;
    if (!saleDate || saleDate > nowLocal()) {
      setError("Tanggal transaksi harus valid dan tidak di masa depan.");
      return;
    }
    setBusy(true);
    try {
      completeSale({
        request_key: saleKey,
        customer_label: customer.trim(),
        occurred_at: saleDate + ":00+07:00",
        payment_method: payment,
        paid_rp: payment === "cash" ? Number(paid) : total,
        expected_total_rp: total,
        items: cart,
      });
      showToast("Transaksi tersimpan. Stok sudah diperbarui.");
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
  ];

  return (
    <>
      <ModalHeader title="Selesaikan pembayaran" sub={`${cart.length} jenis ikan · ${kg(cart.reduce((s, x) => s + x.grams, 0))}`} />
      <FormError message={error} />
      <div className="payment-amount">
        <p>Total yang perlu dibayar</p>
        <strong>{rp(total)}</strong>
      </div>
      <form onSubmit={onSubmit}>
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
        <div className="info-callout" hidden={payment === "cash"}>
          <Info />
          Konfirmasikan pembayaran pada rekening atau aplikasi pembayaran toko. Aplikasi ini mencatat pembayaran yang sudah diterima.
        </div>
        <div className="field" hidden={payment !== "cash"}>
          <label htmlFor="paid">Uang diterima (Rp)</label>
          <input id="paid" type="number" inputMode="numeric" min={total} max={1000000000000} step={1} value={paid} onChange={(e) => setPaid(e.target.value)} />
          <small>Kembalian: {rp(Math.max(0, Number(paid) - total))}</small>
        </div>
        <label className="payment-confirm">
          <input type="checkbox" required /> Pembayaran sudah diterima dan pesanan sudah benar.
        </label>
        <div className="modal-actions spread">
          <button type="button" className="button" onClick={closeModal}>
            Kembali
          </button>
          <button type="submit" className="button primary" disabled={busy}>
            <Check /> Simpan transaksi
          </button>
        </div>
      </form>
    </>
  );
}

function ReceiptModal({ id }: { id: string }) {
  const shop = useIkanin((s) => s.shop);
  const closeModal = useIkanin((s) => s.closeModal);
  const sale = shop.sales.find((s) => s.id === id);
  if (!sale) return <p>Transaksi tidak ditemukan.</p>;
  return (
    <>
      <ModalHeader title="Struk transaksi" sub="Transaksi telah tersimpan." />
      <ReceiptView sale={sale} />
      <div className="modal-actions spread">
        <button className="button" type="button" onClick={closeModal}>
          Tutup
        </button>
        <button
          className="button primary"
          type="button"
          onClick={() => {
            const node = document.querySelector("#modal .receipt");
            const target = document.getElementById("receipt-print");
            if (node && target) {
              target.innerHTML = node.outerHTML;
              window.print();
            }
          }}
        >
          <Printer /> Cetak struk
        </button>
      </div>
    </>
  );
}

function AccountModal() {
  const role = useIkanin((s) => s.role);
  const setRole = useIkanin((s) => s.setRole);
  const closeModal = useIkanin((s) => s.closeModal);
  const openModal = useIkanin((s) => s.openModal);
  const backupJson = useIkanin((s) => s.backupJson);
  const showToast = useIkanin((s) => s.showToast);
  const navigate = useNavigate();

  function switchRole() {
    const next = role === "admin" ? "cashier" : "admin";
    setRole(next);
    closeModal();
    void navigate({ to: next === "admin" ? "/" : "/penjualan" });
  }

  return (
    <>
      <ModalHeader title="Akun & penyimpanan" />
      <div className="info-callout">
        <CircleUserRound />
        <div>
          <strong>Fikri · {role === "admin" ? "Admin" : "Kasir"}</strong>
          <br />
          Anda sedang mencoba data contoh. Pergantian peran hanya untuk pratinjau desain.
        </div>
      </div>
      <button className="button block" type="button" onClick={switchRole}>
        <Repeat2 /> {role === "admin" ? "Buka layar kasir" : "Kembali ke admin"}
      </button>
      {role === "admin" ? (
        <button
          className="button block"
          style={{ marginTop: 10 }}
          type="button"
          onClick={() => {
            downloadBlob(new Blob([backupJson()], { type: "application/json" }), "ikanin-demo-backup-" + todayWIB() + ".json");
            showToast("Backup data contoh berhasil disiapkan.");
          }}
        >
          <Download /> Unduh backup JSON
        </button>
      ) : null}
      <button className="button block subtle" style={{ marginTop: 10 }} type="button" onClick={() => openModal({ kind: "reset-demo" })}>
        <RotateCcw /> Reset data contoh
      </button>
      <button className="button block subtle" style={{ marginTop: 12 }} type="button" onClick={closeModal}>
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
  const resetDemo = useIkanin((s) => s.resetDemo);
  const closeModal = useIkanin((s) => s.closeModal);
  const showToast = useIkanin((s) => s.showToast);
  return (
    <>
      <ModalHeader title="Reset data contoh?" />
      <p className="muted" style={{ fontSize: ".875rem", lineHeight: 1.7 }}>
        Perubahan pada demo ini akan diganti dengan contoh awal. Unduh backup terlebih dahulu jika masih dibutuhkan.
      </p>
      <div className="modal-actions">
        <button className="button" type="button" onClick={closeModal}>
          Batal
        </button>
        <button
          className="button danger"
          type="button"
          onClick={() => {
            resetDemo();
            showToast("Data contoh telah direset.");
          }}
        >
          Reset demo
        </button>
      </div>
    </>
  );
}
