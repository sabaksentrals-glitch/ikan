// @ts-nocheck
import { registerShopTools } from "./lib/webmcp.js";
import React, { useEffect, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./components/AppLayout.jsx";
import { useIkanin } from "./lib/store.js";

const LoginPage = React.lazy(() => import("./pages/Login.jsx").then((m) => ({ default: m.LoginPage })));
const DashboardPage = React.lazy(() => import("./pages/Dashboard.jsx").then((m) => ({ default: m.DashboardPage })));
const CatalogPage = React.lazy(() => import("./pages/Catalog.jsx").then((m) => ({ default: m.CatalogPage })));
const StockPage = React.lazy(() => import("./pages/Stock.jsx").then((m) => ({ default: m.StockPage })));
const SalesPage = React.lazy(() => import("./pages/Sales.jsx").then((m) => ({ default: m.SalesPage })));
const HistoryPage = React.lazy(() => import("./pages/History.jsx").then((m) => ({ default: m.HistoryPage })));
const ReportsPage = React.lazy(() => import("./pages/Reports.jsx").then((m) => ({ default: m.ReportsPage })));
const SettingsPage = React.lazy(() => import("./pages/Settings.jsx").then((m) => ({ default: m.SettingsPage })));
const CustomersPage = React.lazy(() => import("./pages/Ops.jsx").then((m) => ({ default: m.CustomersPage })));
const ExpensesPage = React.lazy(() => import("./pages/Ops.jsx").then((m) => ({ default: m.ExpensesPage })));
const DepositsPage = React.lazy(() => import("./pages/Ops.jsx").then((m) => ({ default: m.DepositsPage })));
const TrashPage = React.lazy(() => import("./pages/Ops.jsx").then((m) => ({ default: m.TrashPage })));
const DebtsPage = React.lazy(() => import("./pages/Ops.jsx").then((m) => ({ default: m.DebtsPage })));
const WalletPage = React.lazy(() => import("./pages/Ops.jsx").then((m) => ({ default: m.WalletPage })));

function Office({ children }) {
  const user = useIkanin((s) => s.session);
  return user && user.role !== "cashier" ? children : <Navigate to="/penjualan" replace />;
}
function AdminOnly({ children }) {
  const user = useIkanin((s) => s.session);
  return user?.role === "admin" ? children : <Navigate to="/" replace />;
}

class ErrorBoundary extends React.Component {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <div className="boot">
        <h1>Halaman belum dapat ditampilkan</h1>
        <button className="button primary" onClick={() => location.reload()}>
          Muat ulang
        </button>
      </div>
    ) : (
      this.props.children
    );
  }
}

export function App() {
  if (typeof document !== "undefined") document.documentElement.setAttribute("data-app-ready", "1");
  const [live, setLive] = React.useState(false);
  useEffect(() => setLive(true), []);
  useEffect(() => {
    document.documentElement.setAttribute("data-app-ready", "1");
  }, []);
  useEffect(registerShopTools, []);
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    let stopped = false;
    const boot = async () => {
      try {
        const flag = await fetch("/sw-off.json", { cache: "no-store" }).then((r) => r.json());
        if (flag?.off === true) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((reg) => reg.unregister()));
          return;
        }
      } catch {
        /* keep the current worker if the flag cannot be read */
      }
      if (stopped) return;
      let reload = false;
      const onChange = () => {
        if (reload) return;
        reload = true;
        location.reload();
      };
      if (navigator.serviceWorker.controller) {
        navigator.serviceWorker.addEventListener("controllerchange", onChange);
      }
      navigator.serviceWorker.register("/sw.js?v=" + encodeURIComponent(import.meta.env.VITE_IKAN_BUILD || "dev")).catch(() => {});
    };
    boot();
    return () => {
      stopped = true;
    };
  }, []);
  useEffect(() => {
    if (!live) return;
    const refresh = () => {
      if (document.visibilityState === "visible") useIkanin.getState().refresh();
    };
    const timer = setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, [live]);
  if (!live) return <div className="boot">Memuat toko…</div>;
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<div className="boot">Memuat…</div>}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<AppLayout />}>
            <Route
              index
              element={
                <Office>
                  <DashboardPage />
                </Office>
              }
            />
            <Route
              path="katalog"
              element={
                <Office>
                  <CatalogPage />
                </Office>
              }
            />
            <Route
              path="stok"
              element={
                <Office>
                  <StockPage />
                </Office>
              }
            />
            <Route path="penjualan" element={<SalesPage />} />
            <Route path="kasir" element={<Navigate to="/penjualan" replace />} />
            <Route path="riwayat" element={<HistoryPage />} />
            <Route
              path="laporan"
              element={
                <Office>
                  <ReportsPage />
                </Office>
              }
            />
            <Route
              path="pengaturan"
              element={
                <AdminOnly>
                  <SettingsPage />
                </AdminOnly>
              }
            />
            <Route
              path="dompet"
              element={
                <Office>
                  <WalletPage />
                </Office>
              }
            />
            <Route
              path="pelanggan"
              element={
                <Office>
                  <CustomersPage />
                </Office>
              }
            />
            <Route
              path="pengeluaran"
              element={
                <Office>
                  <ExpensesPage />
                </Office>
              }
            />
            <Route
              path="setoran"
              element={
                <Office>
                  <DepositsPage />
                </Office>
              }
            />
            <Route
              path="sampah"
              element={
                <Office>
                  <TrashPage />
                </Office>
              }
            />
            <Route
              path="hutang"
              element={
                <Office>
                  <DebtsPage />
                </Office>
              }
            />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
