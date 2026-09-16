import { i as __toESM } from "./_runtime.mjs";
import { B as require_react, d as useRouterState, m as Outlet, v as Link, y as useNavigate, z as require_jsx_runtime } from "./_libs/@tanstack/react-router+[...].mjs";
import { T as useIkanin, b as rp, c as expiresSoon, d as kg, n as cartTotal, p as lowProducts } from "./_ssr/store-CpqDlSxZ.mjs";
import { A as HardDrive, D as Layers, E as LayoutDashboard, M as Fish, R as ChartNoAxesCombined, T as LogOut, V as Bell, W as ArrowRight, j as FlaskConical, l as Store, m as ReceiptText, p as Repeat2, u as ShoppingBasket } from "./_libs/lucide-react.mjs";
import { i as cn } from "./_ssr/fish-art-CAF1dWaZ.mjs";
import { i as PAGE_TITLES, n as CASHIER_NAV, t as ADMIN_NAV } from "./_ssr/types-B2sj4DVo.mjs";
import { n as ModalHost } from "./_ssr/modal-host-BXOq_Dnv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app-WdsHgvhR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Brand({ className, compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("brand", compact && "compact", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "brand-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/logo-mark.png",
				alt: "Perikanan Sabak Sentral",
				width: 52,
				height: 52
			}), compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "brand-app-mobile",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Penjualan Ikan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sidiq" })]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "brand-org",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Perikanan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sabak Sentral" })]
			})]
		}), compact ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "brand-app",
			children: "Penjualan Ikan Sidiq"
		})]
	});
}
function NavIcon({ name }) {
	switch (name) {
		case "dashboard":
		case "layout-dashboard": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {});
		case "catalog":
		case "fish": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {});
		case "stock":
		case "layers-3": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {});
		case "reports":
		case "chart-no-axes-combined": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartNoAxesCombined, {});
		case "sales":
		case "shopping-basket": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBasket, {});
		case "history":
		case "receipt-text": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptText, {});
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {});
	}
}
var PATH_PAGE = {
	"/": "dashboard",
	"/katalog": "catalog",
	"/stok": "stock",
	"/laporan": "reports",
	"/penjualan": "sales",
	"/riwayat": "history"
};
function AppShell({ children }) {
	const hydrate = useIkanin((s) => s.hydrate);
	const shop = useIkanin((s) => s.shop);
	const role = useIkanin((s) => s.role);
	const setRole = useIkanin((s) => s.setRole);
	const openModal = useIkanin((s) => s.openModal);
	const cart = useIkanin((s) => s.cart);
	const toast = useIkanin((s) => s.toast);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const navigate = useNavigate();
	const page = PATH_PAGE[pathname] ?? "dashboard";
	const nav = role === "admin" ? ADMIN_NAV : CASHIER_NAV;
	const alerts = lowProducts(shop).length + expiresSoon(shop).length;
	(0, import_react.useEffect)(() => {
		hydrate();
	}, [hydrate]);
	(0, import_react.useEffect)(() => {
		if (!nav.some((n) => n.href === pathname)) navigate({ to: role === "admin" ? "/" : "/penjualan" });
	}, [
		nav,
		pathname,
		role,
		navigate
	]);
	function switchRole() {
		const next = role === "admin" ? "cashier" : "admin";
		setRole(next);
		navigate({ to: next === "admin" ? "/" : "/penjualan" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "sidebar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "nav " + (role === "cashier" ? "cashier" : ""),
						"aria-label": role === "admin" ? "Navigasi admin" : "Navigasi kasir",
						children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.href,
							className: "nav-button" + (page === item.key ? " active" : ""),
							"aria-current": page === item.key ? "page" : void 0,
							title: item.label,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavIcon, { name: item.key }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }),
								item.key === "stock" && lowProducts(shop).length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "nav-count",
									children: lowProducts(shop).length
								}) : null
							]
						}, item.key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sidebar-bottom",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "nav-button",
								type: "button",
								onClick: switchRole,
								title: role === "admin" ? "Buka layar kasir" : "Kembali ke admin",
								children: [role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: role === "admin" ? "Buka layar kasir" : "Kembali ke admin" })]
							}),
							role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "backup-info",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "backup-title",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, {}), "Backup lokal"]
								})
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "profile",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "avatar lime",
										children: "F"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Fikri" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: role === "admin" ? "Administrator" : "Kasir" })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										title: "Keluar",
										onClick: () => openModal({ kind: "account" }),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {})
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "workspace",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "topbar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {
							className: "mobile-brand",
							compact: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "breadcrumb",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: PAGE_TITLES[page] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "top-actions",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-note",
									children: "Pratinjau · data contoh"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "button subtle small-btn",
									type: "button",
									onClick: switchRole,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat2, {}), role === "admin" ? "Layar kasir" : "Admin"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "separator" }),
								role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "button icon-only subtle notice-button",
									type: "button",
									"aria-label": alerts + " peringatan stok",
									onClick: () => openModal({ kind: "notifications" }),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {}), alerts ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: alerts }) : null]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "avatar",
									type: "button",
									"aria-label": "Akun dan pengaturan",
									onClick: () => openModal({ kind: "account" }),
									children: "F"
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "main" + (page === "sales" ? " cashier-main" : ""),
					id: "main",
					tabIndex: -1,
					children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "footer-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {}), "Data contoh · pratinjau desain"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Perikanan Sabak Sentral · ", role === "admin" ? "Admin" : "Kasir"] })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "bottom-nav " + (role === "cashier" ? "cashier" : ""),
				"aria-label": "Navigasi bawah",
				children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: item.href,
					className: page === item.key ? "active" : "",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavIcon, { name: item.key }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label === "Katalog Ikan" ? "Katalog" : item.label === "Stok & Batch" ? "Stok" : item.label })]
				}, item.key))
			}),
			page === "sales" && cart.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "mobile-cartbar",
				type: "button",
				onClick: () => openModal({ kind: "cart" }),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "cart-qty",
						children: cart.length
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(cartTotal(shop, cart)) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["Lihat keranjang · ", kg(cart.reduce((s, x) => s + x.grams, 0))] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHost, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "toast",
				className: toast ? "show" : "",
				role: "status",
				"aria-live": "polite",
				children: toast
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { id: "receipt-print" })
		]
	});
}
function AppLayout() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
}
//#endregion
export { AppLayout as component };
