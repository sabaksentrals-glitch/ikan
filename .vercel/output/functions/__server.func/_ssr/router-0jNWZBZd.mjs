import { o as __toESM } from "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime, _ as createRootRoute, f as Scripts, g as createFileRoute, h as createRouter, p as HeadContent, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as upsertProduct, F as setProductActive, L as stockOf$1, N as rp, R as todayWIB$1, S as lowProducts, V as useIkanin, a as addPond, b as kg$1, c as checkoutSale, d as dateShift$1, g as expiresSoon, h as emptyShop$1, i as addBatch$1, n as LoginArt, p as deleteSale, s as cartTotal, z as updateSale } from "./ReferenceArt-MnEen3_m.mjs";
import { t as cn } from "./utils-DyT6slSX.mjs";
import { H as Eye, I as History, L as HardDrive, M as Layers, Q as ChartNoAxesCombined, R as HandCoins, U as EyeOff, W as Ellipsis, Y as ChevronRight, a as Users, at as Banknote, ct as ArrowRight, g as Settings, h as ShoppingBasket, i as Wallet, it as Bell, j as LayoutDashboard, k as Menu, m as Store, p as Trash2, u as TriangleAlert, v as Repeat2, y as Receipt } from "../_libs/lucide-react.mjs";
import { a as object, i as number, n as array, o as string, r as literal, s as union, t as _enum } from "../_libs/zod.mjs";
import { t as require_dist } from "../_libs/react-router-dom.mjs";
import { createHash, randomBytes, scrypt, scryptSync, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
//#region node_modules/.nitro/vite/services/ssr/assets/router-0jNWZBZd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_dist = require_dist();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function useNavigate$1() {
	const navigate = (0, import_dist.useNavigate)();
	return (0, import_react.useCallback)((options) => navigate(typeof options === "string" ? options : options.to, typeof options === "object" ? { replace: options.replace } : void 0), [navigate]);
}
function useRouterState({ select }) {
	return select({ location: (0, import_dist.useLocation)() });
}
function FishIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.7",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 12c3-6 9-8 14-4l5-3-1 7 1 6-5-3c-5 4-11 3-14-3Z" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m10 6 2-3 4 4M11 17l2 3 3-4M8 7c2 2 2 7 0 10" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "5.8",
				cy: "11",
				r: ".55",
				fill: "currentColor",
				stroke: "none"
			})
		]
	});
}
function Brand({ className, compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("brand", compact && "compact", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "brand-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/logo-header.png",
				alt: "Perikanan Sabak Sentral"
			})
		}), compact ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "brand-app",
			children: "Penjualan Ikan Sidiq"
		})]
	});
}
function LoginPage$1() {
	const session = useIkanin((s) => s.session), hydrate = useIkanin((s) => s.hydrate), hydrated = useIkanin((s) => s.hydrated);
	const needsSetup = useIkanin((s) => s.needsSetup), bootError = useIkanin((s) => s.bootError);
	const [error, setError] = (0, import_react.useState)(""), [show, setShow] = (0, import_react.useState)(false), [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		hydrate();
	}, [hydrate]);
	if (hydrated && session) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Navigate, {
		to: session.role === "cashier" ? "/penjualan" : "/",
		replace: true
	});
	async function onSubmit(event) {
		event.preventDefault();
		setBusy(true);
		setError("");
		const values = Object.fromEntries(new FormData(event.currentTarget));
		const message = needsSetup ? await useIkanin.getState().setup(values) : await useIkanin.getState().login(values.username, values.password);
		if (message) setError(message);
		setBusy(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "login-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "login-story",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Penjualan Ikan Sidiq" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Perikanan Sabak Sentral" })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginArt, {})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "login-form-wrap",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "login-form",
				onSubmit,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: needsSetup ? "Siapkan toko Anda" : "Masuk ke toko" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: needsSetup ? "Buat akun admin pertama untuk mulai mengelola toko." : "Gunakan akun admin atau kasir toko." }),
					(error || bootError) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "form-error",
						role: "alert",
						children: [error || bootError, bootError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "button",
							onClick: () => location.reload(),
							children: "Coba lagi"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						disabled: busy || Boolean(bootError),
						className: "form-fieldset",
						children: [
							needsSetup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "displayName",
									children: "Nama admin"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "displayName",
									name: "displayName",
									minLength: 2,
									maxLength: 80,
									required: true,
									autoComplete: "name"
								})]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "username",
									children: "Username"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "username",
									name: "username",
									required: true,
									maxLength: 40,
									autoComplete: "username",
									autoCapitalize: "none",
									suppressHydrationWarning: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "field",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "password",
									children: "Kata sandi"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "password-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "password",
										name: "password",
										type: show ? "text" : "password",
										minLength: needsSetup ? 6 : 1,
										maxLength: 128,
										required: true,
										autoComplete: needsSetup ? "new-password" : "current-password",
										suppressHydrationWarning: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "password-toggle",
										"aria-label": show ? "Sembunyikan sandi" : "Tampilkan sandi",
										onClick: () => setShow(!show),
										children: show ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {})
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "button primary block",
								type: "submit",
								children: [
									busy ? "Memproses…" : needsSetup ? "Buat akun admin" : "Masuk",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							})
						]
					})
				]
			})
		})]
	});
}
var ADMIN_NAV$1 = [
	{
		key: "dashboard",
		href: "/",
		label: "Dashboard",
		icon: "layout-dashboard"
	},
	{
		key: "catalog",
		href: "/katalog",
		label: "Katalog",
		icon: "fish"
	},
	{
		key: "stock",
		href: "/stok",
		label: "Stok",
		icon: "layers-3"
	},
	{
		key: "history",
		href: "/riwayat",
		label: "Riwayat",
		icon: "receipt-text"
	},
	{
		key: "reports",
		href: "/laporan",
		label: "Laporan",
		icon: "chart-no-axes-combined"
	},
	{
		key: "settings",
		href: "/pengaturan",
		label: "Pengaturan",
		icon: "settings"
	}
];
var CASHIER_NAV = [{
	key: "sales",
	href: "/penjualan",
	label: "Penjualan",
	icon: "shopping-basket"
}, {
	key: "history",
	href: "/riwayat",
	label: "Riwayat",
	icon: "receipt-text"
}];
var STAFF_NAV$1 = ADMIN_NAV$1.filter((item) => item.key !== "settings");
var EXTRA_NAV = [
	{
		key: "wallet",
		href: "/dompet",
		label: "Dompet"
	},
	{
		key: "customers",
		href: "/pelanggan",
		label: "Pelanggan"
	},
	{
		key: "deposits",
		href: "/setoran",
		label: "Setoran"
	},
	{
		key: "expenses",
		href: "/pengeluaran",
		label: "Pengeluaran"
	},
	{
		key: "debts",
		href: "/hutang",
		label: "Hutang / Piutang"
	},
	{
		key: "trash",
		href: "/sampah",
		label: "Tempat sampah"
	}
];
var DRAWER_NAV = [
	{
		key: "dashboard",
		href: "/",
		label: "Dashboard"
	},
	{
		key: "sales",
		href: "/penjualan",
		label: "Kasir"
	},
	{
		key: "catalog",
		href: "/katalog",
		label: "Katalog"
	},
	{
		key: "stock",
		href: "/stok",
		label: "Stok"
	},
	{
		key: "history",
		href: "/riwayat",
		label: "Riwayat"
	},
	{
		key: "reports",
		href: "/laporan",
		label: "Laporan"
	},
	{
		key: "settings",
		href: "/pengaturan",
		label: "Pengaturan"
	},
	...EXTRA_NAV
];
var QUICK_NAV = [
	{
		key: "dashboard",
		href: "/",
		label: "Dashboard"
	},
	{
		key: "sales",
		href: "/penjualan",
		label: "Kasir"
	},
	{
		key: "catalog",
		href: "/katalog",
		label: "Katalog"
	},
	{
		key: "stock",
		href: "/stok",
		label: "Stok"
	},
	{
		key: "history",
		href: "/riwayat",
		label: "Riwayat"
	}
];
function menuForRole(role) {
	if (role === "cashier") return DRAWER_NAV.filter((item) => item.key === "sales" || item.key === "history");
	if (role === "staff") return DRAWER_NAV.filter((item) => item.key !== "settings");
	return DRAWER_NAV;
}
var PAGE_TITLES = {
	dashboard: "Dashboard",
	catalog: "Katalog",
	stock: "Stok",
	reports: "Laporan",
	sales: "Penjualan",
	history: "Riwayat",
	settings: "Pengaturan",
	wallet: "Dompet",
	customers: "Pelanggan",
	deposits: "Setoran",
	expenses: "Pengeluaran",
	trash: "Tempat sampah",
	debts: "Hutang / Piutang"
};
var FISH_COLORS = [
	"#1a73e8",
	"#0e4fb8",
	"#5ce1ea",
	"#7aa7e8",
	"#c5d8f4"
];
var FALLBACK_MESSAGE = "Terjadi kendala. Muat ulang halaman.";
var CHUNK_RE = /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i;
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
async function loadFresh() {
	const url = new URL(window.location.origin + window.location.pathname);
	url.searchParams.set("baru", String(Date.now()));
	window.location.replace(url.toString());
}
function AppErrorComponent({ error }) {
	const raw = errorMessage(error);
	const staleChunk = CHUNK_RE.test(raw);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: staleChunk ? "Halaman belum terbuka" : "Terjadi kendala"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: staleChunk ? "File aplikasi belum selesai diunduh. Biasanya karena jaringan lambat. Data toko di database tidak hilang. Tunggu sinyal stabil, lalu muat ulang." : raw
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button primary",
				type: "button",
				onClick: () => void loadFresh(),
				children: "Muat ulang"
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	let disposed = false;
	let parseHostMessage = null;
	const queued = [];
	const handle = (event) => {
		if (!parseHostMessage) return;
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const parsed = parseHostMessage(event.data, 1);
		if (!parsed) return;
		if (parsed.type === "hello") {
			announce();
			return;
		}
		if (parsed.type === "navigate" && parsed.path) {
			navigate(parsed.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (parsed.type === "history" && (parsed.delta === -1 || parsed.delta === 1)) {
			if (parsed.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.delta);
			return;
		}
		if (parsed.type === "connector-token-ready") window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const onMessage = (event) => {
		if (!parseHostMessage) {
			queued.push(event);
			return;
		}
		handle(event);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	import("./preview-bridge-schemas-B9xHqj6q.mjs").then((mod) => {
		if (disposed) return;
		parseHostMessage = mod.parseHostMessage;
		const waiting = queued.splice(0);
		for (const event of waiting) handle(event);
	});
	return () => {
		disposed = true;
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function registerShopTools() {
	const context = document.modelContext;
	if (!context?.registerTool) return () => {};
	const controller = new AbortController();
	const tools = [{
		name: "read_fish_stock",
		title: "Lihat stok ikan",
		description: "Read current fish stock, grouped by product. Does not create or change sales.",
		inputSchema: {
			type: "object",
			properties: {},
			additionalProperties: false
		},
		annotations: { readOnlyHint: true },
		async execute() {
			const state = useIkanin.getState();
			if (!state.session) throw new Error("Masuk terlebih dahulu.");
			await state.refresh();
			const shop = useIkanin.getState().shop;
			return shop.products.map((p) => ({
				id: p.id,
				name: p.name,
				grams: stockOf$1(shop, p.id),
				active: p.active
			}));
		}
	}, {
		name: "start_stock_receipt",
		title: "Buka stok masuk",
		description: "Open the stock receipt form for the admin to review and complete. Does not save a batch.",
		inputSchema: {
			type: "object",
			properties: { productId: { type: "string" } },
			additionalProperties: false
		},
		annotations: { readOnlyHint: false },
		execute(input) {
			const state = useIkanin.getState();
			if (state.session?.role !== "admin") throw new Error("Hanya admin.");
			if (input?.productId && !state.shop.products.some((p) => p.id === input.productId && p.active)) throw new Error("Ikan aktif tidak ditemukan.");
			state.openModal({
				kind: "batch-form",
				productId: input?.productId
			});
			return {
				opened: true,
				saved: false
			};
		}
	}];
	for (const tool of tools) Promise.resolve(context.registerTool(tool, { signal: controller.signal })).catch(() => {});
	return () => controller.abort();
}
var ModalHost = import_react.lazy(() => import("./ModalHost-BanKP4s3.mjs").then((m) => ({ default: m.ModalHost })));
function TransitionBanner() {
	const shop = useIkanin((s) => s.shop);
	if (useIkanin((s) => s.session)?.role === "cashier" || shop?.sync_status?.active === false) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "info-callout",
		style: { marginBottom: 16 },
		children: "Data dari aplikasi lama masuk sendiri tiap 5 menit. Catat penjualan hanya di aplikasi ini."
	});
}
function NavIcon({ name }) {
	switch (name) {
		case "dashboard":
		case "layout-dashboard": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {});
		case "catalog":
		case "fish": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishIcon, {});
		case "stock":
		case "layers-3": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {});
		case "reports":
		case "chart-no-axes-combined": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartNoAxesCombined, {});
		case "sales":
		case "shopping-basket": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBasket, {});
		case "history":
		case "receipt-text": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, {});
		case "settings": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {});
		case "wallet": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {});
		case "customers": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {});
		case "deposits": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, {});
		case "expenses": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, {});
		case "trash": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {});
		case "debts": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandCoins, {});
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {});
	}
}
var PATH_PAGE = {
	"/": "dashboard",
	"/katalog": "catalog",
	"/stok": "stock",
	"/laporan": "reports",
	"/penjualan": "sales",
	"/riwayat": "history",
	"/pengaturan": "settings",
	"/pelanggan": "customers",
	"/dompet": "wallet",
	"/pengeluaran": "expenses",
	"/setoran": "deposits",
	"/sampah": "trash",
	"/hutang": "debts"
};
var EXTRA_PATHS = EXTRA_NAV.map((item) => item.href);
function AppShell({ children }) {
	const hydrate = useIkanin((s) => s.hydrate);
	const shop = useIkanin((s) => s.shop);
	const role = useIkanin((s) => s.role);
	const session = useIkanin((s) => s.session);
	const setRole = useIkanin((s) => s.setRole);
	const openModal = useIkanin((s) => s.openModal);
	const cart = useIkanin((s) => s.cart);
	const toast = useIkanin((s) => s.toast);
	const cloud = useIkanin((s) => s.cloud);
	const pending = useIkanin((s) => s.pending);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const navigate = useNavigate$1();
	const page = PATH_PAGE[pathname] ?? "dashboard";
	const view = session?.role === "staff" ? "staff" : session?.role === "cashier" ? "cashier" : role;
	const nav = view === "cashier" ? CASHIER_NAV : view === "staff" ? STAFF_NAV$1 : ADMIN_NAV$1;
	const drawer = menuForRole(session?.role);
	const savedQuick = (shop.quick_nav || []).filter((key) => DRAWER_NAV.some((item) => item.key === key)).slice(0, 5);
	const quick = (savedQuick.length ? savedQuick : QUICK_NAV.map((item) => item.key)).map((key) => DRAWER_NAV.find((item) => item.key === key)).filter((item) => item && drawer.some((row) => row.key === item.key));
	const menuItems = drawer.filter((item) => !quick.some((row) => row.key === item.key));
	const drawerKey = drawer.map((item) => item.href).join("|");
	const alerts = lowProducts(shop).length + expiresSoon(shop).length;
	const canSwitch = session?.role === "admin";
	const roleLabel = view === "staff" ? "Staf" : view === "admin" ? "Admin" : "Kasir";
	const displayName = session?.displayName || "Pengguna";
	const initial = displayName.slice(0, 1).toUpperCase();
	const [moreOpen, setMoreOpen] = import_react.useState(false);
	const [menuOpen, setMenuOpen] = import_react.useState(false);
	import_react.useEffect(() => {
		hydrate();
	}, [hydrate]);
	import_react.useEffect(() => {
		setMoreOpen(false);
		setMenuOpen(false);
	}, [pathname]);
	import_react.useEffect(() => {
		if (!drawer.some((item) => item.href === pathname)) navigate({ to: session?.role === "cashier" ? "/penjualan" : "/" });
	}, [
		drawerKey,
		pathname,
		session?.role,
		navigate
	]);
	function switchRole() {
		const next = role === "admin" ? "cashier" : "admin";
		setRole(next);
		navigate({ to: next === "admin" ? "/" : "/penjualan" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shell",
		"data-page": page,
		"data-role": session?.role || view,
		"data-kasir": shop.kasir_open === false ? "off" : "on",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "sidebar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "store-identity",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Toko Ikan Segar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: view === "cashier" ? "Ruang kasir" : view === "staff" ? "Ruang staf" : "Ruang admin" })] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "nav " + (role === "cashier" ? "cashier" : ""),
						"aria-label": view === "cashier" ? "Navigasi kasir" : "Navigasi admin",
						children: [nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_dist.Link, {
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
						}, item.key)), view !== "cashier" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "nav-button" + (EXTRA_PATHS.includes(pathname) ? " active" : ""),
							type: "button",
							onClick: () => setMoreOpen((open) => !open),
							"aria-expanded": moreOpen,
							"aria-haspopup": "menu",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lainnya" })]
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sidebar-bottom",
						children: [
							canSwitch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "nav-button",
								type: "button",
								onClick: switchRole,
								title: role === "admin" ? "Buka layar kasir" : "Kembali ke admin",
								children: [role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: role === "admin" ? "Buka layar kasir" : "Kembali ke admin" })]
							}) : null,
							role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "backup-info",
								onClick: () => openModal({ kind: "account" }),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "backup-title",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Data tersimpan di database." })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "backup-description",
										children: "Unduh salinan untuk menyimpannya terpisah."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "backup-link",
										children: ["Unduh backup ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "profile",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "avatar lime",
										children: initial
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: displayName }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: roleLabel })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										title: "Keluar",
										onClick: () => openModal({ kind: "account" }),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "menu-toggle",
							type: "button",
							"aria-label": "Menu",
							"aria-expanded": menuOpen,
							onClick: () => setMenuOpen((open) => !open),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "breadcrumb",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Operasional" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: PAGE_TITLES[page] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "top-actions",
							children: [
								view !== "cashier" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "more-toggle",
									type: "button",
									"aria-label": "Lainnya",
									"aria-expanded": moreOpen,
									onClick: () => setMoreOpen((open) => !open),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, {})
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-note",
									children: view === "cashier" ? "Kasir toko" : view === "staff" ? "Staf toko" : "Admin toko"
								}),
								canSwitch ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "button subtle small-btn",
									type: "button",
									onClick: switchRole,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat2, {}), role === "admin" ? "Layar kasir" : "Admin"]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "separator" }),
								view !== "cashier" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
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
									children: initial
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "main" + (page === "sales" ? " cashier-main" : ""),
					id: "main",
					tabIndex: -1,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TransitionBanner, {}),
						shop.kasir_open === false && session?.role !== "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "info-callout warn",
							children: "Kasir dimatikan admin. Fungsi staf dan kasir dikunci sampai admin menghidupkannya."
						}) : null,
						children,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
							className: "footer-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cloud === "ok" ? "Data tersimpan di database" : pending ? "Menyimpan… koneksi lambat tetap dilanjutkan" : "Sambungan lambat. Data terakhir tetap tersimpan." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Perikanan Sabak Sentral · ", roleLabel] })]
						})
					]
				})]
			}),
			menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "drawer-scrim",
				type: "button",
				"aria-label": "Tutup menu",
				onClick: () => setMenuOpen(false)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "app-drawer",
				"aria-label": "Menu",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Menu" }), menuItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_dist.Link, {
					to: item.href,
					className: page === item.key || pathname === item.href ? "active" : "",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavIcon, { name: item.key }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
				}, item.key))]
			})] }) : null,
			moreOpen && view !== "cashier" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "nav-scrim",
				type: "button",
				"aria-label": "Tutup menu lainnya",
				onClick: () => setMoreOpen(false)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "more-sheet",
				role: "menu",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Lainnya" }), EXTRA_NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Link, {
					to: item.href,
					role: "menuitem",
					className: pathname === item.href ? "active" : "",
					children: item.label
				}, item.key))]
			})] }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "bottom-nav " + view,
				"aria-label": "Menu cepat",
				children: quick.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_dist.Link, {
					to: item.href,
					className: page === item.key || pathname === item.href ? "active" : "",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavIcon, { name: item.key }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rp(cartTotal(shop, cart)) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["Lihat keranjang · ", kg$1(cart.reduce((s, x) => s + x.grams, 0))] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
				]
			}) : null,
			session ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModalHost, {})
			}) : null,
			pending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "busy-status",
				role: "status",
				children: pending ? "Menyimpan… mohon tunggu, foto di jaringan lambat butuh waktu lebih lama." : "Menyimpan…"
			}),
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
	const hydrate = useIkanin((s) => s.hydrate);
	const session = useIkanin((s) => s.session);
	import_react.useEffect(() => {
		hydrate();
	}, [hydrate]);
	if (!session) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginPage$1, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Outlet, {}) });
}
var LoginPage = import_react.lazy(() => import("./Login-pf3TWkUJ.mjs").then((m) => ({ default: m.LoginPage })));
var DashboardPage = import_react.lazy(() => import("./Dashboard-DV0nUHlz.mjs").then((m) => ({ default: m.DashboardPage })));
var CatalogPage = import_react.lazy(() => import("./Catalog-NG9v4Qdz.mjs").then((m) => ({ default: m.CatalogPage })));
var StockPage = import_react.lazy(() => import("./Stock-CLz87P4C.mjs").then((m) => ({ default: m.StockPage })));
var SalesPage = import_react.lazy(() => import("./Sales-B1z5jHuY.mjs").then((m) => ({ default: m.SalesPage })));
var HistoryPage = import_react.lazy(() => import("./History-GIjeYLnj.mjs").then((m) => ({ default: m.HistoryPage })));
var ReportsPage = import_react.lazy(() => import("./Reports-zVBVL3cF.mjs").then((m) => ({ default: m.ReportsPage })));
var SettingsPage = import_react.lazy(() => import("./Settings-CGe3mFsa.mjs").then((m) => ({ default: m.SettingsPage })));
var CustomersPage = import_react.lazy(() => import("./Ops-CgYpsUaS.mjs").then((m) => ({ default: m.CustomersPage })));
var ExpensesPage = import_react.lazy(() => import("./Ops-CgYpsUaS.mjs").then((m) => ({ default: m.ExpensesPage })));
var DepositsPage = import_react.lazy(() => import("./Ops-CgYpsUaS.mjs").then((m) => ({ default: m.DepositsPage })));
var TrashPage = import_react.lazy(() => import("./Ops-CgYpsUaS.mjs").then((m) => ({ default: m.TrashPage })));
var DebtsPage = import_react.lazy(() => import("./Ops-CgYpsUaS.mjs").then((m) => ({ default: m.DebtsPage })));
var WalletPage = import_react.lazy(() => import("./Ops-CgYpsUaS.mjs").then((m) => ({ default: m.WalletPage })));
function Office({ children }) {
	const user = useIkanin((s) => s.session);
	return user && user.role !== "cashier" ? children : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Navigate, {
		to: "/penjualan",
		replace: true
	});
}
function AdminOnly({ children }) {
	return useIkanin((s) => s.session)?.role === "admin" ? children : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Navigate, {
		to: "/",
		replace: true
	});
}
var ErrorBoundary = class extends import_react.Component {
	state = { error: false };
	static getDerivedStateFromError() {
		return { error: true };
	}
	render() {
		return this.state.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "boot",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Halaman belum dapat ditampilkan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "button primary",
				onClick: () => location.reload(),
				children: "Muat ulang"
			})]
		}) : this.props.children;
	}
};
function App() {
	if (typeof document !== "undefined") document.documentElement.setAttribute("data-app-ready", "1");
	const [live, setLive] = import_react.useState(false);
	(0, import_react.useEffect)(() => setLive(true), []);
	(0, import_react.useEffect)(() => {
		document.documentElement.setAttribute("data-app-ready", "1");
	}, []);
	(0, import_react.useEffect)(registerShopTools, []);
	(0, import_react.useEffect)(() => {
		if (!("serviceWorker" in navigator)) return;
		let stopped = false;
		const boot = async () => {
			try {
				if ((await fetch("/sw-off.json", { cache: "no-store" }).then((r) => r.json()))?.off === true) {
					const regs = await navigator.serviceWorker.getRegistrations();
					await Promise.all(regs.map((reg) => reg.unregister()));
					return;
				}
			} catch {}
			if (stopped) return;
			let reload = false;
			const onChange = () => {
				if (reload) return;
				reload = true;
				location.reload();
			};
			if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", onChange);
			navigator.serviceWorker.register("/sw.js?v=" + encodeURIComponent("1792631703244")).catch(() => {});
		};
		boot();
		return () => {
			stopped = true;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!live) return;
		const refresh = () => {
			if (document.visibilityState === "visible") useIkanin.getState().refresh();
		};
		const timer = setInterval(refresh, 3e4);
		window.addEventListener("focus", refresh);
		return () => {
			clearInterval(timer);
			window.removeEventListener("focus", refresh);
		};
	}, [live]);
	if (!live) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "boot",
		children: "Memuat toko…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.BrowserRouter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
		fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "boot",
			children: "Memuat…"
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_dist.Routes, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
				path: "/login",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginPage, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_dist.Route, {
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLayout, {}),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						index: true,
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardPage, {}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "katalog",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogPage, {}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "stok",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StockPage, {}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "penjualan",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SalesPage, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "riwayat",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryPage, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "laporan",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportsPage, {}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "pengaturan",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminOnly, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPage, {}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "dompet",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletPage, {}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "pelanggan",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomersPage, {}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "pengeluaran",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpensesPage, {}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "setoran",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DepositsPage, {}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "sampah",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrashPage, {}) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
						path: "hutang",
						element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DebtsPage, {}) })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Route, {
				path: "*",
				element: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dist.Navigate, {
					to: "/",
					replace: true
				})
			})
		] })
	}) }) });
}
var styles_default = "/assets/styles-DrEbMY0V.css";
var Route$29 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover"
			},
			{ title: "Penjualan Ikan Sidiq — Dashboard Penjualan Ikan" },
			{
				name: "theme-color",
				content: "#070b1e"
			},
			{
				name: "description",
				content: "Perikanan Sabak Sentral — kasir, stok, dan laporan penjualan ikan."
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/png",
				href: "/logo-mark-32.png"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: RootDocument
});
function RootDocument() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "id",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "boot-fallback",
				hidden: true,
				dangerouslySetInnerHTML: { __html: "<div style=\"position:fixed;inset:0;display:grid;place-items:center;background:#070b1e;color:#fff;z-index:99999;text-align:center;padding:24px;font-family:sans-serif\"><div style=\"max-width:36rem\"><p id=\"boot-msg\">Aplikasi gagal dimuat.</p><pre id=\"boot-detail\" style=\"margin:12px 0 0;white-space:pre-wrap;text-align:left;font:12px/1.4 ui-monospace,monospace;color:#9ef6ff;max-height:40vh;overflow:auto\"></pre><button type=\"button\" onclick=\"location.reload()\" style=\"margin-top:12px;padding:12px 18px;border:0;border-radius:10px;background:#5ce1ea;color:#070b1e;font-weight:700\">Muat ulang</button></div></div>" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: "(function(){var el=document.getElementById('boot-fallback');var detail=document.getElementById('boot-detail');var notes=[];function paintNote(text){notes.push(text);if(detail)detail.textContent=notes.join('\\n\\n');}function painted(){return document.documentElement.hasAttribute('data-app-ready')||!!document.querySelector('.login-page,.app-shell,.boot');}function hide(){if(el&&painted())el.hidden=true;}function show(){if(!el||painted())return;el.hidden=false;}window.addEventListener('error',function(e){var t=e.target;if(t&&t!==window){paintNote('resource '+(t.tagName||'')+' '+(t.src||t.href||'')+' '+(e.message||''));return;}var err=e.error;var msg=String((err&&err.message)||e.message||'');var stack=err&&err.stack?String(err.stack):'';if(!msg&&!stack)return;paintNote(msg+(stack?'\\n'+stack:''));if(/manifest|Failed to load resource|webmanifest/i.test(msg+(e.filename||'')))return;if(painted())return;show();},true);window.addEventListener('unhandledrejection',function(e){var reason=e.reason;var msg=reason&&reason.message?String(reason.message):String(reason||'');var stack=reason&&reason.stack?String(reason.stack):'';paintNote(msg+(stack?'\\n'+stack:''));});window.addEventListener('load',function(){setTimeout(function(){if(!painted()){paintNote('timeout: aplikasi belum tergambar setelah load');show();}},4000);});setTimeout(function(){if(!painted()){paintNote('timeout: aplikasi belum tergambar 30 detik');show();}},30000);new MutationObserver(hide).observe(document.documentElement,{attributes:true,childList:true,subtree:true,attributeFilter:['data-app-ready']});setInterval(hide,400);setTimeout(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='/assets/neon-ribbons.css';document.head.appendChild(l);},1500);})();" } }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var Route$28 = createFileRoute("/_app")({ component: () => null });
var Route$27 = createFileRoute("/login")({ component: () => null });
var Route$26 = createFileRoute("/_app/")({ component: () => null });
var Route$25 = createFileRoute("/_app/bermasalah")({ component: () => null });
var Route$24 = createFileRoute("/_app/dompet")({ component: () => null });
var Route$23 = createFileRoute("/_app/hutang")({ component: () => null });
var Route$22 = createFileRoute("/_app/katalog")({ component: () => null });
var Route$21 = createFileRoute("/_app/laporan")({ component: () => null });
var Route$20 = createFileRoute("/_app/pelanggan")({ component: () => null });
var Route$19 = createFileRoute("/_app/pengaturan")({ component: () => null });
var Route$18 = createFileRoute("/_app/pengeluaran")({ component: () => null });
var Route$17 = createFileRoute("/_app/penjualan")({ component: () => null });
var Route$16 = createFileRoute("/_app/riwayat")({ component: () => null });
var Route$15 = createFileRoute("/_app/sampah")({ component: () => null });
var Route$14 = createFileRoute("/_app/setoran")({ component: () => null });
var Route$13 = createFileRoute("/_app/stok")({ component: () => null });
var _0002_shop_state_default = "create table if not exists shop_state (\n  id text primary key,\n  payload text not null,\n  updated_at timestamptz not null default now()\n);\n";
var _0003_shop_photos_default = "create table if not exists shop_photos (\n  id text primary key,\n  data text not null,\n  updated_at timestamptz not null default now()\n);\n";
var _0004_shop_revisions_default = "create table if not exists shop_state_revisions (\n  id bigserial primary key,\n  shop_id text not null,\n  payload text not null,\n  saved_at timestamptz not null default now()\n);\n\ncreate index if not exists shop_state_revisions_shop_saved_idx\n  on shop_state_revisions (shop_id, saved_at desc);\n";
var _0005_shop_backups_default = "create table if not exists shop_backups (\n  id bigserial primary key,\n  shop_id text not null,\n  backup_date date not null,\n  payload text not null,\n  photo_count integer not null default 0,\n  saved_at timestamptz not null default now(),\n  unique (shop_id, backup_date)\n);\n\ncreate index if not exists shop_backups_shop_date_idx\n  on shop_backups (shop_id, backup_date desc);\n";
/**
* Migration bookkeeping shared by the two appliers — `scripts/migrate.mjs`
* (deploy, `readdir`) and `src/lib/db.ts` (PGLite preview, `import.meta.glob`).
*
* Applied files are keyed by BASENAME, so the same file applies once no matter
* which directory it is globbed from. That is what makes the auth schema safe to
* copy from `migrations/auth/` into `migrations/` when an app turns sign-in on:
* a database that already has `0001_auth.sql` will not re-run it.
*
* Neither applier descends into subdirectories, so `migrations/auth/*.sql` is
* out of scope for both until it is copied up.
*/
/**
* The `_migrations` key for a migration path (or bare filename).
* @param {string} path
* @returns {string}
*/
function migrationName(path) {
	return path.split("/").pop() ?? path;
}
/**
* @param {string} path
* @returns {boolean}
*/
function isMigrationFile(path) {
	return path.endsWith(".sql");
}
/**
* Migrations in `paths` that are not yet in `applied`, in apply order.
* Non-`.sql` entries (a `readdir` also yields `migrations/auth/`) are dropped.
* @param {Iterable<string>} paths
* @param {Iterable<string>} applied
* @returns {Array<{ name: string, path: string }>}
*/
function pendingMigrations(paths, applied) {
	const done = new Set(applied);
	return [...paths].filter(isMigrationFile).map((path) => ({
		name: migrationName(path),
		path
	})).sort((a, b) => a.name.localeCompare(b.name)).filter(({ name }) => !done.has(name));
}
function readDatabaseUrl() {
	if (typeof process === "undefined") return void 0;
	return "postgresql://neondb_owner:npg_V68KRWhFxHwD@ep-jolly-cloud-azkswc5f-pooler.c-3.ap-southeast-1.aws.neon.tech/neondb?sslmode=require";
}
/**
* Active backend: real **Neon** when `DATABASE_URL` / toko Neon is set,
* otherwise a local embedded **PGLite**.
*/
var dbSource = readDatabaseUrl() ? "neon" : "pglite";
/**
* Init state lives on globalThis as promises: dev HMR creates new instances of
* this module, and two instances racing module-level state would open a second
* pool or run two concurrent PGLite migration passes (whose duplicate
* `_migrations` insert rejects — and would get memoized, poisoning every later
* `getSql()`). A failed init clears its slot so the next call retries.
*/
var globalRef = globalThis;
/**
* Result-type parity: Postgres sends every value as text plus a type OID — the
* JS value is the DRIVER's parsing choice, and pg and PGLite disagree (pg:
* int8 -> string, date -> local-midnight Date; PGLite: int8 -> BigInt, which
* JSON.stringify rejects, date -> UTC Date). Normalize both so preview and
* production return identical, JSON-safe shapes:
*   int8/bigint (incl. count(*)) -> number (past 2^53 loses precision — cast
*                                   `::text` if you ever need huge integers)
*   date                         -> 'YYYY-MM-DD' string
*   interval                     -> Postgres interval text
* numeric already comes back as a string on both (arbitrary precision).
*/
var OID_INT8 = 20;
var OID_DATE = 1082;
var OID_INTERVAL = 1186;
var identity = (v) => v;
/** Wrap a query runner in the tagged-template + `.query()` `Sql` surface. */
function toSql(run) {
	const sql = (async (strings, ...values) => {
		let text = strings[0];
		for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
		return run(text, values);
	});
	sql.query = (text, params = []) => run(text, params);
	return sql;
}
function createNeonSql() {
	globalRef.__pgSqlPromise__ ??= (async () => {
		const url = readDatabaseUrl();
		if (!url || !url.includes("ep-jolly-cloud-azkswc5f")) throw new Error("Gagal menyimpan ke database.");
		const { Pool, types } = await import("../_libs/pg.mjs").then((n) => n.t);
		types.setTypeParser(OID_INT8, Number);
		types.setTypeParser(OID_DATE, identity);
		types.setTypeParser(OID_INTERVAL, identity);
		const pool = new Pool({
			connectionString: url,
			max: 4,
			ssl: { rejectUnauthorized: false }
		});
		globalRef.__neonPool__ = pool;
		return toSql(async (text, params) => {
			return (await pool.query(text, params)).rows;
		});
	})().catch((err) => {
		globalRef.__pgSqlPromise__ = void 0;
		throw err;
	});
	return globalRef.__pgSqlPromise__;
}
async function createPgliteSql() {
	globalRef.__pgliteInstance__ ??= (async () => {
		const { PGlite } = await import("../_libs/electric-sql__pglite.mjs").then((n) => n.t);
		const pg = new PGlite({ parsers: {
			[OID_INT8]: Number,
			[OID_DATE]: identity,
			[OID_INTERVAL]: identity
		} });
		await pg.waitReady;
		await pg.exec("create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())");
		return pg;
	})().catch((err) => {
		globalRef.__pgliteInstance__ = void 0;
		throw err;
	});
	const pg = await globalRef.__pgliteInstance__;
	const migrate = async () => {
		const migrations = /* #__PURE__ */ Object.assign({
			"/migrations/0002_shop_state.sql": _0002_shop_state_default,
			"/migrations/0003_shop_photos.sql": _0003_shop_photos_default,
			"/migrations/0004_shop_revisions.sql": _0004_shop_revisions_default,
			"/migrations/0005_shop_backups.sql": _0005_shop_backups_default
		});
		const done = (await pg.query("select name from _migrations")).rows.map((r) => r.name);
		for (const { name, path } of pendingMigrations(Object.keys(migrations), done)) await pg.transaction(async (tx) => {
			await tx.exec(migrations[path]);
			await tx.query("insert into _migrations (name) values ($1)", [name]);
		});
	};
	const pass = (globalRef.__pgliteMigrateChain__ ?? Promise.resolve()).catch(() => void 0).then(migrate);
	globalRef.__pgliteMigrateChain__ = pass;
	await pass;
	return toSql(async (text, params) => {
		return (await pg.query(text, params)).rows;
	});
}
var sqlPromise = null;
async function createSql() {
	if (typeof window !== "undefined") throw new Error("@/lib/db is server-only — call getSql() from a createServerFn handler or a server route loader, never from client code.");
	return dbSource === "neon" ? createNeonSql() : createPgliteSql();
}
/**
* Get the shared, **server-only** SQL client. Neon when `DATABASE_URL` is set,
* otherwise the local PGLite fallback. Memoized — safe to call per request.
*
* Schema comes from `migrations/*.sql`, auto-applied before the first query on
* both backends — define tables there, never inline in server functions.
*/
function getSql() {
	sqlPromise ??= createSql().catch((err) => {
		sqlPromise = null;
		throw err;
	});
	return sqlPromise;
}
async function getNeonPool() {
	await getSql();
	const pool = globalRef.__neonPool__;
	if (!pool) throw new Error("Database belum terhubung.");
	return pool;
}
/**
* Finish DB bootstrap before the server handles traffic.
*
* - **PGLite** (preview / no `DATABASE_URL`): open the in-memory DB and apply
*   `migrations/*.sql`. Idempotent — concurrent callers share one promise.
* - **Neon**: no-op (pool is created lazily on first query).
*
* Vite `configureServer` awaits this at dev startup; production imports of this
* module kick it off immediately (see bottom of file).
*/
function ensureDbReady() {
	if (dbSource !== "pglite") return Promise.resolve();
	return getSql().then(() => void 0);
}
var globalBoot = globalThis;
if (typeof window === "undefined" && dbSource === "pglite") globalBoot.__pgBootstrapPromise__ ??= ensureDbReady().catch((err) => {
	globalBoot.__pgBootstrapPromise__ = void 0;
	console.error("[db] PGLite bootstrap failed:", err);
	throw err;
});
var scrypt$2 = promisify(scrypt);
var tokenHash = (token) => createHash("sha256").update(token || "").digest("hex");
async function hashPassword(password) {
	const salt = randomBytes(16).toString("hex");
	return `scrypt:${salt}:${(await scrypt$2(password, salt, 64)).toString("hex")}`;
}
var publicUser = (u) => ({
	username: u.username,
	displayName: u.display_name,
	role: u.role
});
function cookieToken(req) {
	return (req.headers.cookie || "").split(";").map((s) => s.trim()).find((s) => s.startsWith("ikan_session="))?.slice(13) || "";
}
async function newSession(tx, user) {
	const token = randomBytes(32).toString("hex"), csrf = randomBytes(32).toString("hex");
	await tx.query("DELETE FROM ikan_sessions WHERE expires_at < $1", [Date.now()]);
	await tx.query("INSERT INTO ikan_sessions(token_hash,username,csrf,expires_at) VALUES($1,$2,$3,$4)", [
		tokenHash(token),
		user.username,
		csrf,
		Date.now() + 6048e5
	]);
	return {
		token,
		csrf,
		session: publicUser(user)
	};
}
async function authenticate(tx, req, { required = true, admin = false, csrf = true } = {}) {
	const { rows: [row] } = await tx.query(`SELECT u.*,s.csrf FROM ikan_sessions s JOIN ikan_users u USING(username) WHERE s.token_hash=$1 AND s.expires_at>$2`, [tokenHash(cookieToken(req)), Date.now()]);
	if (!row) {
		if (!required) return null;
		throw Object.assign(/* @__PURE__ */ new Error("Sesi berakhir. Silakan masuk kembali."), { status: 401 });
	}
	if (admin && row.role !== "admin") throw Object.assign(/* @__PURE__ */ new Error("Hanya admin yang dapat melakukan tindakan ini."), { status: 403 });
	if (csrf && req.method !== "GET" && req.headers["x-csrf-token"] !== row.csrf) throw Object.assign(/* @__PURE__ */ new Error("Sesi formulir tidak valid. Muat ulang halaman."), { status: 403 });
	return row;
}
var scrypt$1 = promisify(scrypt);
/** Default OFF. Preview and production share one Neon database, so hash rewrites stay disabled until the owner turns this on. */
var HASH_MIGRATION_ENABLED = process.env.HASH_MIGRATION_ENABLED === "1";
var ADMIN_ACTIONS = /* @__PURE__ */ new Set([
	"reset-sales",
	"purge-hidden",
	"restore-backup",
	"delete-sale",
	"edit-sale",
	"remove-user",
	"add-user",
	"set-pin",
	"set-kasir",
	"set-header",
	"set-quick",
	"set-prices",
	"product",
	"toggle-product",
	"pond",
	"pond-rename",
	"pond-move",
	"pond-merge",
	"pond-transfer",
	"pond-stock",
	"pond-off",
	"batch-edit",
	"batch-delete",
	"loss-edit",
	"loss-delete",
	"loss-reason",
	"officer",
	"fee-paid",
	"trash-drop",
	"trash-restore",
	"unhide"
]);
var STAFF_ACTIONS = /* @__PURE__ */ new Set([
	"checkout",
	"settle-debt",
	"batch",
	"loss",
	"deposit",
	"cash-deposit",
	"expense",
	"customer"
]);
var CONFIRM_ACTIONS = /* @__PURE__ */ new Set([
	"delete-sale",
	"reset-sales",
	"batch-delete",
	"loss-delete",
	"pond-off",
	"pond-merge",
	"trash-drop",
	"purge-hidden",
	"restore-backup",
	"remove-user",
	"set-pin",
	"set-kasir"
]);
var QUICK_KEYS = [
	"dashboard",
	"sales",
	"catalog",
	"stock",
	"history",
	"reports",
	"settings",
	"wallet",
	"customers",
	"deposits",
	"expenses",
	"debts",
	"trash"
];
var WINDOW_MS = 9e5;
var MAX_FAILS = 5;
var buckets = /* @__PURE__ */ new Map();
function clientIp(request) {
	const forwarded = request?.headers?.get?.("x-forwarded-for") || request?.headers?.["x-forwarded-for"] || "";
	return String(forwarded).split(",")[0].trim() || "local";
}
function rateKey(kind, username, ip) {
	return `${kind}:${String(username || "").toLowerCase()}:${ip || "local"}`;
}
function peekLimit(key, now = Date.now()) {
	const row = buckets.get(key);
	if (!row || row.start + WINDOW_MS <= now) return {
		blocked: false,
		retryAfter: 0
	};
	if (row.fails >= MAX_FAILS) return {
		blocked: true,
		retryAfter: Math.max(1, Math.ceil((row.start + WINDOW_MS - now) / 1e3))
	};
	return {
		blocked: false,
		retryAfter: 0
	};
}
function recordFail(key, now = Date.now()) {
	const row = buckets.get(key);
	if (!row || row.start + WINDOW_MS <= now) buckets.set(key, {
		start: now,
		fails: 1
	});
	else row.fails += 1;
}
function clearFails(key) {
	buckets.delete(key);
}
function safeEqual(left, right) {
	const a = Buffer.from(String(left));
	const b = Buffer.from(String(right));
	if (a.length !== b.length) {
		timingSafeEqual(a, a);
		return false;
	}
	return timingSafeEqual(a, b);
}
function isPasswordHash(stored) {
	return typeof stored === "string" && stored.startsWith("scrypt:");
}
function isPinHash(stored) {
	const parts = String(stored || "").split("$");
	return parts.length === 3 && parts[0] === "scrypt";
}
async function verifyPassword(password, stored) {
	if (!stored) return {
		ok: false,
		legacy: false
	};
	if (isPasswordHash(stored)) {
		const [, salt, hex] = stored.split(":");
		const actual = await scrypt$1(String(password), salt || "", 64);
		const expected = Buffer.from(hex || "", "hex");
		return {
			ok: actual.length === expected.length && expected.length > 0 && timingSafeEqual(actual, expected),
			legacy: false
		};
	}
	return {
		ok: safeEqual(password, stored),
		legacy: true
	};
}
async function verifyPinValue(pin, stored) {
	if (!stored) return {
		ok: false,
		legacy: false
	};
	if (isPinHash(stored)) {
		const [, salt, hex] = String(stored).split("$");
		const actual = await scrypt$1(String(pin), salt || "", 32);
		const expected = Buffer.from(hex || "", "hex");
		return {
			ok: actual.length === expected.length && expected.length > 0 && timingSafeEqual(actual, expected),
			legacy: false
		};
	}
	return {
		ok: safeEqual(pin, stored),
		legacy: true
	};
}
function assertAction(action, role) {
	if (!ADMIN_ACTIONS.has(action) && !STAFF_ACTIONS.has(action)) {
		const error = /* @__PURE__ */ new Error("Alamat API tidak ditemukan.");
		error.status = 404;
		throw error;
	}
	if (ADMIN_ACTIONS.has(action) && role !== "admin") {
		const error = /* @__PURE__ */ new Error("forbidden");
		error.status = 403;
		error.body = { error: "forbidden" };
		throw error;
	}
	if (STAFF_ACTIONS.has(action) && role !== "admin" && role !== "staff") {
		const error = /* @__PURE__ */ new Error("forbidden");
		error.status = 403;
		error.body = { error: "forbidden" };
		throw error;
	}
}
function assertConfirm(action, payload) {
	if (!CONFIRM_ACTIONS.has(action)) return;
	if (payload?.confirm !== true) {
		const error = /* @__PURE__ */ new Error("confirm_required");
		error.status = 400;
		error.body = { error: "confirm_required" };
		throw error;
	}
}
function shopUnchanged(revision, ifNoneMatch, since) {
	const tag = `W/"${Number(revision) || 0}"`;
	if (ifNoneMatch && ifNoneMatch === tag) return tag;
	if (since !== null && since !== void 0 && String(since) === String(Number(revision) || 0)) return tag;
	return "";
}
function normalizeQuick(keys) {
	const known = new Set(QUICK_KEYS);
	const seen = /* @__PURE__ */ new Set();
	const next = [];
	for (const key of keys || []) {
		const value = String(key || "");
		if (!value || seen.has(value)) continue;
		if (!known.has(value)) {
			const error = /* @__PURE__ */ new Error("Tombol bawah maksimal 5.");
			error.status = 400;
			throw error;
		}
		seen.add(value);
		next.push(value);
	}
	if (!next.length || next.length > 5) {
		const error = /* @__PURE__ */ new Error("Tombol bawah maksimal 5.");
		error.status = 400;
		throw error;
	}
	return next;
}
function publicAccount(row) {
	return {
		username: row.username,
		name: row.display_name || row.name || row.username,
		role: row.role,
		active: row.active !== false,
		created_at: row.created_at || null,
		last_login_at: row.last_login_at || null
	};
}
var MAX_BYTES = 45e5;
function fail(status, error) {
	const err = new Error(error);
	err.status = status;
	err.body = { error };
	return err;
}
function sniffImage(bytes) {
	if (!bytes || bytes.length < 12) return "";
	if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return "image/jpeg";
	if (bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) return "image/png";
	if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "image/webp";
	return "";
}
function readDataImage(value) {
	const match = String(value || "").match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=\s]+)$/);
	if (!match) throw fail(415, "unsupported_media");
	const bytes = Buffer.from(match[2].replace(/\s/g, ""), "base64");
	const sniffed = sniffImage(bytes);
	if (!sniffed || sniffed !== match[1]) throw fail(415, "unsupported_media");
	if (bytes.length > MAX_BYTES) throw fail(413, "payload_too_large");
	return bytes;
}
async function toWebp(bytes) {
	if (!sniffImage(bytes)) throw fail(415, "unsupported_media");
	if (bytes.length > MAX_BYTES) throw fail(413, "payload_too_large");
	const sharp = (await import("sharp")).default;
	const image = sharp(bytes, {
		failOn: "none",
		limitInputPixels: 4e7
	});
	const meta = await image.metadata();
	return (Math.max(meta.width || 0, meta.height || 0) > 1600 ? image.resize({
		width: 1600,
		height: 1600,
		fit: "inside",
		withoutEnlargement: true
	}) : image).webp({ quality: 80 }).toBuffer();
}
async function persistPhotos(tx, shop) {
	async function save(value) {
		if (!value) return value;
		if (value.startsWith("/api/photos/")) {
			const id = value.slice(12);
			const { rows } = await tx.query("SELECT id FROM ikan_photos WHERE id=$1", [id]);
			if (!rows.length) throw new Error("Foto lama tidak ditemukan. Ambil foto kembali.");
			return value;
		}
		const webp = await toWebp(readDataImage(value));
		const id = createHash("sha256").update(webp).digest("hex");
		await tx.query("INSERT INTO ikan_photos(id,mime,data) VALUES($1,$2,$3) ON CONFLICT(id) DO NOTHING", [
			id,
			"image/webp",
			webp
		]);
		return "/api/photos/" + id;
	}
	for (const product of shop.products) if (product.photo?.startsWith("data:")) product.photo = await save(product.photo);
	for (const entry of [...shop.batches, ...shop.sales]) {
		if ((entry.photos || []).length > 4) {
			const error = /* @__PURE__ */ new Error("payload_too_large");
			error.status = 413;
			error.body = { error: "payload_too_large" };
			throw error;
		}
		if (entry.photos?.some((p) => p.startsWith("data:"))) {
			const next = [];
			for (const p of entry.photos) next.push(await save(p));
			entry.photos = next;
		}
	}
	const refs = new Set([
		...shop.products.map((p) => p.photo),
		...shop.batches.flatMap((b) => b.photos || []),
		...shop.sales.flatMap((s) => s.photos || [])
	].filter((p) => p?.startsWith("/api/photos/")));
	if (refs.size) {
		const { rows } = await tx.query("SELECT id FROM ikan_photos WHERE id = ANY($1::text[])", [[...refs].map((p) => p.slice(12))]);
		if (rows.length !== refs.size) throw new Error("Ada foto yang tidak ditemukan di database.");
	}
	return shop;
}
var SHOP_ID$1 = "sidiq";
var LISTS$1 = [
	"products",
	"ponds",
	"sales",
	"batches",
	"losses",
	"stock_logs",
	"officers",
	"customers",
	"deposits",
	"expenses",
	"loss_reasons",
	"trash"
];
var SETTINGS = [
	"price_breaks",
	"pj_fee_rate_rp",
	"pj_fee_per_kg",
	"pj_fee_paid",
	"fee_marks",
	"backup_cadence",
	"backup_hour",
	"backup_last_run",
	"backup_folder",
	"backup_folder_id",
	"backup_targets",
	"backup_local_last"
];
var META = /* @__PURE__ */ new Set([
	"shop_hash",
	"synced_from_shop_at",
	"app_updated_at",
	"origin",
	"deleted_at",
	"deleted_by",
	"delete_source"
]);
function hashPin(pin) {
	const salt = randomBytes(16).toString("hex");
	return `scrypt$${salt}$${scryptSync(String(pin), salt, 32).toString("hex")}`;
}
function photoKey(value) {
	const raw = String(value || "");
	if (raw.startsWith("photo:")) return "shop:" + raw.slice(6);
	if (raw.startsWith("/api/photos/")) return "api:" + raw.slice(12);
	return raw;
}
function normalize(record) {
	const copy = JSON.parse(JSON.stringify(record || {}));
	for (const key of META) delete copy[key];
	delete copy.revision;
	delete copy.delete_pin;
	if (copy.photo) copy.photo = photoKey(copy.photo);
	if (Array.isArray(copy.photos)) copy.photos = copy.photos.map(photoKey).sort();
	if (Array.isArray(copy.items)) copy.items = copy.items.map((item) => {
		const next = { ...item };
		delete next.line_id;
		delete next.allocations;
		return next;
	});
	return copy;
}
function stable(value) {
	if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
	if (value && typeof value === "object") return `{${Object.keys(value).sort().map((key) => JSON.stringify(key) + ":" + stable(value[key])).join(",")}}`;
	return JSON.stringify(value);
}
function digest(record) {
	return createHash("sha256").update(stable(normalize(record))).digest("hex");
}
function parsePayload(value) {
	if (!value) return {};
	return typeof value === "string" ? JSON.parse(value) : value;
}
function asDate(value) {
	if (!value) return 0;
	const time = Date.parse(value);
	return Number.isFinite(time) ? time : 0;
}
function shopStamp(record, revisionAt) {
	return asDate(record?.updated_at) || asDate(record?.edited_at) || asDate(revisionAt) || asDate(record?.created_at) || asDate(record?.recorded_at) || asDate(record?.at) || 0;
}
function mapPhoto(value, photoMap) {
	const raw = String(value || "");
	if (raw.startsWith("photo:")) return photoMap.get(raw.slice(6)) || "";
	return raw;
}
function remapRecord(record, photoMap) {
	const next = JSON.parse(JSON.stringify(record));
	if (next.photo) next.photo = mapPhoto(next.photo, photoMap) || next.photo;
	if (Array.isArray(next.photos)) next.photos = next.photos.map((photo) => mapPhoto(photo, photoMap) || photo).filter(Boolean);
	return next;
}
function preserveSaleLines(incoming, previous) {
	if (!previous?.items || !incoming.items) return incoming;
	incoming.items = incoming.items.map((item, index) => {
		const match = previous.items.find((row) => row.product_id === item.product_id && row.pond_id === item.pond_id && row.grams === item.grams) || previous.items[index];
		if (!match) return item;
		return {
			...item,
			line_id: item.line_id || match.line_id,
			allocations: item.allocations?.length ? item.allocations : match.allocations
		};
	});
	if (previous.revision) incoming.revision = previous.revision;
	return incoming;
}
function reconcileRemaining(previousIkan, shopSource, merged) {
	const shopRemain = new Map((shopSource.batches || []).map((batch) => [batch.id, Number(batch.remaining_grams) || 0]));
	const shopSales = new Set((shopSource.sales || []).map((sale) => sale.id));
	const shopLosses = new Set((shopSource.losses || []).map((loss) => loss.id));
	for (const batch of merged.batches || []) {
		if (batch.deleted_at) continue;
		if (batch.origin === "ikan" && !shopRemain.has(batch.id)) continue;
		if (!shopRemain.has(batch.id)) continue;
		let remain = shopRemain.get(batch.id);
		for (const sale of merged.sales || []) {
			if (sale.deleted_at || shopSales.has(sale.id)) continue;
			for (const item of sale.items || []) for (const allocation of item.allocations || []) if (allocation.batch_id === batch.id) remain -= Number(allocation.grams) || 0;
		}
		batch.remaining_grams = Math.max(0, remain);
	}
	const extraLosses = (merged.losses || []).filter((loss) => !loss.deleted_at && !shopLosses.has(loss.id));
	for (const loss of extraLosses) {
		let left = Number(loss.grams) || 0;
		const pool = (merged.batches || []).filter((batch) => !batch.deleted_at && batch.product_id === loss.product_id && (batch.pond_id || "pond-1") === (loss.pond_id || "pond-1")).sort((a, b) => String(a.received_on).localeCompare(String(b.received_on)) || String(a.id).localeCompare(String(b.id)));
		for (const batch of pool) {
			const take = Math.min(left, Number(batch.remaining_grams) || 0);
			batch.remaining_grams -= take;
			left -= take;
			if (!left) break;
		}
	}
	return merged;
}
function changeIndex(revisions) {
	const seen = /* @__PURE__ */ new Map();
	const last = /* @__PURE__ */ new Map();
	for (const revision of revisions) {
		const payload = parsePayload(revision.payload);
		for (const key of LISTS$1) for (const record of payload[key] || []) {
			if (!record?.id) continue;
			const hash = digest(record);
			const slot = key + ":" + record.id;
			if (seen.get(slot) === hash) continue;
			seen.set(slot, hash);
			last.set(slot, revision.saved_at);
		}
	}
	return last;
}
function everSeen(revisions) {
	const ids = new Map(LISTS$1.map((key) => [key, /* @__PURE__ */ new Set()]));
	for (const revision of revisions) {
		const payload = parsePayload(revision.payload);
		for (const key of LISTS$1) for (const record of payload[key] || []) if (record?.id) ids.get(key).add(record.id);
	}
	return ids;
}
function mergeShops(ikan, shop, { revisionTimes, seenIds, photoMap, now }) {
	const summary = {};
	const overwritten = [];
	const next = { ...ikan };
	for (const key of LISTS$1) {
		const current = new Map((ikan[key] || []).map((record) => [record.id, record]));
		const incoming = shop[key] || [];
		const incomingIds = new Set(incoming.map((record) => record.id).filter(Boolean));
		const stats = {
			added: 0,
			updated: 0,
			skipped: 0,
			hidden: 0
		};
		const merged = [];
		for (const source of incoming) {
			if (!source?.id) continue;
			const previous = current.get(source.id);
			const hash = digest(source);
			const shopAt = shopStamp(source, revisionTimes.get(key + ":" + source.id));
			if (previous && (previous.shop_hash === hash || digest(previous) === hash)) {
				const kept = {
					...previous,
					shop_hash: hash,
					origin: previous.origin || "shop"
				};
				if (kept.deleted_at && kept.delete_source === "aplikasi lama") {
					delete kept.deleted_at;
					delete kept.deleted_by;
					delete kept.delete_source;
					delete kept.undeleted_at;
					stats.updated += 1;
				} else stats.skipped += 1;
				merged.push(kept);
				continue;
			}
			const ikanAt = asDate(previous?.app_updated_at);
			if (previous && ikanAt && ikanAt > shopAt) {
				stats.skipped += 1;
				merged.push(previous);
				continue;
			}
			let record = remapRecord(source, photoMap);
			record.shop_hash = hash;
			record.synced_from_shop_at = now;
			record.origin = "shop";
			delete record.deleted_at;
			delete record.deleted_by;
			delete record.delete_source;
			delete record.undeleted_at;
			if (key === "sales") record = preserveSaleLines(record, previous);
			if (previous) {
				overwritten.push({
					list: key,
					id: source.id,
					previous
				});
				stats.updated += 1;
			} else stats.added += 1;
			merged.push(record);
		}
		for (const record of current.values()) {
			if (incomingIds.has(record.id)) continue;
			const fromShop = record.origin === "shop" || record.shop_hash || seenIds.get(key)?.has(record.id);
			const madeHere = record.origin === "ikan" || record.app_updated_at && !record.shop_hash && !seenIds.get(key)?.has(record.id);
			const keptLocal = record.undeleted_at && asDate(record.undeleted_at) >= asDate(record.synced_from_shop_at);
			if (fromShop && !madeHere && !record.deleted_at && !keptLocal) {
				merged.push({
					...record,
					deleted_at: now,
					deleted_by: "aplikasi lama",
					delete_source: "aplikasi lama"
				});
				stats.hidden += 1;
			} else merged.push(record);
		}
		next[key] = merged;
		summary[key] = stats;
	}
	const settingsAt = asDate(shop.updated_at) || Math.max(0, ...[...revisionTimes.values()].map((value) => asDate(value)));
	if (!asDate(next.settings_synced_at) || settingsAt >= asDate(next.settings_synced_at)) {
		for (const key of SETTINGS) if (shop[key] !== void 0) next[key] = shop[key];
		if (shop.delete_pin && !String(shop.delete_pin).startsWith("scrypt$")) {
			next.delete_pin_hash = hashPin(shop.delete_pin);
			delete next.delete_pin;
		}
		next.settings_synced_at = now;
		summary.settings = {
			added: 0,
			updated: 1,
			skipped: 0,
			hidden: 0
		};
	} else summary.settings = {
		added: 0,
		updated: 0,
		skipped: 1,
		hidden: 0
	};
	delete next.delete_pin;
	const before = (ikan.batches || []).reduce((sum, batch) => sum + (Number(batch.remaining_grams) || 0), 0);
	reconcileRemaining(ikan, shop, next);
	summary.stock_grams = {
		before,
		after: (next.batches || []).reduce((sum, batch) => sum + (Number(batch.remaining_grams) || 0), 0)
	};
	next.sync_status = {
		at: now,
		summary,
		active: true,
		message: "Data dari aplikasi lama masuk sendiri tiap 5 menit. Catat penjualan hanya di aplikasi ini."
	};
	return {
		shop: next,
		summary,
		overwritten
	};
}
async function photoMapFor(client) {
	const { rows } = await client.query("SELECT id, data FROM shop_photos");
	const map = /* @__PURE__ */ new Map();
	for (const row of rows) {
		const match = String(row.data || "").match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/);
		if (!match) continue;
		const bytes = Buffer.from(match[2], "base64");
		if (!bytes.length) continue;
		const id = createHash("sha256").update(bytes).digest("hex");
		await client.query("INSERT INTO ikan_photos(id, mime, data) VALUES($1,$2,$3) ON CONFLICT(id) DO NOTHING", [
			id,
			match[1],
			bytes
		]);
		map.set(row.id, "/api/photos/" + id);
	}
	return map;
}
async function ensureSyncTables(client) {
	await client.query(`CREATE TABLE IF NOT EXISTS ikan_state_backup_20261004 (
      id integer PRIMARY KEY,
      payload jsonb NOT NULL,
      revision integer NOT NULL,
      backed_up_at timestamptz NOT NULL DEFAULT now()
    )`);
	await client.query(`CREATE TABLE IF NOT EXISTS ikan_sync_log (
      id bigserial PRIMARY KEY,
      at timestamptz NOT NULL DEFAULT now(),
      summary jsonb NOT NULL,
      overwritten jsonb NOT NULL DEFAULT '[]'::jsonb
    )`);
	await client.query(`CREATE TABLE IF NOT EXISTS ikan_sync_meta (
      id integer PRIMARY KEY CHECK (id = 1),
      last_at timestamptz,
      last_shop_saved_at timestamptz,
      last_summary jsonb
    )`);
	await client.query(`CREATE TABLE IF NOT EXISTS ikan_backups (
      id bigserial PRIMARY KEY,
      backup_date date NOT NULL,
      kind text NOT NULL,
      filename text NOT NULL,
      body bytea NOT NULL,
      saved_at timestamptz NOT NULL DEFAULT now()
    )`);
	await client.query(`INSERT INTO ikan_state_backup_20261004 (id, payload, revision)
     SELECT id, payload, revision FROM ikan_state
     ON CONFLICT (id) DO NOTHING`);
}
async function runSync(client, { dry = false } = {}) {
	await client.query("BEGIN");
	try {
		if (!(await client.query("SELECT pg_try_advisory_xact_lock(864201) AS ok")).rows[0]?.ok) {
			await client.query("ROLLBACK");
			return {
				skipped: true,
				reason: "sinkron lain sedang berjalan"
			};
		}
		await ensureSyncTables(client);
		const shopRow = await client.query("SELECT payload, updated_at FROM shop_state WHERE id=$1", [SHOP_ID$1]);
		if (!shopRow.rows[0]) throw new Error("shop_state tidak ditemukan.");
		const ikanRow = await client.query("SELECT payload, revision FROM ikan_state WHERE id=1 FOR UPDATE");
		const revisions = await client.query("SELECT payload, saved_at FROM shop_state_revisions WHERE shop_id=$1 ORDER BY saved_at ASC", [SHOP_ID$1]);
		const shop = parsePayload(shopRow.rows[0].payload);
		const ikan = parsePayload(ikanRow.rows[0].payload);
		const photoMap = dry ? /* @__PURE__ */ new Map() : await photoMapFor(client);
		if (dry) {
			const existing = await client.query("SELECT id FROM shop_photos");
			for (const row of existing.rows) photoMap.set(row.id, "photo:" + row.id);
		}
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const merged = mergeShops(ikan, shop, {
			revisionTimes: changeIndex(revisions.rows),
			seenIds: everSeen(revisions.rows),
			photoMap,
			now
		});
		const newestRevision = revisions.rows.at(-1)?.saved_at;
		const markerMs = Math.max(new Date(shopRow.rows[0].updated_at || 0).getTime(), newestRevision ? new Date(newestRevision).getTime() : 0);
		const marker = new Date(markerMs || Date.now()).toISOString();
		const revision = (Number(ikanRow.rows[0].revision) || 0) + 1;
		const changed = (merged.summary.stock_grams?.before || 0) !== (merged.summary.stock_grams?.after || 0) || Object.values(merged.summary).some((row) => row && (row.added || 0) + (row.updated || 0) + (row.hidden || 0) > 0);
		if (!dry && changed) {
			await client.query("UPDATE ikan_state SET payload=$1::jsonb, revision=$2 WHERE id=1", [JSON.stringify(merged.shop), revision]);
			await client.query("INSERT INTO ikan_sync_log(summary, overwritten) VALUES($1::jsonb,$2::jsonb)", [JSON.stringify(merged.summary), JSON.stringify(merged.overwritten)]);
			await client.query(`INSERT INTO ikan_sync_meta(id, last_at, last_shop_saved_at, last_summary)
         VALUES(1, now(), $1, $2::jsonb)
         ON CONFLICT(id) DO UPDATE
         SET last_at=now(), last_shop_saved_at=$1, last_summary=$2::jsonb`, [marker, JSON.stringify(merged.summary)]);
			await client.query("COMMIT");
		} else if (!dry) {
			await client.query(`INSERT INTO ikan_sync_meta(id, last_at, last_shop_saved_at, last_summary)
         VALUES(1, now(), $1, $2::jsonb)
         ON CONFLICT(id) DO UPDATE
         SET last_at=now(), last_shop_saved_at=$1, last_summary=$2::jsonb`, [marker, JSON.stringify(merged.summary)]);
			await client.query("COMMIT");
		} else await client.query("ROLLBACK");
		return {
			ok: true,
			dry,
			revision,
			summary: merged.summary
		};
	} catch (error) {
		await client.query("ROLLBACK");
		throw error;
	}
}
async function syncIfDue(client) {
	await ensureSyncTables(client);
	const meta = await client.query("SELECT last_at, last_shop_saved_at FROM ikan_sync_meta WHERE id=1");
	const shop = await client.query("SELECT updated_at FROM shop_state WHERE id=$1", [SHOP_ID$1]);
	const rev = await client.query("SELECT max(saved_at) AS saved_at FROM shop_state_revisions WHERE shop_id=$1", [SHOP_ID$1]);
	const last = meta.rows[0];
	const shopAt = shop.rows[0]?.updated_at ? new Date(shop.rows[0].updated_at).getTime() : 0;
	const revAt = rev.rows[0]?.saved_at ? new Date(rev.rows[0].saved_at).getTime() : 0;
	const marker = Math.max(shopAt, revAt);
	const age = last?.last_at ? Date.now() - new Date(last.last_at).getTime() : Infinity;
	const seen = last?.last_shop_saved_at ? new Date(last.last_shop_saved_at).getTime() : 0;
	if (age < 3e5 && !(marker > seen)) return { skipped: true };
	return runSync(client);
}
function wibNow(date = /* @__PURE__ */ new Date()) {
	const parts = new Intl.DateTimeFormat("en-GB", {
		timeZone: "Asia/Jakarta",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		hourCycle: "h23"
	}).formatToParts(date);
	const get = (type) => parts.find((part) => part.type === type)?.value || "00";
	return {
		day: `${get("year")}-${get("month")}-${get("day")}`,
		hour: Number(get("hour"))
	};
}
function pdfEscape(value) {
	return String(value ?? "").replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");
}
function summaryPdf(lines) {
	const commands = [
		"BT",
		"/F1 12 Tf",
		"50 800 Td"
	];
	lines.forEach((line, index) => {
		if (index) commands.push("0 -18 Td");
		commands.push(`(${pdfEscape(line)}) Tj`);
	});
	commands.push("ET");
	const stream = commands.join("\n");
	const objects = [
		"1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj",
		"2 0 obj<< /Type /Pages /Count 1 /Kids [3 0 R] >>endobj",
		"3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources<< /Font<< /F1 5 0 R >> >> >>endobj",
		`4 0 obj<< /Length ${stream.length} >>stream\n${stream}\nendstream endobj`,
		"5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj"
	];
	let body = "%PDF-1.4\n";
	const offsets = [0];
	for (const object of objects) {
		offsets.push(body.length);
		body += object + "\n";
	}
	const xref = body.length;
	body += `xref\n0 ${offsets.length}\n`;
	body += "0000000000 65535 f \n";
	for (const offset of offsets.slice(1)) body += String(offset).padStart(10, "0") + " 00000 n \n";
	body += `trailer<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
	return Buffer.from(body);
}
function xml(value) {
	return String(value ?? "").replaceAll("&", String.fromCharCode(38, 97, 109, 112, 59)).replaceAll("<", String.fromCharCode(38, 108, 116, 59)).replaceAll(">", String.fromCharCode(38, 103, 116, 59)).replaceAll("\"", String.fromCharCode(38, 113, 117, 111, 116, 59));
}
function sheet(name, rows) {
	const body = rows.map((row) => "<Row>" + row.map((cell) => `<Cell><Data ss:Type="String">${xml(cell)}</Data></Cell>`).join("") + "</Row>").join("");
	return `<Worksheet ss:Name="${xml(name)}"><Table>${body}</Table></Worksheet>`;
}
function workbook(sheets) {
	return Buffer.from(`<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
${sheets.join("\n")}
</Workbook>`);
}
function grams$1(value) {
	return (Number(value || 0) / 1e3).toFixed(3);
}
function buildBackupFiles(shop, day = todayWIB$1()) {
	const sales = shop.sales || [];
	const paid = sales.reduce((sum, sale) => sum + (Number(sale.paid_rp) || 0), 0);
	const omzet = sales.reduce((sum, sale) => sum + (Number(sale.total_rp) || 0), 0);
	const weight = sales.reduce((sum, sale) => sum + (sale.items || []).reduce((inner, item) => inner + (Number(item.grams) || 0), 0), 0);
	const stock = (shop.batches || []).reduce((sum, batch) => sum + (Number(batch.remaining_grams) || 0), 0);
	const lossGrams = (shop.losses || []).reduce((sum, loss) => sum + (Number(loss.grams) || 0), 0);
	const when = (/* @__PURE__ */ new Date()).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
	const lines = [
		"Backup Kasir Ikan Sidiq",
		"Perikanan Sabak Sentral",
		"Tanggal WIB: " + day,
		"Jam backup: " + when,
		"Cadence: " + (shop.backup_cadence || "daily"),
		"Struk penjualan: " + sales.length,
		"Omzet tercatat: Rp " + omzet,
		"Dibayar: Rp " + paid,
		"Berat terjual (kg): " + grams$1(weight),
		"Batch stok: " + (shop.batches || []).length,
		"Sisa stok (kg): " + grams$1(stock),
		"Riwayat stok: " + (shop.stock_logs || []).length,
		"Masalah/susut: " + (shop.losses || []).length + " kejadian, " + lossGrams + " g",
		"Produk katalog: " + (shop.products || []).length,
		"Password, PIN, dan foto tidak disertakan."
	];
	const saleRows = [[
		"No",
		"Tanggal",
		"Pelanggan",
		"Total",
		"Bayar",
		"PJ",
		"Kasir",
		"Keterangan"
	]];
	for (const sale of sales) saleRows.push([
		sale.receipt_no,
		sale.occurred_at,
		sale.customer_label,
		sale.total_rp,
		sale.payment_method,
		sale.pic_name,
		sale.cashier_name,
		sale.scale_note
	]);
	const stockRows = [[
		"Kode",
		"Ikan",
		"Kolam",
		"Masuk",
		"Sisa",
		"Supplier"
	]];
	for (const batch of shop.batches || []) {
		const fish = (shop.products || []).find((row) => row.id === batch.product_id)?.name || "";
		const pond = (shop.ponds || []).find((row) => row.id === batch.pond_id)?.name || "";
		stockRows.push([
			batch.batch_code,
			fish,
			pond,
			batch.initial_grams,
			batch.remaining_grams,
			batch.supplier_name
		]);
	}
	const logRows = [[
		"Waktu",
		"Jenis",
		"Ikan",
		"Kolam",
		"Gram",
		"PJ",
		"Catatan"
	]];
	for (const log of shop.stock_logs || []) logRows.push([
		log.at,
		log.kind,
		log.product_name,
		log.pond_name,
		log.grams,
		log.pic_name,
		log.note
	]);
	const lossRows = [[
		"Tanggal",
		"Ikan",
		"Kolam",
		"Gram",
		"Alasan",
		"Catatan",
		"PJ"
	]];
	for (const loss of shop.losses || []) {
		const fish = (shop.products || []).find((row) => row.id === loss.product_id)?.name || "";
		const pond = (shop.ponds || []).find((row) => row.id === loss.pond_id)?.name || "";
		lossRows.push([
			loss.occurred_on,
			fish,
			pond,
			loss.grams,
			loss.reason,
			loss.note,
			loss.actor
		]);
	}
	const catalogRows = [[
		"Nama",
		"Harga/kg",
		"Aktif"
	]];
	for (const product of shop.products || []) catalogRows.push([
		product.name,
		product.price_per_kg_rp,
		product.active ? "ya" : "tidak"
	]);
	return {
		pdf: summaryPdf(lines),
		xls: workbook([
			sheet("Penjualan", saleRows),
			sheet("Stok", stockRows),
			sheet("Riwayat", logRows),
			sheet("Masalah", lossRows),
			sheet("Katalog", catalogRows)
		])
	};
}
async function maybeDailyBackup(client) {
	const { rows } = await client.query("SELECT payload, revision FROM ikan_state WHERE id=1");
	if (!rows[0]) return { skipped: true };
	const shop = typeof rows[0].payload === "string" ? JSON.parse(rows[0].payload) : rows[0].payload;
	const hourSetting = Number(shop.backup_hour ?? 20);
	const now = wibNow();
	const target = now.hour >= hourSetting ? now.day : dateShift$1(now.day, -1);
	if ((await client.query("SELECT id FROM ikan_backups WHERE backup_date=$1::date AND kind='pdf' LIMIT 1", [target])).rows[0]) return {
		skipped: true,
		reason: "sudah ada"
	};
	await client.query("BEGIN");
	try {
		if (!(await client.query("SELECT pg_try_advisory_xact_lock(864202) AS ok")).rows[0]?.ok) {
			await client.query("ROLLBACK");
			return {
				skipped: true,
				reason: "backup lain sedang berjalan"
			};
		}
		const files = buildBackupFiles(shop, target);
		const stamp = target.replaceAll("-", "");
		const safe = { ...shop };
		delete safe.delete_pin;
		delete safe.delete_pin_hash;
		delete safe.users;
		const json = Buffer.from(JSON.stringify(safe));
		await client.query("INSERT INTO ikan_backups(backup_date, kind, filename, body) VALUES($1::date,'pdf',$2,$3)", [
			target,
			`backup-kasir-${stamp}.pdf`,
			files.pdf
		]);
		await client.query("INSERT INTO ikan_backups(backup_date, kind, filename, body) VALUES($1::date,'xls',$2,$3)", [
			target,
			`backup-kasir-${stamp}.xls`,
			files.xls
		]);
		await client.query("INSERT INTO ikan_backups(backup_date, kind, filename, body) VALUES($1::date,'json',$2,$3)", [
			target,
			`backup-kasir-${stamp}.json`,
			json
		]);
		await client.query(`INSERT INTO shop_backups (shop_id, backup_date, payload, photo_count)
       SELECT 'sidiq', $1::date, $2, 0
       WHERE NOT EXISTS (
         SELECT 1 FROM shop_backups WHERE shop_id='sidiq' AND backup_date=$1::date
       )`, [target, JSON.stringify(safe)]);
		shop.backup_last_run = (/* @__PURE__ */ new Date()).toISOString();
		shop.sync_status = {
			...shop.sync_status || {},
			backup_at: shop.backup_last_run,
			backup_note: "Backup harian " + target + " tersimpan. Unduh di Pengaturan. Folder Drive: " + (shop.backup_folder || "belum dipilih") + "."
		};
		await client.query("UPDATE ikan_state SET payload=$1::jsonb, revision=revision+1 WHERE id=1", [JSON.stringify(shop)]);
		await client.query("COMMIT");
		return {
			ok: true,
			day: target
		};
	} catch (error) {
		await client.query("ROLLBACK");
		throw error;
	}
}
var DEFAULT_PRICE_BREAKS = [
	1,
	5,
	10
];
var LOSS_REASONS = [
	{
		id: "mati",
		label: "Ikan mati",
		active: true
	},
	{
		id: "sakit",
		label: "Sakit / afkir",
		active: true
	},
	{
		id: "hilang",
		label: "Hilang",
		active: true
	},
	{
		id: "predator",
		label: "Dimakan predator",
		active: true
	},
	{
		id: "mutu",
		label: "Mutu jelek",
		active: true
	},
	{
		id: "lain",
		label: "Lainnya",
		active: true
	}
];
[
	{
		key: "dashboard",
		href: "/",
		label: "Dashboard",
		icon: "layout-dashboard"
	},
	{
		key: "catalog",
		href: "/katalog",
		label: "Katalog",
		icon: "fish"
	},
	{
		key: "stock",
		href: "/stok",
		label: "Stok",
		icon: "layers-3"
	},
	{
		key: "problems",
		href: "/bermasalah",
		label: "Masalah",
		icon: "triangle-alert"
	},
	{
		key: "expenses",
		href: "/pengeluaran",
		label: "Belanja",
		icon: "wallet"
	},
	{
		key: "history",
		href: "/riwayat",
		label: "Riwayat",
		icon: "receipt-text"
	},
	{
		key: "customers",
		href: "/pelanggan",
		label: "Pelanggan",
		icon: "users"
	},
	{
		key: "reports",
		href: "/laporan",
		label: "Laporan",
		icon: "chart-no-axes-combined"
	},
	{
		key: "settings",
		href: "/pengaturan",
		label: "Pengaturan",
		icon: "settings"
	}
].filter((item) => item.key !== "settings");
function todayWIB() {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Jakarta",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).formatToParts(/* @__PURE__ */ new Date());
	const get = (t) => parts.find((p) => p.type === t)?.value ?? "00";
	return `${get("year")}-${get("month")}-${get("day")}`;
}
function dateShift(str, n) {
	const d = /* @__PURE__ */ new Date(str + "T12:00:00Z");
	d.setUTCDate(d.getUTCDate() + n);
	return d.toISOString().slice(0, 10);
}
function num(n, digits = 1) {
	const val = Number(n || 0);
	const [intPart, frac] = (digits === 0 ? String(Math.round(val)) : String(Number(val.toFixed(digits)))).split(".");
	const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
	if (!frac) return grouped;
	return grouped + "," + frac;
}
function kg(g) {
	return num(g / 1e3, 3) + " kg";
}
function lineTotal(grams, price) {
	return Math.floor((grams * price + 500) / 1e3);
}
function uid() {
	if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
	return "id-" + Math.random().toString(16).slice(2) + Date.now().toString(16);
}
var DEFAULT_DELETE_PIN = "271220";
var SEED_ACCOUNTS = [{
	username: "Admin",
	password: "ALfikri27",
	displayName: "Admin",
	role: "admin",
	created_at: "2026-09-16T00:00:00+07:00"
}, {
	username: "Kasir",
	password: "ALfikri27",
	displayName: "Kasir",
	role: "cashier",
	created_at: "2026-09-16T00:00:00+07:00"
}];
function productOf(state, id) {
	return state.products.find((p) => p.id === id);
}
function activeBatches(state, id, asOf = todayWIB(), pondId) {
	return state.batches.filter((b) => b.product_id === id && b.remaining_grams > 0 && (!pondId || (b.pond_id || "pond-1") === pondId));
}
function stockOf(state, id, asOf = todayWIB(), pondId) {
	return activeBatches(state, id, asOf, pondId).reduce((s, b) => s + b.remaining_grams, 0);
}
function emptyShop(today = todayWIB()) {
	return {
		version: 1,
		products: [],
		batches: [],
		sales: [],
		users: SEED_ACCOUNTS.map((account) => ({ ...account })),
		ponds: [],
		losses: [],
		expenses: [],
		customers: [],
		deposits: [],
		stock_logs: [],
		officers: [],
		pj_fee_per_kg: {},
		pj_fee_rate_rp: 0,
		loss_reasons: LOSS_REASONS.map((item) => ({ ...item })),
		delete_pin: DEFAULT_DELETE_PIN,
		price_breaks: [...DEFAULT_PRICE_BREAKS],
		backup_cadence: "daily",
		backup_hour: 22,
		backup_folder: "Kasir Ikan Sidiq Backup",
		backup_targets: ["drive", "phone"],
		trash: [],
		seed_date: today
	};
}
var DEMO_BATCH_CODES = /* @__PURE__ */ new Set([
	"BT-01-A",
	"BT-01-B",
	"BT-02-A",
	"BT-03-A",
	"BT-04-A",
	"BT-04-X",
	"BT-05-A"
]);
var DEMO_SUPPLIERS = /* @__PURE__ */ new Set([
	"mitra tirta jaya",
	"sumber rezeki",
	"kolam pak budi"
]);
function stripDemo(shop) {
	const next = structuredClone(shop);
	next.batches = (next.batches || []).filter((batch) => !DEMO_BATCH_CODES.has(batch.batch_code) && !DEMO_SUPPLIERS.has((batch.supplier_name || "").trim().toLowerCase()));
	next.sales = (next.sales || []).filter((sale) => !String(sale.receipt_no || "").startsWith("IKN-"));
	return next;
}
function isDemoSeed(shop) {
	if (!shop) return true;
	return (shop.batches || []).map((b) => b.batch_code).some((code) => DEMO_BATCH_CODES.has(code));
}
function shopWeight(shop) {
	if (!shop || isDemoSeed(shop)) return 0;
	return (shop.sales?.length || 0) * 1e3 + (shop.stock_logs?.length || 0) * 20 + (shop.batches?.length || 0) * 10 + (shop.losses?.length || 0) * 10 + (shop.expenses?.length || 0) * 8 + (shop.customers?.length || 0) * 4 + (shop.deposits?.length || 0) * 8 + (shop.trash?.length || 0) + (shop.products?.filter((p) => p.photo).length || 0) * 50 + (shop.products?.length || 0);
}
function mergeShopCopies(shops) {
	if (!shops.length) return emptyShop();
	const photosByProduct = {};
	const sales = /* @__PURE__ */ new Map();
	const batches = /* @__PURE__ */ new Map();
	const logs = /* @__PURE__ */ new Map();
	const losses = /* @__PURE__ */ new Map();
	const expenses = /* @__PURE__ */ new Map();
	const customers = /* @__PURE__ */ new Map();
	const deposits = /* @__PURE__ */ new Map();
	const products = /* @__PURE__ */ new Map();
	const officers = /* @__PURE__ */ new Map();
	const ponds = /* @__PURE__ */ new Map();
	const users = /* @__PURE__ */ new Map();
	let best = emptyShop();
	for (const raw of shops) {
		for (const product of raw.products || []) if (product.photo) {
			photosByProduct[product.id] = product.photo;
			photosByProduct[product.name.toLowerCase()] = product.photo;
		}
		const shop = stripDemo(raw);
		if (shopWeight(shop) >= shopWeight(best)) best = shop;
		for (const product of shop.products) products.set(product.id, product);
		for (const sale of shop.sales) sales.set(sale.id || sale.receipt_no, sale);
		for (const batch of shop.batches) batches.set(batch.id || batch.batch_code, batch);
		for (const log of shop.stock_logs || []) logs.set(log.id, log);
		for (const loss of shop.losses || []) losses.set(loss.id, loss);
		for (const expense of shop.expenses || []) expenses.set(expense.id, expense);
		for (const customer of shop.customers || []) {
			const prev = customers.get(customer.id);
			if (!prev || (customer.updated_at || "") >= (prev.updated_at || "")) customers.set(customer.id, customer);
		}
		for (const deposit of shop.deposits || []) deposits.set(deposit.id, deposit);
		for (const officer of shop.officers || []) officers.set(officer.name.toLowerCase(), officer);
		for (const pond of shop.ponds || []) ponds.set(pond.id, pond);
		for (const user of shop.users || []) users.set(user.username.toLowerCase(), user);
	}
	const shop = structuredClone(best);
	if (products.size) shop.products = [...products.values()];
	shop.sales = [...sales.values()].sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
	shop.batches = [...batches.values()];
	shop.stock_logs = [...logs.values()];
	shop.losses = [...losses.values()];
	shop.expenses = [...expenses.values()].sort((a, b) => b.occurred_on.localeCompare(a.occurred_on) || b.created_at.localeCompare(a.created_at));
	shop.customers = [...customers.values()].sort((a, b) => a.name.localeCompare(b.name, "id"));
	shop.deposits = [...deposits.values()].sort((a, b) => b.created_at.localeCompare(a.created_at));
	const last = shops[shops.length - 1];
	shop.officers = orderByLast(officers, last.officers || [], (item) => item.name.toLowerCase());
	shop.ponds = orderByLast(ponds, last.ponds || [], (item) => item.id);
	if (users.size) shop.users = [...users.values()];
	for (const product of shop.products) if (!product.photo) product.photo = photosByProduct[product.id] || photosByProduct[product.name.toLowerCase()] || "";
	const marks = {};
	for (const raw of shops) for (const [key, mark] of Object.entries(raw.fee_marks || {})) {
		if (!mark || typeof mark.at !== "string") continue;
		const prev = marks[key];
		if (!prev || mark.at > prev.at) marks[key] = mark;
	}
	shop.fee_marks = marks;
	const paid = {};
	for (const raw of shops) for (const [key, mark] of Object.entries(raw.pj_fee_paid || {})) {
		if (!mark || typeof mark.at !== "string" || !Number.isFinite(mark.amount)) continue;
		const prev = paid[key];
		if (!prev || mark.at > prev.at) paid[key] = mark;
	}
	shop.pj_fee_paid = paid;
	return shop;
}
function orderByLast(items, last, keyOf) {
	const seen = /* @__PURE__ */ new Set();
	const ordered = [];
	for (const item of last) {
		const key = keyOf(item);
		const full = items.get(key);
		if (!full || seen.has(key)) continue;
		seen.add(key);
		ordered.push(full);
	}
	for (const [key, item] of items) {
		if (seen.has(key)) continue;
		seen.add(key);
		ordered.push(item);
	}
	return ordered;
}
function addBatch(state, payload, today = todayWIB()) {
	const next = structuredClone(state);
	if (!next.products.some((p) => p.id === payload.product_id && p.active)) throw new Error("Pilih ikan aktif.");
	if (!(next.ponds || []).some((p) => p.id === payload.pond_id && p.active)) throw new Error("Pilih kolam yang aktif.");
	if (payload.received_on > today || payload.expires_on < payload.received_on) throw new Error("Tanggal masuk atau batas simpan tidak valid.");
	const code = payload.batch_code || "B-" + today.replaceAll("-", "") + "-" + uid().slice(0, 5).toUpperCase();
	if (next.batches.some((b) => b.batch_code === code)) throw new Error("Kode batch sudah dipakai.");
	next.batches.push({
		id: uid(),
		product_id: payload.product_id,
		pond_id: payload.pond_id,
		batch_code: code,
		received_on: payload.received_on,
		expires_on: payload.expires_on,
		initial_grams: payload.initial_grams,
		remaining_grams: payload.initial_grams,
		cost_per_kg_rp: payload.cost_per_kg_rp,
		supplier_name: payload.supplier_name,
		photos: payload.photos || [],
		created_at: (/* @__PURE__ */ new Date()).toISOString(),
		created_by: payload.pic_name || ""
	});
	return next;
}
function updateBatch(state, batchId, payload, today = todayWIB()) {
	const next = structuredClone(state);
	const batch = next.batches.find((b) => b.id === batchId);
	if (!batch) throw new Error("Pembelian tidak ditemukan.");
	if (!next.products.some((p) => p.id === payload.product_id && p.active)) throw new Error("Pilih ikan aktif.");
	if (!(next.ponds || []).some((p) => p.id === payload.pond_id && p.active)) throw new Error("Pilih kolam yang aktif.");
	if (payload.received_on > today || payload.expires_on < payload.received_on) throw new Error("Tanggal masuk atau batas simpan tidak valid.");
	const sold = batch.initial_grams - batch.remaining_grams;
	if (payload.initial_grams < sold) throw new Error("Berat masuk tidak boleh kurang dari yang sudah terjual.");
	const code = (payload.batch_code || batch.batch_code).trim();
	if (next.batches.some((b) => b.id !== batchId && b.batch_code === code)) throw new Error("Kode batch sudah dipakai.");
	const diff = payload.initial_grams - batch.initial_grams;
	batch.product_id = payload.product_id;
	batch.pond_id = payload.pond_id;
	batch.batch_code = code;
	batch.received_on = payload.received_on;
	batch.expires_on = payload.expires_on;
	batch.initial_grams = payload.initial_grams;
	batch.remaining_grams = batch.remaining_grams + diff;
	batch.cost_per_kg_rp = payload.cost_per_kg_rp;
	batch.supplier_name = payload.supplier_name;
	if (payload.photos) batch.photos = payload.photos;
	const product = productOf(next, payload.product_id);
	const pond = (next.ponds || []).find((p) => p.id === payload.pond_id);
	next.stock_logs = [{
		id: uid(),
		at: (/* @__PURE__ */ new Date()).toISOString(),
		actor: payload.pic_name || "",
		pic_name: payload.pic_name || "",
		kind: "edit",
		product_id: payload.product_id,
		product_name: product?.name || "Ikan",
		pond_id: payload.pond_id,
		pond_name: pond?.name || "Kolam",
		grams: diff,
		note: "Ubah pembelian" + (payload.supplier_name ? " · " + payload.supplier_name : ""),
		photos: payload.photos || batch.photos || [],
		batch_id: batch.id
	}, ...next.stock_logs || []].slice(0, 500);
	return next;
}
function deleteBatch(state, batchId) {
	const next = structuredClone(state);
	const index = next.batches.findIndex((b) => b.id === batchId);
	if (index < 0) throw new Error("Pembelian tidak ditemukan.");
	const batch = next.batches[index];
	const fish = productOf(next, batch.product_id)?.name || "Ikan";
	const pond = (next.ponds || []).find((p) => p.id === (batch.pond_id || "pond-1"))?.name || "Kolam";
	parkTrash(next, {
		kind: "batch",
		label: batch.supplier_name || "Tanpa supplier",
		detail: `${fish} · ${pond} · ${kg(batch.initial_grams)}`,
		batch
	});
	next.stock_logs = [{
		id: uid(),
		at: (/* @__PURE__ */ new Date()).toISOString(),
		actor: "",
		kind: "delete",
		product_id: batch.product_id,
		product_name: fish,
		pond_id: batch.pond_id || "pond-1",
		pond_name: pond,
		grams: -batch.remaining_grams,
		note: "Hapus pembelian, sisa stok masuk tempat sampah.",
		photos: batch.photos || [],
		batch_id: batch.id
	}, ...next.stock_logs || []].slice(0, 500);
	next.batches.splice(index, 1);
	return next;
}
function movePond(state, pondId, dir) {
	const next = structuredClone(state);
	const ponds = next.ponds?.length ? next.ponds : [];
	const active = ponds.map((pond, index) => ({
		pond,
		index
	})).filter((item) => item.pond.active);
	const at = active.findIndex((item) => item.pond.id === pondId);
	const swap = at + dir;
	if (at < 0 || swap < 0 || swap >= active.length) return state;
	const i = active[at].index;
	const j = active[swap].index;
	const hold = ponds[i];
	ponds[i] = ponds[j];
	ponds[j] = hold;
	next.ponds = ponds;
	return next;
}
function recordLoss(state, payload, today = todayWIB()) {
	if (!Number.isSafeInteger(payload.grams) || payload.grams <= 0) throw new Error("Berat ikan bermasalah tidak valid.");
	const next = structuredClone(state);
	consumeGrams(next, payload.product_id, payload.grams, payload.occurred_on, today, payload.pond_id);
	const product = productOf(next, payload.product_id);
	const pond = (next.ponds || []).find((p) => p.id === payload.pond_id);
	const loss = {
		id: uid(),
		occurred_on: payload.occurred_on,
		created_at: (/* @__PURE__ */ new Date()).toISOString(),
		product_id: payload.product_id,
		pond_id: payload.pond_id,
		grams: payload.grams,
		reason: payload.reason,
		note: payload.note.trim(),
		photos: payload.photos,
		actor: payload.actor
	};
	next.losses = [loss, ...next.losses || []];
	next.stock_logs = [{
		id: uid(),
		at: (/* @__PURE__ */ new Date()).toISOString(),
		actor: payload.actor,
		kind: "loss",
		product_id: payload.product_id,
		product_name: product?.name || "Ikan",
		pond_id: payload.pond_id,
		pond_name: pond?.name || "Kolam",
		grams: -payload.grams,
		note: "Ikan bermasalah · " + payload.reason + (payload.note ? " · " + payload.note : ""),
		photos: payload.photos || [],
		loss_id: loss.id
	}, ...next.stock_logs || []].slice(0, 500);
	return next;
}
function updateLoss(state, lossId, payload, today = todayWIB()) {
	const current = (state.losses || []).find((item) => item.id === lossId);
	if (!current) throw new Error("Catatan ikan bermasalah tidak ditemukan.");
	const next = structuredClone(state);
	restoreGrams(next, current.product_id, current.grams, current.pond_id);
	consumeGrams(next, payload.product_id, payload.grams, payload.occurred_on, today, payload.pond_id);
	const product = productOf(next, payload.product_id);
	const pond = (next.ponds || []).find((p) => p.id === payload.pond_id);
	next.losses = (next.losses || []).map((item) => item.id === lossId ? {
		...item,
		product_id: payload.product_id,
		pond_id: payload.pond_id,
		grams: payload.grams,
		reason: payload.reason,
		note: payload.note.trim(),
		occurred_on: payload.occurred_on,
		photos: payload.photos,
		actor: payload.actor
	} : item);
	next.stock_logs = [{
		id: uid(),
		at: (/* @__PURE__ */ new Date()).toISOString(),
		actor: payload.actor,
		kind: "loss-edit",
		product_id: payload.product_id,
		product_name: product?.name || "Ikan",
		pond_id: payload.pond_id,
		pond_name: pond?.name || "Kolam",
		grams: payload.grams - current.grams,
		note: "Ubah ikan bermasalah · " + payload.reason,
		photos: payload.photos || [],
		loss_id: lossId
	}, ...next.stock_logs || []].slice(0, 500);
	return next;
}
function deleteLoss(state, lossId, actor) {
	const current = (state.losses || []).find((item) => item.id === lossId);
	if (!current) throw new Error("Catatan ikan bermasalah tidak ditemukan.");
	const next = structuredClone(state);
	restoreGrams(next, current.product_id, current.grams, current.pond_id);
	parkTrash(next, {
		kind: "loss",
		label: current.reason || "Ikan bermasalah",
		detail: `${productOf(next, current.product_id)?.name || "Ikan"} · ${kg(current.grams)}`,
		loss: current
	});
	next.losses = (next.losses || []).filter((item) => item.id !== lossId);
	const product = productOf(next, current.product_id);
	const pond = (next.ponds || []).find((p) => p.id === current.pond_id);
	next.stock_logs = [{
		id: uid(),
		at: (/* @__PURE__ */ new Date()).toISOString(),
		actor,
		kind: "loss-delete",
		product_id: current.product_id,
		product_name: product?.name || "Ikan",
		pond_id: current.pond_id,
		pond_name: pond?.name || "Kolam",
		grams: current.grams,
		note: "Hapus catatan ikan bermasalah, stok dikembalikan.",
		photos: current.photos || [],
		loss_id: current.id
	}, ...next.stock_logs || []].slice(0, 500);
	return next;
}
function setPondProductStock(state, productId, pondId, targetGrams, today = todayWIB()) {
	if (!Number.isSafeInteger(targetGrams) || targetGrams < 0) throw new Error("Stok kolam tidak valid.");
	const diff = targetGrams - stockOf(state, productId, today, pondId);
	if (diff === 0) return state;
	if (diff > 0) return addBatch(state, {
		product_id: productId,
		pond_id: pondId,
		initial_grams: diff,
		cost_per_kg_rp: 0,
		supplier_name: "Koreksi stok kolam",
		received_on: today,
		expires_on: dateShift(today, 90),
		batch_code: "KOLAM-" + today.replaceAll("-", "") + "-" + uid().slice(0, 4).toUpperCase()
	}, today);
	const next = structuredClone(state);
	consumeGrams(next, productId, -diff, today, today, pondId);
	return next;
}
function transferPondStock(state, productId, fromId, toId, grams, today = todayWIB()) {
	if (!Number.isSafeInteger(grams) || grams <= 0) throw new Error("Berat pindah tidak valid.");
	if (fromId === toId) throw new Error("Kolam asal dan tujuan harus berbeda.");
	const next = structuredClone(state);
	const to = (next.ponds || []).find((p) => p.id === toId && p.active);
	const from = (next.ponds || []).find((p) => p.id === fromId);
	if (!to || !from) throw new Error("Kolam tidak ditemukan.");
	if (stockOf(next, productId, today, fromId) < grams) throw new Error("Stok kolam asal tidak cukup.");
	consumeGrams(next, productId, grams, today, today, fromId);
	const product = productOf(next, productId);
	const batchId = uid();
	next.batches.push({
		id: batchId,
		product_id: productId,
		pond_id: toId,
		batch_code: "PINDAH-" + today.replaceAll("-", "") + "-" + uid().slice(0, 4).toUpperCase(),
		received_on: today,
		expires_on: dateShift(today, 90),
		initial_grams: grams,
		remaining_grams: grams,
		cost_per_kg_rp: 0,
		supplier_name: "Pindah dari " + from.name,
		photos: [],
		created_at: (/* @__PURE__ */ new Date()).toISOString()
	});
	next.stock_logs = [{
		id: uid(),
		at: (/* @__PURE__ */ new Date()).toISOString(),
		actor: "",
		kind: "adjust",
		product_id: productId,
		product_name: product?.name || "Ikan",
		pond_id: toId,
		pond_name: from.name + " → " + to.name,
		grams,
		note: "Pindah stok antar kolam",
		photos: [],
		batch_id: batchId
	}, ...next.stock_logs || []].slice(0, 500);
	return next;
}
function restoreGrams(state, productId, grams, pondId) {
	let left = grams;
	const batches = state.batches.filter((b) => b.product_id === productId && (!pondId || (b.pond_id || "pond-1") === pondId)).sort((a, b) => b.received_on.localeCompare(a.received_on) || b.id.localeCompare(a.id));
	for (const batch of batches) {
		if (left <= 0) break;
		const room = Math.max(0, batch.initial_grams - batch.remaining_grams);
		const add = Math.min(room, left);
		batch.remaining_grams += add;
		left -= add;
	}
	if (left > 0 && batches[0]) batches[0].remaining_grams += left;
}
function consumeGrams(state, productId, grams, saleDay, today, pondId) {
	const product = state.products.find((p) => p.id === productId);
	const candidates = state.batches.filter((b) => b.product_id === productId && (!pondId || (b.pond_id || "pond-1") === pondId) && b.remaining_grams > 0 && b.received_on <= saleDay).sort((a, b) => a.received_on.localeCompare(b.received_on) || a.id.localeCompare(b.id));
	if (candidates.reduce((a, b) => a + b.remaining_grams, 0) < grams) throw new Error(`Stok ${product?.name || "ikan"} tidak cukup.`);
	let needed = grams;
	let cost = 0;
	for (const batch of candidates) {
		const take = Math.min(needed, batch.remaining_grams);
		batch.remaining_grams -= take;
		needed -= take;
		cost += lineTotal(take, batch.cost_per_kg_rp);
		if (!needed) break;
	}
	return cost;
}
function parkTrash(state, item) {
	const today = todayWIB();
	state.trash = [{
		...item,
		id: "trash-" + uid(),
		deleted_at: (/* @__PURE__ */ new Date()).toISOString(),
		expires_at: dateShift(today, 7)
	}, ...state.trash || []].slice(0, 200);
}
function restoreTrash(state, trashId, today = todayWIB()) {
	const next = structuredClone(state);
	const list = next.trash || [];
	const index = list.findIndex((item) => item.id === trashId);
	if (index < 0) throw new Error("Data tidak ada di tempat pemulihan.");
	const item = list[index];
	if (item.expires_at < today) throw new Error("Sudah lewat 7 hari, data terhapus permanen.");
	if (item.kind === "sale" && item.sale) {
		if (next.sales.some((sale) => sale.id === item.sale.id)) throw new Error("Transaksi itu sudah ada lagi.");
		for (const line of item.sale.items) consumeGrams(next, line.product_id, line.grams, item.sale.occurred_at.slice(0, 10), today, line.pond_id);
		next.sales = [item.sale, ...next.sales].sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
	} else if (item.kind === "batch" && item.batch) {
		if (next.batches.some((batch) => batch.id === item.batch.id)) throw new Error("Pembelian itu sudah ada lagi.");
		next.batches = [item.batch, ...next.batches];
	} else if (item.kind === "loss" && item.loss) {
		if ((next.losses || []).some((loss) => loss.id === item.loss.id)) throw new Error("Catatan itu sudah ada lagi.");
		consumeGrams(next, item.loss.product_id, item.loss.grams, item.loss.occurred_on, today, item.loss.pond_id);
		next.losses = [item.loss, ...next.losses || []];
	} else if (item.kind === "log" && item.log) {
		if ((next.stock_logs || []).some((log) => log.id === item.log.id)) throw new Error("Riwayat itu sudah ada lagi.");
		next.stock_logs = [item.log, ...next.stock_logs || []];
	} else throw new Error("Data pemulihan rusak.");
	list.splice(index, 1);
	next.trash = list;
	return next;
}
function dropTrash(state, trashId) {
	const next = structuredClone(state);
	next.trash = (next.trash || []).filter((item) => item.id !== trashId);
	return next;
}
function settleSaleDebt(state, id, cleared, actor) {
	const next = structuredClone(state);
	const sale = next.sales.find((item) => item.id === id);
	if (!sale) throw new Error("Transaksi tidak ditemukan.");
	if (sale.payment_method !== "hutang") throw new Error("Transaksi ini bukan hutang.");
	if (cleared) {
		sale.debt_cleared_at = (/* @__PURE__ */ new Date()).toISOString();
		sale.debt_cleared_by = actor;
		sale.paid_rp = sale.total_rp;
	} else {
		sale.debt_cleared_at = void 0;
		sale.debt_cleared_by = void 0;
		sale.paid_rp = 0;
	}
	return next;
}
var text = (max = 120) => string().trim().max(max);
var id = string().min(1).max(100);
var money = number().int().min(0).max(0xe8d4a51000);
var price = number().int().min(0).max(1e7);
var grams = number().int().min(1).max(1e8);
var photo = union([string().max(25e5).regex(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/, "Foto tidak valid."), string().regex(/^\/api\/photos\/[a-f0-9]{64}$/)]);
var photos = array(photo).min(1, "Lampirkan foto timbangan.").max(4, "Foto per nota maksimal 4.");
var phone = string().trim().min(8, "Nomor WhatsApp wajib diisi.").max(20, "Nomor WhatsApp wajib diisi.").regex(/^[0-9+\-\s]+$/, "Nomor WhatsApp wajib diisi.");
var phoneOptional = string().trim().max(20).refine((value) => value === "" || /^[0-9+\-\s]{8,20}$/.test(value), "Nomor WhatsApp tidak valid.");
var day = string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((v) => {
	const d = /* @__PURE__ */ new Date(v + "T12:00:00Z");
	return Number.isFinite(+d) && d.toISOString().slice(0, 10) === v;
}, "Tanggal tidak valid.");
var when = string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+07:00$/).refine((v) => day.safeParse(v.slice(0, 10)).success && Number.isFinite(Date.parse(v)) && Date.parse(v) <= Date.now(), "Tanggal transaksi tidak valid atau di masa depan.");
var payment = _enum([
	"cash",
	"qris",
	"transfer",
	"hutang"
]);
var pieces = number().int().min(1).max(1e6).nullable().optional();
var productSchema = object({
	id: id.nullable().optional(),
	name: text(80).min(1),
	category: text(80).min(1),
	price_per_kg_rp: price.positive(),
	low_stock_grams: grams.or(literal(0)),
	average_grams_each: grams,
	photo: photo.or(literal("")).optional(),
	price_tiers: array(object({
		min_kg: number().positive(),
		price_per_kg_rp: price
	})).max(6).optional()
});
var batchSchema = object({
	product_id: id,
	pond_id: id,
	initial_grams: grams,
	cost_per_kg_rp: price.optional().default(0),
	supplier_name: text().optional().default(""),
	pic_name: text(80).min(2, "Pilih penanggung jawab."),
	received_on: day,
	expires_on: day,
	batch_code: text(80).optional(),
	photos
});
var cartItem = object({
	product_id: id,
	pond_id: id,
	grams,
	pieces,
	weight_source: _enum(["measured", "estimated"]),
	estimated_grams_each: grams.nullable().optional()
});
var checkoutSchema = object({
	request_key: id,
	customer_label: text().min(2, "Nama pelanggan wajib diisi."),
	customer_phone: phone,
	pic_name: text(80).min(2, "Pilih penanggung jawab."),
	scale_note: text(240).optional().or(literal("")),
	occurred_at: when,
	payment_method: payment,
	paid_rp: money,
	expected_total_rp: money,
	payment_confirmed: literal(true),
	items: array(cartItem).min(1).max(100),
	photos
});
var editSchema = object({
	customer_label: text().min(2),
	customer_phone: phoneOptional.optional().default(""),
	pic_name: text(80).optional().or(literal("")),
	scale_note: text(240).optional().or(literal("")),
	occurred_at: when,
	payment_method: payment,
	paid_rp: money,
	photos,
	items: array(object({
		line_id: id,
		product_id: id,
		pond_id: id,
		grams,
		pieces
	})).min(1).max(100)
});
var accountSchema = object({
	username: string().trim().toLowerCase().min(3).max(40).regex(/^[a-z0-9._-]+$/, "Username hanya boleh berisi huruf, angka, titik, _ atau -."),
	displayName: text(80).min(2),
	password: string().min(6).max(128),
	role: _enum([
		"admin",
		"cashier",
		"staff"
	])
});
var pondSchema = object({ name: text(80).min(2) });
var loginSchema = object({
	username: string().trim().toLowerCase().min(1).max(40),
	password: string().min(1).max(128)
});
function parse(schema, value) {
	const result = schema.safeParse(value);
	if (!result.success) {
		const issue = result.error.issues[0];
		throw new Error(`${issue.path.join(".") || "Data"}: ${issue.message}`);
	}
	return result.data;
}
function wrap(client) {
	return { query: async (sql, params) => {
		return { rows: (await client.query(sql, params)).rows };
	} };
}
async function locked(fn) {
	const client = await (await getNeonPool()).connect();
	const tx = wrap(client);
	try {
		await client.query("BEGIN");
		const { rows } = await tx.query("SELECT payload, revision FROM ikan_state WHERE id=1 FOR UPDATE");
		const row = rows[0];
		const result = await fn(tx, typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload, Number(row.revision) || 0);
		await client.query("COMMIT");
		return result;
	} catch (error) {
		await client.query("ROLLBACK");
		throw error;
	} finally {
		client.release();
	}
}
function asShop$1(value) {
	return value && typeof value === "object" ? value : {};
}
function photoRef(value, photos) {
	const raw = String(value || "");
	if (!raw) return "";
	if (raw.startsWith("/api/photos/")) return raw;
	if (raw.startsWith("photo:")) return photos.get(raw.slice(6)) || "";
	if (raw.startsWith("data:image/")) return raw;
	return "";
}
async function savePhoto(tx, value) {
	const raw = String(value || "");
	if (!raw) return "";
	if (!raw.startsWith("data:")) return "";
	const bytes = await toWebp(readDataImage(raw));
	const id = createHash("sha256").update(bytes).digest("hex");
	await tx.query("INSERT INTO ikan_photos(id,mime,data) VALUES($1,$2,$3) ON CONFLICT(id) DO NOTHING", [
		id,
		"image/webp",
		bytes
	]);
	return "/api/photos/" + id;
}
async function migrateLegacy(tx) {
	const { rows: stateRows } = await tx.query("SELECT payload FROM shop_state WHERE id=$1", ["sidiq"]);
	if (!stateRows[0]) return emptyShop$1();
	const legacy = asShop$1(typeof stateRows[0].payload === "string" ? JSON.parse(stateRows[0].payload) : stateRows[0].payload);
	const { rows: photoRows } = await tx.query("SELECT id, data FROM shop_photos");
	const linked = /* @__PURE__ */ new Map();
	for (const row of photoRows) {
		const ref = await savePhoto(tx, row.data);
		if (ref) linked.set(row.id, ref);
	}
	const products = (legacy.products || []).map((product) => ({
		...product,
		photo: photoRef(product.photo, linked),
		active: product.active !== false,
		low_stock_grams: Number(product.low_stock_grams) || 0,
		average_grams_each: Number(product.average_grams_each) || 1e3,
		price_per_kg_rp: Number(product.price_per_kg_rp) || 0
	}));
	const ponds = (legacy.ponds || []).map((pond) => ({
		...pond,
		active: pond.active !== false,
		kind: pond.kind || "biofloc"
	}));
	const batches = [];
	for (const batch of legacy.batches || []) {
		const photos = [];
		for (const photo of batch.photos || []) {
			const ref = photoRef(photo, linked);
			const saved = ref.startsWith("data:") ? await savePhoto(tx, ref) : ref;
			if (saved) photos.push(saved);
		}
		batches.push({
			...batch,
			photos,
			pond_id: batch.pond_id || ponds[0]?.id || "pond-1"
		});
	}
	const gaps = new Map(batches.map((batch) => [batch.id, Math.max(0, Number(batch.initial_grams) - Number(batch.remaining_grams))]));
	function reconstructAllocations(item) {
		let left = Number(item.grams) || 0;
		const pool = batches.filter((batch) => batch.product_id === item.product_id && (!item.pond_id || batch.pond_id === item.pond_id)).sort((a, b) => String(a.received_on).localeCompare(String(b.received_on)));
		const allocations = [];
		for (const batch of pool) {
			const gap = gaps.get(batch.id) || 0;
			const take = Math.min(left, gap);
			if (!take) continue;
			allocations.push({
				batch_id: batch.id,
				grams: take,
				cost_per_kg_rp: Number(batch.cost_per_kg_rp) || 0
			});
			gaps.set(batch.id, gap - take);
			left -= take;
			if (!left) break;
		}
		return allocations;
	}
	const sales = [];
	for (const sale of legacy.sales || []) {
		const photos = [];
		for (const photo of sale.photos || []) {
			const ref = photoRef(photo, linked);
			const saved = ref.startsWith("data:") ? await savePhoto(tx, ref) : ref;
			if (saved) photos.push(saved);
		}
		sales.push({
			...sale,
			photos,
			revision: sale.revision || 1,
			items: (sale.items || []).map((item, index) => ({
				...item,
				line_id: item.line_id || `${sale.id}-${index}`,
				pond_id: item.pond_id || ponds[0]?.id || "pond-1",
				allocations: item.allocations?.length ? item.allocations : reconstructAllocations(item)
			}))
		});
	}
	const users = legacy.users || [];
	const { rows: existingUsers } = await tx.query("SELECT COUNT(*)::int AS count FROM ikan_users");
	if (!existingUsers[0]?.count) for (const user of users) {
		const username = String(user.username || "").trim().toLowerCase();
		const password = String(user.password || "");
		if (!/^[a-z0-9._-]{3,40}$/.test(username) || password.length < 6) continue;
		const role = user.role === "admin" ? "admin" : "cashier";
		await tx.query("INSERT INTO ikan_users(username,display_name,role,password_hash) VALUES($1,$2,$3,$4) ON CONFLICT(username) DO NOTHING", [
			username,
			String(user.displayName || user.username).slice(0, 80),
			role,
			await hashPassword(password)
		]);
	}
	return {
		version: 2,
		products,
		ponds,
		batches,
		sales
	};
}
var ready;
async function ensureReady() {
	ready ??= (async () => {
		const client = await (await getNeonPool()).connect();
		const tx = wrap(client);
		try {
			await client.query("BEGIN");
			await client.query(`CREATE TABLE IF NOT EXISTS ikan_state (
          id integer PRIMARY KEY CHECK (id = 1),
          payload jsonb NOT NULL,
          revision integer NOT NULL DEFAULT 0
        )`);
			await client.query(`CREATE TABLE IF NOT EXISTS ikan_users (
          username text PRIMARY KEY,
          display_name text NOT NULL,
          role text NOT NULL CHECK (role IN ('admin','cashier','staff')),
          password_hash text NOT NULL
        )`);
			await client.query("ALTER TABLE ikan_users DROP CONSTRAINT IF EXISTS ikan_users_role_check");
			await client.query("ALTER TABLE ikan_users ADD CONSTRAINT ikan_users_role_check CHECK (role IN ('admin','cashier','staff'))");
			await client.query(`CREATE TABLE IF NOT EXISTS ikan_sessions (
          token_hash text PRIMARY KEY,
          username text NOT NULL REFERENCES ikan_users(username) ON DELETE CASCADE,
          csrf text NOT NULL,
          expires_at bigint NOT NULL
        )`);
			await client.query(`CREATE TABLE IF NOT EXISTS ikan_login_limits (
          key text PRIMARY KEY,
          attempts integer NOT NULL,
          until_ms bigint NOT NULL
        )`);
			await client.query(`CREATE TABLE IF NOT EXISTS ikan_commands (
          key text PRIMARY KEY,
          username text NOT NULL,
          fingerprint text NOT NULL,
          sale_id text
        )`);
			await client.query(`CREATE TABLE IF NOT EXISTS ikan_photos (
          id text PRIMARY KEY,
          mime text NOT NULL,
          data bytea NOT NULL
        )`);
			await tx.query("INSERT INTO ikan_state(id,payload,revision) VALUES(1,$1::jsonb,0) ON CONFLICT(id) DO NOTHING", [JSON.stringify(emptyShop$1())]);
			const { rows } = await tx.query("SELECT payload, revision FROM ikan_state WHERE id=1 FOR UPDATE");
			const current = typeof rows[0].payload === "string" ? JSON.parse(rows[0].payload) : rows[0].payload;
			if ((Number(rows[0].revision) || 0) === 0 && !(current.products || []).length) {
				const migrated = await migrateLegacy(tx);
				if ((migrated.products || []).length || (migrated.sales || []).length) await tx.query("UPDATE ikan_state SET payload=$1::jsonb, revision=1 WHERE id=1", [JSON.stringify(migrated)]);
			}
			await client.query("COMMIT");
		} catch (error) {
			await client.query("ROLLBACK");
			ready = null;
			throw error;
		} finally {
			client.release();
		}
	})();
	return ready;
}
function visible(list) {
	return (list || []).filter((row) => !row?.deleted_at);
}
async function view(tx, shop, revision, user) {
	const rows = user?.role === "admin" ? (await tx.query("SELECT username, display_name, role FROM ikan_users ORDER BY username")).rows : [];
	const clean = JSON.parse(JSON.stringify(shop));
	delete clean.users;
	delete clean.delete_pin;
	delete clean.delete_pin_hash;
	clean.delete_pin_set = Boolean(shop.delete_pin_hash);
	for (const key of [
		"products",
		"ponds",
		"sales",
		"batches",
		"losses",
		"stock_logs",
		"officers",
		"customers",
		"deposits",
		"expenses",
		"loss_reasons"
	]) {
		const hidden = (clean[key] || []).filter((row) => row?.deleted_at);
		clean[key] = visible(clean[key]);
		clean.archive = [...clean.archive || [], ...hidden.map((row) => ({
			list: key,
			...row
		}))];
	}
	if (user?.role === "cashier") {
		clean.batches = (clean.batches || []).map(({ cost_per_kg_rp, ...batch }) => batch);
		clean.sales = (clean.sales || []).map((sale) => ({
			...sale,
			items: (sale.items || []).map(({ cost_rp, allocations, ...item }) => item)
		}));
		delete clean.archive;
		delete clean.trash;
	}
	let backups = [];
	if (user?.role === "admin") backups = (await tx.query("SELECT id, backup_date::text AS backup_date, kind, filename, saved_at::text AS saved_at FROM ikan_backups ORDER BY id DESC LIMIT 30")).rows;
	const meta = await tx.query("SELECT last_at, last_summary FROM ikan_sync_meta WHERE id=1");
	if (meta.rows[0]?.last_at) clean.sync_status = {
		...clean.sync_status || {},
		at: new Date(meta.rows[0].last_at).toISOString(),
		summary: meta.rows[0].last_summary || clean.sync_status?.summary,
		active: clean.sync_status?.active !== false
	};
	return {
		shop: {
			...clean,
			...user?.role === "admin" ? { users: rows.map(publicAccount) } : {},
			backups
		},
		revision,
		session: user ? publicUser(user) : null
	};
}
var LISTS = [
	"products",
	"ponds",
	"sales",
	"batches",
	"losses",
	"stock_logs",
	"officers",
	"customers",
	"deposits",
	"expenses",
	"loss_reasons",
	"trash",
	"cash_deposits"
];
function stampChanges(prev, next) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	for (const key of LISTS) {
		const before = new Map((prev[key] || []).map((row) => [row.id, JSON.stringify({
			...row,
			app_updated_at: void 0
		})]));
		for (const row of next[key] || []) if (before.get(row.id) !== JSON.stringify({
			...row,
			app_updated_at: void 0
		})) {
			row.app_updated_at = now;
			row.updated_at = now;
			if (!row.shop_hash) row.origin = "ikan";
		}
	}
	return next;
}
async function backupSecrets(tx, shop) {
	await tx.query(`CREATE TABLE IF NOT EXISTS ikan_secret_backup (
      id bigserial PRIMARY KEY,
      saved_at timestamptz NOT NULL DEFAULT now(),
      users jsonb NOT NULL,
      pin_hash text
    )`);
	const { rows } = await tx.query("SELECT username, role, password_hash FROM ikan_users ORDER BY username");
	await tx.query("INSERT INTO ikan_secret_backup(users, pin_hash) VALUES($1::jsonb,$2)", [JSON.stringify(rows), shop?.delete_pin_hash || null]);
}
async function requirePin(tx, shop, pin, user, ip) {
	const key = rateKey("pin", user?.username, ip);
	const gate = peekLimit(key);
	if (gate.blocked) {
		const error = /* @__PURE__ */ new Error("too_many_attempts");
		error.status = 429;
		error.body = {
			error: "too_many_attempts",
			retryAfter: gate.retryAfter
		};
		throw error;
	}
	const checked = await verifyPinValue(pin, shop.delete_pin_hash);
	if (!checked.ok) {
		recordFail(key);
		throw new Error("PIN salah.");
	}
	clearFails(key);
	if (checked.legacy && HASH_MIGRATION_ENABLED) {
		await backupSecrets(tx, shop);
		shop.delete_pin_hash = hashPin(pin);
		delete shop.delete_pin;
	}
}
var kicking = null;
async function kickSync({ delay = 0 } = {}) {
	if (kicking) return kicking;
	kicking = (async () => {
		if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
		const client = await (await getNeonPool()).connect();
		try {
			const synced = await syncIfDue(client);
			await maybeDailyBackup(client);
			return synced;
		} catch (error) {
			return { error: error.message };
		} finally {
			client.release();
			kicking = null;
		}
	})();
	return kicking;
}
setInterval(() => {
	kickSync().catch(() => {});
}, 3e5).unref?.();
function json(body, status = 200, extra = {}) {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"content-type": "application/json; charset=utf-8",
			"cache-control": "no-store",
			...extra
		}
	});
}
function sessionCookie(token, secure) {
	const parts = [
		`ikan_session=${encodeURIComponent(token || "")}`,
		"HttpOnly",
		"Path=/",
		"SameSite=Lax",
		token ? "Max-Age=604800" : "Max-Age=0"
	];
	if (secure) parts.push("Secure");
	return parts.join("; ");
}
function webReq(request, body) {
	return {
		method: request.method,
		body: body || {},
		headers: {
			cookie: request.headers.get("cookie") || "",
			"x-csrf-token": request.headers.get("x-csrf-token") || ""
		}
	};
}
async function ikanApi(request) {
	try {
		const url = new URL(request.url);
		const path = url.pathname;
		const method = request.method;
		const headReq = webReq(request, {});
		const hasCookie = Boolean(cookieToken(headReq));
		if (method !== "GET" && method !== "POST") return json({ error: "Metode tidak didukung." }, 405);
		if (path === "/api/session" && method === "GET" && !hasCookie) return json({
			session: null,
			csrf: "",
			needsSetup: false
		});
		if (/^\/api\/actions\/[a-z0-9-]+$/.test(path) && method !== "POST") return json({ error: "Metode tidak didukung." }, 405, { allow: "POST" });
		if ((path === "/api/login" || path === "/api/logout") && method !== "POST") return json({ error: "Metode tidak didukung." }, 405, { allow: "POST" });
		if ((path === "/api/session" || path === "/api/shop" || path === "/api/kasir-log") && method !== "GET") return json({ error: "Metode tidak didukung." }, 405, { allow: "GET" });
		if ((path.startsWith("/api/photos/") || path.startsWith("/api/backups/")) && method !== "GET") return json({ error: "Metode tidak didukung." }, 405, { allow: "GET" });
		if (!hasCookie && method === "GET" && (path === "/api/shop" || path === "/api/kasir-log" || path.startsWith("/api/photos/") || path.startsWith("/api/backups/"))) return json({ error: "unauthorized" }, 401);
		if (!(path === "/api/session" || path === "/api/login" || path === "/api/logout" || path === "/api/shop" || path === "/api/kasir-log" || /^\/api\/actions\/[a-z0-9-]+$/.test(path) || /^\/api\/photos\/[a-f0-9]{64}$/.test(path) || /^\/api\/backups\/\d+$/.test(path))) return json({ error: "Alamat API tidak ditemukan." }, 404);
		await ensureReady();
		if (path !== "/api/session") kickSync({ delay: 400 }).catch(() => {});
		const secure = url.protocol === "https:";
		const body = request.method === "GET" || request.method === "HEAD" ? {} : await request.json().catch(() => ({}));
		const req = webReq(request, body);
		if (request.method !== "GET" && request.method !== "HEAD") {
			if (request.headers.get("x-ikan-request") !== "1") return json({ error: "Permintaan formulir tidak valid." }, 403);
		}
		if (path === "/api/session" && request.method === "GET") {
			const client = await (await getNeonPool()).connect();
			try {
				const tx = wrap(client);
				const user = await authenticate(tx, req, { required: false });
				if (!user) return json({
					session: null,
					csrf: "",
					needsSetup: false
				});
				const { rows } = await tx.query("SELECT payload, revision FROM ikan_state WHERE id=1");
				const row = rows[0];
				return json({
					...await view(tx, row ? typeof row.payload === "string" ? JSON.parse(row.payload) : row.payload : emptyShop$1(), Number(row?.revision) || 0, user),
					csrf: user.csrf || "",
					needsSetup: false
				});
			} finally {
				client.release();
			}
		}
		if (path === "/api/login" && request.method === "POST") {
			const input = parse(loginSchema, body);
			const limitKey = rateKey("login", input.username, clientIp(request));
			const gate = peekLimit(limitKey);
			if (gate.blocked) return json({
				error: "too_many_attempts",
				retryAfter: gate.retryAfter
			}, 429, { "retry-after": String(gate.retryAfter) });
			const result = await locked(async (tx, shop, revision) => {
				const { rows } = await tx.query("SELECT username, display_name, role, password_hash FROM ikan_users WHERE username=$1", [input.username]);
				const user = rows[0];
				const checked = await verifyPassword(input.password, user?.password_hash);
				if (!checked.ok || !user) return {
					error: "Username atau kata sandi salah.",
					status: 401,
					failed: true
				};
				if (checked.legacy && HASH_MIGRATION_ENABLED) {
					await backupSecrets(tx, shop);
					await tx.query("UPDATE ikan_users SET password_hash=$1 WHERE username=$2", [await hashPassword(input.password), user.username]);
				}
				return {
					...await newSession(tx, user),
					...await view(tx, shop, revision, user)
				};
			});
			if (result.failed) recordFail(limitKey);
			if (result.error) return json({ error: result.error }, result.status);
			clearFails(limitKey);
			const token = result.token;
			delete result.token;
			delete result.failed;
			return json(result, 200, { "set-cookie": sessionCookie(token, secure) });
		}
		if (path === "/api/logout" && request.method === "POST") {
			await locked(async (tx) => {
				await authenticate(tx, req);
				await tx.query("DELETE FROM ikan_sessions WHERE token_hash=$1", [tokenHash(cookieToken(req))]);
			});
			return json({ ok: true }, 200, { "set-cookie": sessionCookie("", secure) });
		}
		if (path === "/api/shop" && request.method === "GET") {
			if (!cookieToken(req)) return json({ error: "unauthorized" }, 401);
			const stamp = await (await getNeonPool()).query("SELECT revision FROM ikan_state WHERE id=1");
			const etag = shopUnchanged(Number(stamp.rows[0]?.revision) || 0, request.headers.get("if-none-match"), url.searchParams.get("since"));
			if (etag) return new Response(null, {
				status: 304,
				headers: {
					etag,
					"cache-control": "no-store"
				}
			});
			const result = await locked(async (tx, shop, rev) => view(tx, shop, rev, await authenticate(tx, req)));
			return json(result, 200, { etag: `W/"${result.revision}"` });
		}
		if (path === "/api/kasir-log" && request.method === "GET") {
			if (!cookieToken(req)) return json({ error: "unauthorized" }, 401);
			const limit = Math.min(50, Math.max(1, Number(url.searchParams.get("limit")) || 50));
			return json(await locked(async (tx, shop) => {
				if ((await authenticate(tx, req)).role !== "admin") {
					const error = /* @__PURE__ */ new Error("forbidden");
					error.status = 403;
					error.body = { error: "forbidden" };
					throw error;
				}
				return { logs: (shop.kasir_logs || []).slice(-limit) };
			}));
		}
		const backupMatch = path.match(/^\/api\/backups\/(\d+)$/);
		if (backupMatch && request.method === "GET") {
			if (!cookieToken(req)) return json({ error: "unauthorized" }, 401);
			const client = await (await getNeonPool()).connect();
			try {
				const tx = wrap(client);
				if ((await authenticate(tx, req)).role !== "admin") return json({ error: "forbidden" }, 403);
				const { rows } = await tx.query("SELECT filename, kind, body FROM ikan_backups WHERE id=$1", [backupMatch[1]]);
				if (!rows[0]) return json({ error: "Alamat API tidak ditemukan." }, 404);
				const type = rows[0].kind === "pdf" ? "application/pdf" : rows[0].kind === "json" ? "application/json" : "application/vnd.ms-excel";
				return new Response(rows[0].body, { headers: {
					"content-type": type,
					"content-disposition": `attachment; filename="${String(rows[0].filename).replaceAll("\"", "")}"`
				} });
			} finally {
				client.release();
			}
		}
		const photoMatch = path.match(/^\/api\/photos\/([a-f0-9]{64})$/);
		if (photoMatch && request.method === "GET") {
			if (!cookieToken(req)) return json({ error: "unauthorized" }, 401);
			const client = await (await getNeonPool()).connect();
			try {
				const tx = wrap(client);
				await authenticate(tx, req);
				const { rows } = await tx.query("SELECT mime,data FROM ikan_photos WHERE id=$1", [photoMatch[1]]);
				if (!rows[0]) return json({ error: "Alamat API tidak ditemukan." }, 404);
				const bytes = rows[0].data;
				return new Response(bytes, { headers: {
					"content-type": rows[0].mime,
					"cache-control": "private, max-age=86400"
				} });
			} finally {
				client.release();
			}
		}
		const actionMatch = path.match(/^\/api\/actions\/([a-z-]+)$/);
		if (actionMatch && request.method === "POST") {
			const action = actionMatch[1];
			return json(await locked(async (tx, shop, revision) => {
				if (!body || typeof body !== "object") throw new Error("Data formulir kosong.");
				const user = await authenticate(tx, req, { admin: false });
				assertAction(action, user.role);
				assertConfirm(action, body.payload || {});
				if (shop.kasir_open === false && user.role !== "admin") {
					const error = /* @__PURE__ */ new Error("forbidden");
					error.status = 403;
					error.body = { error: "forbidden" };
					throw error;
				}
				const { payload = {}, expectedRevision, saleRevision, commandKey } = body;
				if (typeof commandKey !== "string" || !/^[a-zA-Z0-9-]{10,100}$/.test(commandKey)) throw new Error("Kunci permintaan tidak valid. Muat ulang halaman.");
				const fingerprint = createHash("sha256").update(action + JSON.stringify(payload)).digest("hex");
				const { rows: previousRows } = await tx.query("SELECT * FROM ikan_commands WHERE key=$1", [commandKey]);
				const previousCommand = previousRows[0];
				if (previousCommand) {
					if (previousCommand.username !== user.username || previousCommand.fingerprint !== fingerprint) throw new Error("Kunci permintaan sudah dipakai untuk data berbeda.");
					return {
						...await view(tx, shop, revision, user),
						saleId: previousCommand.sale_id
					};
				}
				if (![
					"checkout",
					"edit-sale",
					"delete-sale"
				].includes(action) && expectedRevision !== revision) throw Object.assign(/* @__PURE__ */ new Error("Data toko berubah di perangkat lain. Muat ulang lalu coba lagi."), { status: 409 });
				if (["edit-sale", "delete-sale"].includes(action)) {
					const sale = shop.sales.find((item) => item.id === payload.id);
					if (!sale || sale.revision !== saleRevision) throw Object.assign(/* @__PURE__ */ new Error("Transaksi sudah berubah atau dihapus. Muat ulang riwayat."), { status: 409 });
				}
				let next = shop;
				let saleId;
				switch (action) {
					case "product":
						next = upsertProduct(shop, parse(productSchema, payload));
						break;
					case "toggle-product": {
						const product = shop.products.find((item) => item.id === payload.id);
						if (!product) throw new Error("Ikan tidak ditemukan.");
						next = setProductActive(shop, product.id, !product.active);
						break;
					}
					case "batch":
						next = addBatch$1(shop, parse(batchSchema, payload));
						break;
					case "pond":
						next = addPond(shop, parse(pondSchema, payload).name);
						break;
					case "checkout": {
						if (shop.kasir_open === false) throw new Error("Kasir dimatikan. Minta admin menghidupkan kasir.");
						const value = checkoutSale(shop, parse(checkoutSchema, payload), user.display_name);
						next = value.state;
						saleId = value.sale.id;
						break;
					}
					case "edit-sale": {
						const existing = shop.sales.find((item) => item.id === payload.id);
						const patch = parse(editSchema, payload.patch);
						const hadPhone = String(existing?.customer_phone || "").trim();
						const nextPhone = String(patch.customer_phone || "").trim();
						if (hadPhone && !/^[0-9+\-\s]{8,20}$/.test(nextPhone)) throw new Error("Nomor WhatsApp tidak boleh dikosongkan.");
						next = updateSale(shop, payload.id, {
							...patch,
							customer_phone: nextPhone
						});
						break;
					}
					case "delete-sale":
						await requirePin(tx, shop, payload.pin, user, clientIp(request));
						next = deleteSale(shop, payload.id);
						break;
					case "settle-debt":
						next = settleSaleDebt(shop, payload.id, Boolean(payload.cleared), user.display_name);
						break;
					case "loss":
						next = recordLoss(shop, {
							...payload,
							actor: payload.actor || user.display_name
						});
						break;
					case "loss-edit":
						next = updateLoss(shop, payload.id, {
							...payload,
							actor: user.display_name
						});
						break;
					case "loss-delete":
						await requirePin(tx, shop, payload.pin, user, clientIp(request));
						next = deleteLoss(shop, payload.id, user.display_name);
						break;
					case "loss-reason":
						next = structuredClone(shop);
						next.loss_reasons = next.loss_reasons || [];
						if (payload.remove) next.loss_reasons = next.loss_reasons.filter((row) => row.id !== payload.id);
						else if (payload.id) next.loss_reasons = next.loss_reasons.map((row) => row.id === payload.id ? {
							...row,
							label: String(payload.label || row.label).slice(0, 40)
						} : row);
						else {
							const label = String(payload.label || "").trim();
							if (label.length < 2) throw new Error("Nama alasan terlalu pendek.");
							next.loss_reasons.push({
								id: "alasan-" + Date.now().toString(36),
								label,
								active: true
							});
						}
						break;
					case "officer":
						next = structuredClone(shop);
						next.officers = next.officers || [];
						if (payload.purge) next.officers = next.officers.filter((row) => row.id !== payload.id);
						else if (payload.remove) next.officers = next.officers.map((row) => row.id === payload.id ? {
							...row,
							active: false
						} : row);
						else if (payload.id && payload.name) next.officers = next.officers.map((row) => row.id === payload.id ? {
							...row,
							name: String(payload.name).trim()
						} : row);
						else if (payload.id && typeof payload.active === "boolean") next.officers = next.officers.map((row) => row.id === payload.id ? {
							...row,
							active: payload.active
						} : row);
						else {
							const name = String(payload.name || "").trim();
							if (name.length < 2) throw new Error("Nama penanggung jawab terlalu pendek.");
							next.officers.push({
								id: "off-" + Date.now().toString(36),
								name,
								active: true
							});
						}
						if (!next.officers.some((row) => row.active)) throw new Error("Minimal satu penanggung jawab aktif.");
						break;
					case "customer":
						next = structuredClone(shop);
						next.customers = next.customers || [];
						if (payload.remove) next.customers = next.customers.filter((row) => row.id !== payload.id);
						else if (payload.id) next.customers = next.customers.map((row) => row.id === payload.id ? {
							...row,
							name: payload.name,
							phone: payload.phone || "",
							note: payload.note || "",
							updated_at: (/* @__PURE__ */ new Date()).toISOString()
						} : row);
						else {
							const name = String(payload.name || "").trim();
							if (name.length < 2) throw new Error("Nama pelanggan terlalu pendek.");
							next.customers.unshift({
								id: "cust-" + Date.now().toString(36),
								name,
								phone: String(payload.phone || "").trim(),
								note: String(payload.note || "").trim(),
								created_at: (/* @__PURE__ */ new Date()).toISOString(),
								updated_at: (/* @__PURE__ */ new Date()).toISOString()
							});
						}
						break;
					case "expense":
						next = structuredClone(shop);
						next.expenses = next.expenses || [];
						if (payload.remove) {
							await requirePin(tx, shop, payload.pin, user, clientIp(request));
							next.expenses = next.expenses.filter((row) => row.id !== payload.id);
						} else if (payload.id) next.expenses = next.expenses.map((row) => row.id === payload.id ? {
							...row,
							title: String(payload.title || row.title).slice(0, 80),
							amount_rp: Number(payload.amount_rp) || 0,
							note: String(payload.note || ""),
							pic_name: String(payload.pic_name || ""),
							occurred_on: payload.occurred_on || row.occurred_on
						} : row);
						else next.expenses.unshift({
							id: "exp-" + Date.now().toString(36),
							title: String(payload.title || "Pengeluaran").slice(0, 80),
							amount_rp: Number(payload.amount_rp) || 0,
							note: String(payload.note || ""),
							pic_name: String(payload.pic_name || ""),
							actor: user.display_name,
							occurred_on: payload.occurred_on,
							created_at: (/* @__PURE__ */ new Date()).toISOString()
						});
						break;
					case "deposit":
						next = structuredClone(shop);
						next.deposits = next.deposits || [];
						if (payload.remove) {
							await requirePin(tx, shop, payload.pin, user, clientIp(request));
							next.deposits = next.deposits.filter((row) => row.id !== payload.id);
						} else if (payload.id) next.deposits = next.deposits.map((row) => row.id === payload.id ? {
							...row,
							amount_rp: Number(payload.amount_rp) || 0,
							pic_name: String(payload.pic_name || row.pic_name || ""),
							note: String(payload.note ?? row.note ?? ""),
							from: String(payload.from || row.from || ""),
							to: String(payload.to || row.to || ""),
							recorded_on: payload.recorded_on || row.recorded_on || ""
						} : row);
						else {
							const from = String(payload.from || "").slice(0, 10);
							const to = String(payload.to || "").slice(0, 10);
							if (!from || !to) throw new Error("Isi periode setoran gaji.");
							if (!String(payload.pic_name || "").trim()) throw new Error("Pilih penanggung jawab.");
							next.deposits.unshift({
								id: "dep-" + Date.now().toString(36),
								amount_rp: Number(payload.amount_rp) || 0,
								pic_name: String(payload.pic_name || "").trim(),
								note: String(payload.note || ""),
								actor: user.display_name,
								from,
								to,
								recorded_on: String(payload.recorded_on || "").slice(0, 10),
								created_at: (/* @__PURE__ */ new Date()).toISOString()
							});
						}
						break;
					case "cash-deposit":
						next = structuredClone(shop);
						next.cash_deposits = next.cash_deposits || [];
						if (payload.remove) {
							await requirePin(tx, shop, payload.pin, user, clientIp(request));
							next.cash_deposits = next.cash_deposits.filter((row) => row.id !== payload.id);
						} else if (payload.id) next.cash_deposits = next.cash_deposits.map((row) => row.id === payload.id ? {
							...row,
							amount_rp: Number(payload.amount_rp) || 0,
							from_name: String(payload.from_name || ""),
							to_name: String(payload.to_name || ""),
							note: String(payload.note || ""),
							occurred_on: String(payload.occurred_on || row.occurred_on || "").slice(0, 10)
						} : row);
						else next.cash_deposits.unshift({
							id: "kas-" + Date.now().toString(36),
							amount_rp: Number(payload.amount_rp) || 0,
							from_name: String(payload.from_name || "").trim(),
							to_name: String(payload.to_name || "").trim(),
							note: String(payload.note || ""),
							actor: user.display_name,
							occurred_on: String(payload.occurred_on || "").slice(0, 10),
							created_at: (/* @__PURE__ */ new Date()).toISOString(),
							origin: "ikan"
						});
						break;
					case "batch-edit":
						next = updateBatch(shop, payload.id, payload);
						break;
					case "batch-delete":
						await requirePin(tx, shop, payload.pin, user, clientIp(request));
						next = deleteBatch(shop, payload.id);
						break;
					case "pond-rename": {
						next = structuredClone(shop);
						const source = (next.ponds || []).find((row) => row.id === payload.id);
						if (!source || source.active === false) throw new Error("Kolam tidak ditemukan.");
						const key = String(source.name || "").trim().toLowerCase();
						const label = String(payload.name || "").trim();
						if (label.length < 2) throw new Error("Nama kolam terlalu pendek.");
						if ((next.ponds || []).some((row) => row.active !== false && String(row.name || "").trim().toLowerCase() !== key && String(row.name || "").trim().toLowerCase() === label.toLowerCase())) throw new Error("Nama kolam sudah ada.");
						next.ponds = next.ponds.map((row) => row.active !== false && String(row.name || "").trim().toLowerCase() === key ? {
							...row,
							name: label
						} : row);
						break;
					}
					case "pond-off": {
						next = structuredClone(shop);
						const source = (next.ponds || []).find((row) => row.id === payload.id);
						if (!source || source.active === false) throw new Error("Kolam tidak ditemukan.");
						const key = String(source.name || "").trim().toLowerCase();
						if (!(next.ponds || []).filter((row) => row.active !== false && String(row.name || "").trim().toLowerCase() !== key).length) throw new Error("Minimal satu kolam harus tersisa.");
						next.ponds = next.ponds.map((row) => String(row.name || "").trim().toLowerCase() === key ? {
							...row,
							active: false
						} : row);
						break;
					}
					case "pond-merge": {
						next = structuredClone(shop);
						const groups = /* @__PURE__ */ new Map();
						for (const pond of next.ponds || []) {
							if (pond.active === false) continue;
							const key = String(pond.name || "").trim().toLowerCase();
							const list = groups.get(key) || [];
							list.push(pond);
							groups.set(key, list);
						}
						let merged = 0;
						for (const list of groups.values()) {
							if (list.length < 2) continue;
							const canonical = list[0];
							const extra = new Set(list.slice(1).map((pond) => pond.id));
							for (const batch of next.batches || []) if (extra.has(batch.pond_id)) batch.pond_id = canonical.id;
							for (const pond of list.slice(1)) pond.active = false;
							merged += 1;
						}
						if (!merged) throw new Error("Tidak ada kolam dengan nama yang sama.");
						break;
					}
					case "pond-move":
						next = movePond(shop, payload.id, payload.dir === -1 ? -1 : 1);
						break;
					case "pond-stock":
						next = setPondProductStock(shop, payload.product_id, payload.pond_id, Number(payload.grams));
						break;
					case "pond-transfer":
						next = transferPondStock(shop, payload.product_id, payload.from_pond_id, payload.to_pond_id, Math.round(Number(payload.grams) || 0));
						break;
					case "trash-restore":
						next = restoreTrash(shop, payload.id);
						break;
					case "trash-drop":
						await requirePin(tx, shop, payload.pin, user, clientIp(request));
						next = dropTrash(shop, payload.id);
						break;
					case "set-pin":
						if (user.role !== "admin") throw new Error("Hanya admin.");
						if (!/^\d{4,8}$/.test(String(payload.pin || ""))) throw new Error("PIN harus 4–8 angka.");
						next = {
							...shop,
							delete_pin_hash: hashPin(payload.pin)
						};
						delete next.delete_pin;
						break;
					case "set-kasir": {
						const open = payload.open !== false;
						const current = shop.kasir_open !== false;
						if (current === open) {
							const error = /* @__PURE__ */ new Error("conflict");
							error.status = 409;
							error.body = { error: "conflict" };
							throw error;
						}
						const logs = [...shop.kasir_logs || [], {
							id: "k" + Date.now().toString(36),
							at: (/* @__PURE__ */ new Date()).toISOString(),
							by: user.username,
							from: current,
							to: open,
							reason: String(payload.reason || "").slice(0, 200)
						}];
						next = {
							...shop,
							kasir_open: open,
							kasir_logs: logs.slice(-200)
						};
						break;
					}
					case "set-header": {
						if (user.role !== "admin") throw new Error("Hanya admin.");
						const image = String(payload.image || "");
						if (image && !/^data:image\/(png|jpeg|webp);base64,/.test(image)) throw new Error("Gambar harus PNG, JPG, atau WebP.");
						if (image.length > 9e5) throw new Error("Gambar terlalu besar. Pilih foto yang lebih kecil.");
						next = {
							...shop,
							header_image: image
						};
						break;
					}
					case "set-quick":
						next = {
							...shop,
							quick_nav: normalizeQuick(payload.keys)
						};
						break;
					case "set-prices":
						next = structuredClone(shop);
						next.price_breaks = (payload.breaks || []).map(Number).filter((n) => n > 0);
						if (payload.product_id) next.products = next.products.map((row) => row.id === payload.product_id ? {
							...row,
							price_tiers: payload.tiers || [],
							price_per_kg_rp: Number(payload.price_per_kg_rp) || row.price_per_kg_rp
						} : row);
						if (payload.fee_rate) next.pj_fee_rate_rp = Number(payload.fee_rate) || 0;
						break;
					case "fee-paid": {
						next = structuredClone(shop);
						const at = (/* @__PURE__ */ new Date()).toISOString();
						next.fee_marks = {
							...next.fee_marks || {},
							[payload.key]: {
								paid: payload.paid !== false,
								at,
								by: user.display_name
							}
						};
						const name = String(payload.key || "").split("|").pop();
						if (name) next.pj_fee_paid = {
							...next.pj_fee_paid || {},
							[name]: {
								amount: Number(payload.amount) || 0,
								at
							}
						};
						break;
					}
					case "unhide": {
						if (user.role !== "admin") throw new Error("Hanya admin.");
						const key = String(payload.list || "");
						if (!LISTS.includes(key) || key === "trash") throw new Error("Daftar tidak dikenal.");
						next = structuredClone(shop);
						const row = (next[key] || []).find((item) => item.id === payload.id);
						if (!row?.deleted_at) throw new Error("Data tidak tersembunyi.");
						delete row.deleted_at;
						delete row.deleted_by;
						delete row.delete_source;
						row.undeleted_at = (/* @__PURE__ */ new Date()).toISOString();
						row.app_updated_at = row.undeleted_at;
						row.updated_at = row.undeleted_at;
						break;
					}
					case "purge-hidden": {
						if (user.role !== "admin") throw new Error("Hanya admin.");
						await requirePin(tx, shop, payload.pin, user, clientIp(request));
						const key = String(payload.list || "");
						if (!LISTS.includes(key) || key === "trash") throw new Error("Daftar tidak dikenal.");
						next = structuredClone(shop);
						next[key] = (next[key] || []).filter((item) => item.id !== payload.id);
						break;
					}
					case "reset-sales": throw new Error("Pengosongan penjualan dimatikan selama masa transisi.");
					case "restore-backup": {
						if (user.role !== "admin") throw new Error("Hanya admin.");
						const row = (await tx.query("SELECT kind, body FROM ikan_backups WHERE id=$1", [Number(payload.id)])).rows[0];
						if (!row || row.kind !== "json") throw new Error("Cadangan ini tidak bisa dipulihkan.");
						const raw = Buffer.isBuffer(row.body) ? row.body.toString("utf8") : String(row.body || "");
						const restored = JSON.parse(raw);
						delete restored.delete_pin;
						if (!restored.delete_pin_hash && shop.delete_pin_hash) restored.delete_pin_hash = shop.delete_pin_hash;
						const safety = Buffer.from(JSON.stringify({
							...shop,
							delete_pin: void 0
						}));
						await tx.query("INSERT INTO ikan_backups(backup_date, kind, filename, body) VALUES(CURRENT_DATE,'json',$1,$2)", ["sebelum-pulih-" + Date.now() + ".json", safety]);
						next = restored;
						break;
					}
					case "add-user": {
						const account = parse(accountSchema, payload);
						if ((await tx.query("SELECT username FROM ikan_users WHERE username=$1", [account.username])).rows.length) throw new Error("Username sudah digunakan.");
						await tx.query("INSERT INTO ikan_users(username,display_name,role,password_hash) VALUES($1,$2,$3,$4)", [
							account.username,
							account.displayName,
							account.role,
							await hashPassword(account.password)
						]);
						break;
					}
					case "remove-user":
						if (payload.username === user.username) throw new Error("Tidak bisa menghapus akun yang sedang dipakai.");
						await tx.query("DELETE FROM ikan_users WHERE username=$1", [String(payload.username || "").toLowerCase()]);
						break;
					default: throw Object.assign(/* @__PURE__ */ new Error("Alamat API tidak ditemukan."), { status: 404 });
				}
				next = stampChanges(shop, next);
				next = await persistPhotos(tx, next);
				const savedRevision = revision + 1;
				await tx.query("UPDATE ikan_state SET payload=$1::jsonb, revision=$2 WHERE id=1", [JSON.stringify(next), savedRevision]);
				await tx.query("INSERT INTO ikan_commands(key,username,fingerprint,sale_id) VALUES($1,$2,$3,$4)", [
					commandKey,
					user.username,
					fingerprint,
					saleId || null
				]);
				return {
					...await view(tx, next, savedRevision, user),
					saleId
				};
			}));
		}
		return json({ error: "Alamat API tidak ditemukan." }, 404);
	} catch (error) {
		const status = error.status || 400;
		if (error.body) {
			const headers = {};
			if (status === 429 && error.body.retryAfter) headers["retry-after"] = String(error.body.retryAfter);
			return json(error.body, status, headers);
		}
		const databaseError = Boolean(error.code && /^[0-9A-Z]{5}$/.test(error.code));
		return json({ error: databaseError ? "Database belum dapat diakses. Coba kembali." : error.message || "Permintaan gagal." }, databaseError ? 503 : status);
	}
}
var call = ({ request }) => ikanApi(request);
var ikanHandlers = {
	GET: call,
	POST: call,
	PUT: call,
	PATCH: call,
	DELETE: call,
	HEAD: call,
	OPTIONS: call
};
var Route$12 = createFileRoute("/api/$")({ server: { handlers: ikanHandlers } });
var Route$11 = createFileRoute("/api/kasir-log")({ server: { handlers: ikanHandlers } });
var Route$10 = createFileRoute("/api/login")({ server: { handlers: ikanHandlers } });
var Route$9 = createFileRoute("/api/logout")({ server: { handlers: ikanHandlers } });
var Route$8 = createFileRoute("/api/session")({ server: { handlers: ikanHandlers } });
var Route$7 = createFileRoute("/api/shop")({ server: { handlers: ikanHandlers } });
var SHOP_ID = "sidiq";
var KASIR_NEON_PROJECT = "Kasir_Ikan_Sidiq";
var KASIR_NEON_HOST = "ep-jolly-cloud-azkswc5f";
function asShop(value) {
	if (!value || typeof value !== "object") return null;
	const shop = value;
	if (!Array.isArray(shop.products) || !Array.isArray(shop.batches) || !Array.isArray(shop.sales)) return null;
	return shop;
}
var readySql = null;
async function ensureShopTables() {
	if (readySql) return readySql;
	const sql = await getSql();
	await sql`
    create table if not exists shop_state (
      id text primary key,
      payload text not null,
      updated_at timestamptz not null default now()
    )
  `;
	await sql`
    create table if not exists shop_photos (
      id text primary key,
      data text not null,
      updated_at timestamptz not null default now()
    )
  `;
	await sql`
    create table if not exists shop_backups (
      id bigserial primary key,
      shop_id text not null,
      backup_date date not null,
      payload text not null,
      photo_count integer not null default 0,
      saved_at timestamptz not null default now(),
      unique (shop_id, backup_date)
    )
  `;
	await sql`
    create table if not exists shop_state_revisions (
      id bigserial primary key,
      shop_id text not null,
      payload text not null,
      saved_at timestamptz not null default now()
    )
  `;
	readySql = sql;
	return sql;
}
async function snapshotDaily(sql, payload) {
	const photos = await sql.query("select count(*)::int as c from shop_photos");
	await sql.query(`insert into shop_backups (shop_id, backup_date, payload, photo_count)
     values ($1, (now() at time zone 'Asia/Jakarta')::date, $2, $3)
     on conflict (shop_id, backup_date) do update
     set payload = excluded.payload, photo_count = excluded.photo_count, saved_at = now()`, [
		SHOP_ID,
		payload,
		photos[0]?.c || 0
	]);
	await sql.query(`delete from shop_backups
     where shop_id = $1
       and backup_date < (now() at time zone 'Asia/Jakarta')::date - 90`, [SHOP_ID]);
}
async function writePhotos(rows) {
	const sql = await ensureShopTables();
	for (const row of rows) await sql.query(`insert into shop_photos (id, data, updated_at)
       values ($1, $2, now())
       on conflict (id) do update set data = excluded.data, updated_at = now()`, [row.id, row.data]);
	return {
		ok: true,
		source: dbSource,
		n: rows.length
	};
}
async function writeShop(shop) {
	const incoming = stripDemo(shop);
	const sql = await ensureShopTables();
	const current = await sql.query("select payload from shop_state where id = $1 limit 1", [SHOP_ID]);
	let clean = incoming;
	if (current[0]?.payload) {
		const prev = asShop(JSON.parse(current[0].payload));
		if (prev) clean = mergeShopCopies([prev, incoming]);
	}
	const payload = JSON.stringify(clean);
	const info = await sql.query(`insert into shop_state (id, payload, updated_at)
     values ($1, $2, now())
     on conflict (id) do update set payload = excluded.payload, updated_at = now()
     returning updated_at::text as updated_at`, [SHOP_ID, payload]);
	keepHistory(sql, current[0]?.payload || "", payload);
	return {
		ok: true,
		source: dbSource,
		project: KASIR_NEON_PROJECT,
		host: KASIR_NEON_HOST,
		updated_at: info[0]?.updated_at || null,
		bytes: payload.length
	};
}
async function keepHistory(sql, previous, payload) {
	try {
		if (previous) {
			await sql.query("insert into shop_state_revisions (shop_id, payload) values ($1, $2)", [SHOP_ID, previous]);
			await sql.query(`delete from shop_state_revisions
         where id in (
           select id from (
             select id, row_number() over (order by saved_at desc) as rn
             from shop_state_revisions where shop_id = $1
           ) ranked where rn > 80
         )`, [SHOP_ID]);
		}
		await snapshotDaily(sql, payload);
	} catch {}
}
async function readDbInfo() {
	const sql = await ensureShopTables();
	const rows = await sql.query("select updated_at::text as updated_at, length(payload) as n from shop_state where id = $1 limit 1", [SHOP_ID]);
	const photos = await sql.query("select count(*)::int as c from shop_photos");
	const backups = await sql.query("select count(*)::int as c, max(backup_date)::text as last from shop_backups where shop_id = $1", [SHOP_ID]);
	return {
		source: dbSource,
		neon: dbSource === "neon",
		project: KASIR_NEON_PROJECT,
		host: KASIR_NEON_HOST,
		updated_at: rows[0]?.updated_at || null,
		bytes: rows[0]?.n || 0,
		photos: photos[0]?.c || 0,
		backups: backups[0]?.c || 0,
		last_backup: backups[0]?.last || null
	};
}
var unsupported$2 = () => Response.json({ error: "Metode tidak didukung." }, {
	status: 405,
	headers: { "cache-control": "no-store" }
});
var Route$6 = createFileRoute("/api/shop-info")({ server: { handlers: {
	GET: async () => {
		try {
			const info = await readDbInfo();
			return Response.json(info);
		} catch (error) {
			return Response.json({
				neon: false,
				source: "off",
				error: error instanceof Error ? error.message : "Gagal cek Neon."
			}, { status: 500 });
		}
	},
	POST: unsupported$2,
	PUT: unsupported$2,
	PATCH: unsupported$2,
	DELETE: unsupported$2,
	HEAD: unsupported$2
} } });
var unsupported$1 = () => Response.json({ error: "Metode tidak didukung." }, {
	status: 405,
	headers: { "cache-control": "no-store" }
});
var Route$5 = createFileRoute("/api/shop-photos")({ server: { handlers: {
	POST: async ({ request }) => {
		try {
			if (dbSource !== "neon") return Response.json({
				ok: false,
				error: "Database belum terhubung."
			}, { status: 503 });
			const body = await request.json();
			const rows = (Array.isArray(body) ? body : body?.row ? [body.row] : [body]).filter((row) => typeof row?.id === "string" && typeof row?.data === "string" && String(row.data).startsWith("data:image/")).map((row) => ({
				id: row.id,
				data: row.data
			}));
			if (!rows.length) return Response.json({
				ok: false,
				error: "Foto tidak valid."
			}, { status: 400 });
			const result = await writePhotos(rows);
			return Response.json(result);
		} catch (error) {
			return Response.json({
				ok: false,
				error: error instanceof Error ? error.message : "Gagal menyimpan foto."
			}, { status: 500 });
		}
	},
	GET: unsupported$1,
	PUT: unsupported$1,
	PATCH: unsupported$1,
	DELETE: unsupported$1,
	HEAD: unsupported$1
} } });
var unsupported = () => Response.json({ error: "Metode tidak didukung." }, {
	status: 405,
	headers: { "cache-control": "no-store" }
});
var Route$4 = createFileRoute("/api/shop-save")({ server: { handlers: {
	POST: async ({ request }) => {
		try {
			if (dbSource !== "neon") return Response.json({
				ok: false,
				error: "Database belum terhubung."
			}, { status: 503 });
			const body = await request.json();
			const shop = asShop(body) || asShop(body?.shop);
			if (!shop) return Response.json({
				ok: false,
				error: "Data toko tidak valid."
			}, { status: 400 });
			const result = await writeShop(shop);
			if (result.source !== "neon") return Response.json({
				ok: false,
				error: "Gagal menyimpan ke database."
			}, { status: 503 });
			return Response.json(result);
		} catch (error) {
			return Response.json({
				ok: false,
				error: error instanceof Error ? error.message : "Gagal menyimpan."
			}, { status: 500 });
		}
	},
	GET: unsupported,
	PUT: unsupported,
	PATCH: unsupported,
	DELETE: unsupported,
	HEAD: unsupported
} } });
var Route$3 = createFileRoute("/api/actions/$action")({ server: { handlers: ikanHandlers } });
var Route$2 = createFileRoute("/api/backups/$id")({ server: { handlers: ikanHandlers } });
var Route$1 = createFileRoute("/api/photos/$id")({ server: { handlers: ikanHandlers } });
var AppRoute = Route$28.update({
	id: "/_app",
	getParentRoute: () => Route$29
});
var LoginRoute = Route$27.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$29
});
var AppIndexRoute = Route$26.update({
	id: "/",
	path: "/",
	getParentRoute: () => AppRoute
});
var AppBermasalahRoute = Route$25.update({
	id: "/bermasalah",
	path: "/bermasalah",
	getParentRoute: () => AppRoute
});
var AppDompetRoute = Route$24.update({
	id: "/dompet",
	path: "/dompet",
	getParentRoute: () => AppRoute
});
var AppHutangRoute = Route$23.update({
	id: "/hutang",
	path: "/hutang",
	getParentRoute: () => AppRoute
});
var AppKatalogRoute = Route$22.update({
	id: "/katalog",
	path: "/katalog",
	getParentRoute: () => AppRoute
});
var AppLaporanRoute = Route$21.update({
	id: "/laporan",
	path: "/laporan",
	getParentRoute: () => AppRoute
});
var AppPelangganRoute = Route$20.update({
	id: "/pelanggan",
	path: "/pelanggan",
	getParentRoute: () => AppRoute
});
var AppPengaturanRoute = Route$19.update({
	id: "/pengaturan",
	path: "/pengaturan",
	getParentRoute: () => AppRoute
});
var AppPengeluaranRoute = Route$18.update({
	id: "/pengeluaran",
	path: "/pengeluaran",
	getParentRoute: () => AppRoute
});
var AppPenjualanRoute = Route$17.update({
	id: "/penjualan",
	path: "/penjualan",
	getParentRoute: () => AppRoute
});
var AppRiwayatRoute = Route$16.update({
	id: "/riwayat",
	path: "/riwayat",
	getParentRoute: () => AppRoute
});
var AppSampahRoute = Route$15.update({
	id: "/sampah",
	path: "/sampah",
	getParentRoute: () => AppRoute
});
var AppSetoranRoute = Route$14.update({
	id: "/setoran",
	path: "/setoran",
	getParentRoute: () => AppRoute
});
var AppStokRoute = Route$13.update({
	id: "/stok",
	path: "/stok",
	getParentRoute: () => AppRoute
});
var ApiSplatRoute = Route$12.update({
	id: "/api/$",
	path: "/api/$",
	getParentRoute: () => Route$29
});
var ApiKasirLogRoute = Route$11.update({
	id: "/api/kasir-log",
	path: "/api/kasir-log",
	getParentRoute: () => Route$29
});
var ApiLoginRoute = Route$10.update({
	id: "/api/login",
	path: "/api/login",
	getParentRoute: () => Route$29
});
var ApiLogoutRoute = Route$9.update({
	id: "/api/logout",
	path: "/api/logout",
	getParentRoute: () => Route$29
});
var ApiSessionRoute = Route$8.update({
	id: "/api/session",
	path: "/api/session",
	getParentRoute: () => Route$29
});
var ApiShopRoute = Route$7.update({
	id: "/api/shop",
	path: "/api/shop",
	getParentRoute: () => Route$29
});
var ApiShopInfoRoute = Route$6.update({
	id: "/api/shop-info",
	path: "/api/shop-info",
	getParentRoute: () => Route$29
});
var ApiShopPhotosRoute = Route$5.update({
	id: "/api/shop-photos",
	path: "/api/shop-photos",
	getParentRoute: () => Route$29
});
var ApiShopSaveRoute = Route$4.update({
	id: "/api/shop-save",
	path: "/api/shop-save",
	getParentRoute: () => Route$29
});
var ApiActionsActionRoute = Route$3.update({
	id: "/api/actions/$action",
	path: "/api/actions/$action",
	getParentRoute: () => Route$29
});
var ApiBackupsIdRoute = Route$2.update({
	id: "/api/backups/$id",
	path: "/api/backups/$id",
	getParentRoute: () => Route$29
});
var ApiPhotosIdRoute = Route$1.update({
	id: "/api/photos/$id",
	path: "/api/photos/$id",
	getParentRoute: () => Route$29
});
var AppRouteChildren = {
	AppBermasalahRoute,
	AppDompetRoute,
	AppHutangRoute,
	AppKatalogRoute,
	AppLaporanRoute,
	AppPelangganRoute,
	AppPengaturanRoute,
	AppPengeluaranRoute,
	AppPenjualanRoute,
	AppRiwayatRoute,
	AppSampahRoute,
	AppSetoranRoute,
	AppStokRoute,
	AppIndexRoute
};
var rootRouteChildren = {
	AppRoute: AppRoute._addFileChildren(AppRouteChildren),
	LoginRoute,
	ApiSplatRoute,
	ApiKasirLogRoute,
	ApiLoginRoute,
	ApiLogoutRoute,
	ApiSessionRoute,
	ApiShopRoute,
	ApiShopInfoRoute,
	ApiShopPhotosRoute,
	ApiShopSaveRoute,
	ApiActionsActionRoute,
	ApiBackupsIdRoute,
	ApiPhotosIdRoute
};
var routeTree = Route$29._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { LoginPage$1 as a, QUICK_NAV as i, DRAWER_NAV as n, FishIcon as o, FISH_COLORS as r, useNavigate$1 as s, router_exports as t };
