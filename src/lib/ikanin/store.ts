import { create } from "zustand";
import type {
  BackupCadence,
  BackupTarget,
  CartItem,
  LossReason,
  ModalState,
  PaymentMethod,
  ChartSpan,
  Period,
  Role,
  SaleEdit,
  SalePayload,
  ShopState,
  StockLogKind,
} from "./types";
import { LOSS_REASONS } from "./types";

function backupToast(cadence: BackupCadence, hour: number) {
  const jam = String(hour).padStart(2, "0") + ".00 WIB";
  if (cadence === "weekly") return "Backup Drive setiap 7 hari, jam " + jam + ".";
  if (cadence === "monthly") return "Backup Drive sebulan sekali, jam " + jam + ".";
  return "Backup Drive setiap hari, jam " + jam + ".";
}
import {
  addBatch,
  addPond as createPond,
  appendStockLog,
  checkoutSale,
  deleteBatch as removeBatchRecord,
  deleteLoss as removeLossRecord,
  deletePond as removePondRecord,
  deleteSale,
  deleteStockLog,
  dropTrash,
  emptyShop,
  loadAllStored,
  loadStored,
  mergeShopCopies,
  pickRicherShop,
  productOf,
  shopWeight,
  stripDemo,
  productTiers,
  recordLoss,
  restoreTrash,
  renamePond as renamePondRecord,
  movePond as movePondRecord,
  saveDemo,
  settleSaleDebt,
  setProductActive,
  setSellableStock,
  setPondProductStock,
  shopPriceBreaks,
  stockOf,
  updateBatch as changeBatch,
  updateLoss as changeLoss,
  updateSale,
  upsertProduct,
} from "./engine";
import { listShopBackups, loadDbInfo, loadShopPhotos, loadShopState, restorePreviousRevision, restoreShopBackup, saveShopPhotos, saveShopState } from "./shop-server";
import { attachPhotos, detachPhotos, loadLocalPhotoMap, saveLocalPhotos } from "./photo-store";
import {
  addAccount,
  accountsFromShop,
  DEFAULT_DELETE_PIN,
  ensureShopUsers,
  loadAccounts,
  loadSession,
  removeAccount,
  saveAccounts,
  saveSession,
  shopPin,
  verifyShopLogin,
  type ShopUser,
} from "./access";
import { ensureOfficers } from "./officers";
import { ensurePonds, pondOf } from "./ponds";
import { nowLocal, todayWIB, uid } from "./format";
import { whatsAppPhone } from "./phone";

const STORAGE = "ikanin.shop.v5";

interface IkaninStore {
  hydrated: boolean;
  shop: ShopState;
  role: Role;
  period: Period;
  cart: CartItem[];
  customer: string;
  customerPhone: string;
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
  session: ShopUser | null;
  hydrate: () => void;
  login: (username: string, password: string) => Promise<string | null>;
  logout: () => void;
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
  setCustomerPhone: (customerPhone: string) => void;
  setSaleDate: (date: string) => void;
  setPayment: (payment: PaymentMethod) => void;
  openModal: (modal: ModalState) => void;
  closeModal: () => void;
  showToast: (message: string) => void;
  persistShop: (shop: ShopState, silent?: boolean) => Promise<void>;
  saveProduct: (payload: Parameters<typeof upsertProduct>[1] & { stock_grams?: number; pond_id?: string }) => Promise<void>;
  toggleProduct: (id: string) => void;
  receiveBatch: (payload: Parameters<typeof addBatch>[1]) => Promise<void>;
  updateBatchRecord: (batchId: string, payload: Parameters<typeof addBatch>[1]) => Promise<void>;
  deleteBatchRecord: (batchId: string) => void;
  addPond: (name: string) => void;
  renamePond: (pondId: string, name: string) => void;
  movePond: (pondId: string, dir: -1 | 1) => Promise<void>;
  removePond: (pondId: string) => void;
  setPondStock: (pondId: string, items: { product_id: string; grams: number }[]) => Promise<void>;
  saveLoss: (payload: {
    id?: string;
    product_id: string;
    pond_id: string;
    grams: number;
    reason: LossReason;
    note: string;
    occurred_on: string;
    photos: string[];
  }) => Promise<void>;
  removeLoss: (lossId: string) => void;
  saveExpense: (payload: {
    id?: string;
    title: string;
    amount_rp: number;
    pic_name: string;
    occurred_on: string;
    note: string;
  }) => Promise<void>;
  removeExpense: (id: string) => Promise<void>;
  saveCustomer: (payload: { id?: string; name: string; phone: string; note: string }) => Promise<void>;
  removeCustomer: (id: string) => Promise<void>;
  saveDeposit: (payload: { id?: string; from: string; to: string; amount_rp: number; pic_name: string; note: string }) => Promise<void>;
  confirmDeposit: (id: string, confirmed: boolean) => Promise<void>;
  removeDeposit: (id: string) => Promise<void>;
  addToCart: (item: CartItem) => void;
  removeCart: (index: number) => void;
  clearCart: () => void;
  completeSale: (payload: SalePayload) => Promise<string>;
  updateSaleRecord: (id: string, patch: SaleEdit) => void;
  deleteSaleRecord: (id: string) => void;
  settleDebt: (id: string, cleared: boolean) => void;
  deleteStockLogRecord: (id: string) => void;
  restoreTrashItem: (id: string) => void;
  dropTrashItem: (id: string) => void;
  addUser: (payload: { username: string; password: string; displayName: string; role: Role }) => void;
  removeUser: (username: string) => void;
  setDeletePin: (currentPin: string, nextPin: string) => void;
  addOfficer: (name: string) => Promise<void>;
  renameOfficer: (id: string, name: string) => Promise<void>;
  setOfficerActive: (id: string, active: boolean) => Promise<void>;
  removeOfficer: (id: string) => Promise<void>;
  setPjFee: (name: string, feePerKg: number) => void;
  setPjFeeRate: (feePerKg: number) => void;
  setPjFeePaid: (name: string, amount: number) => Promise<void>;
  addLossReason: (label: string) => void;
  renameLossReason: (id: string, label: string) => void;
  removeLossReason: (id: string) => void;
  setPriceBreaks: (breaks: number[]) => void;
  setProductPrices: (productId: string, prices: number[]) => void;
  setBackupCadence: (cadence: BackupCadence) => void;
  setBackupHour: (hour: number) => void;
  setBackupDrive: (patch: { folder: string; folderId?: string }) => void;
  setBackupTargets: (targets: BackupTarget[]) => void;
  markLocalBackup: () => void;
  picName: string;
  setPicName: (picName: string) => void;
  resetDemo: () => void;
  importShop: (raw: string) => Promise<void>;
  restoreNeonBackup: (date: string) => Promise<void>;
  restorePreviousSave: () => Promise<void>;
  refreshNeonBackups: () => Promise<void>;
  backupJson: () => string;
  cloud: "unknown" | "ok" | "off";
  cloudError: string | null;
  saving: boolean;
  dbInfo: {
    source: string;
    neon: boolean;
    project?: string;
    host?: string;
    updated_at: string | null;
    photos: number;
    backups?: number;
    last_backup?: string | null;
  } | null;
  neonBackups: { date: string; saved_at: string; bytes: number; photo_count: number }[];
}

function persist(shop: ShopState) {
  shopRev += 1;
  const cleaned = stripDemo(shop);
  const { slim, photos } = detachPhotos(cleaned);
  saveLocalPhotos(photos);
  saveDemo(slim, STORAGE);
}

const syncedPhotos = new Set<string>();
let shopRev = 0;
let remoteWrite: Promise<boolean> = Promise.resolve(true);
let lastCloudError = "";

async function postJson(url: string, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    keepalive: true,
  });
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; source?: string; updated_at?: string };
  if (!res.ok || json.ok === false) {
    throw new Error(json.error || "Gagal menyimpan ke database (" + res.status + ").");
  }
  return json;
}

async function syncRemote(shop: ShopState): Promise<boolean> {
  const job = async () => {
    try {
      const { slim, photos } = detachPhotos(stripDemo(shop));
      const payload = JSON.parse(JSON.stringify(slim)) as ShopState;
      let result: { source?: string; project?: string; ok?: boolean } | null = null;
      try {
        result = await postJson("/api/shop-save", payload);
      } catch {
        result = await saveShopState({ data: payload });
      }
      if (!result || result.ok === false) throw new Error("Gagal menyimpan ke database.");
      if (result.source && result.source !== "neon") throw new Error("Gagal menyimpan ke database.");
      if (result.project && result.project !== "Kasir_Ikan_Sidiq") throw new Error("Gagal menyimpan ke database.");
      lastCloudError = "";
      const fresh = photos.filter((row) => !syncedPhotos.has(row.id));
      if (fresh.length) {
        void Promise.all(
          fresh.map(async (row) => {
            try {
              await postJson("/api/shop-photos", row);
              syncedPhotos.add(row.id);
            } catch {
              await saveShopPhotos({ data: [row] });
              syncedPhotos.add(row.id);
            }
          }),
        );
      }
      return true;
    } catch (error) {
      lastCloudError = error instanceof Error ? error.message : "Gagal menyimpan ke database.";
      console.error(error);
      return false;
    }
  };
  remoteWrite = remoteWrite.then(job, job);
  return remoteWrite;
}

function assertKasirSaved(info: { neon?: boolean; project?: string } | null, source?: string) {
  if (source && source !== "neon") throw new Error("Gagal menyimpan ke database.");
  if (info && (!info.neon || (info.project && info.project !== "Kasir_Ikan_Sidiq"))) {
    throw new Error("Gagal menyimpan ke database.");
  }
}

function withTimeout<T>(task: Promise<T>, ms: number, label: string) {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error(label)), ms);
    task.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(timer);
        reject(error);
      },
    );
  });
}

async function requireNeonSave(shop: ShopState) {
  const ok = await withTimeout(syncRemote(shop), 15000, "Database lambat. Coba lagi.");
  if (!ok) throw new Error(lastCloudError || "Gagal menyimpan ke database.");
  persist(shop);
}

function sessionFromShop(shop: ShopState, session: ShopUser | null): ShopUser | null {
  if (!session) return null;
  const accounts = accountsFromShop(shop);
  const match = accounts.find((a) => a.username.toLowerCase() === session.username.toLowerCase());
  if (!match) return null;
  return { username: match.username, displayName: match.displayName, role: match.role };
}

function actorName(session: ShopUser | null) {
  return session?.displayName || session?.username || "Sistem";
}

function withStockLog(
  shop: ShopState,
  session: ShopUser | null,
  entry: {
    kind: StockLogKind;
    product_id: string;
    pond_id: string;
    grams: number;
    note: string;
    pic_name?: string;
    photos?: string[];
    batch_id?: string;
    loss_id?: string;
    supplier_name?: string;
    cost_per_kg_rp?: number;
  },
) {
  return appendStockLog(shop, {
    actor: actorName(session),
    product_name: productOf(shop, entry.product_id)?.name || "Ikan",
    pond_name: pondOf(shop, entry.pond_id)?.name || "Kolam",
    ...entry,
  });
}

function readyShop(shop: ShopState): ShopState {
  return ensureOfficers(
    ensurePonds(
      ensureShopUsers({
        ...shop,
        losses: shop.losses || [],
        expenses: shop.expenses || [],
        customers: shop.customers || [],
        deposits: shop.deposits || [],
        stock_logs: shop.stock_logs || [],
        delete_pin: shop.delete_pin || DEFAULT_DELETE_PIN,
        loss_reasons: shop.loss_reasons?.length ? shop.loss_reasons : LOSS_REASONS.map((reason) => ({ ...reason })),
        price_breaks: shop.price_breaks?.length ? shop.price_breaks : [1, 5, 10],
        backup_cadence: shop.backup_cadence || "daily",
        backup_hour: Number.isInteger(shop.backup_hour) ? shop.backup_hour : 22,
        backup_folder: shop.backup_folder || "Kasir Ikan Sidiq Backup",
        backup_targets: shop.backup_targets?.length ? shop.backup_targets : ["drive", "phone"],
        trash: (shop.trash || []).filter((item) => item.expires_at >= todayWIB()),
      }),
    ),
  );
}

function keepViewRole(current: Role, account?: Role | null): Role {
  if (current === "cashier" && account && account !== "cashier") return "cashier";
  return account || current;
}
let liveSyncOn = false;
let hydrateStarted = false;
let pondSaveTimer = 0;
let pondSaveBusy = false;

async function pullRemoteShop(
  get: () => IkaninStore,
  set: (partial: Partial<IkaninStore>) => void,
) {
  if (get().saving || pondSaveBusy) return;
  const remote = await withTimeout(loadShopState(), 8000, "Database lambat.");
  if (!remote) return;
  const photos = loadLocalPhotoMap();
  const merged = readyShop(attachPhotos(pickRicherShop(remote, get().shop), photos));
  persist(merged);
  const bound = sessionFromShop(merged, get().session) || get().session;
  set({
    shop: merged,
    session: bound,
    role: keepViewRole(get().role, bound?.role),
    cloud: "ok",
    cloudError: null,
  });
}

function startLiveSync(get: () => IkaninStore, set: (partial: Partial<IkaninStore>) => void) {
  if (typeof window === "undefined" || liveSyncOn) return;
  liveSyncOn = true;
  const tick = () => {
    void pullRemoteShop(get, set).catch(() => undefined);
  };
  window.setInterval(tick, 7000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") tick();
  });
  window.addEventListener("focus", tick);
}

export const useIkanin = create<IkaninStore>((set, get) => ({
  hydrated: false,
  shop: emptyShop(),
  role: "admin",
  period: "today",
  cart: [],
  customer: "",
  customerPhone: "",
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
  session: null,
  picName: "",
  cloud: "unknown",
  cloudError: null,
  saving: false,
  dbInfo: null,
  neonBackups: [],
  hydrate: async () => {
    if (typeof window === "undefined") return;
    if (hydrateStarted) return;
    hydrateStarted = true;
    const session = loadSession();
    let boot = readyShop(emptyShop());
    try {
      const localCopies = loadAllStored();
      if (localCopies.length) boot = readyShop(mergeShopCopies(localCopies));
    } catch (error) {
      console.error(error);
    }
    const bound = sessionFromShop(boot, session) || session;
    set({
      session: bound,
      role: bound?.role ?? session?.role ?? "admin",
      shop: boot,
      saleDate: nowLocal(),
      saleKey: uid(),
      hydrated: true,
      cloud: "unknown",
      saving: true,
    });
    void (async () => {
      let remote: ShopState | null = null;
      let localPhotos: Record<string, string> = {};
      try {
        localPhotos = loadLocalPhotoMap();
        if (Object.keys(localPhotos).length) set({ shop: attachPhotos(get().shop, localPhotos) });
      } catch (error) {
        console.error(error);
      }
      try {
        remote = await withTimeout(loadShopState(), 8000, "Database lambat.");
        if (remote) remote = attachPhotos(remote, localPhotos);
        set({
          dbInfo: {
            source: "neon",
            neon: true,
            project: "Kasir_Ikan_Sidiq",
            updated_at: null,
            photos: 0,
          },
        });
      } catch (error) {
        console.error(error);
      }
      try {
        const ready = readyShop(attachPhotos(pickRicherShop(remote, get().shop), localPhotos));
        const nextSession = sessionFromShop(ready, get().session) || get().session;
        persist(ready);
        set({
          shop: ready,
          session: nextSession,
          role: keepViewRole(get().role, nextSession?.role),
          cloud: remote ? "ok" : "off",
          cloudError: remote ? null : "Belum terhubung ke database.",
          saving: false,
        });
      } catch (error) {
        console.error(error);
        set({ saving: false, cloud: "off", cloudError: "Gagal membuka data toko." });
      }
      startLiveSync(get, set);
      void loadShopPhotos()
        .then((rows) => {
          if (!rows?.length) return;
          const map = { ...loadLocalPhotoMap(), ...Object.fromEntries(rows.map((row) => [row.id, row.data])) };
          saveLocalPhotos(rows);
          set({ shop: attachPhotos(get().shop, map) });
        })
        .catch(() => undefined);
    })();
  },
  login: async (username, password) => {
    let accounts = accountsFromShop(get().shop) || loadAccounts();
    let user = verifyShopLogin(username, password, accounts);
    if (!user) {
      try {
        const remote = await loadShopState();
        if (remote?.users?.length) {
          saveAccounts(remote.users);
          accounts = remote.users;
          user = verifyShopLogin(username, password, accounts);
          set({ shop: ensureShopUsers(remote) });
        }
      } catch (error) {
        console.error(error);
      }
    }
    if (!user) return "Username atau kata sandi salah.";
    saveSession(user);
    set({ session: user, role: user.role, query: "", filter: "all", cart: [], customer: "", customerPhone: "", picName: "" });
    void pullRemoteShop(get, set).catch(() => undefined);
    startLiveSync(get, set);
    return null;
  },
  logout: () => {
    saveSession(null);
    set({
      session: null,
      role: "admin",
      cart: [],
      customer: "",
      customerPhone: "",
      modal: { kind: "none" },
      query: "",
      filter: "all",
      picName: "",
    });
  },
  setRole: (role) => {
    const session = get().session;
    if (!session || session.role === "cashier") return;
    if (role !== "cashier" && role !== session.role) return;
    set({ role, query: "", filter: "all" });
  },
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
  setCustomerPhone: (customerPhone) => set({ customerPhone }),
  setSaleDate: (saleDate) => set({ saleDate, saleKey: uid() }),
  setPayment: (payment) => set({ payment }),
  setPicName: (picName) => set({ picName }),
  openModal: (modal) => set({ modal }),
  closeModal: () => set({ modal: { kind: "none" } }),
  showToast: (toast) => {
    set({ toast });
    window.setTimeout(() => {
      if (get().toast === toast) set({ toast: null });
    }, 5200);
  },
  persistShop: async (shop, silent) => {
    const previous = get().shop;
    set({ saving: true, cloud: "unknown", cloudError: null });
    try {
      await requireNeonSave(shop);
      persist(shop);
      set({
        shop,
        saving: false,
        cloud: "ok",
        cloudError: null,
        dbInfo: {
          source: "neon",
          neon: true,
          project: "Kasir_Ikan_Sidiq",
          host: get().dbInfo?.host,
          updated_at: new Date().toISOString(),
          photos: get().dbInfo?.photos || 0,
          backups: get().dbInfo?.backups,
          last_backup: get().dbInfo?.last_backup,
        },
      });
      if (!silent) get().showToast("Tersimpan ke database.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Gagal menyimpan ke database.";
      persist(previous);
      set({ shop: previous, saving: false, cloud: "off", cloudError: message });
      get().showToast("Gagal menyimpan ke database.");
      throw new Error(message);
    }
  },
  saveProduct: async (payload) => {
    const stockGrams = payload.stock_grams;
    const pondId = payload.pond_id;
    const shopInput = {
      id: payload.id,
      name: payload.name,
      category: payload.category,
      price_per_kg_rp: payload.price_per_kg_rp,
      price_tiers: payload.price_tiers || [],
      low_stock_grams: payload.low_stock_grams,
      average_grams_each: payload.average_grams_each,
      photo: payload.photo,
    };
    let shop = upsertProduct(get().shop, shopInput);
    const productId = payload.id || shop.products.find((p) => p.name.toLowerCase() === payload.name.toLowerCase())?.id;
    if (productId && stockGrams != null) {
      const before = stockOf(get().shop, productId);
      shop = setSellableStock(shop, productId, stockGrams, pondId || "pond-1", todayWIB());
      const diff = stockGrams - before;
      if (diff) {
        shop = withStockLog(shop, get().session, {
          kind: "adjust",
          product_id: productId,
          pond_id: pondId || "pond-1",
          grams: diff,
          note: "Koreksi stok dari katalog.",
        });
      }
    }
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  toggleProduct: async (id) => {
    const current = get().shop.products.find((p) => p.id === id);
    if (!current) throw new Error("Ikan tidak ditemukan.");
    const shop = setProductActive(get().shop, id, !current.active);
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  receiveBatch: async (payload) => {
    let shop = addBatch(get().shop, payload, todayWIB());
    const added = shop.batches[shop.batches.length - 1];
    shop = withStockLog(shop, get().session, {
      kind: "in",
      product_id: payload.product_id,
      pond_id: payload.pond_id,
      grams: payload.initial_grams,
      note: "Stok masuk dari " + (payload.supplier_name || "supplier") + ".",
      pic_name: payload.pic_name || get().picName,
      photos: payload.photos || added?.photos || [],
      batch_id: added?.id,
      supplier_name: payload.supplier_name,
      cost_per_kg_rp: payload.cost_per_kg_rp,
    });
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  updateBatchRecord: async (batchId, payload) => {
    const before = get().shop.batches.find((b) => b.id === batchId);
    let shop = changeBatch(get().shop, batchId, payload, todayWIB());
    shop = withStockLog(shop, get().session, {
      kind: "edit",
      product_id: payload.product_id,
      pond_id: payload.pond_id,
      grams: payload.initial_grams - (before?.initial_grams || 0),
      note: "Ubah pembelian " + (payload.supplier_name || "supplier") + ".",
      pic_name: payload.pic_name || get().picName,
      photos: payload.photos || before?.photos || [],
      batch_id: batchId,
      supplier_name: payload.supplier_name,
      cost_per_kg_rp: payload.cost_per_kg_rp,
    });
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  deleteBatchRecord: async (batchId) => {
    const before = get().shop.batches.find((b) => b.id === batchId);
    let shop = removeBatchRecord(get().shop, batchId);
    if (before) {
      shop = withStockLog(shop, get().session, {
        kind: "delete",
        product_id: before.product_id,
        pond_id: before.pond_id || "pond-1",
        grams: -(before.remaining_grams || 0),
        note: "Hapus pembelian " + (before.supplier_name || "supplier") + ".",
        photos: before.photos || [],
        batch_id: before.id,
        supplier_name: before.supplier_name,
        cost_per_kg_rp: before.cost_per_kg_rp,
      });
    }
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  addPond: async (name) => {
    const shop = createPond(get().shop, name);
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  renamePond: async (pondId, name) => {
    const shop = renamePondRecord(get().shop, pondId, name);
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  movePond: async (pondId, dir) => {
    const shop = movePondRecord(get().shop, pondId, dir);
    persist(shop);
    set({ shop });
    pondSaveBusy = true;
    if (pondSaveTimer) window.clearTimeout(pondSaveTimer);
    pondSaveTimer = window.setTimeout(() => {
      pondSaveTimer = 0;
      void get()
        .persistShop(get().shop, true)
        .catch(() => undefined)
        .finally(() => {
          pondSaveBusy = false;
        });
    }, 400);
  },
  removePond: async (pondId) => {
    const shop = removePondRecord(get().shop, pondId);
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  setPondStock: async (pondId, items) => {
    let shop = get().shop;
    const asOf = todayWIB();
    const pic = get().picName.trim();
    if (!pic) throw new Error("Pilih penanggung jawab dulu.");
    for (const item of items) {
      const before = stockOf(shop, item.product_id, asOf, pondId);
      shop = setPondProductStock(shop, item.product_id, pondId, item.grams, asOf);
      const diff = item.grams - before;
      if (diff) {
        shop = withStockLog(shop, get().session, {
          kind: "adjust",
          product_id: item.product_id,
          pond_id: pondId,
          grams: diff,
          note: "Edit stok kolam.",
          pic_name: pic,
        });
      }
    }
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  saveLoss: async (payload) => {
    const actor = actorName(get().session);
    const body = {
      product_id: payload.product_id,
      pond_id: payload.pond_id,
      grams: payload.grams,
      reason: payload.reason,
      note: payload.note,
      occurred_on: payload.occurred_on,
      photos: payload.photos,
      actor,
    };
    const shop = payload.id
      ? changeLoss(get().shop, payload.id, body, todayWIB())
      : recordLoss(get().shop, body, todayWIB());
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  removeLoss: async (lossId) => {
    const shop = removeLossRecord(get().shop, lossId, actorName(get().session));
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  saveExpense: async (payload) => {
    const title = payload.title.trim();
    const pic = payload.pic_name.trim();
    const amount = Math.round(Number(payload.amount_rp) || 0);
    if (!title) throw new Error("Nama belanja wajib diisi.");
    if (!pic) throw new Error("Pilih penanggung jawab yang belanja.");
    if (amount <= 0) throw new Error("Nominal pengeluaran wajib diisi.");
    const current = get().shop.expenses || [];
    const now = new Date().toISOString();
    const previous = payload.id ? current.find((item) => item.id === payload.id) : undefined;
    if (payload.id && !previous) throw new Error("Pengeluaran tidak ditemukan.");
    const row = {
      id: previous?.id || uid(),
      occurred_on: payload.occurred_on || todayWIB(),
      created_at: previous?.created_at || now,
      title,
      amount_rp: amount,
      pic_name: pic,
      note: payload.note.trim(),
      actor: actorName(get().session),
    };
    const expenses = previous ? current.map((item) => (item.id === row.id ? row : item)) : [row, ...current];
    await get().persistShop({ ...get().shop, expenses });
  },
  removeExpense: async (id) => {
    const expenses = (get().shop.expenses || []).filter((item) => item.id !== id);
    if (expenses.length === (get().shop.expenses || []).length) throw new Error("Pengeluaran tidak ditemukan.");
    await get().persistShop({ ...get().shop, expenses });
  },
  saveCustomer: async (payload) => {
    const name = payload.name.trim();
    const phone = whatsAppPhone(payload.phone);
    const note = payload.note.trim();
    if (!name) throw new Error("Nama pelanggan wajib diisi.");
    const current = get().shop.customers || [];
    const now = new Date().toISOString();
    const byId = payload.id ? current.find((item) => item.id === payload.id) : undefined;
    if (payload.id && !byId) throw new Error("Pelanggan tidak ditemukan.");
    const previous =
      byId ||
      current.find((item) => item.phone === phone) ||
      current.find((item) => item.name.trim().toLowerCase() === name.toLowerCase());
    const row = {
      id: previous?.id || uid(),
      name,
      phone,
      note: payload.id ? note : note || previous?.note || "",
      created_at: previous?.created_at || now,
      updated_at: now,
    };
    const customers = [
      row,
      ...current.filter(
        (item) => item.id !== row.id && item.phone !== phone && item.name.trim().toLowerCase() !== name.toLowerCase(),
      ),
    ];
    await get().persistShop({ ...get().shop, customers });
  },
  removeCustomer: async (id) => {
    const customers = (get().shop.customers || []).filter((item) => item.id !== id);
    if (customers.length === (get().shop.customers || []).length) throw new Error("Pelanggan tidak ditemukan.");
    await get().persistShop({ ...get().shop, customers });
  },
  saveDeposit: async (payload) => {
    if (get().role !== "staff") throw new Error("Setoran diisi oleh staf.");
    const amount = Math.round(Number(payload.amount_rp) || 0);
    const pic = payload.pic_name.trim();
    if (!payload.from || !payload.to) throw new Error("Pilih dulu tanggal pendapatannya.");
    if (amount <= 0) throw new Error("Jumlah setor wajib diisi.");
    if (!pic) throw new Error("Pilih penanggung jawab yang setor.");
    const current = get().shop.deposits || [];
    const previous = payload.id ? current.find((item) => item.id === payload.id) : undefined;
    if (payload.id && !previous) throw new Error("Setoran tidak ditemukan.");
    if (previous?.confirmed_at) throw new Error("Setoran sudah dikonfirmasi. Tidak bisa diubah.");
    const row = {
      id: previous?.id || uid(),
      from: payload.from,
      to: payload.to,
      amount_rp: amount,
      pic_name: pic,
      note: payload.note.trim(),
      actor: actorName(get().session),
      created_at: previous?.created_at || new Date().toISOString(),
    };
    const deposits = previous ? current.map((item) => (item.id === row.id ? row : item)) : [row, ...current];
    await get().persistShop({ ...get().shop, deposits });
  },
  confirmDeposit: async (id, confirmed) => {
    if (get().session?.role !== "admin") throw new Error("Hanya admin yang bisa konfirmasi.");
    const current = get().shop.deposits || [];
    const previous = current.find((item) => item.id === id);
    if (!previous) throw new Error("Setoran tidak ditemukan.");
    const deposits = current.map((item) =>
      item.id === id
        ? {
            ...item,
            confirmed_at: confirmed ? new Date().toISOString() : undefined,
            confirmed_by: confirmed ? actorName(get().session) : undefined,
          }
        : item,
    );
    await get().persistShop({ ...get().shop, deposits });
  },
  removeDeposit: async (id) => {
    const current = get().shop.deposits || [];
    const previous = current.find((item) => item.id === id);
    if (!previous) throw new Error("Setoran tidak ditemukan.");
    const admin = get().session?.role === "admin";
    if (!admin && (get().role !== "staff" || previous.confirmed_at)) throw new Error("Setoran ini tidak bisa dihapus.");
    const deposits = current.filter((item) => item.id !== id);
    await get().persistShop({ ...get().shop, deposits });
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
      customerPhone: "",
      saleDate: nowLocal(),
      saleKey: uid(),
      payment: "cash",
    }),
  completeSale: async (payload) => {
    const pic = (payload.pic_name || get().picName).trim();
    if (!pic) throw new Error("Pilih penanggung jawab dulu.");
    if (!payload.customer_label.trim()) throw new Error("Nama pelanggan wajib diisi.");
    const phone = whatsAppPhone(payload.customer_phone || "");
    const name = payload.customer_label.trim();
    const current = get().shop.customers || [];
    const now = new Date().toISOString();
    const previous =
      current.find((item) => item.phone === phone) ||
      current.find((item) => item.name.trim().toLowerCase() === name.toLowerCase());
    const row = {
      id: previous?.id || uid(),
      name,
      phone,
      note: previous?.note || "",
      created_at: previous?.created_at || now,
      updated_at: now,
    };
    const customers = [
      row,
      ...current.filter(
        (item) => item.id !== row.id && item.phone !== phone && item.name.trim().toLowerCase() !== name.toLowerCase(),
      ),
    ];
    const { state, sale } = checkoutSale(
      { ...get().shop, customers },
      { ...payload, customer_label: name, customer_phone: phone, pic_name: pic },
      todayWIB(),
    );
    await get().persistShop(state);
    set({
      cart: [],
      customer: "",
      customerPhone: "",
      saleDate: nowLocal(),
      saleKey: uid(),
      payment: "cash",
      modal: { kind: "receipt", saleId: sale.id },
    });
    return sale.id;
  },
  updateSaleRecord: async (id, patch) => {
    if (!patch.customer_label.trim()) throw new Error("Nama pelanggan wajib diisi.");
    const shop = updateSale(get().shop, id, patch, todayWIB());
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  deleteSaleRecord: async (id) => {
    const shop = deleteSale(get().shop, id);
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  settleDebt: async (id, cleared) => {
    const actor = actorName(get().session);
    const shop = settleSaleDebt(get().shop, id, cleared, actor);
    await get().persistShop(shop);
  },
  deleteStockLogRecord: async (id) => {
    const shop = deleteStockLog(get().shop, id);
    await get().persistShop(shop);
    set({ modal: { kind: "none" } });
  },
  restoreTrashItem: async (id) => {
    const shop = restoreTrash(get().shop, id, todayWIB());
    await get().persistShop(shop);
  },
  dropTrashItem: async (id) => {
    const shop = dropTrash(get().shop, id);
    await get().persistShop(shop);
  },
  addUser: async (payload) => {
    const current = accountsFromShop(get().shop);
    const users = addAccount(current, payload);
    saveAccounts(users);
    const shop = { ...get().shop, users };
    await get().persistShop(shop);
  },
  removeUser: async (username) => {
    const currentName = get().session?.username.trim().toLowerCase();
    if (currentName && currentName === username.trim().toLowerCase()) {
      throw new Error("Tidak bisa menghapus akun yang sedang dipakai.");
    }
    const users = removeAccount(accountsFromShop(get().shop), username);
    saveAccounts(users);
    const shop = { ...get().shop, users };
    await get().persistShop(shop);
  },
  setDeletePin: async (currentPin, nextPin) => {
    const shop = get().shop;
    if (currentPin.trim() !== shopPin(shop)) throw new Error("PIN lama salah.");
    const pin = nextPin.trim();
    if (!/^\d{4,8}$/.test(pin)) throw new Error("PIN baru 4–8 digit angka.");
    const next = { ...shop, delete_pin: pin };
    await get().persistShop(next);
  },
  addOfficer: async (name) => {
    const label = name.trim();
    if (label.length < 2) throw new Error("Nama penanggung jawab terlalu pendek.");
    const shop = get().shop;
    const officers = (shop.officers?.length ? shop.officers : []).map((item) => ({ ...item }));
    const existing = officers.find((item) => item.name.toLowerCase() === label.toLowerCase());
    if (existing?.active) throw new Error("Nama penanggung jawab sudah ada.");
    if (existing) existing.active = true;
    else officers.push({ id: "off-" + uid().slice(0, 6), name: label, active: true });
    const next = { ...shop, officers };
    await get().persistShop(next);
    const names = (get().shop.officers || []).filter((item) => item.active).map((item) => item.name.toLowerCase());
    if (!names.includes(label.toLowerCase())) {
      throw new Error("Nama belum masuk daftar. Coba simpan lagi.");
    }
  },
  renameOfficer: async (id, name) => {
    const label = name.trim();
    if (label.length < 2) throw new Error("Nama penanggung jawab terlalu pendek.");
    const shop = get().shop;
    const current = (shop.officers || []).find((item) => item.id === id);
    const officers = (shop.officers || []).map((item) => (item.id === id ? { ...item, name: label } : item));
    const fees = { ...(shop.pj_fee_per_kg || {}) };
    const paid = { ...(shop.pj_fee_paid || {}) };
    if (current?.name && current.name !== label) {
      const from = current.name.toLowerCase();
      const to = label.toLowerCase();
      if (fees[current.name] != null && fees[label] == null) fees[label] = fees[current.name];
      delete fees[current.name];
      if (paid[from] && !paid[to]) paid[to] = paid[from];
      if (from !== to) delete paid[from];
    }
    const next = { ...shop, officers, pj_fee_per_kg: fees, pj_fee_paid: paid };
    await get().persistShop(next);
    set({ picName: get().picName === current?.name ? label : get().picName });
  },
  setOfficerActive: async (id, active) => {
    const shop = get().shop;
    const target = (shop.officers || []).find((item) => item.id === id);
    if (!target) throw new Error("Penanggung jawab tidak ditemukan.");
    const officers = (shop.officers || []).map((item) => (item.id === id ? { ...item, active } : item));
    if (!officers.some((item) => item.active)) throw new Error("Minimal satu penanggung jawab aktif.");
    const next = { ...shop, officers };
    await get().persistShop(next);
    set({ picName: !active && get().picName === target.name ? "" : get().picName });
  },
  removeOfficer: async (id) => {
    const shop = get().shop;
    const target = (shop.officers || []).find((item) => item.id === id);
    const officers = (shop.officers || []).map((item) => (item.id === id ? { ...item, active: false } : item));
    if (!officers.some((item) => item.active)) throw new Error("Minimal satu penanggung jawab aktif.");
    const next = { ...shop, officers };
    await get().persistShop(next);
    set({ picName: get().picName === target?.name ? "" : get().picName });
  },
  setPjFee: async (name, feePerKg) => {
    const label = name.trim();
    if (!label) throw new Error("Nama PJ tidak valid.");
    if (!Number.isFinite(feePerKg) || feePerKg < 0) throw new Error("Fee per kg tidak valid.");
    const shop = get().shop;
    const officers = (shop.officers || []).map((item) =>
      item.name === label ? { ...item, fee_per_kg_rp: feePerKg } : item,
    );
    const next = {
      ...shop,
      officers,
      pj_fee_rate_rp: feePerKg,
      pj_fee_per_kg: { ...(shop.pj_fee_per_kg || {}), [label]: feePerKg },
    };
    await get().persistShop(next);
  },
  setPjFeeRate: async (feePerKg) => {
    if (!Number.isFinite(feePerKg) || feePerKg < 0) throw new Error("Fee per kg tidak valid.");
    const next = { ...get().shop, pj_fee_rate_rp: feePerKg };
    await get().persistShop(next);
  },
  setPjFeePaid: async (name, amount) => {
    const label = name.trim().toLowerCase();
    if (!label) throw new Error("Nama PJ tidak valid.");
    if (!Number.isFinite(amount) || amount < 0) throw new Error("Nominal sudah dibayar tidak valid.");
    const shop = get().shop;
    const next = {
      ...shop,
      pj_fee_paid: {
        ...(shop.pj_fee_paid || {}),
        [label]: { amount: Math.round(amount), at: new Date().toISOString() },
      },
    };
    await get().persistShop(next);
  },
  addLossReason: async (label) => {
    const name = label.trim();
    if (name.length < 2) throw new Error("Nama kategori terlalu pendek.");
    const shop = get().shop;
    const reasons = (shop.loss_reasons?.length ? shop.loss_reasons : LOSS_REASONS).map((item) => ({ ...item }));
    if (reasons.some((item) => item.active && item.label.toLowerCase() === name.toLowerCase())) {
      throw new Error("Kategori sudah ada.");
    }
    reasons.push({ id: "rsn-" + uid().slice(0, 6), label: name, active: true });
    const next = { ...shop, loss_reasons: reasons };
    await get().persistShop(next);
  },
  renameLossReason: async (id, label) => {
    const name = label.trim();
    if (name.length < 2) throw new Error("Nama kategori terlalu pendek.");
    const shop = get().shop;
    const reasons = (shop.loss_reasons || LOSS_REASONS).map((item) => (item.id === id ? { ...item, label: name } : item));
    const next = { ...shop, loss_reasons: reasons };
    await get().persistShop(next);
  },
  removeLossReason: async (id) => {
    const shop = get().shop;
    const reasons = (shop.loss_reasons || LOSS_REASONS).map((item) => (item.id === id ? { ...item, active: false } : item));
    if (!reasons.some((item) => item.active)) throw new Error("Minimal satu kategori harus ada.");
    const next = { ...shop, loss_reasons: reasons };
    await get().persistShop(next);
  },
  setPriceBreaks: async (breaks) => {
    const nextBreaks = [...new Set(breaks.map((n) => Number(n)).filter((n) => n > 0))].sort((a, b) => a - b);
    if (nextBreaks.length < 2) throw new Error("Minimal dua rentang berat.");
    const shop = get().shop;
    const products = shop.products.map((product) => {
      const prices = productTiers(product, shop).map((item) => item.price_per_kg_rp);
      return {
        ...product,
        price_per_kg_rp: prices[0] || product.price_per_kg_rp,
        price_tiers: nextBreaks.slice(1).map((min_kg, i) => ({
          min_kg,
          price_per_kg_rp: prices[i + 1] || prices[0] || product.price_per_kg_rp,
        })),
      };
    });
    const next = { ...shop, price_breaks: nextBreaks, products };
    await get().persistShop(next);
  },
  setProductPrices: async (productId, prices) => {
    const shop = get().shop;
    const breaks = shopPriceBreaks(shop);
    const product = shop.products.find((item) => item.id === productId);
    if (!product) throw new Error("Ikan tidak ditemukan.");
    const values = prices.map((n) => Math.round(Number(n) || 0));
    if (values.some((n) => n <= 0)) throw new Error("Harga harus lebih dari nol.");
    const products = shop.products.map((item) =>
      item.id === productId
        ? {
            ...item,
            price_per_kg_rp: values[0],
            price_tiers: breaks.slice(1).map((min_kg, i) => ({
              min_kg,
              price_per_kg_rp: values[i + 1] || values[0],
            })),
          }
        : item,
    );
    const next = { ...shop, products };
    await get().persistShop(next);
  },
  setBackupCadence: async (cadence) => {
    const hour = get().shop.backup_hour ?? 22;
    const next = { ...get().shop, backup_cadence: cadence, backup_hour: hour };
    await get().persistShop(next);
    get().showToast(backupToast(cadence, hour));
  },
  setBackupHour: async (hour) => {
    const h = Math.min(23, Math.max(0, Math.round(hour)));
    const cadence = get().shop.backup_cadence || "daily";
    const next = { ...get().shop, backup_cadence: cadence, backup_hour: h };
    await get().persistShop(next);
    get().showToast(backupToast(cadence, h));
  },
  setBackupDrive: async (patch) => {
    const folder = patch.folder.trim() || "Kasir Ikan Sidiq Backup";
    const next = {
      ...get().shop,
      backup_folder: folder,
      backup_folder_id: patch.folderId || get().shop.backup_folder_id,
    };
    await get().persistShop(next);
  },
  setBackupTargets: async (targets) => {
    const nextTargets: BackupTarget[] = targets.includes("drive") || targets.includes("phone") ? targets : ["phone"];
    const next = { ...get().shop, backup_targets: nextTargets };
    await get().persistShop(next);
    get().showToast(
      nextTargets.includes("drive") && nextTargets.includes("phone")
        ? "Backup ke Google Drive dan HP."
        : nextTargets.includes("phone")
          ? "Backup ke HP saja."
          : "Backup ke Google Drive saja.",
    );
  },
  markLocalBackup: async () => {
    const next = { ...get().shop, backup_local_last: todayWIB() };
    await get().persistShop(next);
  },
  resetDemo: async () => {
    try {
      const current = get().shop;
      const shop: ShopState = {
        ...current,
        sales: [],
        batches: [],
        stock_logs: [],
        losses: [],
      };
      await get().persistShop(shop);
      set({
        cart: [],
        customer: "",
        customerPhone: "",
        saleDate: nowLocal(),
        saleKey: uid(),
        modal: { kind: "none" },
        query: "",
        filter: "all",
        historyDate: "",
        period: "today",
      });
      } catch (error) {
      set({
        toast: error instanceof Error ? error.message : "Reset gagal. Coba lagi.",
        cloud: "off",
        cloudError: error instanceof Error ? error.message : "Gagal menyimpan ke database.",
      });
    }
  },
  importShop: async (raw) => {
    const parsed = JSON.parse(raw) as ShopState;
    if (!Array.isArray(parsed.products) || !Array.isArray(parsed.sales) || !Array.isArray(parsed.batches)) {
      throw new Error("File cadangan tidak valid. Pilih file JSON dari unduhan HP.");
    }
    const ready = ensureOfficers(
      ensurePonds(
        ensureShopUsers({
          ...parsed,
          losses: parsed.losses || [],
          expenses: parsed.expenses || [],
          customers: parsed.customers || [],
          deposits: parsed.deposits || [],
          stock_logs: parsed.stock_logs || [],
          trash: parsed.trash || [],
        }),
      ),
    );
    await get().persistShop(ready);
    set({ cart: [], modal: { kind: "none" } });
  },
  refreshNeonBackups: async () => {
    const backups = await listShopBackups();
    set({ neonBackups: backups });
  },
  restoreNeonBackup: async (date) => {
    const shop = await restoreShopBackup({ data: date });
    await get().persistShop(shop);
    set({ cart: [], modal: { kind: "none" } });
  },
  restorePreviousSave: async () => {
    const shop = await restorePreviousRevision();
    await get().persistShop(shop);
    set({ cart: [], modal: { kind: "none" } });
    get().showToast("Simpanan sebelumnya dipulihkan.");
  },
  backupJson: () => JSON.stringify(get().shop, null, 2),
}));
