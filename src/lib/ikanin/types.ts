export type WeightSource = "measured" | "estimated";
export type PaymentMethod = "cash" | "qris" | "transfer";
export type Role = "admin" | "cashier";
export type Period = "today" | "week" | "month" | "range";
export type ChartSpan = 7 | 14 | 30 | "range";
export type PageKey =
  | "dashboard"
  | "catalog"
  | "stock"
  | "reports"
  | "sales"
  | "history";

export interface Product {
  id: string;
  name: string;
  category: string;
  price_per_kg_rp: number;
  low_stock_grams: number;
  average_grams_each: number;
  photo: string;
  illustration: number | null;
  active: boolean;
  created_at: string;
}

export interface Batch {
  id: string;
  product_id: string;
  supplier_id?: string | null;
  batch_code: string;
  received_on: string;
  expires_on: string;
  initial_grams: number;
  remaining_grams: number;
  cost_per_kg_rp: number;
  created_by?: string;
  created_at: string;
  supplier_name?: string;
}

export interface SaleItem {
  id?: string;
  sale_id?: string;
  product_id: string;
  product_name: string;
  grams: number;
  pieces: number | null;
  weight_source: WeightSource;
  estimated_grams_each: number | null;
  unit_price_kg_rp: number;
  line_total_rp: number;
  cost_rp: number;
}

export interface CartItem {
  product_id: string;
  grams: number;
  pieces: number | null;
  estimated_grams_each: number | null;
  weight_source: WeightSource;
}

export interface Sale {
  id: string;
  receipt_no: string;
  cashier_id?: string;
  request_key: string;
  occurred_at: string;
  recorded_at?: string;
  customer_label: string;
  payment_method: PaymentMethod;
  paid_rp: number;
  total_rp: number;
  items: SaleItem[];
}

export interface ShopState {
  version: number;
  products: Product[];
  batches: Batch[];
  sales: Sale[];
  as_of?: string;
  seed_date: string;
}

export interface SalePayload {
  request_key: string;
  customer_label: string;
  occurred_at: string;
  payment_method: PaymentMethod;
  paid_rp: number;
  expected_total_rp: number;
  items: CartItem[];
}

export type ModalState =
  | { kind: "none" }
  | { kind: "product-form"; productId?: string }
  | { kind: "batch-form"; productId?: string }
  | { kind: "product-detail"; productId: string }
  | { kind: "toggle-product"; productId: string }
  | { kind: "add-cart"; productId: string }
  | { kind: "checkout" }
  | { kind: "receipt"; saleId: string }
  | { kind: "account" }
  | { kind: "notifications" }
  | { kind: "cart" }
  | { kind: "scale" }
  | { kind: "reset-demo" };

export const ADMIN_NAV: { key: PageKey; href: string; label: string; icon: string }[] = [
  { key: "dashboard", href: "/", label: "Dashboard", icon: "layout-dashboard" },
  { key: "catalog", href: "/katalog", label: "Katalog Ikan", icon: "fish" },
  { key: "stock", href: "/stok", label: "Stok & Batch", icon: "layers-3" },
  { key: "reports", href: "/laporan", label: "Laporan", icon: "chart-no-axes-combined" },
];

export const CASHIER_NAV: { key: PageKey; href: string; label: string; icon: string }[] = [
  { key: "sales", href: "/penjualan", label: "Penjualan", icon: "shopping-basket" },
  { key: "history", href: "/riwayat", label: "Riwayat", icon: "receipt-text" },
];

export const PAGE_TITLES: Record<PageKey, string> = {
  dashboard: "Dashboard",
  catalog: "Katalog Ikan",
  stock: "Stok & Batch",
  reports: "Laporan",
  sales: "Penjualan",
  history: "Riwayat",
};

export const FISH_COLORS = ["#1a73e8", "#0e4fb8", "#5ce1ea", "#7aa7e8", "#c5d8f4"];
