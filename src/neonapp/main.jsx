// @ts-nocheck
import { registerShopTools } from "./lib/webmcp.js";
import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./components/AppLayout.jsx";
import { LoginPage } from "./pages/Login.jsx";
import { DashboardPage } from "./pages/Dashboard.jsx";
import { CatalogPage } from "./pages/Catalog.jsx";
import { StockPage } from "./pages/Stock.jsx";
import { SalesPage } from "./pages/Sales.jsx";
import { HistoryPage } from "./pages/History.jsx";
import { ReportsPage } from "./pages/Reports.jsx";
import { SettingsPage } from "./pages/Settings.jsx";
import { useIkanin } from "./lib/store.js";
function Admin({ children }) {
  const user = useIkanin((s) => s.session);
  return user?.role === "admin" ? (
    children
  ) : (
    <Navigate to="/penjualan" replace />
  );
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
function App() {
  useEffect(registerShopTools, []);
  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible")
        useIkanin.getState().refresh();
    };
    const timer = setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<AppLayout />}>
            <Route
              index
              element={
                <Admin>
                  <DashboardPage />
                </Admin>
              }
            />
            <Route
              path="katalog"
              element={
                <Admin>
                  <CatalogPage />
                </Admin>
              }
            />
            <Route
              path="stok"
              element={
                <Admin>
                  <StockPage />
                </Admin>
              }
            />
            <Route path="penjualan" element={<SalesPage />} />
            <Route path="riwayat" element={<HistoryPage />} />
            <Route
              path="laporan"
              element={
                <Admin>
                  <ReportsPage />
                </Admin>
              }
            />
            <Route
              path="pengaturan"
              element={
                <Admin>
                  <SettingsPage />
                </Admin>
              }
            />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
createRoot(document.getElementById("root")).render(<App />);
