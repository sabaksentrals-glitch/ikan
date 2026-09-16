import { useEffect, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  FlaskConical,
  HardDrive,
  LayoutDashboard,
  LogOut,
  Repeat2,
  Store,
} from "lucide-react";
import { ADMIN_NAV, CASHIER_NAV, PAGE_TITLES, type PageKey } from "@/lib/ikanin/types";
import { cartTotal, expiresSoon, lowProducts } from "@/lib/ikanin/engine";
import { kg, rp } from "@/lib/ikanin/format";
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
};

export function AppShell({ children }: { children: ReactNode }) {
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

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    const allowed = nav.some((n) => n.href === pathname);
    if (!allowed) {
      void navigate({ to: role === "admin" ? "/" : "/penjualan" });
    }
  }, [nav, pathname, role, navigate]);

  function switchRole() {
    const next = role === "admin" ? "cashier" : "admin";
    setRole(next);
    void navigate({ to: next === "admin" ? "/" : "/penjualan" });
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <Brand />
        <nav className={"nav " + (role === "cashier" ? "cashier" : "")} aria-label={role === "admin" ? "Navigasi admin" : "Navigasi kasir"}>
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
          <button className="nav-button" type="button" onClick={switchRole} title={role === "admin" ? "Buka layar kasir" : "Kembali ke admin"}>
            {role === "admin" ? <Store /> : <LayoutDashboard />}
            <span>{role === "admin" ? "Buka layar kasir" : "Kembali ke admin"}</span>
          </button>
          {role === "admin" ? (
            <div className="backup-info">
              <div className="backup-title">
                <HardDrive />
                Backup lokal
              </div>
            </div>
          ) : null}
          <div className="profile">
            <div className="avatar lime">F</div>
            <div>
              <strong>Fikri</strong>
              <small>{role === "admin" ? "Administrator" : "Kasir"}</small>
            </div>
            <button type="button" title="Keluar" onClick={() => openModal({ kind: "account" })}>
              <LogOut />
            </button>
          </div>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <Brand className="mobile-brand" compact />
          <div className="breadcrumb">
            <strong>{PAGE_TITLES[page]}</strong>
          </div>
          <div className="top-actions">
            <span className="mode-note">Pratinjau · data contoh</span>
            <button className="button subtle small-btn" type="button" onClick={switchRole}>
              <Repeat2 />
              {role === "admin" ? "Layar kasir" : "Admin"}
            </button>
            <div className="separator" />
            {role === "admin" ? (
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
              F
            </button>
          </div>
        </header>
        <main className={"main" + (page === "sales" ? " cashier-main" : "")} id="main" tabIndex={-1}>
          {children}
          <footer className="footer-line">
            <span>
              <FlaskConical />
              Data contoh · pratinjau desain
            </span>
            <span>
              Perikanan Sabak Sentral · {role === "admin" ? "Admin" : "Kasir"}
            </span>
          </footer>
        </main>
      </div>
      <nav className={"bottom-nav " + (role === "cashier" ? "cashier" : "")} aria-label="Navigasi bawah">
        {nav.map((item) => (
          <Link key={item.key} to={item.href} className={page === item.key ? "active" : ""}>
            <NavIcon name={item.key} />
            <span>{item.label === "Katalog Ikan" ? "Katalog" : item.label === "Stok & Batch" ? "Stok" : item.label}</span>
          </Link>
        ))}
      </nav>
      {page === "sales" && cart.length ? (
        <button className="mobile-cartbar" type="button" onClick={() => openModal({ kind: "cart" })}>
          <span className="cart-qty">{cart.length}</span>
          <div>
            <strong>{rp(cartTotal(shop, cart))}</strong>
            <small>
              Lihat keranjang · {kg(cart.reduce((s, x) => s + x.grams, 0))}
            </small>
          </div>
          <ArrowRight />
        </button>
      ) : null}
      <ModalHost />
      <div id="toast" className={toast ? "show" : ""} role="status" aria-live="polite">
        {toast}
      </div>
      <div id="receipt-print" />
    </div>
  );
}
