// @ts-nocheck
import { FishIcon } from "./FishIcon.jsx";
import * as React from "react";
import {
  useNavigate,
  useRouterState,
  Outlet,
  Link,
  Navigate,
} from "./../lib/router.jsx";
import {
  useIkanin,
  rp,
  lowProducts,
  cartTotal,
  kg,
  expiresSoon,
} from "../lib/store.js";
import {
  LogOut,
  Bell,
  HardDrive,
  LayoutDashboard,
  Fish,
  FishSymbol,
  ChartNoAxesCombined,
  ArrowRight,
  ShoppingBasket,
  Settings,
  ReceiptText,
  History,
  ChevronRight,
  Repeat2,
  Layers,
  Store,
  Ellipsis,
  Menu,
  Wallet,
  Users,
  Banknote,
  Receipt,
  Trash2,
  HandCoins,
} from "lucide-react";
import { PAGE_TITLES, CASHIER_NAV, ADMIN_NAV, STAFF_NAV, EXTRA_NAV, QUICK_NAV, DRAWER_NAV, menuForRole } from "../lib/navigation.js";
const ModalHost = React.lazy(() => import("./ModalHost.jsx").then((m) => ({ default: m.ModalHost })));
import { LoginPage } from "../pages/Login.jsx";
function TransitionBanner() {
  const shop = useIkanin((s) => s.shop);
  const role = useIkanin((s) => s.session)?.role;
  if (role === "cashier" || shop?.sync_status?.active === false) return null;
  return (
    <div className="info-callout" style={{ marginBottom: 16 }}>
      Data dari aplikasi lama masuk sendiri tiap 5 menit. Catat penjualan hanya di aplikasi ini.
    </div>
  );
}
function NavIcon({ name }) {
  switch (name) {
    case "dashboard":
    case "layout-dashboard":
      return <LayoutDashboard />;
    case "catalog":
    case "fish":
      return <FishIcon />;
    case "stock":
    case "layers-3":
      return <Layers />;
    case "reports":
    case "chart-no-axes-combined":
      return <ChartNoAxesCombined />;
    case "sales":
    case "shopping-basket":
      return <ShoppingBasket />;
    case "history":
    case "receipt-text":
      return <History />;
    case "settings":
      return <Settings />;
    case "wallet":
      return <Wallet />;
    case "customers":
      return <Users />;
    case "deposits":
      return <Banknote />;
    case "expenses":
      return <Receipt />;
    case "trash":
      return <Trash2 />;
    case "debts":
      return <HandCoins />;
    default:
      return <LayoutDashboard />;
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
  "/hutang": "debts",
};
const EXTRA_PATHS = EXTRA_NAV.map((item) => item.href);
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
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });
  const navigate = useNavigate();
  const page = PATH_PAGE[pathname] ?? "dashboard";
  const view =
    session?.role === "staff" ? "staff" : session?.role === "cashier" ? "cashier" : role;
  const nav = view === "cashier" ? CASHIER_NAV : view === "staff" ? STAFF_NAV : ADMIN_NAV;
  const drawer = menuForRole(session?.role);
  const savedQuick = (shop.quick_nav || []).filter((key) => DRAWER_NAV.some((item) => item.key === key)).slice(0, 5);
  const quickKeys = savedQuick.length ? savedQuick : QUICK_NAV.map((item) => item.key);
  const quick = quickKeys
    .map((key) => DRAWER_NAV.find((item) => item.key === key))
    .filter((item) => item && drawer.some((row) => row.key === item.key));
  const menuItems = drawer.filter((item) => !quick.some((row) => row.key === item.key));
  const drawerKey = drawer.map((item) => item.href).join("|");
  const alerts = lowProducts(shop).length + expiresSoon(shop).length;
  const canSwitch = session?.role === "admin";
  const roleLabel = view === "staff" ? "Staf" : view === "admin" ? "Admin" : "Kasir";
  const displayName = session?.displayName || "Pengguna";
  const initial = displayName.slice(0, 1).toUpperCase();
  const [moreOpen, setMoreOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  React.useEffect(() => {
    hydrate();
  }, [hydrate]);
  React.useEffect(() => {
    setMoreOpen(false);
    setMenuOpen(false);
  }, [pathname]);
  React.useEffect(() => {
    if (!drawer.some((item) => item.href === pathname))
      navigate({
        to: session?.role === "cashier" ? "/penjualan" : "/",
      });
  }, [drawerKey, pathname, session?.role, navigate]);
  function switchRole() {
    const next = role === "admin" ? "cashier" : "admin";
    setRole(next);
    navigate({
      to: next === "admin" ? "/" : "/penjualan",
    });
  }
  return (
    <div className="shell" data-page={page} data-role={session?.role || view} data-kasir={shop.kasir_open === false ? "off" : "on"}>
      <aside className="sidebar">
        <div className="store-identity"><Store /><div><strong>Toko Ikan Segar</strong><span>{view === "cashier" ? "Ruang kasir" : view === "staff" ? "Ruang staf" : "Ruang admin"}</span></div></div>
        <nav
          className={"nav " + (role === "cashier" ? "cashier" : "")}
          aria-label={view === "cashier" ? "Navigasi kasir" : "Navigasi admin"}
        >
          {nav.map((item) => (
            <Link
              key={item.key}
              to={item.href}
              className={"nav-button" + (page === item.key ? " active" : "")}
              aria-current={page === item.key ? "page" : void 0}
              title={item.label}
            >
              <NavIcon name={item.key} />
              <span>{item.label}</span>
              {item.key === "stock" && lowProducts(shop).length ? (
                <span className="nav-count">{lowProducts(shop).length}</span>
              ) : null}
            </Link>
          ))}
          {view !== "cashier" ? (
            <button
              className={"nav-button" + (EXTRA_PATHS.includes(pathname) ? " active" : "")}
              type="button"
              onClick={() => setMoreOpen((open) => !open)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
            >
              <Ellipsis />
              <span>Lainnya</span>
            </button>
          ) : null}
        </nav>
        <div className="sidebar-bottom">
          {canSwitch ? (
            <button
              className="nav-button"
              type="button"
              onClick={switchRole}
              title={role === "admin" ? "Buka layar kasir" : "Kembali ke admin"}
            >
              {role === "admin" ? <Store /> : <LayoutDashboard />}
              <span>
                {role === "admin" ? "Buka layar kasir" : "Kembali ke admin"}
              </span>
            </button>
          ) : null}
          {role === "admin" ? (
            <button type="button" className="backup-info" onClick={() => openModal({kind: "account"})}>
              <div className="backup-title">
                <HardDrive />
                <span>{"Data tersimpan di database."}</span>
              </div>
              <span className="backup-description">Unduh salinan untuk menyimpannya terpisah.</span>
              <strong className="backup-link">Unduh backup <ArrowRight /></strong>
            </button>
          ) : null}
          <div className="profile">
            <div className="avatar lime">{initial}</div>
            <div>
              <strong>{displayName}</strong>
              <small>{roleLabel}</small>
            </div>
            <button
              type="button"
              title="Keluar"
              onClick={() =>
                openModal({
                  kind: "account",
                })
              }
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <button
            className="menu-toggle"
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Menu />
          </button>
          <div className="breadcrumb">
            <span>Operasional</span><ChevronRight />
            <strong>{PAGE_TITLES[page]}</strong>
          </div>
          <div className="top-actions">
            {view !== "cashier" ? (
              <button
                className="more-toggle"
                type="button"
                aria-label="Lainnya"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen((open) => !open)}
              >
                <Ellipsis />
              </button>
            ) : null}
            <span className="mode-note">
              {view === "cashier" ? "Kasir toko" : view === "staff" ? "Staf toko" : "Admin toko"}
            </span>
            {canSwitch ? (
              <button
                className="button subtle small-btn"
                type="button"
                onClick={switchRole}
              >
                <Repeat2 />
                {role === "admin" ? "Layar kasir" : "Admin"}
              </button>
            ) : null}
            <div className="separator" />
            {view !== "cashier" ? (
              <button
                className="button icon-only subtle notice-button"
                type="button"
                aria-label={alerts + " peringatan stok"}
                onClick={() =>
                  openModal({
                    kind: "notifications",
                  })
                }
              >
                <Bell />
                {alerts ? <b>{alerts}</b> : null}
              </button>
            ) : null}
            <button
              className="avatar"
              type="button"
              aria-label="Akun dan pengaturan"
              onClick={() =>
                openModal({
                  kind: "account",
                })
              }
            >
              {initial}
            </button>
          </div>
        </header>
        <main
          className={"main" + (page === "sales" ? " cashier-main" : "")}
          id="main"
          tabIndex={-1}
        >
          <TransitionBanner />
          {shop.kasir_open === false && session?.role !== "admin" ? (
            <p className="info-callout warn">Kasir dimatikan admin. Fungsi staf dan kasir dikunci sampai admin menghidupkannya.</p>
          ) : null}
          {children}
          <footer className="footer-line">
            <span>
              {cloud === "ok"
                ? "Data tersimpan di database"
                : pending
                  ? "Menyimpan… koneksi lambat tetap dilanjutkan"
                  : "Sambungan lambat. Data terakhir tetap tersimpan."}
            </span>
            <span>
              {"Perikanan Sabak Sentral · "}
              {roleLabel}
            </span>
          </footer>
        </main>
      </div>
      {menuOpen ? (
        <>
          <button className="drawer-scrim" type="button" aria-label="Tutup menu" onClick={() => setMenuOpen(false)} />
          <nav className="app-drawer" aria-label="Menu">
            <strong>Menu</strong>
            {menuItems.map((item) => (
              <Link key={item.key} to={item.href} className={page === item.key || pathname === item.href ? "active" : ""}>
                <NavIcon name={item.key} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </>
      ) : null}
      {moreOpen && view !== "cashier" ? (
        <>
          <button className="nav-scrim" type="button" aria-label="Tutup menu lainnya" onClick={() => setMoreOpen(false)} />
          <div className="more-sheet" role="menu">
            <strong>Lainnya</strong>
            {EXTRA_NAV.map((item) => (
              <Link key={item.key} to={item.href} role="menuitem" className={pathname === item.href ? "active" : ""}>
                {item.label}
              </Link>
            ))}
          </div>
        </>
      ) : null}
      <nav className={"bottom-nav " + view} aria-label="Menu cepat">
        {quick.map((item) => (
          <Link key={item.key} to={item.href} className={page === item.key || pathname === item.href ? "active" : ""}>
            <NavIcon name={item.key} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      {page === "sales" && cart.length ? (
        <button
          className="mobile-cartbar"
          type="button"
          onClick={() =>
            openModal({
              kind: "cart",
            })
          }
        >
          <span className="cart-qty">{cart.length}</span>
          <div>
            <strong>{rp(cartTotal(shop, cart))}</strong>
            <small>
              {"Lihat keranjang · "}
              {kg(cart.reduce((s, x) => s + x.grams, 0))}
            </small>
          </div>
          <ArrowRight />
        </button>
      ) : null}
      {session ? (
        <React.Suspense fallback={null}>
          <ModalHost />
        </React.Suspense>
      ) : null}
      {pending && (
        <div className="busy-status" role="status">
          {pending ? "Menyimpan… mohon tunggu, foto di jaringan lambat butuh waktu lebih lama." : "Menyimpan…"}
        </div>
      )}
      <div
        id="toast"
        className={toast ? "show" : ""}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
      <div id="receipt-print" />
    </div>
  );
}
function AppLayout() {
  const hydrate = useIkanin((s) => s.hydrate);
  const session = useIkanin((s) => s.session);
  const hydrated = useIkanin((s) => s.hydrated);
  React.useEffect(() => {
    hydrate();
  }, [hydrate]);
  if (!hydrated) return <div className="boot" role="status">Memuat…</div>;
  if (!session) return <LoginPage />;
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
export { AppLayout };
