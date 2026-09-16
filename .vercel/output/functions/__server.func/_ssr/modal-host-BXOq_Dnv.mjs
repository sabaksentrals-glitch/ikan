import { i as __toESM } from "../_runtime.mjs";
import { B as require_react, y as useNavigate, z as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as stockOf, T as useIkanin, b as rp, d as kg, f as lineTotal, g as paymentLabel, l as fmtTime, m as nowLocal, n as cartTotal, o as dateText, t as cartGrams, v as productOf, w as todayWIB } from "./store-CpqDlSxZ.mjs";
import { E as LayoutDashboard, F as CircleUserRound, H as Banknote, L as Check, N as Download, O as Landmark, W as ArrowRight, _ as Plus, c as Trash2, f as RotateCcw, g as Printer, h as QrCode, k as Info, l as Store, n as Weight, p as Repeat2, t as X } from "../_libs/lucide-react.mjs";
import { t as FishThumb } from "./fish-art-CAF1dWaZ.mjs";
import { t as AttentionList } from "./attention-DdYr6iLw.mjs";
import { t as downloadBlob } from "./download-kxcu1i0G.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/modal-host-BXOq_Dnv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function NativeDialog({ open, onClose, children }) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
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
			const el = ref.current;
			if (!el) return;
			const r = el.getBoundingClientRect();
			if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose();
		},
		children: open ? children : null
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
function ReceiptView({ sale }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "receipt",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "receipt-head",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "receipt-logo",
						src: "/logo-mark.png",
						alt: ""
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Penjualan Ikan Sidiq" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Perikanan Sabak Sentral",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"STRUK DEMO · DATA CONTOH",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						sale.receipt_no.replace(/^IKN-/, "PIS-"),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						dateText(sale.occurred_at),
						" · ",
						fmtTime(sale.occurred_at),
						" WIB"
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "receipt-line",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pelanggan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sale.customer_label || "Umum" })]
			}),
			sale.items.map((i, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "receipt-item",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: i.product_name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(i.line_total_rp) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
					kg(i.grams),
					" × ",
					rp(i.unit_price_kg_rp),
					"/kg",
					i.pieces ? " · " + i.pieces + " ekor" : "",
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "receipt-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: paymentLabel(sale.payment_method) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rp(sale.paid_rp) })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "receipt-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kembalian" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rp(sale.paid_rp - sale.total_rp) })]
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
			})
		]
	});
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
			modal.kind === "reset-demo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResetModal, {}) : null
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
	const saveProduct = useIkanin((s) => s.saveProduct);
	const closeModal = useIkanin((s) => s.closeModal);
	const showToast = useIkanin((s) => s.showToast);
	const [photo, setPhoto] = (0, import_react.useState)(product?.photo || "");
	const [error, setError] = (0, import_react.useState)("");
	function onFile(file) {
		if (!file) return;
		if (![
			"image/png",
			"image/jpeg",
			"image/webp"
		].includes(file.type) || file.size > 25e4) {
			setError("Pilih JPG, PNG, atau WebP maksimal 250 KB.");
			return;
		}
		const reader = new FileReader();
		reader.onload = () => setPhoto(String(reader.result));
		reader.onerror = () => setError("Foto tidak dapat dibaca.");
		reader.readAsDataURL(file);
	}
	function onSubmit(e) {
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
							accept: "image/jpeg,image/png,image/webp",
							onChange: (e) => onFile(e.target.files?.[0])
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["JPG, PNG, atau WebP, maksimal 250 KB.", product?.photo ? " Foto lama tetap dipakai jika tidak diganti." : ""] })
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
	const [error, setError] = (0, import_react.useState)("");
	const suppliers = (0, import_react.useMemo)(() => [...new Set(shop.batches.map((b) => b.supplier_name).filter(Boolean))], [shop.batches]);
	const active = shop.products.filter((p) => p.active);
	const today = todayWIB();
	function onSubmit(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		try {
			receiveBatch({
				product_id: String(fd.get("product_id")),
				initial_grams: Math.round(Number(fd.get("weight")) * 1e3),
				cost_per_kg_rp: Number(fd.get("cost")),
				supplier_name: String(fd.get("supplier_name") || "").trim(),
				received_on: String(fd.get("received_on")),
				expires_on: String(fd.get("expires_on")),
				batch_code: String(fd.get("batch_code") || "").trim()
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
							step: 1,
							required: true
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "b-supplier",
							children: "Supplier"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "b-supplier",
							name: "supplier_name",
							maxLength: 80,
							placeholder: "Nama pemasok",
							list: "supplier-names",
							required: true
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
				onClick: () => {
					toggleProduct(id);
					showToast("Status ikan berhasil diperbarui.");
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
	const [mode, setMode] = (0, import_react.useState)("measured");
	const [kgVal, setKgVal] = (0, import_react.useState)("");
	const [pieces, setPieces] = (0, import_react.useState)("");
	const [average, setAverage] = (0, import_react.useState)(String(p?.average_grams_each ?? 500));
	const [error, setError] = (0, import_react.useState)("");
	if (!p) return null;
	const available = stockOf(shop, id) - cartGrams(cart, id);
	const grams = mode === "measured" ? Math.round(Number(kgVal || 0) * 1e3) : (Number(pieces) || 0) * (Number(average) || 0);
	const total = lineTotal(grams, p.price_per_kg_rp);
	function onSubmit(e) {
		e.preventDefault();
		try {
			if (grams <= 0 || grams > available) throw new Error("Berat harus lebih dari nol dan tidak melebihi stok siap jual.");
			addToCart({
				product_id: id,
				grams,
				pieces: Number(pieces) || null,
				estimated_grams_each: mode === "estimated" ? Number(average) || null : null,
				weight_source: mode
			});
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
				rp(p.price_per_kg_rp),
				" / kg · tersedia ",
				kg(available)
			] })] })]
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
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			style: { marginTop: 20 },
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
	] });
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
	if (!cart.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "cart-empty",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
			"Keranjang masih kosong.",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			"Pilih ikan untuk memulai transaksi."
		] })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							rp(p?.price_per_kg_rp || 0),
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
								children: rp(lineTotal(x.grams, p?.price_per_kg_rp || 0))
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
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cart-meta",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					htmlFor: "customer",
					children: ["Pelanggan ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "muted small",
						children: "(opsional)"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "customer",
					maxLength: 80,
					placeholder: "Pelanggan umum",
					value: customer,
					onChange: (e) => setCustomer(e.target.value)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
			})]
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
					onClick: () => openModal({ kind: "checkout" }),
					children: ["Bayar sekarang ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "cart-footer",
					children: "Harga per kg · pengambilan stok otomatis FIFO"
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
	const setPayment = useIkanin((s) => s.setPayment);
	const completeSale = useIkanin((s) => s.completeSale);
	const closeModal = useIkanin((s) => s.closeModal);
	const showToast = useIkanin((s) => s.showToast);
	const total = cartTotal(shop, cart);
	const [paid, setPaid] = (0, import_react.useState)(String(total));
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	function onSubmit(e) {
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
				items: cart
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
					className: "info-callout",
					hidden: payment === "cash",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {}), "Konfirmasikan pembayaran pada rekening atau aplikasi pembayaran toko. Aplikasi ini mencatat pembayaran yang sudah diterima."]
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
					}), " Pembayaran sudah diterima dan pesanan sudah benar."]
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
	const sale = shop.sales.find((s) => s.id === id);
	if (!sale) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Transaksi tidak ditemukan." });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, {
			title: "Struk transaksi",
			sub: "Transaksi telah tersimpan."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptView, { sale }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "modal-actions spread",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button",
				type: "button",
				onClick: closeModal,
				children: "Tutup"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "button primary",
				type: "button",
				onClick: () => {
					const node = document.querySelector("#modal .receipt");
					const target = document.getElementById("receipt-print");
					if (node && target) {
						target.innerHTML = node.outerHTML;
						window.print();
					}
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {}), " Cetak struk"]
			})]
		})
	] });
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
		navigate({ to: next === "admin" ? "/" : "/penjualan" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, { title: "Akun & penyimpanan" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "info-callout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUserRound, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["Fikri · ", role === "admin" ? "Admin" : "Kasir"] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"Anda sedang mencoba data contoh. Pergantian peran hanya untuk pratinjau desain."
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "button block",
			type: "button",
			onClick: switchRole,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat2, {}),
				" ",
				role === "admin" ? "Buka layar kasir" : "Kembali ke admin"
			]
		}),
		role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "button block",
			style: { marginTop: 10 },
			type: "button",
			onClick: () => {
				downloadBlob(new Blob([backupJson()], { type: "application/json" }), "ikanin-demo-backup-" + todayWIB() + ".json");
				showToast("Backup data contoh berhasil disiapkan.");
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " Unduh backup JSON"]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "button block subtle",
			style: { marginTop: 10 },
			type: "button",
			onClick: () => openModal({ kind: "reset-demo" }),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), " Reset data contoh"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			className: "button block subtle",
			style: { marginTop: 12 },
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
	const showToast = useIkanin((s) => s.showToast);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHeader, { title: "Reset data contoh?" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "muted",
			style: {
				fontSize: ".875rem",
				lineHeight: 1.7
			},
			children: "Perubahan pada demo ini akan diganti dengan contoh awal. Unduh backup terlebih dahulu jika masih dibutuhkan."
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
				onClick: () => {
					resetDemo();
					showToast("Data contoh telah direset.");
				},
				children: "Reset demo"
			})]
		})
	] });
}
//#endregion
export { ModalHost as n, CartPanel as t };
