import { useEffect, useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  Ellipsis,
  HardDrive,
  LayoutDashboard,
  LogOut,
  Repeat2,
  ShoppingCart,
  Store,
} from "lucide-react";
import { PAGE_TITLES, canOpenCashier, isOfficeRole, navFor, roleLabel, type PageKey } from "@/lib/ikanin/types";
import { cartTotal, expiresSoon, lowProducts } from "@/lib/ikanin/engine";
import { rp } from "@/lib/ikanin/format";
import { useIkanin } from "@/lib/ikanin/store";
import { Brand } from "./brand";
import { NavIcon } from "./nav-icons";
import { ModalHost } from "./modal-host";

const PATH_PAGE: Record<string, PageKey> = {
  "/": "dashboard",
  "/katalog": "catalog",
  "/stok": "stock",
  "/laporan": "reports",
  "/penjualan": "sales",
  "/riwayat": "history",
  "/bermasalah": "problems",
  "/pengeluaran": "expenses",
  "/pelanggan": "customers",
  "/pengaturan": "settings",
};

export function AppShell({ children }: { children: ReactNode }) {
  const hydrate = useIkanin((s) => s.hydrate);
  const shop = useIkanin((s) => s.shop);
  const role = useIkanin((s) => s.role);
  const session = useIkanin((s) => s.session);
  const setRole = useIkanin((s) => s.setRole);
  const openModal = useIkanin((s) => s.openModal);
  const cart = useIkanin((s) => s.cart);
  const toast = useIkanin((s) => s.toast);
  const cloud = useIkanin((s) => s.cloud);
  const cloudError = useIkanin((s) => s.cloudError);
  const saving = useIkanin((s) => s.saving);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const page = PATH_PAGE[pathname] ?? "dashboard";
  const nav = navFor(role);
  const alerts = lowProducts(shop).length + expiresSoon(shop).length;
  const canSwitch = canOpenCashier(session?.role);
  const office = isOfficeRole(role);
  const displayName = session?.displayName || "Pengguna";
  const initial = displayName.slice(0, 1).toUpperCase();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const allowed = nav.some((n) => n.href === pathname);
    if (!allowed) {
      void navigate({ to: isOfficeRole(role) ? "/" : "/penjualan" });
    }
  }, [nav, pathname, role, navigate]);

  function switchRole() {
    const home = session?.role === "staff" ? "staff" : "admin";
    const next = role === "cashier" ? home : "cashier";
    setRole(next);
    void navigate({ to: next === "cashier" ? "/penjualan" : "/" });
  }

  return (
    <div className={"shell" + (page === "sales" ? " neon-sale" : "")}>
      <aside className={"sidebar" + (menuOpen ? " open" : "")}>
        <Brand />
        <nav className={"nav " + (role === "cashier" ? "cashier" : "")} aria-label={office ? "Navigasi toko" : "Navigasi kasir"}>
          {nav.map((item) => (
            <Link
              key={item.key}
              to={item.href}
              className={"nav-button" + (page === item.key ? " active" : "")}
              aria-current={page === item.key ? "page" : undefined}
              title={item.label}
            >
              <NavIcon name={item.key} />
              <span>{item.label}</span>
              {item.key === "stock" && lowProducts(shop).length ? (
                <span className="nav-count">{lowProducts(shop).length}</span>
              ) : null}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          {canSwitch ? (
            <button className="nav-button" type="button" onClick={switchRole} title={role === "cashier" ? "Kembali ke " + roleLabel(session?.role) : "Buka layar kasir"}>
              {role === "cashier" ? <LayoutDashboard /> : <Store />}
              <span>{role === "cashier" ? "Kembali ke " + roleLabel(session?.role) : "Buka layar kasir"}</span>
            </button>
          ) : null}
          {office ? (
            <div className="backup-info">
              <div className="backup-title">
                <HardDrive />
                Backup lokal
              </div>
            </div>
          ) : null}
          <div className="profile">
            <div className="avatar lime">{initial}</div>
            <div>
              <strong>{displayName}</strong>
              <small>{roleLabel(role)}</small>
            </div>
            <button type="button" title="Keluar" onClick={() => openModal({ kind: "account" })}>
              <LogOut />
            </button>
          </div>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <div className="topbar-lead">
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Ellipsis />
            </button>
            <Brand className="mobile-brand" compact />
          </div>
          <div className="breadcrumb">
            <strong>{PAGE_TITLES[page]}</strong>
          </div>
          <div className="top-actions">
            <span className="mode-note">{roleLabel(role)} toko</span>
            {canSwitch ? (
              <button className="button subtle small-btn" type="button" onClick={switchRole}>
                <Repeat2 />
                {role === "cashier" ? "Kembali" : "Layar kasir"}
              </button>
            ) : null}
            <div className="separator" />
            {office ? (
              <button
                className="button icon-only subtle notice-button"
                type="button"
                aria-label={alerts + " peringatan stok"}
                onClick={() => openModal({ kind: "notifications" })}
              >
                <Bell />
                {alerts ? <b>{alerts}</b> : null}
              </button>
            ) : null}
            <button className="avatar" type="button" aria-label="Akun dan pengaturan" onClick={() => openModal({ kind: "account" })}>
              {initial}
            </button>
          </div>
        </header>
        <main className={"main" + (page === "sales" ? " cashier-main" : "")} id="main" tabIndex={-1}>
          {children}
          <footer className="footer-line">
            <span className={"cloud-status " + (saving ? "unknown" : cloud)}>
              {saving
                ? "Menyimpan ke database…"
                : cloud === "ok"
                  ? "Tersimpan ke database"
                  : cloud === "off"
                    ? cloudError || "Gagal menyimpan ke database"
                    : "Menyimpan ke database…"}
            </span>
            <span>
              Perikanan Sabak Sentral · {roleLabel(role)}
            </span>
          </footer>
        </main>
      </div>
      {menuOpen ? <button className="nav-scrim" type="button" aria-label="Tutup menu" onClick={() => setMenuOpen(false)} /> : null}
      {page === "sales" && cart.length ? (
        <button className="mobile-cartbar" type="button" onClick={() => openModal({ kind: "cart" })}>
          <span className="cart-badge">
            <ShoppingCart />
            <b>{cart.length}</b>
          </span>
          <span className="cart-label">Lihat keranjang · {cart.length} item</span>
          <strong>{rp(cartTotal(shop, cart))}</strong>
          <ArrowRight />
        </button>
      ) : null}
      <nav className={"bottom-nav" + (role === "cashier" ? " cashier" : "")} aria-label="Navigasi bawah">
        {nav
          .filter((item) => ["dashboard", "catalog", "stock", "sales", "history", "reports", "settings"].includes(item.key))
          .map((item) => (
          <Link
            key={item.key}
            to={item.href}
            className={page === item.key ? "active" : ""}
            aria-current={page === item.key ? "page" : undefined}
          >
            <NavIcon name={item.key} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <ModalHost />
      <div id="toast" className={toast ? "show" : ""} role="status" aria-live="polite">
        {toast}
      </div>
      <div id="receipt-print" />
    </div>
  );
}
