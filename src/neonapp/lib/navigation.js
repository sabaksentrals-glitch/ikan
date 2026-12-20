// @ts-nocheck
var ADMIN_NAV = [
  { key: "dashboard", href: "/", label: "Dashboard", icon: "layout-dashboard" },
  { key: "catalog", href: "/katalog", label: "Katalog", icon: "fish" },
  { key: "stock", href: "/stok", label: "Stok", icon: "layers-3" },
  { key: "history", href: "/riwayat", label: "Riwayat", icon: "receipt-text" },
  { key: "reports", href: "/laporan", label: "Laporan", icon: "chart-no-axes-combined" },
  { key: "settings", href: "/pengaturan", label: "Pengaturan", icon: "settings" },
];
var CASHIER_NAV = [
  { key: "sales", href: "/penjualan", label: "Penjualan", icon: "shopping-basket" },
  { key: "history", href: "/riwayat", label: "Riwayat", icon: "receipt-text" },
];
var STAFF_NAV = ADMIN_NAV.filter((item) => item.key !== "settings");
var EXTRA_NAV = [
  { key: "wallet", href: "/dompet", label: "Dompet" },
  { key: "customers", href: "/pelanggan", label: "Pelanggan" },
  { key: "deposits", href: "/setoran", label: "Setoran" },
  { key: "expenses", href: "/pengeluaran", label: "Pengeluaran" },
  { key: "debts", href: "/hutang", label: "Hutang / Piutang" },
  { key: "trash", href: "/sampah", label: "Tempat sampah" },
];
var DRAWER_NAV = [
  { key: "dashboard", href: "/", label: "Dashboard" },
  { key: "sales", href: "/penjualan", label: "Kasir" },
  { key: "catalog", href: "/katalog", label: "Katalog" },
  { key: "stock", href: "/stok", label: "Stok" },
  { key: "history", href: "/riwayat", label: "Riwayat" },
  { key: "reports", href: "/laporan", label: "Laporan" },
  { key: "settings", href: "/pengaturan", label: "Pengaturan" },
  ...EXTRA_NAV,
];
var QUICK_NAV = [
  { key: "dashboard", href: "/", label: "Dashboard" },
  { key: "sales", href: "/penjualan", label: "Kasir" },
  { key: "catalog", href: "/katalog", label: "Katalog" },
  { key: "stock", href: "/stok", label: "Stok" },
  { key: "history", href: "/riwayat", label: "Riwayat" },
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
  debts: "Hutang / Piutang",
};
var FISH_COLORS = ["#1a73e8", "#0e4fb8", "#5ce1ea", "#7aa7e8", "#c5d8f4"];
export { PAGE_TITLES, CASHIER_NAV, FISH_COLORS, ADMIN_NAV, STAFF_NAV, EXTRA_NAV, DRAWER_NAV, QUICK_NAV, menuForRole };
