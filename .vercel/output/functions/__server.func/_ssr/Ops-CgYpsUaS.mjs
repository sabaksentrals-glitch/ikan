import { o as __toESM } from "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { H as wibDay, N as rp, O as pondOf, R as todayWIB, T as payStatus, V as useIkanin, b as kg, j as productOf, v as groupedPonds } from "./ReferenceArt-MnEen3_m.mjs";
import { t as PageHeading } from "./Heading-Dt1T-9eq.mjs";
import { i as QUICK_NAV, n as DRAWER_NAV } from "./router-0jNWZBZd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Ops-CgYpsUaS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function shrinkImage(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Gambar tidak bisa dibaca."));
		reader.onload = () => {
			const img = new Image();
			img.onload = () => {
				const scale = Math.min(1, 720 / Math.max(img.width, img.height));
				const canvas = document.createElement("canvas");
				canvas.width = Math.max(1, Math.round(img.width * scale));
				canvas.height = Math.max(1, Math.round(img.height * scale));
				canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
				resolve(canvas.toDataURL("image/jpeg", .82));
			};
			img.onerror = () => reject(/* @__PURE__ */ new Error("Gambar tidak bisa dibaca."));
			img.src = reader.result;
		};
		reader.readAsDataURL(file);
	});
}
function PondPanel() {
	const shop = useIkanin((s) => s.shop);
	const renamePond = useIkanin((s) => s.renamePond);
	const disablePond = useIkanin((s) => s.disablePond);
	const movePond = useIkanin((s) => s.movePond);
	const transferPond = useIkanin((s) => s.transferPond);
	const setPondStock = useIkanin((s) => s.setPondStock);
	const groups = groupedPonds(shop);
	const products = (shop.products || []).filter((row) => row.active);
	const mergePonds = useIkanin((s) => s.mergePonds);
	const duplicated = groups.some((group) => group.ids.length > 1);
	const [move, setMove] = import_react.useState({
		product_id: products[0]?.id || "",
		from_pond_id: groups[0]?.canonicalId || "",
		to_pond_id: groups[1]?.canonicalId || groups[0]?.canonicalId || "",
		kg: ""
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Kolam" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Sisa" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Urutan" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Aksi" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: groups.map((group) => {
					const grams = (shop.batches || []).filter((b) => group.ids.includes(b.pond_id || "pond-1") && b.remaining_grams > 0).reduce((n, b) => n + b.remaining_grams, 0);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: group.name }), group.ids.length > 1 ? " · " + group.ids.length + " data" : ""] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: kg(grams) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "button small-btn",
								type: "button",
								onClick: () => movePond(group.canonicalId, -1),
								children: "Naik"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "button small-btn",
								type: "button",
								onClick: () => movePond(group.canonicalId, 1),
								children: "Turun"
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "button small-btn",
								type: "button",
								onClick: () => {
									const next = window.prompt("Nama kolam", group.name);
									if (next && next.trim() && next.trim() !== group.name) renamePond(group.canonicalId, next.trim());
								},
								children: "Ganti nama"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "button small-btn danger",
								type: "button",
								onClick: () => {
									if (window.confirm("Nonaktifkan " + group.name + "? Batch tidak dihapus dan stok tidak dikosongkan.")) disablePond(group.canonicalId);
								},
								children: "Nonaktif"
							})
						] })
					] }, group.canonicalId);
				}) })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "user-form",
				style: { padding: 16 },
				onSubmit: (e) => {
					e.preventDefault();
					const grams = Math.round(Number(move.kg) * 1e3);
					transferPond({
						...move,
						grams
					});
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Pindah stok antar kolam" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Ikan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: move.product_id,
								onChange: (e) => setMove({
									...move,
									product_id: e.target.value
								}),
								children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: p.id,
									children: p.name
								}, p.id))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Berat (kg)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: "0.001",
								step: "0.001",
								value: move.kg,
								onChange: (e) => setMove({
									...move,
									kg: e.target.value
								}),
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Dari" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: move.from_pond_id,
								onChange: (e) => setMove({
									...move,
									from_pond_id: e.target.value
								}),
								children: groups.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: p.canonicalId,
									children: p.name
								}, p.canonicalId))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Ke" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: move.to_pond_id,
								onChange: (e) => setMove({
									...move,
									to_pond_id: e.target.value
								}),
								children: groups.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: p.canonicalId,
									children: p.name
								}, p.canonicalId))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button primary",
						type: "submit",
						children: "Pindahkan"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "user-form",
				style: { padding: 16 },
				onSubmit: (e) => {
					e.preventDefault();
					const data = new FormData(e.currentTarget);
					setPondStock({
						product_id: data.get("product_id"),
						pond_id: data.get("pond_id"),
						grams: Math.round(Number(data.get("kg")) * 1e3)
					});
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Atur stok kolam" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field-grid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Ikan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "product_id",
									children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p.id,
										children: p.name
									}, p.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Kolam" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "pond_id",
									children: groups.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p.canonicalId,
										children: p.name
									}, p.canonicalId))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Stok jadi (kg)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "kg",
									type: "number",
									min: "0",
									step: "0.001",
									required: true
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button",
						type: "submit",
						children: "Simpan stok"
					})
				]
			}),
			duplicated ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				style: { padding: 16 },
				children: [
					"Ada kolam dengan nama sama. Tampilan sudah digabung.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button",
						type: "button",
						onClick: () => {
							if (window.confirm("Gabungkan kolam bernama sama? Batch dipindah ke satu kolam. Id lain tidak dihapus, hanya dinonaktifkan.")) mergePonds();
						},
						children: "Gabungkan kolam yang sama"
					})
				]
			}) : null
		]
	});
}
function reasonLabel(shop, id) {
	return (shop.loss_reasons || []).find((row) => row.id === id)?.label || id || "—";
}
async function fileToPhoto(file) {
	const bitmap = await createImageBitmap(file).catch(() => null);
	if (!bitmap) throw new Error("Foto tidak dapat dibaca.");
	const scale = Math.min(1, 960 / Math.max(bitmap.width, bitmap.height));
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(1, Math.round(bitmap.width * scale));
	canvas.height = Math.max(1, Math.round(bitmap.height * scale));
	canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
	return canvas.toDataURL("image/jpeg", .8);
}
function LossPanel() {
	const shop = useIkanin((s) => s.shop);
	const saveLoss = useIkanin((s) => s.saveLoss);
	const editLoss = useIkanin((s) => s.editLoss);
	const deleteLossRecord = useIkanin((s) => s.deleteLossRecord);
	const saveReason = useIkanin((s) => s.saveReason);
	const [pin, setPin] = import_react.useState("");
	const [photos, setPhotos] = import_react.useState([]);
	const [editing, setEditing] = import_react.useState(null);
	const [error, setError] = import_react.useState("");
	const groups = groupedPonds(shop);
	const products = (shop.products || []).filter((row) => row.active);
	const reasons = (shop.loss_reasons || []).filter((row) => row.active !== false);
	async function onSubmit(e) {
		e.preventDefault();
		const data = Object.fromEntries(new FormData(e.currentTarget));
		const payload = {
			product_id: data.product_id,
			pond_id: data.pond_id,
			grams: Math.round(Number(data.grams)),
			reason: data.reason,
			note: data.note || "",
			occurred_on: data.occurred_on,
			photos: photos.length ? photos : (shop.losses || []).find((loss) => loss.id === editing)?.photos || [],
			actor: data.pic_name
		};
		try {
			if (editing) await editLoss(editing, payload);
			else await saveLoss(payload);
			setEditing(null);
			setPhotos([]);
			setError("");
			e.currentTarget.reset();
		} catch (err) {
			setError(err?.message || "Gagal menyimpan.");
		}
	}
	const currentLoss = (shop.losses || []).find((loss) => loss.id === editing);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "user-form",
				style: { padding: 16 },
				onSubmit,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field-grid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Tanggal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "occurred_on",
									type: "date",
									defaultValue: currentLoss?.occurred_on || todayWIB(),
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Jenis ikan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "product_id",
									defaultValue: currentLoss?.product_id,
									children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p.id,
										children: p.name
									}, p.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Kolam" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									name: "pond_id",
									defaultValue: currentLoss?.pond_id,
									children: [currentLoss?.pond_id && !groups.some((g) => g.canonicalId === currentLoss.pond_id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: currentLoss.pond_id,
										children: pondOf(shop, currentLoss.pond_id)?.name
									}) : null, groups.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: p.canonicalId,
										children: p.name
									}, p.canonicalId))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Berat (gram)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "grams",
									type: "number",
									min: "1",
									step: "1",
									required: true,
									defaultValue: currentLoss?.grams || ""
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Alasan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "reason",
									defaultValue: currentLoss?.reason,
									children: reasons.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: r.id,
										children: r.label
									}, r.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Penanggung jawab" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "pic_name",
									defaultValue: currentLoss?.actor,
									children: (shop.officers || []).filter((o) => o.active !== false).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: o.name }, o.id))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Catatan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "note",
							maxLength: 240,
							defaultValue: currentLoss?.note || ""
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Foto kamera ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "quick-count",
							children: [photos.length, "/4"]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							accept: "image/*",
							capture: "environment",
							multiple: true,
							disabled: photos.length >= 4,
							onChange: async (e) => {
								const incoming = Array.from(e.target.files || []);
								const next = [...photos];
								for (const file of incoming) {
									if (next.length >= 4) break;
									next.push(await fileToPhoto(file));
								}
								setPhotos(next.slice(0, 4));
								e.target.value = "";
							}
						})]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "form-error",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button primary",
						type: "submit",
						children: editing ? "Simpan perubahan" : "Catat masalah"
					}),
					editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button",
						type: "button",
						onClick: () => setEditing(null),
						children: "Batal ubah"
					}) : null
				]
			}, editing || "baru"),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Tanggal" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Ikan" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Kolam" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Berat" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Alasan" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Catatan" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (shop.losses || []).map((loss) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: loss.occurred_on }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: productOf(shop, loss.product_id)?.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: pondOf(shop, loss.pond_id)?.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: kg(loss.grams) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: reasonLabel(shop, loss.reason) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: loss.note || "—" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button small-btn",
							type: "button",
							onClick: () => {
								setPhotos(loss.photos || []);
								setEditing(loss.id);
							},
							children: "Ubah"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button small-btn danger",
							type: "button",
							onClick: () => deleteLossRecord(loss.id, pin),
							children: "Hapus"
						})
					] })
				] }, loss.id)) })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "user-form",
				style: { padding: 16 },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["PIN untuk hapus", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: pin,
						onChange: (e) => setPin(e.target.value),
						inputMode: "numeric",
						placeholder: "PIN"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Daftar alasan" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: (shop.loss_reasons || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						row.label,
						" ",
						row.active === false ? "(nonaktif)" : "",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button small-btn",
							type: "button",
							onClick: () => {
								const label = window.prompt("Nama alasan", row.label);
								if (label && label.trim()) saveReason({
									id: row.id,
									label: label.trim()
								});
							},
							children: "Ganti nama"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button small-btn",
							type: "button",
							onClick: () => saveReason({
								id: row.id,
								remove: true
							}),
							children: "Hapus"
						})
					] }, row.id)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							saveReason({ label: new FormData(e.currentTarget).get("label") });
							e.currentTarget.reset();
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "label",
								placeholder: "Alasan baru",
								required: true
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "button",
								type: "submit",
								children: "Tambah alasan"
							})
						]
					})
				]
			})
		]
	});
}
function LogPanel() {
	const logs = useIkanin((s) => s.shop).stock_logs || [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "panel table-wrap",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Waktu" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Jenis" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Ikan" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Kolam" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Gram" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "PJ" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Catatan" })
		] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: logs.map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: String(log.at || "").slice(0, 16).replace("T", " ") }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: log.kind }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: log.product_name }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: log.pond_name }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: log.grams }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: log.pic_name || log.actor || "—" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [log.note, log.photos?.length ? " · foto" : ""] })
		] }, log.id)) })] }), !logs.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "muted",
			style: { padding: 16 },
			children: "Belum ada riwayat stok."
		}) : null]
	});
}
function CustomersPage() {
	const shop = useIkanin((s) => s.shop);
	const saveCustomer = useIkanin((s) => s.saveCustomer);
	const [editing, setEditing] = import_react.useState(null);
	const current = (shop.customers || []).find((row) => row.id === editing);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Pelanggan",
			sub: "Nama, WhatsApp, dan catatan."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "panel",
			onSubmit: (e) => {
				e.preventDefault();
				const data = Object.fromEntries(new FormData(e.currentTarget));
				saveCustomer(editing ? {
					...data,
					id: editing
				} : data);
				setEditing(null);
				e.currentTarget.reset();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Nama" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "name",
						required: true,
						defaultValue: current?.name || ""
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "WhatsApp" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "phone",
						defaultValue: current?.phone || ""
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Catatan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "note",
						defaultValue: current?.note || ""
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button primary",
					type: "submit",
					children: editing ? "Simpan perubahan" : "Simpan pelanggan"
				}),
				editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button",
					type: "button",
					onClick: () => setEditing(null),
					children: "Batal"
				}) : null
			]
		}, editing || "baru"),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "table-wrap",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Nama" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "WA" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Catatan" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (shop.customers || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.name }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.phone }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.note }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button small-btn",
						type: "button",
						onClick: () => setEditing(row.id),
						children: "Ubah"
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button small-btn danger",
						type: "button",
						onClick: () => saveCustomer({
							id: row.id,
							remove: true
						}),
						children: "Hapus"
					})
				] })
			] }, row.id)) })] })
		})
	] });
}
function askPin() {
	return window.prompt("PIN untuk hapus") || "";
}
function ExpensePanel() {
	const shop = useIkanin((s) => s.shop);
	const saveExpense = useIkanin((s) => s.saveExpense);
	const officers = (shop.officers || []).filter((o) => o.active !== false);
	const [expenseId, setExpenseId] = import_react.useState(null);
	const expense = (shop.expenses || []).find((row) => row.id === expenseId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "panel",
			onSubmit: (e) => {
				e.preventDefault();
				const data = Object.fromEntries(new FormData(e.currentTarget));
				saveExpense({
					...data,
					amount_rp: Number(data.amount_rp),
					id: expenseId || void 0
				});
				setExpenseId(null);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: expenseId ? "Ubah pengeluaran" : "Pengeluaran baru" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Judul" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "title",
						required: true,
						defaultValue: expense?.title || ""
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Jumlah" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "amount_rp",
						type: "number",
						required: true,
						defaultValue: expense?.amount_rp || ""
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Tanggal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "occurred_on",
						type: "date",
						defaultValue: expense?.occurred_on || todayWIB(),
						required: true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "PJ" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						name: "pic_name",
						defaultValue: expense?.pic_name,
						children: officers.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: o.name }, o.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Catatan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "note",
						defaultValue: expense?.note || ""
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button primary",
					type: "submit",
					children: expenseId ? "Simpan perubahan" : "Simpan pengeluaran"
				}),
				expenseId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button",
					type: "button",
					onClick: () => setExpenseId(null),
					children: "Batal"
				}) : null
			]
		}, "exp-" + (expenseId || "baru")),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "table-wrap",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Tanggal" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Judul" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "PJ" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Catatan" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Jumlah" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (shop.expenses || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.occurred_on }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.pic_name }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.note || "—" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: rp(row.amount_rp) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button small-btn",
						type: "button",
						onClick: () => setExpenseId(row.id),
						children: "Ubah"
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button small-btn danger",
						type: "button",
						onClick: () => {
							const pin = askPin();
							if (pin) saveExpense({
								id: row.id,
								remove: true,
								pin
							});
						},
						children: "Hapus"
					})
				] })
			] }, row.id)) })] })
		}),
		(shop.expenses || []).length ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "muted",
			children: "Belum ada pengeluaran."
		})
	] });
}
function ExpensesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
		title: "Pengeluaran",
		sub: "Mengurangi kas. Hapus perlu PIN."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpensePanel, {})] });
}
function SalaryPanel() {
	const shop = useIkanin((s) => s.shop);
	const saveDeposit = useIkanin((s) => s.saveDeposit);
	const officers = (shop.officers || []).filter((o) => o.active !== false);
	const [depositId, setDepositId] = import_react.useState(null);
	const deposit = (shop.deposits || []).find((row) => row.id === depositId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "panel",
			onSubmit: (e) => {
				e.preventDefault();
				const data = Object.fromEntries(new FormData(e.currentTarget));
				saveDeposit({
					...data,
					amount_rp: Number(data.amount_rp),
					id: depositId || void 0
				});
				setDepositId(null);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: depositId ? "Ubah setoran gaji" : "Setoran gaji baru" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "PJ" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								name: "pic_name",
								defaultValue: deposit?.pic_name,
								required: true,
								children: officers.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: o.name }, o.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Jumlah" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "amount_rp",
								type: "number",
								required: true,
								defaultValue: deposit?.amount_rp || ""
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Periode dari" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "from",
								type: "date",
								required: true,
								defaultValue: deposit?.from || ""
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Periode sampai" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "to",
								type: "date",
								required: true,
								defaultValue: deposit?.to || ""
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Tanggal catat" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								name: "recorded_on",
								type: "date",
								defaultValue: deposit?.recorded_on || todayWIB()
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Catatan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						name: "note",
						defaultValue: deposit?.note || "",
						placeholder: "sudah di kasih"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button primary",
					type: "submit",
					children: depositId ? "Simpan perubahan" : "Simpan setoran gaji"
				}),
				depositId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button",
					type: "button",
					onClick: () => setDepositId(null),
					children: "Batal"
				}) : null
			]
		}, "dep-" + (depositId || "baru")),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "table-wrap",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "PJ" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Periode" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Jumlah" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Catatan" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Pencatat" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (shop.deposits || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.pic_name }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
					row.from,
					" – ",
					row.to
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: rp(row.amount_rp) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.note || "—" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.actor || "—" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button small-btn",
						type: "button",
						onClick: () => setDepositId(row.id),
						children: "Ubah"
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button small-btn danger",
						type: "button",
						onClick: () => {
							const pin = askPin();
							if (pin) saveDeposit({
								id: row.id,
								remove: true,
								pin
							});
						},
						children: "Hapus"
					})
				] })
			] }, row.id)) })] })
		}),
		(shop.deposits || []).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "muted",
			children: [(shop.deposits || []).length, " setoran gaji."]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "muted",
			children: "Belum ada setoran gaji."
		})
	] });
}
function WalletPage() {
	const shop = useIkanin((s) => s.shop);
	const [tab, setTab] = import_react.useState("gaji");
	const omzetTunai = (shop.sales || []).reduce((n, sale) => {
		if (sale.payment_method !== "cash") return n;
		return n + (Number(sale.paid_rp) || Number(sale.total_rp) || 0);
	}, 0);
	const pengeluaran = (shop.expenses || []).reduce((n, row) => n + (Number(row.amount_rp) || 0), 0);
	const gaji = (shop.deposits || []).reduce((n, row) => n + (Number(row.amount_rp) || 0), 0);
	const kas = omzetTunai - pengeluaran - gaji;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Dompet",
			sub: "Kas dihitung saat tampil. Tidak ditulis ke data toko."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "wallet-card",
			"aria-label": "Perkiraan kas",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Perkiraan kas" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(kas) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Omzet tunai − pengeluaran − setoran gaji. Hanya penjualan Tunai. QRIS, transfer, dan hutang tidak masuk." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "wallet-lines",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Omzet tunai" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(omzetTunai) })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pengeluaran" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(pengeluaran) })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Setoran gaji" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(gaji) })] })
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "tabs",
			role: "tablist",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "tab" + (tab === "gaji" ? " active" : ""),
				type: "button",
				onClick: () => setTab("gaji"),
				children: "Setoran gaji"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "tab" + (tab === "keluar" ? " active" : ""),
				type: "button",
				onClick: () => setTab("keluar"),
				children: "Pengeluaran"
			})]
		}),
		tab === "gaji" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalaryPanel, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpensePanel, {})
	] });
}
function normName(value) {
	return String(value || "").trim().toLowerCase();
}
function cashHeld(sale) {
	if (sale.payment_method !== "cash") return 0;
	return Number(sale.paid_rp) || Number(sale.total_rp) || 0;
}
function DepositsPage() {
	const shop = useIkanin((s) => s.shop);
	const saveCashDeposit = useIkanin((s) => s.saveCashDeposit);
	const [tab, setTab] = import_react.useState("uang");
	const [cashId, setCashId] = import_react.useState(null);
	const [day, setDay] = import_react.useState(todayWIB());
	const [pj, setPj] = import_react.useState("");
	const cash = (shop.cash_deposits || []).find((row) => row.id === cashId);
	const officers = (shop.officers || []).filter((row) => row.active !== false);
	const daySales = (shop.sales || []).filter((sale) => wibDay(sale.occurred_at) === day);
	const dayCash = (shop.cash_deposits || []).filter((row) => wibDay(row.occurred_on || row.created_at) === day);
	const labels = /* @__PURE__ */ new Map();
	function remember(name) {
		const key = normName(name);
		if (key && !labels.has(key)) labels.set(key, String(name).trim());
	}
	officers.forEach((row) => remember(row.name));
	daySales.forEach((sale) => remember(sale.pic_name));
	dayCash.forEach((row) => remember(row.from_name));
	const balances = [...labels.entries()].map(([key, label]) => {
		const held = daySales.reduce((n, sale) => normName(sale.pic_name) === key ? n + cashHeld(sale) : n, 0);
		const setor = dayCash.reduce((n, row) => normName(row.from_name) === key ? n + (Number(row.amount_rp) || 0) : n, 0);
		return {
			key,
			label,
			held,
			setor,
			belum: held - setor
		};
	}).filter((row) => pj ? row.key === normName(pj) : row.held || row.setor || officers.some((o) => normName(o.name) === row.key)).sort((a, b) => a.label.localeCompare(b.label, "id"));
	const shownCash = dayCash.filter((row) => !pj || normName(row.from_name) === normName(pj));
	const payerOptions = [...labels.entries()].map(([key, label]) => ({
		key,
		label
	}));
	if (cash?.from_name && !labels.has(normName(cash.from_name))) payerOptions.push({
		key: normName(cash.from_name),
		label: cash.from_name
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Setoran",
			sub: "Saldo belum setor dihitung saat tampil. Tidak ditulis ke data toko."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "setor-filters",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "setor-day",
					children: "Hari"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "setor-day",
					type: "date",
					value: day,
					onChange: (e) => setDay(e.target.value)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "field",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "setor-pj",
					children: "PJ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					id: "setor-pj",
					value: pj,
					onChange: (e) => setPj(e.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Semua PJ"
					}), payerOptions.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: row.label,
						children: row.label
					}, row.key))]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "setor-cards",
			"aria-label": "Uang belum disetor",
			children: balances.length ? balances.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "setor-card" + (row.belum === 0 ? " zero" : " due"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.label }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(row.belum) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: row.belum === 0 ? "Sudah setor." : "Belum disetor." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
						"Tunai ",
						rp(row.held),
						" − setoran ",
						rp(row.setor)
					] })
				]
			}, row.key)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "muted",
				children: "Tidak ada PJ untuk filter ini."
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "muted",
			children: "Belum disetor = penjualan tunai yang dipegang PJ pada hari itu, dikurangi setoran uang yang namanya sama. QRIS, transfer, dan hutang tidak dihitung. Setelah jumlah setoran menyamai tunai, saldo kembali ke nol."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "tabs",
			role: "tablist",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "tab" + (tab === "uang" ? " active" : ""),
				type: "button",
				onClick: () => setTab("uang"),
				children: "Setoran uang"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "tab" + (tab === "gaji" ? " active" : ""),
				type: "button",
				onClick: () => setTab("gaji"),
				children: "Setoran gaji"
			})]
		}),
		tab === "gaji" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalaryPanel, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "panel",
				onSubmit: (e) => {
					e.preventDefault();
					const data = Object.fromEntries(new FormData(e.currentTarget));
					saveCashDeposit({
						...data,
						amount_rp: Number(data.amount_rp),
						id: cashId || void 0
					});
					setCashId(null);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: cashId ? "Ubah setoran uang" : "Setoran uang baru" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "muted",
						children: "Nama penyetor harus sama dengan PJ di nota. Simpan setoran baru tetap lewat tombol di bawah."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field-grid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Tanggal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "occurred_on",
									type: "date",
									required: true,
									defaultValue: cash?.occurred_on || day
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Jumlah" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "amount_rp",
									type: "number",
									required: true,
									defaultValue: cash?.amount_rp || ""
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Penyetor" }), payerOptions.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									name: "from_name",
									required: true,
									defaultValue: cash?.from_name || pj || payerOptions[0]?.label || "",
									children: payerOptions.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: row.label }, row.key))
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "from_name",
									required: true,
									defaultValue: cash?.from_name || pj,
									placeholder: "Nama PJ"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Penerima" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "to_name",
									required: true,
									defaultValue: cash?.to_name || ""
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Catatan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "note",
							defaultValue: cash?.note || ""
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button primary",
						type: "submit",
						children: cashId ? "Simpan perubahan" : "Simpan setoran uang"
					}),
					cashId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button",
						type: "button",
						onClick: () => setCashId(null),
						children: "Batal"
					}) : null
				]
			}, "kas-" + (cashId || "baru") + day + pj),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Tanggal" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Penyetor" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Penerima" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Catatan" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Jumlah" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: shownCash.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.occurred_on }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.from_name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.to_name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: row.note || "—" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: rp(row.amount_rp) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button small-btn",
							type: "button",
							onClick: () => setCashId(row.id),
							children: "Ubah"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button small-btn danger",
							type: "button",
							onClick: () => {
								const pin = askPin();
								if (pin) saveCashDeposit({
									id: row.id,
									remove: true,
									pin
								});
							},
							children: "Hapus"
						})
					] })
				] }, row.id)) })] })
			}),
			shownCash.length ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "muted",
				children: "Tidak ada setoran uang untuk filter ini."
			})
		] })
	] });
}
function TrashPage() {
	const shop = useIkanin((s) => s.shop);
	const session = useIkanin((s) => s.session);
	const restoreTrashItem = useIkanin((s) => s.restoreTrashItem);
	const dropTrashItem = useIkanin((s) => s.dropTrashItem);
	const unhideRecord = useIkanin((s) => s.unhideRecord);
	const purgeHidden = useIkanin((s) => s.purgeHidden);
	const [pin, setPin] = import_react.useState("");
	const trash = shop.trash || [];
	const archive = session?.role === "admin" ? shop.archive || [] : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Tempat sampah",
			sub: "Pulihkan atau buang permanen. Buang permanen perlu PIN."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "field",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "PIN buang permanen" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: pin,
				onChange: (e) => setPin(e.target.value),
				inputMode: "numeric",
				placeholder: "PIN"
			})]
		}),
		!trash.length && !archive.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "muted",
			children: "Tempat sampah kosong."
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [trash.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
			item.label,
			" · ",
			item.detail,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button",
				type: "button",
				onClick: () => restoreTrashItem(item.id),
				children: "Pulihkan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button danger",
				type: "button",
				onClick: () => dropTrashItem(item.id, pin),
				children: "Buang"
			})
		] }, item.id)), archive.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
			"Disembunyikan dari aplikasi lama · ",
			item.list,
			" · ",
			item.name || item.receipt_no || item.label || item.id,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button",
				type: "button",
				onClick: () => unhideRecord(item.list, item.id),
				children: "Pulihkan"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button danger",
				type: "button",
				onClick: () => purgeHidden(item.list, item.id, pin),
				children: "Buang"
			})
		] }, item.list + item.id))] })
	] });
}
function DebtsPage() {
	const shop = useIkanin((s) => s.shop);
	const settleDebt = useIkanin((s) => s.settleDebt);
	const rows = (shop.sales || []).filter((sale) => sale.payment_method === "hutang");
	const open = rows.filter((sale) => !sale.debt_cleared_at);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Hutang / Piutang",
			sub: open.length + " nota belum lunas."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "table-wrap",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Nota" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Tanggal" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Pelanggan" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Total" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((sale) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: String(sale.receipt_no || "").replace(/^IKN-/, "PIS-") }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: String(sale.occurred_at || "").slice(0, 10) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [sale.customer_label, sale.customer_phone ? " · " + sale.customer_phone : ""] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: rp(sale.total_rp) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: payStatus(sale) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: sale.debt_cleared_at ? "Lunas" : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button small-btn",
					type: "button",
					onClick: () => settleDebt(sale.id, true),
					children: "Sudah lunas"
				}) })
			] }, sale.id)) })] })
		}),
		rows.length ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "muted",
			children: "Tidak ada nota hutang."
		})
	] });
}
function SettingsExtra() {
	const shop = useIkanin((s) => s.shop);
	const session = useIkanin((s) => s.session);
	const saveOfficer = useIkanin((s) => s.saveOfficer);
	const setDeletePin = useIkanin((s) => s.setDeletePin);
	const restoreTrashItem = useIkanin((s) => s.restoreTrashItem);
	const dropTrashItem = useIkanin((s) => s.dropTrashItem);
	const unhideRecord = useIkanin((s) => s.unhideRecord);
	const purgeHidden = useIkanin((s) => s.purgeHidden);
	const setPrices = useIkanin((s) => s.setPrices);
	const setKasir = useIkanin((s) => s.setKasir);
	const setHeader = useIkanin((s) => s.setHeader);
	const setQuickNav = useIkanin((s) => s.setQuickNav);
	const restoreBackup = useIkanin((s) => s.restoreBackup);
	const [pin, setPin] = import_react.useState("");
	const [rename, setRename] = import_react.useState("");
	const [picked, setPicked] = import_react.useState(shop.quick_nav?.length ? shop.quick_nav : QUICK_NAV.map((item) => item.key));
	const [headerError, setHeaderError] = import_react.useState("");
	if (session?.role !== "admin") return null;
	const sync = shop.sync_status || {};
	const clock = sync.at ? new Intl.DateTimeFormat("id-ID", {
		timeZone: "Asia/Jakarta",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).format(new Date(sync.at)).replace(":", ".") : "belum";
	const nota = sync.summary?.sales?.added || 0;
	const kasirOn = shop.kasir_open !== false;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel kasir-switch" + (kasirOn ? "" : " off"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: kasirOn ? "Kasir hidup" : "Kasir mati" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: kasirOn ? "Hanya admin yang bisa mematikan. Saat mati, fungsi staf dan kasir ikut terkunci." : "Penjualan dan fungsi staf dikunci. Hanya admin yang bisa menghidupkan lagi." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button" + (kasirOn ? " danger" : " primary"),
					type: "button",
					onClick: () => setKasir(!kasirOn),
					children: kasirOn ? "Matikan kasir" : "Hidupkan kasir"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Gambar ikan" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Gambar ini tampil di atas halaman. Utuh, dan bisa diganti." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					className: "header-preview",
					src: shop.header_image || "/ikan-header.png",
					alt: "Gambar ikan",
					loading: "lazy",
					decoding: "async"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "header-form",
					onSubmit: async (event) => {
						event.preventDefault();
						setHeaderError("");
						const file = event.currentTarget.photo.files?.[0];
						if (!file) return;
						try {
							await setHeader(await shrinkImage(file));
							event.currentTarget.reset();
						} catch (err) {
							setHeaderError(err?.message || "Gagal mengganti gambar.");
						}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "header-photo",
							className: "header-file",
							name: "photo",
							type: "file",
							accept: "image/png,image/jpeg,image/webp",
							required: true,
							onChange: (event) => {
								if (window.matchMedia("(max-width: 480px)").matches && event.currentTarget.files?.[0]) event.currentTarget.form?.requestSubmit();
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button header-submit",
							type: "submit",
							children: "Ganti gambar"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "button header-pick",
							htmlFor: "header-photo",
							children: "Ganti gambar"
						})
					]
				}),
				shop.header_image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "button small-btn",
					type: "button",
					onClick: () => setHeader(""),
					children: "Pakai gambar bawaan"
				}) : null,
				headerError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: headerError }) : null
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Tombol bawah ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "quick-count",
					children: [picked.length, "/5"]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pilih sampai 5 menu. Yang dipilih tampil di bar bawah dan tidak diulang di daftar menu." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "quick-picks",
					children: DRAWER_NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: picked.includes(item.key),
						onChange: () => {
							const next = picked.includes(item.key) ? picked.filter((key) => key !== item.key) : picked.length >= 5 ? picked : [...picked, item.key];
							if (next === picked) return;
							setPicked(next);
							if (next.length) setQuickNav(next);
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })] }, item.key))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			style: { marginTop: 18 },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Sinkron aplikasi lama" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Sinkron aplikasi lama: terakhir ",
					clock,
					" WIB, +",
					nota,
					" nota. Otomatis tiap 5 menit dan setiap ada revisi baru. Aplikasi ini tidak menulis ke data lama."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: sync.backup_note || `Backup harian jam ${shop.backup_hour || 20}.00 WIB. Folder Drive: ${shop.backup_folder || "belum dipilih"}.` }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/dompet",
						children: "Dompet"
					}),
					" · ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/pelanggan",
						children: "Pelanggan"
					}),
					" · ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/setoran",
						children: "Setoran"
					}),
					" · ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/pengeluaran",
						children: "Pengeluaran"
					}),
					" · ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/sampah",
						children: "Tempat sampah"
					}),
					" · ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/hutang",
						children: "Hutang"
					})
				] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Cadangan harian" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "backup-list",
					children: (shop.backups || []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "backup-name",
						children: [
							row.backup_date,
							" · ",
							row.filename
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "backup-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "button small-btn",
							href: "/api/backups/" + row.id,
							children: "Unduh"
						}), row.kind === "json" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button small-btn",
							type: "button",
							onClick: () => {
								if (window.confirm("Pulihkan cadangan ini? Stok dan nota saat ini diganti. Cadangan pengaman dibuat dulu.")) restoreBackup(row.id);
							},
							children: "Pulihkan"
						}) : null]
					})] }, row.id))
				}),
				(shop.backups || []).length ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Belum ada file cadangan aplikasi baru." })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Penanggung jawab" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "officer-list",
					children: (shop.officers || []).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "officer-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
							o.name,
							" ",
							o.active === false ? "(nonaktif)" : ""
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "officer-actions",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "button small-btn",
									type: "button",
									onClick: () => saveOfficer({
										id: o.id,
										active: o.active === false
									}),
									children: o.active === false ? "Aktif" : "Nonaktif"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "button small-btn",
									type: "button",
									onClick: () => {
										const name = window.prompt("Nama PJ", o.name);
										if (name && name.trim()) saveOfficer({
											id: o.id,
											name: name.trim()
										});
									},
									children: "Ganti nama"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "button small-btn danger",
									type: "button",
									onClick: () => saveOfficer({
										id: o.id,
										purge: true
									}),
									children: "Hapus"
								})
							]
						})]
					}, o.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						const name = rename || new FormData(e.currentTarget).get("name");
						saveOfficer({ name });
						setRename("");
						e.currentTarget.reset();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "name",
							placeholder: "Nama PJ",
							required: true,
							value: rename,
							onChange: (e) => setRename(e.target.value)
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button",
							type: "submit",
							children: "Tambah"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "PIN hapus" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [shop.delete_pin_set ? "PIN sudah diatur." : "PIN belum diatur.", " PIN tidak ditampilkan."] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						setDeletePin(new FormData(e.currentTarget).get("pin"));
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "pin",
							inputMode: "numeric",
							placeholder: "PIN baru",
							required: true
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button",
							type: "submit",
							children: "Simpan PIN"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Harga bertingkat" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Batas kg saat ini: ",
					(shop.price_breaks || [
						1,
						5,
						10
					]).join(", "),
					". Upah PJ Rp",
					shop.pj_fee_rate_rp || 0,
					"/kg."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						const data = new FormData(e.currentTarget);
						setPrices({
							breaks: String(data.get("breaks")).split(",").map((n) => Number(n.trim())),
							fee_rate: Number(data.get("fee"))
						});
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "breaks",
							defaultValue: (shop.price_breaks || [
								1,
								5,
								10
							]).join(", ")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "fee",
							type: "number",
							defaultValue: shop.pj_fee_rate_rp || 1e3
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "button",
							type: "submit",
							children: "Simpan"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Tempat sampah" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: pin,
					onChange: (e) => setPin(e.target.value),
					placeholder: "PIN untuk buang permanen"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [(shop.trash || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					item.label,
					" · ",
					item.detail,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button",
						type: "button",
						onClick: () => restoreTrashItem(item.id),
						children: "Pulihkan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button danger",
						type: "button",
						onClick: () => dropTrashItem(item.id, pin),
						children: "Buang"
					})
				] }, item.id)), (shop.archive || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					"Disembunyikan dari aplikasi lama · ",
					item.list,
					" · ",
					item.name || item.receipt_no || item.label || item.id,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button",
						type: "button",
						onClick: () => unhideRecord(item.list, item.id),
						children: "Pulihkan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "button danger",
						type: "button",
						onClick: () => purgeHidden(item.list, item.id, pin),
						children: "Buang"
					})
				] }, item.list + item.id))] })
			]
		})
	] });
}
//#endregion
export { CustomersPage, DebtsPage, DepositsPage, ExpensesPage, LogPanel, LossPanel, PondPanel, SettingsExtra, TrashPage, WalletPage };
