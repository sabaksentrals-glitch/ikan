export type WeightSource = "measured" | "estimated";
export type PaymentMethod = "cash" | "qris" | "transfer" | "hutang";
export type Role = "admin" | "cashier" | "staff";
export type Period = "today" | "week" | "days14" | "month" | "range";
export type BackupCadence = "daily" | "weekly" | "monthly";
export type BackupTarget = "drive" | "phone";
export type ChartSpan = 1 | 7 | 14 | 30 | "range";
export type LossReason = string;
export type StockLogKind = "in" | "edit" | "delete" | "adjust" | "loss" | "loss-edit" | "loss-delete";
export type TrashKind = "sale" | "batch" | "loss" | "log";
export type PageKey =
  | "dashboard"
  | "catalog"
  | "stock"
  | "reports"
  | "sales"
  | "history"
  | "settings"
  | "problems"
  | "expenses"
  | "customers";

export interface PriceTier {
  min_kg: number;
  price_per_kg_rp: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price_per_kg_rp: number;
  price_tiers?: PriceTier[];
  low_stock_grams: number;
  average_grams_each: number;
  photo: string;
  illustration: number | null;
  active: boolean;
  created_at: string;
}

export interface Pond {
  id: string;
  name: string;
  kind: "biofloc" | "other";
  active: boolean;
}

export interface Batch {
  id: string;
  product_id: string;
  pond_id?: string;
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
  photos?: string[];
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
  pond_id?: string;
  pond_name?: string;
}

export interface CartItem {
  product_id: string;
  pond_id: string;
  grams: number;
  pieces: number | null;
  estimated_grams_each: number | null;
  weight_source: WeightSource;
  unit_price_kg_rp?: number;
}

export interface Sale {
  id: string;
  receipt_no: string;
  cashier_id?: string;
  cashier_name?: string;
  request_key: string;
  occurred_at: string;
  recorded_at?: string;
  customer_label: string;
  customer_phone?: string;
  payment_method: PaymentMethod;
  paid_rp: number;
  total_rp: number;
  items: SaleItem[];
  photos?: string[];
  pic_name?: string;
  debt_cleared_at?: string;
  debt_cleared_by?: string;
  scale_note?: string;
}

export interface AccountRecord {
  username: string;
  password: string;
  displayName: string;
  role: Role;
  created_at: string;
}

export interface Officer {
  id: string;
  name: string;
  active: boolean;
  fee_per_kg_rp?: number;
}

export interface LossCategory {
  id: string;
  label: string;
  active: boolean;
}

export interface StockLog {
  id: string;
  at: string;
  actor: string;
  kind: StockLogKind;
  product_id: string;
  product_name: string;
  pond_id: string;
  pond_name: string;
  grams: number;
  note: string;
  pic_name?: string;
  photos?: string[];
  batch_id?: string;
  loss_id?: string;
  supplier_name?: string;
  cost_per_kg_rp?: number;
}

export interface Expense {
  id: string;
  occurred_on: string;
  created_at: string;
  title: string;
  amount_rp: number;
  pic_name: string;
  note: string;
  actor: string;
}

export interface Deposit {
  id: string;
  from: string;
  to: string;
  amount_rp: number;
  pic_name: string;
  note: string;
  actor: string;
  created_at: string;
  confirmed_at?: string;
  confirmed_by?: string;
}

export interface StockLoss {
  id: string;
  occurred_on: string;
  created_at: string;
  product_id: string;
  pond_id: string;
  grams: number;
  reason: LossReason;
  note: string;
  photos: string[];
  actor: string;
}

export interface TrashItem {
  id: string;
  kind: TrashKind;
  deleted_at: string;
  expires_at: string;
  label: string;
  detail: string;
  sale?: Sale;
  batch?: Batch;
  loss?: StockLoss;
  log?: StockLog;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  note: string;
  created_at: string;
  updated_at: string;
}

export interface ShopState {
  version: number;
  products: Product[];
  batches: Batch[];
  sales: Sale[];
  users?: AccountRecord[];
  ponds?: Pond[];
  losses?: StockLoss[];
  expenses?: Expense[];
  customers?: Customer[];
  deposits?: Deposit[];
  stock_logs?: StockLog[];
  officers?: Officer[];
  pj_fee_per_kg?: Record<string, number>;
  pj_fee_rate_rp?: number;
  pj_fee_paid?: Record<string, { amount: number; at: string }>;
  fee_marks?: Record<string, { paid: boolean; at: string; by: string }>;
  loss_reasons?: LossCategory[];
  delete_pin?: string;
  price_breaks?: number[];
  backup_cadence?: BackupCadence;
  backup_hour?: number;
  backup_last_run?: string;
  backup_folder?: string;
  backup_folder_id?: string;
  backup_targets?: BackupTarget[];
  backup_local_last?: string;
  trash?: TrashItem[];
  as_of?: string;
  seed_date: string;
}

export interface SalePayload {
  request_key: string;
  customer_label: string;
  customer_phone?: string;
  occurred_at: string;
  payment_method: PaymentMethod;
  paid_rp: number;
  expected_total_rp: number;
  items: CartItem[];
  photos?: string[];
  cashier_name?: string;
  pic_name?: string;
  scale_note?: string;
}

export interface SaleEdit {
  customer_label: string;
  occurred_at: string;
  payment_method: PaymentMethod;
  paid_rp: number;
  photos: string[];
  items: { product_id: string; grams: number; pieces: number | null; pond_id?: string }[];
  pic_name?: string;
}

export type ModalState =
  | { kind: "none" }
  | { kind: "product-form"; productId?: string }
  | { kind: "batch-form"; productId?: string; pondId?: string; batchId?: string }
  | { kind: "batch-delete"; batchId: string }
  | { kind: "product-detail"; productId: string }
  | { kind: "toggle-product"; productId: string }
  | { kind: "add-cart"; productId: string }
  | { kind: "checkout" }
  | { kind: "receipt"; saleId: string }
  | { kind: "account" }
  | { kind: "notifications" }
  | { kind: "cart" }
  | { kind: "scale" }
  | { kind: "reset-demo" }
  | { kind: "sale-edit"; saleId: string }
  | { kind: "sale-delete"; saleId: string }
  | { kind: "sale-photos"; saleId: string }
  | { kind: "pond-form"; pondId?: string }
  | { kind: "pond-delete"; pondId: string }
  | { kind: "pond-stock"; pondId: string; productId?: string }
  | { kind: "loss-form"; lossId?: string; pondId?: string }
  | { kind: "loss-delete"; lossId: string }
  | { kind: "stock-log-detail"; logId: string }
  | { kind: "stock-log-delete"; logId: string };

export const DEFAULT_PRICE_BREAKS = [1, 5, 10];

export const LOSS_REASONS: LossCategory[] = [
  { id: "mati", label: "Ikan mati", active: true },
  { id: "sakit", label: "Sakit / afkir", active: true },
  { id: "hilang", label: "Hilang", active: true },
  { id: "predator", label: "Dimakan predator", active: true },
  { id: "mutu", label: "Mutu jelek", active: true },
  { id: "lain", label: "Lainnya", active: true },
];

export function shopLossReasons(shop?: { loss_reasons?: LossCategory[] } | null) {
  const list = shop?.loss_reasons?.length ? shop.loss_reasons : LOSS_REASONS;
  return list.filter((item) => item.active);
}

export function roleLabel(role: Role) {
  if (role === "admin") return "Admin";
  if (role === "staff") return "Staf";
  return "Kasir";
}

export function isOfficeRole(role?: Role | null) {
  return role === "admin" || role === "staff";
}

export function canOpenCashier(role?: Role | null) {
  return role === "admin" || role === "staff";
}

export const ADMIN_NAV: { key: PageKey; href: string; label: string; icon: string }[] = [
  { key: "dashboard", href: "/", label: "Dashboard", icon: "layout-dashboard" },
  { key: "catalog", href: "/katalog", label: "Katalog", icon: "fish" },
  { key: "stock", href: "/stok", label: "Stok", icon: "layers-3" },
  { key: "problems", href: "/bermasalah", label: "Masalah", icon: "triangle-alert" },
  { key: "expenses", href: "/pengeluaran", label: "Belanja", icon: "wallet" },
  { key: "history", href: "/riwayat", label: "Riwayat", icon: "receipt-text" },
  { key: "customers", href: "/pelanggan", label: "Pelanggan", icon: "users" },
  { key: "reports", href: "/laporan", label: "Laporan", icon: "chart-no-axes-combined" },
  { key: "settings", href: "/pengaturan", label: "Pengaturan", icon: "settings" },
];

export const STAFF_NAV = ADMIN_NAV.filter((item) => item.key !== "settings");

export const CASHIER_NAV: { key: PageKey; href: string; label: string; icon: string }[] = [
  { key: "sales", href: "/penjualan", label: "Penjualan", icon: "shopping-basket" },
  { key: "customers", href: "/pelanggan", label: "Pelanggan", icon: "users" },
  { key: "history", href: "/riwayat", label: "Riwayat", icon: "receipt-text" },
];

export function navFor(role: Role) {
  if (role === "admin") return ADMIN_NAV;
  if (role === "staff") return STAFF_NAV;
  return CASHIER_NAV;
}

export const PAGE_TITLES: Record<PageKey, string> = {
  dashboard: "Dashboard",
  catalog: "Katalog",
  stock: "Stok",
  reports: "Laporan",
  sales: "Penjualan",
  history: "Riwayat",
  settings: "Pengaturan",
  problems: "Ikan bermasalah",
  expenses: "Pengeluaran",
  customers: "Pelanggan",
};

export const FISH_COLORS = ["#00bfff", "#4ecdf2", "#7ad8f5", "#0099cc", "#c5f2ff"];
