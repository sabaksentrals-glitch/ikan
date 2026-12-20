import { o as __toESM } from "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as nowLocal, E as paymentLabel, L as stockOf, N as rp, R as todayWIB, V as useIkanin, _ as fmtTime, b as kg, f as dateText, j as productOf, k as priceForKg, o as cartGrams, s as cartTotal, v as groupedPonds, x as lineTotal } from "./ReferenceArt-MnEen3_m.mjs";
import { A as LogOut, C as Plus, E as Pencil, F as Images, G as Download, J as CircleUserRound, N as Landmark, P as Info, S as Printer, Z as Check, at as Banknote, ct as ArrowRight, et as Camera, g as Settings, j as LayoutDashboard, m as Store, n as Weight, p as Trash2, t as X, v as Repeat2, x as QrCode } from "../_libs/lucide-react.mjs";
import { t as FishThumb } from "./FishArt-CQuYlpOR.mjs";
import { s as useNavigate$1 } from "./router-0jNWZBZd.mjs";
import { t as AttentionList } from "./Attention-CeeBhIir.mjs";
import { a as receiptText, n as downloadReceiptImage, o as waHref, t as downloadBlob } from "./download-CEIx9-LA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ModalHost-BanKP4s3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function NativeDialog({ open, onClose, children }) {
	const ref = import_react.useRef(null);
	const pending = useIkanin((s) => s.pending);
	import_react.useEffect(() => {
		const el = ref.current;
		if (!el) return;
		if (open && !el.open) el.showModal();
		if (!open && el.open) el.close();
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dialog", {
		ref,
		"aria-labelledby": "modal-title",
		onCancel: (e) => {
			e.preventDefault();
			onClose();
		},
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("fieldset", {
			className: "form-fieldset",
			disabled: pending,
			children
		}) : null
	});
}
function ModalHeader({ title, sub }) {
	const closeModal = useIkanin((s) => s.closeModal);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "modal-header",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			id: "modal-title",
			children: title
		}), sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: sub }) : null] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "modal-close",
			type: "button",
			onClick: closeModal,
			"aria-label": "Tutup dialog",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
		})]
	});
}
var MAX_EDGE = 1600;
var MAX_PHOTOS = 4;
function photoLimit() {
	return MAX_PHOTOS;
}
async function compressImage(file) {
	const url = URL.createObjectURL(file);
	try {
		const img = await new Promise((resolve, reject) => {
			const image = new Image();
			image.onload = () => resolve(image);
			image.onerror = () => reject(/* @__PURE__ */ new Error("Foto tidak bisa dibaca."));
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
		const webp = canvas.toDataURL("image/webp", .8);
		return webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/jpeg", .8);
	} finally {
		URL.revokeObjectURL(url);
	}
}
async function filesToPhotos(files, current) {
	const next = [...current];
	for (const file of Array.from(files)) {
		if (next.length >= MAX_PHOTOS) break;
		if (!file.type.startsWith("image/")) throw new Error("File bukan foto.");
		if (Date.now() - (file.lastModified || 0) > 3e5) throw new Error("Foto harus baru dari kamera. Jangan ambil dari galeri.");
		next.push(await compressImage(file));
	}
	return next;
}
function PhotoAttach({ photos, onChange, required = false }) {
	const cameraRef = import_react.useRef(null);
	const [busy, setBusy] = import_react.useState(false);
	const [error, setError] = import_react.useState("");
	const limit = photoLimit();
	async function addFiles(list) {
		if (!list?.length) return;
		setBusy(true);
		setError("");
		try {
			onChange(await filesToPhotos(list, photos));
		} catch (err) {
			setError(err instanceof Error ? err.message : "Foto ditolak. Gunakan kamera.");
		} finally {
			setBusy(false);
			if (cameraRef.current) cameraRef.current.value = "";
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "photo-attach",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field-label",
				children: ["Dokumentasi kamera ", required ? "*" : ""]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "muted small",
				children: [
					"Wajib foto langsung dari kamera, bukan galeri. ",
					photos.length,
					"/",
					limit,
					" foto."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "photo-actions",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "button primary",
					type: "button",
					disabled: busy || photos.length >= limit,
					onClick: () => cameraRef.current?.click(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {}), " Ambil foto kamera"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: cameraRef,
				type: "file",
				accept: "image/*",
				capture: "environment",
				hidden: true,
				onChange: (e) => void addFiles(e.target.files)
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "form-error",
				children: error
			}) : null,
			photos.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "photo-grid",
				children: photos.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "photo-chip",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src,
						alt: "Bukti kamera " + (i + 1),
						loading: "lazy",
						decoding: "async"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "photo-remove",
						"aria-label": "Hapus foto " + (i + 1),
						onClick: () => onChange(photos.filter((_, j) => j !== i)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
					})]
				}, i))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "muted small",
				children: "Belum ada foto kamera."
			})
		]
	});
}
function ReceiptView({ sale }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "receipt",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "receipt-head",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "receipt-logo",
						src: "/logo-mark-192.png",
						alt: "",
						width: "48",
						height: "48"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Penjualan Ikan Sidiq" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Perikanan Sabak Sentral",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						sale.receipt_no.replace(/^IKN-/, "PIS-"),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						dateText(sale.occurred_at),
						" · ",
						fmtTime(sale.occurred_at),
						" WIB",
						sale.cashier_name ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Kasir: ",
							sale.cashier_name
						] }) : null,
						sale.pic_name ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"PJ: ",
							sale.pic_name
						] }) : null,
						sale.scale_note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}), sale.scale_note] }) : null
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "receipt-line",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pelanggan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [sale.customer_label || "Umum", sale.customer_phone ? " · " + sale.customer_phone : ""] })]
			}),
			sale.items.map((i, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "receipt-item",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: i.product_name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(i.line_total_rp) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
					kg(i.grams),
					" × ",
					rp(i.unit_price_kg_rp),
					"/kg",
					i.pieces ? " · " + i.pieces + " ekor" : "",
					i.pond_name ? " · " + i.pond_name : "",
					i.weight_source === "estimated" ? " · berat estimasi" : ""
				] })]
			}, idx)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "receipt-total",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "receipt-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rp(sale.total_rp) })]
					}),
					sale.payment_method === "hutang" && !sale.debt_cleared_at ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "receipt-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dibayar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rp(sale.paid_rp) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "receipt-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kembalian" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rp(Math.max(0, (sale.paid_rp || 0) - (sale.total_rp || 0))) })]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "receipt-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sale.payment_method === "hutang" ? sale.debt_cleared_at ? "Hutang · Lunas" : "Hutang · Belum lunas" : paymentLabel(sale.payment_method) + " · Lunas" })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "receipt-note",
				children: [
					"Terima kasih sudah berbelanja.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"Sampai bertemu kembali!"
				]
			}),
			sale.photos?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "receipt-photos",
				children: sale.photos.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src,
					alt: "Bukti foto " + (i + 1),
					loading: "lazy",
					decoding: "async"
				}, i))
			}) : null
		]
	});
}
function receiptHtml(sale) {
	const items = sale.items.map((i) => `<div class="item">
        <div><strong>${esc(i.product_name)}</strong><strong>${esc(rp(i.line_total_rp))}</strong></div>
        <small>${esc(kg(i.grams))} × ${esc(rp(i.unit_price_kg_rp))}/kg${i.pond_name ? " · " + esc(i.pond_name) : ""}</small>
      </div>`).join("");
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
	return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
}
function printReceipt(sale) {
	const html = receiptHtml(sale);
	const iframe = document.createElement("iframe");
	iframe.setAttribute("aria-hidden", "true");
	iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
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
	downloadBlob(new Blob([receiptHtml(sale)], { type: "text/html;charset=utf-8" }), sale.receipt_no.replace(/^IKN-/, "PIS-") + ".html");
}
function ModalHost() {
	const modal = useIkanin((s) => s.modal);
	const closeModal = useIkanin((s) => s.closeModal);
	const shop = useIkanin((s) => s.shop);
	const open = modal.kind !== "none";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(NativeDialog, {
		open,
		onClose: closeModal,
		children: [
			modal.kind === "product-form" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductForm, { product: modal.productId ? productOf(shop, modal.productId) : void 0 }) : null,
			modal.kind === "batch-form" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BatchForm, { productId: modal.productId }) : null,
			modal.kind === "product-detail" && modal.productId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductDetail, { id: modal.productId }) : null,
			modal.kind === "toggle-product" && modal.productId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleProduct, { id: modal.productId }) : null,
			modal.kind === "add-cart" && modal.productId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddCart, { id: modal.productId }) : null,
			modal.kind === "checkout" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckoutForm, {}) : null,
			modal.kind === "receipt" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptModal, { id: modal.saleId }) : null,
			modal.kind === "account" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountModal, {}) : null,
			modal.kind === "notifications" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationsModal, {}) : null,
			modal.kind === "cart" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartModal, {}) : null,
			modal.kind === "scale" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScaleModal, {}) : null,
			modal.kind === "reset-demo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResetModal, {}) : null,
			modal.kind === "sale-edit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaleEditForm, { id: modal.saleId }) : null,
			modal.kind === "sale-delete" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaleDeleteForm, { id: modal.saleId }) : null,
			modal.kind === "sale-photos" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalePhotos, { id: modal.saleId }) : null,
			modal.kind === "pond-form" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PondForm, {}) : null
		]
	});
}
function FormError({ message }) {
	if (!message) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "form-error",
		role: "alert",
		children: message
	});
}
function ProductForm({ product }) {
	const shop = useIkanin((s) => s.shop);
	const saveProduct = useIkanin((s) => s.saveProduct);
	const closeModal = useIkanin((s) => s.closeModal);
	const showToast = useIkanin((s) => s.showToast);
	const [photo, setPhoto] = import_react.useState(product?.photo || "");
	const [error, setError] = import_react.useState("");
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
			if (!name || !category) throw new Error("Nama dan kategori tidak boleh kosong.");
			const tiers = (shop.price_breaks || [
				1,
				5,
				10
			]).map(Number).filter((n) => n > 0).sort((a, b) => a - b).slice(1).map((min) => ({
				min_kg: min,
				price_per_kg_rp: Number(fd.get("tier-" + min)) || Number(fd.get("price"))
			}));
			await saveProduct({
				id: product?.id || null,
				name,
				category,
				price_per_kg_rp: Number(fd.get("price")),
				price_tiers: tiers,
				low_stock_grams: Math.round(Number(fd.get("low")) * 1e3),
				average_grams_each: Number(fd.get("average")),
				photo
			});
			showToast("Katalog berhasil diperbarui.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Gagal menyimpan.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
			title: product ? "Edit jenis ikan" : "Tambah jenis ikan",
			sub: "Harga dan batas minimum stok dapat diubah kapan saja."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormError, { message: error }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "p-name",
							children: "Nama ikan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "p-name",
							name: "name",
							maxLength: 60,
							defaultValue: product?.name || "",
							placeholder: "Contoh: Nila merah",
							required: true
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "p-category",
							children: "Kategori"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "p-category",
							name: "category",
							maxLength: 60,
							defaultValue: product?.category || "Air tawar",
							required: true
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "p-price",
							children: "Harga per kg (Rp)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "p-price",
							name: "price",
							inputMode: "numeric",
							type: "number",
							min: 1,
							max: 1e8,
							step: 1,
							defaultValue: product?.price_per_kg_rp || "",
							required: true
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "p-low",
							children: "Stok minimum (kg)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "p-low",
							name: "low",
							type: "number",
							inputMode: "decimal",
							min: 0,
							max: 1e6,
							step: .001,
							defaultValue: (product?.low_stock_grams ?? 1e4) / 1e3,
							required: true
						})]
					})]
				}),
				(shop.price_breaks || [
					1,
					5,
					10
				]).slice(1).map((min) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "tier-" + min,
						children: "Harga /kg mulai " + min + " kg"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "tier-" + min,
						name: "tier-" + min,
						type: "number",
						min: 0,
						step: 1,
						defaultValue: (product?.price_tiers || []).find((row) => Number(row.min_kg) === Number(min))?.price_per_kg_rp || ""
					})]
				}, min)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "p-average",
							children: "Estimasi berat per ekor (gram)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "p-average",
							name: "average",
							type: "number",
							inputMode: "numeric",
							min: 1,
							max: 1e6,
							step: 1,
							defaultValue: product?.average_grams_each || 500,
							required: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Dipakai hanya ketika kasir memilih mode jumlah ekor; hasilnya ditandai sebagai estimasi." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "p-photo",
							children: "Foto ikan (opsional)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "p-photo",
							name: "photo",
							type: "file",
							accept: "image/*",
							capture: "environment",
							onChange: (e) => void onFile(e.target.files?.[0])
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Ambil foto kamera jenis ikan. Foto lama tetap dipakai jika tidak diganti." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "button",
						onClick: closeModal,
						children: "Batal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "button primary",
						children: "Simpan ikan"
					})]
				})
			]
		})
	] });
}
function BatchForm({ productId }) {
	const shop = useIkanin((s) => s.shop);
	const receiveBatch = useIkanin((s) => s.receiveBatch);
	const closeModal = useIkanin((s) => s.closeModal);
	const showToast = useIkanin((s) => s.showToast);
	const [error, setError] = import_react.useState("");
	const [photos, setPhotos] = import_react.useState([]);
	const suppliers = import_react.useMemo(() => [...new Set(shop.batches.map((b) => b.supplier_name).filter(Boolean))], [shop.batches]);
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
				photos
			});
			showToast("Stok masuk berhasil dicatat.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Gagal menyimpan.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
			title: "Stok masuk",
			sub: "Catat satu jenis ikan untuk setiap batch penerimaan."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormError, { message: error }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "b-product",
						children: "Jenis ikan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "b-product",
						name: "product_id",
						required: true,
						defaultValue: productId || active[0]?.id,
						children: active.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: p.id,
							children: p.name
						}, p.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "b-pond",
						children: "Kolam bioflok"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "b-pond",
						name: "pond_id",
						required: true,
						defaultValue: groups[0]?.canonicalId,
						children: groups.map((pond) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: pond.canonicalId,
							children: pond.name
						}, pond.canonicalId))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "b-weight",
							children: "Berat masuk (kg)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "b-weight",
							name: "weight",
							type: "number",
							inputMode: "decimal",
							min: .001,
							max: 1e6,
							step: .001,
							required: true
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "b-cost",
							children: "Biaya per kg (Rp)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "b-cost",
							name: "cost",
							type: "number",
							inputMode: "numeric",
							min: 0,
							max: 1e8,
							step: 1
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "b-pic",
						children: "Penanggung jawab"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						id: "b-pic",
						name: "pic_name",
						required: true,
						defaultValue: "",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Pilih PJ"
						}), (shop.officers || []).filter((o) => o.active !== false).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: o.name,
							children: o.name
						}, o.id))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "b-supplier",
							children: "Supplier (opsional)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "b-supplier",
							name: "supplier_name",
							maxLength: 80,
							placeholder: "Nama pemasok",
							list: "supplier-names"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
							id: "supplier-names",
							children: suppliers.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: n }, n))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "b-in",
							children: "Tanggal masuk"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "b-in",
							name: "received_on",
							type: "date",
							max: today,
							defaultValue: today,
							required: true
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "b-exp",
							children: "Batas simpan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "b-exp",
							name: "expires_on",
							type: "date",
							min: today,
							required: true
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "b-code",
							children: "Kode batch (opsional)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "b-code",
							name: "batch_code",
							maxLength: 50,
							placeholder: "Dibuat otomatis jika kosong"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Tentukan batas simpan berdasarkan kondisi ikan dan penyimpanan toko." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoAttach, {
					photos,
					onChange: setPhotos,
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button",
						type: "button",
						onClick: closeModal,
						children: "Batal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button primary",
						type: "submit",
						disabled: !active.length,
						children: "Simpan stok masuk"
					})]
				})
			]
		})
	] });
}
function ProductDetail({ id }) {
	const shop = useIkanin((s) => s.shop);
	const openModal = useIkanin((s) => s.openModal);
	const closeModal = useIkanin((s) => s.closeModal);
	const p = productOf(shop, id);
	if (!p) return null;
	const batches = shop.batches.filter((b) => b.product_id === id && b.remaining_grams > 0 && b.expires_on >= todayWIB()).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
			title: p.name,
			sub: p.category
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sale-input-header",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishThumb, { product: p }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [rp(p.price_per_kg_rp), " / kg"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Stok siap jual ", kg(stockOf(shop, id))] })] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "receipt-line",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Stok minimum" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: kg(p.low_stock_grams) })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "receipt-line",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Estimasi per ekor" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [p.average_grams_each.toLocaleString("id-ID"), " gram"] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "receipt-line",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Batch siap jual" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: batches })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "modal-actions",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button",
				type: "button",
				onClick: closeModal,
				children: "Tutup"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button primary",
				type: "button",
				onClick: () => openModal({
					kind: "product-form",
					productId: id
				}),
				children: "Edit ikan"
			})]
		})
	] });
}
function ToggleProduct({ id }) {
	const shop = useIkanin((s) => s.shop);
	const toggleProduct = useIkanin((s) => s.toggleProduct);
	const closeModal = useIkanin((s) => s.closeModal);
	const showToast = useIkanin((s) => s.showToast);
	const p = productOf(shop, id);
	if (!p) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, { title: p.active ? "Nonaktifkan ikan?" : "Aktifkan ikan?" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "muted",
			style: {
				fontSize: ".875rem",
				lineHeight: 1.7
			},
			children: [
				p.name,
				" ",
				p.active ? "akan disembunyikan dari kasir. Stok dan riwayat transaksi tetap tersimpan." : "akan kembali tersedia untuk penjualan sesuai stok."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "modal-actions",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button",
				type: "button",
				onClick: closeModal,
				children: "Batal"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button primary",
				type: "button",
				onClick: async () => {
					if (await toggleProduct(id)) showToast("Status ikan berhasil diperbarui.");
				},
				children: p.active ? "Nonaktifkan" : "Aktifkan"
			})]
		})
	] });
}
function AddCart({ id }) {
	const shop = useIkanin((s) => s.shop);
	const cart = useIkanin((s) => s.cart);
	const addToCart = useIkanin((s) => s.addToCart);
	const closeModal = useIkanin((s) => s.closeModal);
	const showToast = useIkanin((s) => s.showToast);
	const p = productOf(shop, id);
	const [mode, setMode] = import_react.useState("measured");
	const [kgVal, setKgVal] = import_react.useState("");
	const [pieces, setPieces] = import_react.useState("");
	const [average, setAverage] = import_react.useState(String(p?.average_grams_each ?? 500));
	const [error, setError] = import_react.useState("");
	const groups = groupedPonds(shop).map((group) => ({
		...group,
		grams: group.ids.reduce((sum, pond) => sum + Math.max(0, stockOf(shop, id, todayWIB(), pond) - cartGrams(cart, id, pond)), 0)
	})).filter((group) => group.grams > 0);
	const [pondKey, setPondKey] = import_react.useState(groups[0]?.key || "");
	if (!p) return null;
	const selected = groups.find((group) => group.key === pondKey) || groups[0];
	const available = selected?.grams || 0;
	const grams = mode === "measured" ? Math.round(Number(kgVal || 0) * 1e3) : (Number(pieces) || 0) * (Number(average) || 0);
	const total = lineTotal(grams, priceForKg(p, grams, shop));
	function onSubmit(e) {
		e.preventDefault();
		try {
			if (!selected) throw new Error("Pilih kolam yang akan dijual.");
			if (grams <= 0 || grams > available) throw new Error("Berat harus lebih dari nol dan tidak melebihi stok kolam.");
			let need = grams;
			const ordered = [selected.canonicalId, ...selected.ids.filter((pond) => pond !== selected.canonicalId)];
			const parts = [];
			for (const pond of ordered) {
				const left = Math.max(0, stockOf(shop, id, todayWIB(), pond) - cartGrams(cart, id, pond));
				const take = Math.min(need, left);
				if (take > 0) parts.push({
					pond_id: pond,
					grams: take
				});
				need -= take;
			}
			if (need > 0) throw new Error("Stok kolam tidak cukup.");
			parts.forEach((part, index) => addToCart({
				product_id: id,
				pond_id: part.pond_id,
				grams: part.grams,
				pieces: index === 0 ? Number(pieces) || null : null,
				estimated_grams_each: mode === "estimated" ? Number(average) || null : null,
				weight_source: mode
			}));
			showToast(p.name + " ditambahkan ke keranjang.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Tidak dapat menambah.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, { title: "Tambahkan ke pesanan" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormError, { message: error }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sale-input-header",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishThumb, { product: p }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: p.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				rp(priceForKg(p, grams || 1e3, shop)),
				" / kg · tersedia ",
				kg(available)
			] })] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			style: { marginTop: 4 },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "sale-pond",
						children: "Jual dari kolam"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "sale-pond",
						value: selected?.key || "",
						required: true,
						onChange: (e) => setPondKey(e.target.value),
						children: groups.length ? groups.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: row.key,
							children: [
								row.name,
								" · sisa ",
								kg(row.grams)
							]
						}, row.key)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Stok kolam habis"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tabs",
					role: "group",
					"aria-label": "Dasar input penjualan",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "tab" + (mode === "measured" ? " active" : ""),
						type: "button",
						"aria-pressed": mode === "measured",
						onClick: () => setMode("measured"),
						children: "Berat timbangan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "tab" + (mode === "estimated" ? " active" : ""),
						type: "button",
						"aria-pressed": mode === "estimated",
						onClick: () => setMode("estimated"),
						children: "Jumlah ekor"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: { marginTop: 16 },
					children: [
						mode === "measured" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field-grid",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "w-kg",
									children: "Berat bersih (kg)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "input-unit",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "w-kg",
										name: "kg",
										type: "number",
										inputMode: "decimal",
										min: .001,
										max: 1e6,
										step: .001,
										required: true,
										autoFocus: true,
										value: kgVal,
										onChange: (e) => setKgVal(e.target.value)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "kg" })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "w-count",
									children: "Jumlah ekor (opsional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "w-count",
									name: "pieces",
									type: "number",
									inputMode: "numeric",
									min: 1,
									max: 1e6,
									step: 1,
									placeholder: "Contoh: 5",
									value: pieces,
									onChange: (e) => setPieces(e.target.value)
								})]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field-grid",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "w-count",
									children: "Jumlah ekor"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "w-count",
									name: "pieces",
									type: "number",
									inputMode: "numeric",
									min: 1,
									max: 1e6,
									step: 1,
									required: true,
									autoFocus: true,
									value: pieces,
									onChange: (e) => setPieces(e.target.value)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "w-average",
									children: "Estimasi gram per ekor"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "w-average",
									name: "average",
									type: "number",
									inputMode: "numeric",
									min: 1,
									max: 1e6,
									step: 1,
									required: true,
									value: average,
									onChange: (e) => setAverage(e.target.value)
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "info-callout warn",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {}), "Harga tetap per kilogram. Jumlah ekor × estimasi berat menjadi dasar tagihan dan pengurangan stok. Gunakan berat timbangan untuk hasil akurat."]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "calculated-total",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(total) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-actions spread",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "button",
								type: "button",
								onClick: closeModal,
								children: "Batal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "button primary",
								type: "submit",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Tambah pesanan"]
							})]
						})
					]
				})
			]
		})
	] });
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cart-meta",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "saved-customer",
						children: "Pelanggan tersimpan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						id: "saved-customer",
						value: "",
						onChange: (e) => {
							const row = (shop.customers || []).find((item) => item.id === e.target.value);
							if (!row) return;
							setCustomer(row.name);
							setCustomerPhone(row.phone || "");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Pilih atau ketik di bawah"
						}), (shop.customers || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: row.id,
							children: [row.name, row.phone ? " · " + row.phone : ""]
						}, row.id))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "customer",
							children: "Nama pelanggan"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "customer",
							maxLength: 80,
							placeholder: "Nama pembeli atau Umum",
							value: customer,
							list: "customer-names",
							onChange: (e) => {
								const name = e.target.value;
								setCustomer(name);
								const row = (shop.customers || []).find((item) => item.name === name);
								if (row?.phone) setCustomerPhone(row.phone);
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
							id: "customer-names",
							children: (shop.customers || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: row.name,
								children: row.phone
							}, row.id))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "cart-wa",
						children: "WhatsApp"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "cart-wa",
						value: customerPhone || "",
						placeholder: "08…",
						onChange: (e) => setCustomerPhone(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "cart-pic",
						children: "Penanggung jawab"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						id: "cart-pic",
						value: picName || "",
						onChange: (e) => setPicName(e.target.value),
						required: true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Pilih PJ"
						}), officers.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: row.name,
							children: row.name
						}, row.id))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Metode bayar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "payment-methods",
						children: [
							["cash", "Tunai"],
							["qris", "QRIS"],
							["transfer", "Transfer"],
							["hutang", "Hutang"]
						].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "payment-option" + (payment === value ? " active" : ""),
							onClick: () => setPayment(value),
							children: label
						}, value))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "cart-note",
						children: "Keterangan timbangan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "cart-note",
						value: scaleNote || "",
						placeholder: "Contoh: dua setengah ons",
						onChange: (e) => setScaleNote(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "sale-date",
						children: "Tanggal transaksi · WIB"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "sale-date",
						type: "datetime-local",
						value: saleDate,
						max: nowLocal(),
						required: true,
						onChange: (e) => setSaleDate(e.target.value)
					})]
				})
			]
		}),
		cart.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "cart-items",
			children: cart.map((x, i) => {
				const p = productOf(shop, x.product_id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "cart-item",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishThumb, { product: p }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: p?.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							kg(x.grams),
							x.pieces ? " · " + x.pieces + " ekor" : "",
							x.pond_id ? " · " + (shop.ponds?.find((pond) => pond.id === x.pond_id)?.name || "Kolam") : "",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							rp(priceForKg(p, x.grams, shop)),
							"/kg",
							x.weight_source === "estimated" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pill warn",
								children: "Berat estimasi"
							})] }) : null
						] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "cart-item-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "money",
								children: rp(lineTotal(x.grams, priceForKg(p, x.grams, shop)))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Hapus " + (p?.name || "") + " dari keranjang",
								onClick: () => removeCart(i),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
							})]
						})
					]
				}, i);
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cart-empty",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Keranjang masih kosong. Pilih ikan untuk memulai transaksi." })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cart-total",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "subtotal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total berat" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: kg(cart.reduce((s, x) => s + x.grams, 0)) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grand-total",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Total bayar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "money",
						children: rp(total)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "button primary block",
					type: "button",
					disabled: !cart.length || shop.kasir_open === false,
					onClick: () => openModal({ kind: "checkout" }),
					children: [shop.kasir_open === false ? "Kasir dimatikan" : "Bayar sekarang ", shop.kasir_open === false ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "cart-footer",
					children: "Harga per kg mengikuti berat. Stok diambil FIFO."
				})
			]
		})
	] });
}
function CartPanel() {
	const cart = useIkanin((s) => s.cart);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "panel cart",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "panel-head",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "panel-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Keranjang" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pesanan baru" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "cart-count",
				children: cart.length
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartBody, {})]
	});
}
function CartModal() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, { title: "Keranjang" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "cart-in-dialog",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartPanel, {})
	})] });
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
	const [paid, setPaid] = import_react.useState(String(total));
	const [error, setError] = import_react.useState("");
	const [busy, setBusy] = import_react.useState(false);
	const [photos, setPhotos] = import_react.useState([]);
	const [pic, setPic] = import_react.useState(picName || (shop.officers || []).find((o) => o.active)?.name || "");
	const [phone, setPhone] = import_react.useState(customerPhone || (shop.customers || []).find((row) => row.name === customer)?.phone || "");
	const [note, setNote] = import_react.useState(scaleNote || "");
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
				cashier_name: session?.displayName || session?.username || ""
			});
			showToast("Transaksi tersimpan. Stok sudah diperbarui.");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Transaksi gagal.");
		} finally {
			setBusy(false);
		}
	}
	const methods = [
		{
			v: "cash",
			icon: Banknote,
			l: "Tunai"
		},
		{
			v: "qris",
			icon: QrCode,
			l: "QRIS"
		},
		{
			v: "transfer",
			icon: Landmark,
			l: "Transfer"
		},
		{
			v: "hutang",
			icon: Landmark,
			l: "Hutang"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
			title: "Selesaikan pembayaran",
			sub: `${cart.length} jenis ikan · ${kg(cart.reduce((s, x) => s + x.grams, 0))}`
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormError, { message: error }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "payment-amount",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Total yang perlu dibayar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(total) })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "field-label",
					children: "Metode pembayaran"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "payment-methods",
					children: methods.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "payment-option" + (m.v === payment ? " active" : ""),
						"aria-pressed": m.v === payment,
						onClick: () => setPayment(m.v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(m.icon, {}), m.l]
					}, m.v))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "pic",
						children: "Penanggung jawab"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						id: "pic",
						value: pic,
						onChange: (e) => setPic(e.target.value),
						required: true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Pilih PJ"
						}), officers.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: o.name,
							children: o.name
						}, o.id))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "wa",
						children: "WhatsApp pelanggan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "wa",
						value: phone,
						required: true,
						minLength: 8,
						maxLength: 20,
						onChange: (e) => setPhone(e.target.value),
						placeholder: "08…"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "scale-note",
						children: "Keterangan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "scale-note",
						value: note,
						onChange: (e) => setNote(e.target.value),
						placeholder: "Catatan timbangan"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "info-callout",
					hidden: payment === "cash",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {}), payment === "hutang" ? "Hutang dicatat atas nama pelanggan. Belum masuk uang kas. Centang lunas nanti di Riwayat atau menu Hutang." : "Konfirmasikan pembayaran pada rekening atau aplikasi pembayaran toko. Aplikasi ini mencatat pembayaran yang sudah diterima."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					hidden: payment !== "cash",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "paid",
							children: "Uang diterima (Rp)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "paid",
							type: "number",
							inputMode: "numeric",
							min: total,
							max: 0xe8d4a51000,
							step: 1,
							value: paid,
							onChange: (e) => setPaid(e.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["Kembalian: ", rp(Math.max(0, Number(paid) - total))] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "payment-confirm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						required: true
					}), payment === "hutang" ? " Hutang dicatat. Pesanan sudah benar." : " Pembayaran sudah diterima dan pesanan sudah benar."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoAttach, {
					photos,
					onChange: setPhotos,
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal-actions spread",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "button",
						onClick: closeModal,
						children: "Kembali"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						className: "button primary",
						disabled: busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), " Simpan transaksi"]
					})]
				})
			]
		})
	] });
}
function ReceiptModal({ id }) {
	const shop = useIkanin((s) => s.shop);
	const closeModal = useIkanin((s) => s.closeModal);
	const openModal = useIkanin((s) => s.openModal);
	const sale = shop.sales.find((s) => s.id === id);
	if (!sale) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Transaksi tidak ditemukan." });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
			title: "Struk transaksi",
			sub: "Transaksi telah tersimpan."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptView, { sale }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "receipt-actions",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "receipt-actions-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button",
							type: "button",
							onClick: closeModal,
							children: "Tutup"
						}),
						sale.photos?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button",
							type: "button",
							onClick: () => openModal({
								kind: "sale-photos",
								saleId: sale.id
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, {}), " Foto"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button",
							type: "button",
							disabled: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, {}), " Foto"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button",
							type: "button",
							onClick: () => openModal({
								kind: "sale-edit",
								saleId: sale.id
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), " Ubah"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "button danger",
							type: "button",
							onClick: () => openModal({
								kind: "sale-delete",
								saleId: sale.id
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), " Hapus"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "button primary receipt-print-btn",
					type: "button",
					onClick: () => {
						if (!printReceipt(sale)) downloadReceipt(sale);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {}), " Cetak struk"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "button",
					type: "button",
					onClick: () => downloadReceiptImage(sale),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " Unduh struk (gambar)"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button",
					type: "button",
					onClick: () => {
						navigator.clipboard?.writeText(receiptText(sale));
					},
					children: "Salin teks"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "button primary",
					href: waHref(sale),
					target: "_blank",
					rel: "noreferrer",
					children: "Kirim WA"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "button receipt-download-btn",
					type: "button",
					onClick: () => downloadReceipt(sale),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " Unduh struk"]
				})
			]
		})
	] });
}
function AccountModal() {
	const role = useIkanin((s) => s.role);
	const session = useIkanin((s) => s.session);
	const cloud = useIkanin((s) => s.cloud);
	const setRole = useIkanin((s) => s.setRole);
	const logout = useIkanin((s) => s.logout);
	const closeModal = useIkanin((s) => s.closeModal);
	useIkanin((s) => s.openModal);
	const backupJson = useIkanin((s) => s.backupJson);
	const showToast = useIkanin((s) => s.showToast);
	const navigate = useNavigate$1();
	const canSwitch = session?.role === "admin";
	function switchRole() {
		const next = role === "admin" ? "cashier" : "admin";
		setRole(next);
		closeModal();
		navigate({ to: next === "admin" ? "/" : "/penjualan" });
	}
	async function onLogout() {
		await logout();
		closeModal();
		navigate({ to: "/login" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, { title: "Akun & penyimpanan" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "info-callout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUserRound, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
					session?.displayName || "Pengguna",
					" · ",
					role === "admin" ? "Admin" : "Kasir"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"Masuk sebagai ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: session?.username }),
				". Data toko",
				" ",
				cloud === "ok" ? "tersimpan di database" : cloud === "off" ? "belum terhubung; coba muat ulang" : "sedang disinkronkan",
				"."
			] })]
		}),
		canSwitch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "button block",
			type: "button",
			onClick: switchRole,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat2, {}),
				" ",
				role === "admin" ? "Buka layar kasir" : "Kembali ke admin"
			]
		}) : null,
		session?.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "button block",
			style: { marginTop: 10 },
			type: "button",
			onClick: () => {
				closeModal();
				navigate({ to: "/pengaturan" });
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {}), " Pengaturan pengguna"]
		}) : null,
		role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "button block",
			style: { marginTop: 10 },
			type: "button",
			onClick: async () => {
				try {
					downloadBlob(new Blob([await backupJson()], { type: "application/json" }), "ikanin-sidiq-backup-" + todayWIB() + ".json");
					showToast("Backup toko berhasil disiapkan.");
				} catch (error) {
					showToast(error.message);
				}
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " Unduh backup JSON"]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "button block",
			style: { marginTop: 12 },
			type: "button",
			onClick: onLogout,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), " Keluar"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "button block subtle",
			style: { marginTop: 10 },
			type: "button",
			onClick: closeModal,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {}), " Tutup"]
		})
	] });
}
function NotificationsModal() {
	const shop = useIkanin((s) => s.shop);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
		title: "Peringatan stok",
		sub: "Stok rendah dan batas simpan batch."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttentionList, { shop })] });
}
function ScaleModal() {
	const closeModal = useIkanin((s) => s.closeModal);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
			title: "Timbangan digital",
			sub: "Input manual selalu tersedia."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "info-callout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Weight, {}), "Timbangan belum terhubung. Integrasi perangkat memerlukan tipe koneksi, merek, model, dan format data timbangan."]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "muted",
			style: {
				fontSize: ".875rem",
				lineHeight: 1.75
			},
			children: "Untuk timbangan yang mengirim angka seperti keyboard, arahkan kursor ke kolom berat bersih. Timbangan serial atau Bluetooth memerlukan adapter perangkat khusus."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "modal-actions",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button primary",
				type: "button",
				onClick: closeModal,
				children: "Gunakan input manual"
			})
		})
	] });
}
function ResetModal() {
	const resetDemo = useIkanin((s) => s.resetDemo);
	const closeModal = useIkanin((s) => s.closeModal);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, { title: "Kosongkan data penjualan?" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "muted",
			style: {
				fontSize: ".875rem",
				lineHeight: 1.7
			},
			children: "Semua transaksi akan dihapus dari toko dan dari database. Katalog ikan tetap ada dan stok dikembalikan utuh."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "modal-actions",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button",
				type: "button",
				onClick: closeModal,
				children: "Batal"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button danger",
				type: "button",
				onClick: async () => await resetDemo(),
				children: "Ya, kosongkan"
			})]
		})
	] });
}
function SaleEditForm({ id }) {
	const shop = useIkanin((s) => s.shop);
	const closeModal = useIkanin((s) => s.closeModal);
	const updateSaleRecord = useIkanin((s) => s.updateSaleRecord);
	const sale = shop.sales.find((s) => s.id === id);
	const [error, setError] = import_react.useState("");
	const [busy, setBusy] = import_react.useState(false);
	const [customer, setCustomer] = import_react.useState(sale?.customer_label || "");
	const [phone, setPhone] = import_react.useState(sale?.customer_phone || "");
	const [note, setNote] = import_react.useState(sale?.scale_note || "");
	const [pic, setPic] = import_react.useState(sale?.pic_name || "");
	const [when, setWhen] = import_react.useState(sale ? sale.occurred_at.slice(0, 16) : nowLocal());
	const [payment, setPayment] = import_react.useState(sale?.payment_method || "cash");
	const [paid, setPaid] = import_react.useState(String(sale?.paid_rp || 0));
	const [photos, setPhotos] = import_react.useState(sale?.photos || []);
	const [items, setItems] = import_react.useState(sale?.items.map((i) => ({
		line_id: i.line_id,
		product_id: i.product_id,
		name: i.product_name,
		grams: i.grams,
		pieces: i.pieces,
		pond_id: i.pond_id
	})) || []);
	if (!sale) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Transaksi tidak ditemukan." });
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
					pond_id: i.pond_id
				}))
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Gagal mengubah transaksi.");
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
			title: "Ubah transaksi",
			sub: sale.receipt_no.replace(/^IKN-/, "PIS-")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormError, { message: error }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "edit-customer",
						children: "Pelanggan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "edit-customer",
						value: customer,
						maxLength: 80,
						onChange: (e) => setCustomer(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "edit-phone",
						children: "WhatsApp"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "edit-phone",
						value: phone,
						required: hadPhone,
						minLength: hadPhone ? 8 : void 0,
						maxLength: 20,
						onChange: (e) => setPhone(e.target.value),
						placeholder: "08…"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "edit-note",
						children: "Keterangan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "edit-note",
						value: note,
						maxLength: 240,
						onChange: (e) => setNote(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "edit-pic",
						children: "Penanggung jawab"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						id: "edit-pic",
						value: pic,
						onChange: (e) => setPic(e.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Pilih PJ"
						}), (shop.officers || []).filter((o) => o.active !== false).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: o.name,
							children: o.name
						}, o.id))]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "edit-when",
						children: "Waktu transaksi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "edit-when",
						type: "datetime-local",
						value: when,
						max: nowLocal(),
						required: true,
						onChange: (e) => setWhen(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "field-label",
					children: "Metode pembayaran"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "payment-methods",
					children: [
						{
							v: "cash",
							l: "Tunai"
						},
						{
							v: "qris",
							l: "QRIS"
						},
						{
							v: "transfer",
							l: "Transfer"
						},
						{
							v: "hutang",
							l: "Hutang"
						}
					].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "payment-option" + (payment === m.v ? " active" : ""),
						onClick: () => setPayment(m.v),
						children: m.l
					}, m.v))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "edit-paid",
						children: "Uang diterima (Rp)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "edit-paid",
						type: "number",
						inputMode: "numeric",
						min: 0,
						value: paid,
						onChange: (e) => setPaid(e.target.value)
					})]
				}),
				items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [item.name, " (gram)"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 1,
							value: item.grams,
							onChange: (e) => setItems((rows) => rows.map((row, idx) => idx === i ? {
								...row,
								grams: Number(e.target.value)
							} : row))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Ekor" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 0,
							value: item.pieces ?? 0,
							onChange: (e) => setItems((rows) => rows.map((row, idx) => idx === i ? {
								...row,
								pieces: Number(e.target.value) || null
							} : row))
						})]
					})]
				}, item.product_id + i)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoAttach, {
					photos,
					onChange: setPhotos,
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal-actions spread",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button",
						type: "button",
						onClick: closeModal,
						children: "Batal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button primary",
						type: "submit",
						disabled: busy,
						children: "Simpan"
					})]
				})
			]
		})
	] });
}
function SaleDeleteForm({ id }) {
	const shop = useIkanin((s) => s.shop);
	const closeModal = useIkanin((s) => s.closeModal);
	const deleteSaleRecord = useIkanin((s) => s.deleteSaleRecord);
	const sale = shop.sales.find((s) => s.id === id);
	const [pin, setPin] = import_react.useState("");
	if (!sale) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Transaksi tidak ditemukan." });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, { title: "Hapus transaksi?" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "muted",
			style: {
				fontSize: ".875rem",
				lineHeight: 1.7
			},
			children: [
				"Struk ",
				sale.receipt_no.replace(/^IKN-/, "PIS-"),
				" masuk tempat sampah dan stok dikembalikan. Masukkan PIN."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "field",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: "del-pin",
				children: "PIN"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: "del-pin",
				inputMode: "numeric",
				value: pin,
				onChange: (e) => setPin(e.target.value)
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "modal-actions",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button",
				type: "button",
				onClick: closeModal,
				children: "Batal"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button danger",
				type: "button",
				onClick: () => deleteSaleRecord(id, pin),
				children: "Ya, hapus"
			})]
		})
	] });
}
function SalePhotos({ id }) {
	const shop = useIkanin((s) => s.shop);
	const closeModal = useIkanin((s) => s.closeModal);
	const sale = shop.sales.find((s) => s.id === id);
	if (!sale) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Transaksi tidak ditemukan." });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
			title: "Bukti foto",
			sub: sale.receipt_no.replace(/^IKN-/, "PIS-")
		}),
		sale.photos?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "photo-gallery",
			children: sale.photos.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: "Bukti " + (i + 1),
				loading: "lazy",
				decoding: "async"
			}, i))
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "muted",
			children: "Transaksi ini belum punya foto bukti."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "modal-actions",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button",
				type: "button",
				onClick: closeModal,
				children: "Tutup"
			})
		})
	] });
}
function PondForm() {
	const addPond = useIkanin((s) => s.addPond);
	const closeModal = useIkanin((s) => s.closeModal);
	const [error, setError] = import_react.useState("");
	const [name, setName] = import_react.useState("");
	async function onSubmit(e) {
		e.preventDefault();
		try {
			await addPond(name);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Gagal menambah kolam.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
			title: "Kolam baru",
			sub: "Tambah kolam bioflok untuk stok terpisah."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormError, { message: error }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "pond-name",
					children: "Nama kolam"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "pond-name",
					value: name,
					onChange: (e) => setName(e.target.value),
					placeholder: "Kolam 5",
					required: true
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "modal-actions",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button",
					type: "button",
					onClick: closeModal,
					children: "Batal"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button primary",
					type: "submit",
					children: "Simpan kolam"
				})]
			})]
		})
	] });
}
//#endregion
export { CartPanel, ModalHost };
