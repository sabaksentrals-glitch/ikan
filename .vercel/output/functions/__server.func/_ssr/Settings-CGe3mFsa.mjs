import { o as __toESM } from "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { V as useIkanin, r as accountsFromShop } from "./ReferenceArt-MnEen3_m.mjs";
import { c as UserRoundPlus, o as UsersRound, p as Trash2, s as UserRound } from "../_libs/lucide-react.mjs";
import { t as PageHeading } from "./Heading-Dt1T-9eq.mjs";
import { SettingsExtra } from "./Ops-CgYpsUaS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Settings-CGe3mFsa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SettingsPage() {
	const shop = useIkanin((s) => s.shop);
	const session = useIkanin((s) => s.session);
	const addUser = useIkanin((s) => s.addUser);
	const removeUser = useIkanin((s) => s.removeUser);
	const users = accountsFromShop(shop);
	const [error, setError] = import_react.useState("");
	const [username, setUsername] = import_react.useState("");
	const [displayName, setDisplayName] = import_react.useState("");
	const [password, setPassword] = import_react.useState("");
	const [role, setRole] = import_react.useState("cashier");
	async function onAdd(e) {
		e.preventDefault();
		setError("");
		try {
			await addUser({
				username,
				displayName,
				password,
				role
			});
			setUsername("");
			setDisplayName("");
			setPassword("");
			setRole("cashier");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Gagal menambah pengguna.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Pengaturan",
			sub: "Kelola akun admin dan kasir toko.",
			eyebrow: "PENGATURAN"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			style: { marginBottom: 22 },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "panel-head",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel-title",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsersRound, {}), "Pengguna toko"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [users.length, " akun terdaftar"] })]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Nama" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Username" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Peran" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {})
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: users.map((user) => {
					const self = user.username.toLowerCase() === session?.username.toLowerCase();
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "user-row " + user.role,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "user-row-icon",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: user.name || user.displayName })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: user.username }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pill " + (user.role === "admin" ? "blue" : "good"),
								children: user.role === "admin" ? "Admin" : user.role === "staff" ? "Staf" : "Kasir"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "button icon-only small-btn subtle",
								type: "button",
								disabled: self,
								"aria-label": "Hapus " + user.username,
								onClick: async () => {
									try {
										await removeUser(user.username);
										setError("");
									} catch (err) {
										setError(err instanceof Error ? err.message : "Gagal menghapus.");
									}
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
							}) })
						]
					}, user.username);
				}) })] })
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "panel",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "panel-head",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel-title",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRoundPlus, {}), "Tambah pengguna"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Buat akun kasir atau admin baru." })]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "user-form",
				onSubmit: onAdd,
				style: { padding: "8px 23px 23px" },
				children: [
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "form-error",
						role: "alert",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "new-name",
								children: "Nama tampilan"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "new-name",
								value: displayName,
								onChange: (e) => setDisplayName(e.target.value),
								maxLength: 40,
								required: true
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "new-username",
								children: "Username"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "new-username",
								value: username,
								autoCapitalize: "none",
								autoComplete: "off",
								onChange: (e) => setUsername(e.target.value),
								maxLength: 24,
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "new-password",
								children: "Kata sandi"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "new-password",
								type: "password",
								value: password,
								autoComplete: "new-password",
								onChange: (e) => setPassword(e.target.value),
								minLength: 6,
								required: true
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "new-role",
								children: "Peran"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "new-role",
								value: role,
								onChange: (e) => setRole(e.target.value),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "cashier",
										children: "Kasir"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "staff",
										children: "Staf"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "admin",
										children: "Admin"
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "button primary",
						type: "submit",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRoundPlus, {}), " Simpan pengguna"]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsExtra, {})
	] });
}
//#endregion
export { SettingsPage };
