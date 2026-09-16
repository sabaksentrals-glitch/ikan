import { create } from "zustand";
import type {
  CartItem,
  ModalState,
  PaymentMethod,
  ChartSpan,
  Period,
  Role,
  SalePayload,
  ShopState,
} from "./types";
import {
  addBatch,
  checkoutSale,
  freshDemo,
  loadStored,
  saveDemo,
  setProductActive,
  upsertProduct,
} from "./engine";
import { nowLocal, todayWIB, uid } from "./format";

const STORAGE = "ikanin.demo.v2";

interface IkaninStore {
  hydrated: boolean;
  shop: ShopState;
  role: Role;
  period: Period;
  cart: CartItem[];
  customer: string;
  saleDate: string;
  payment: PaymentMethod;
  saleKey: string;
  modal: ModalState;
  historyDate: string;
  query: string;
  filter: string;
  toast: string | null;
  chartProduct: string;
  chartDays: ChartSpan;
  chartMetric: "kg" | "revenue";
  chartFrom: string;
  chartTo: string;
  periodFrom: string;
  periodTo: string;
  hydrate: () => void;
  setRole: (role: Role) => void;
  setPeriod: (period: Period) => void;
  setPeriodRange: (periodFrom: string, periodTo: string) => void;
  setChartProduct: (chartProduct: string) => void;
  setChartDays: (chartDays: ChartSpan) => void;
  setChartMetric: (chartMetric: "kg" | "revenue") => void;
  setChartRange: (chartFrom: string, chartTo: string) => void;
  setQuery: (query: string) => void;
  setFilter: (filter: string) => void;
  setHistoryDate: (date: string) => void;
  setCustomer: (customer: string) => void;
  setSaleDate: (date: string) => void;
  setPayment: (payment: PaymentMethod) => void;
  openModal: (modal: ModalState) => void;
  closeModal: () => void;
  showToast: (message: string) => void;
  persistShop: (shop: ShopState) => void;
  saveProduct: (payload: Parameters<typeof upsertProduct>[1]) => void;
  toggleProduct: (id: string) => void;
  receiveBatch: (payload: Parameters<typeof addBatch>[1]) => void;
  addToCart: (item: CartItem) => void;
  removeCart: (index: number) => void;
  clearCart: () => void;
  completeSale: (payload: SalePayload) => string;
  resetDemo: () => void;
  backupJson: () => string;
}

function persist(shop: ShopState) {
  saveDemo(shop, STORAGE);
}

export const useIkanin = create<IkaninStore>((set, get) => ({
  hydrated: false,
  shop: freshDemo(),
  role: "admin",
  period: "today",
  cart: [],
  customer: "",
  saleDate: nowLocal(),
  payment: "cash",
  saleKey: uid(),
  modal: { kind: "none" },
  historyDate: "",
  query: "",
  filter: "all",
  toast: null,
  chartProduct: "",
  chartDays: 7,
  chartMetric: "kg",
  chartFrom: "",
  chartTo: "",
  periodFrom: "",
  periodTo: "",
  hydrate: () => {
    const stored = typeof window === "undefined" ? null : loadStored(STORAGE);
    const shop = stored?.sales?.length ? stored : freshDemo();
    set({
      hydrated: true,
      shop,
      saleDate: nowLocal(),
      saleKey: uid(),
    });
  },
  setRole: (role) => set({ role, query: "", filter: "all" }),
  setPeriod: (period) => set({ period }),
  setPeriodRange: (periodFrom, periodTo) =>
    set({
      period: "range",
      periodFrom: periodFrom && periodTo && periodFrom > periodTo ? periodTo : periodFrom,
      periodTo: periodFrom && periodTo && periodFrom > periodTo ? periodFrom : periodTo,
    }),
  setChartProduct: (chartProduct) => set({ chartProduct }),
  setChartDays: (chartDays) => set({ chartDays }),
  setChartMetric: (chartMetric) => set({ chartMetric }),
  setChartRange: (chartFrom, chartTo) =>
    set({
      chartDays: "range",
      chartFrom: chartFrom && chartTo && chartFrom > chartTo ? chartTo : chartFrom,
      chartTo: chartFrom && chartTo && chartFrom > chartTo ? chartFrom : chartTo,
    }),
  setQuery: (query) => set({ query }),
  setFilter: (filter) => set({ filter }),
  setHistoryDate: (historyDate) => set({ historyDate }),
  setCustomer: (customer) => set({ customer }),
  setSaleDate: (saleDate) => set({ saleDate, saleKey: uid() }),
  setPayment: (payment) => set({ payment }),
  openModal: (modal) => set({ modal }),
  closeModal: () => set({ modal: { kind: "none" } }),
  showToast: (toast) => {
    set({ toast });
    window.setTimeout(() => {
      if (get().toast === toast) set({ toast: null });
    }, 4200);
  },
  persistShop: (shop) => {
    persist(shop);
    set({ shop });
  },
  saveProduct: (payload) => {
    const shop = upsertProduct(get().shop, payload);
    persist(shop);
    set({ shop, modal: { kind: "none" } });
  },
  toggleProduct: (id) => {
    const current = get().shop.products.find((p) => p.id === id);
    if (!current) throw new Error("Ikan tidak ditemukan.");
    const shop = setProductActive(get().shop, id, !current.active);
    persist(shop);
    set({ shop, modal: { kind: "none" } });
  },
  receiveBatch: (payload) => {
    const shop = addBatch(get().shop, payload, todayWIB());
    persist(shop);
    set({ shop, modal: { kind: "none" } });
  },
  addToCart: (item) =>
    set((s) => ({
      cart: [...s.cart, item],
      saleKey: uid(),
      modal: { kind: "none" },
    })),
  removeCart: (index) =>
    set((s) => ({
      cart: s.cart.filter((_, i) => i !== index),
      saleKey: uid(),
    })),
  clearCart: () =>
    set({
      cart: [],
      customer: "",
      saleDate: nowLocal(),
      saleKey: uid(),
      payment: "cash",
    }),
  completeSale: (payload) => {
    const { state, sale } = checkoutSale(get().shop, payload, todayWIB());
    persist(state);
    set({
      shop: state,
      cart: [],
      customer: "",
      saleDate: nowLocal(),
      saleKey: uid(),
      payment: "cash",
      modal: { kind: "receipt", saleId: sale.id },
    });
    return sale.id;
  },
  resetDemo: () => {
    const shop = freshDemo();
    persist(shop);
    set({
      shop,
      cart: [],
      customer: "",
      saleDate: nowLocal(),
      saleKey: uid(),
      modal: { kind: "none" },
      query: "",
      filter: "all",
      historyDate: "",
    });
  },
  backupJson: () => JSON.stringify(get().shop, null, 2),
}));
