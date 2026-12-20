// @ts-nocheck
import { create } from "zustand";
import { nowLocal, uid, todayWIB } from "../shared/shop.js";
import { emptyShop } from "../shared/transactions.js";
export * from "../shared/shop.js";
export const accountsFromShop = (shop) => shop.users || [];
let hydration;

export const useIkanin = create((set, get) => {
  const retryKeys = new Map();
  const request = async (url, payload) => {
    const timeout = payload === undefined ? 45000 : 120000;
    let response;
    try {
      response = await fetch(url, {
        credentials: "same-origin",
        method: payload === undefined ? "GET" : "POST",
        headers: {
          "Content-Type": "application/json",
          "x-ikan-request": "1",
          "x-csrf-token": get().csrf,
        },
        signal: AbortSignal.timeout(timeout),
        ...(payload === undefined ? {} : { body: JSON.stringify(payload) }),
      });
    } catch {
      throw new Error(
        "Simpan belum terkirim. Data tidak diubah. Coba lagi; permintaan yang sama tidak digandakan.",
      );
    }
    if (response.status === 304) return { unchanged: true };
    const data = await response
      .json()
      .catch(() => ({ error: "Server belum dapat diakses. Coba kembali." }));
    if (!response.ok) {
      if (response.status === 401 && get().session)
        set({ session: null, cart: [], shop: emptyShop(), csrf: "" });
      if (response.status === 409) {
        await get().refresh(true);
        set({ modal: { kind: "none" } });
      }
      const error = new Error(data.message || data.error || "Permintaan gagal.");
      error.code = data.error || "";
      throw error;
    }
    return data;
  };
  const accept = (data) =>
    set({
      ...data,
      needsSetup: false,
      cloud: "ok",
      hydrated: true,
      shopReady: Boolean(data.shop),
      ...(data.session ? { role: data.session.role } : {}),
    });
  const CONFIRM_TEXT = {
    "delete-sale": "Hapus transaksi ini? Stok dikembalikan.",
    "reset-sales": "Kosongkan semua penjualan?",
    "batch-delete": "Hapus batch stok ini?",
    "loss-delete": "Hapus catatan susut ini?",
    "pond-off": "Nonaktifkan kolam ini?",
    "pond-merge": "Gabungkan kolam yang namanya sama?",
    "trash-drop": "Hapus permanen dari tempat sampah?",
    "purge-hidden": "Hapus permanen data tersembunyi ini?",
    "restore-backup": "Pulihkan cadangan ini? Data saat ini diganti.",
    "remove-user": "Hapus pengguna ini?",
    "set-pin": "Ganti PIN hapus?",
    "set-kasir": "",
  };
  const mutation = async (action, payload = {}) => {
    if (Object.prototype.hasOwnProperty.call(CONFIRM_TEXT, action) && payload.confirm !== true) {
      const text =
        action === "set-kasir"
          ? payload.open === false
            ? "Matikan kasir? Penjualan dan fungsi staf ikut terkunci."
            : "Hidupkan kasir? Penjualan dan fungsi staf aktif lagi."
          : CONFIRM_TEXT[action];
      if (typeof window !== "undefined" && !window.confirm(text)) return;
      payload = { ...payload, confirm: true };
    }
    if (get().pending) throw new Error("Masih menyimpan. Tunggu sebentar.");
    set({ pending: true });
    const fingerprint = action + JSON.stringify(payload);
    const commandKey = retryKeys.get(fingerprint) || uid();
    retryKeys.set(fingerprint, commandKey);
    try {
      const result = await request("/api/actions/" + action, {
        payload,
        commandKey,
        expectedRevision: get().revision,
        saleRevision: get().shop.sales.find((s) => s.id === payload.id)
          ?.revision,
      });
      set({ shop: result.shop, revision: result.revision, cloud: "ok" });
      retryKeys.delete(fingerprint);
      return result;
    } catch (error) {
      get().showToast(error.message);
      throw error;
    } finally {
      set({ pending: false });
    }
  };
  const saveForm = async (action, payload) => {
    const result = await mutation(action, payload);
    if (result) get().closeModal();
    return result;
  };
  return {
    shop: emptyShop(),
    session: null,
    csrf: "",
    hydrated: false,
    needsSetup: false,
    bootError: "",
    cloud: "unknown",
    shopReady: false,
    revision: 0,
    pending: false,
    role: "admin",
    period: "today",
    periodFrom: "",
    periodTo: "",
    cart: [],
    customer: "",
    customerPhone: "",
    picName: "",
    scaleNote: "",
    saleDate: nowLocal(),
    payment: "cash",
    saleKey: uid(),
    modal: { kind: "none" },
    checkoutSavedUntil: 0,
    checkoutSavedId: "",
    historyDate: "",
    query: "",
    filter: "all",
    toast: null,
    chartProduct: "",
    chartDays: 7,
    chartMetric: "kg",
    chartFrom: "",
    chartTo: "",
    hydrate: async () => {
      if (hydration) return hydration;
      hydration = (async () => {
        try {
          const data = await request("/api/session");
          set({
            ...data,
            role: data.session?.role || "admin",
            hydrated: true,
            bootError: "",
            cloud: data.session ? "ok" : "unknown",
          });
          if (data.session) await get().refresh(true);
        } catch (error) {
          set({ hydrated: true, bootError: error.message });
          hydration = null;
        }
      })();
      return hydration;
    },
    refresh: async (force = false) => {
      if (!get().session || (get().pending && !force)) return;
      try {
        const data = await request("/api/shop?since=" + encodeURIComponent(String(get().revision ?? "")));
        if (data.unchanged) return;
        if (data.revision >= get().revision) set({ ...data, cloud: "ok", shopReady: true });
      } catch {
        set({ cloud: "off" });
      }
    },
    login: async (username, password) => {
      try {
        accept(await request("/api/login", { username, password }));
        return null;
      } catch (e) {
        return e.message;
      }
    },
    setup: async (values) => {
      try {
        accept(await request("/api/setup", values));
        return null;
      } catch (e) {
        return e.message;
      }
    },
    logout: async () => {
      try {
        await request("/api/logout", {});
      } catch (e) {
        get().showToast(e.message);
        return;
      }
      set({
        session: null,
        csrf: "",
        shop: emptyShop(),
        cart: [],
        customer: "",
        modal: { kind: "none" },
        role: "admin",
      });
      hydration = null;
    },
    setRole: (role) => {
      if (get().session?.role === "admin")
        set({ role, query: "", filter: "all" });
    },
    setPeriod: (period) => set({ period }),
    setPeriodRange: (from, to) =>
      set({
        period: "range",
        periodFrom: from > to ? to : from,
        periodTo: from > to ? from : to,
      }),
    setChartProduct: (chartProduct) => set({ chartProduct }),
    setChartDays: (chartDays) => set({ chartDays }),
    setChartMetric: (chartMetric) => set({ chartMetric }),
    setChartRange: (from, to) =>
      set({
        chartDays: "range",
        chartFrom: from > to ? to : from,
        chartTo: from > to ? from : to,
      }),
    setQuery: (query) => set({ query }),
    setFilter: (filter) => set({ filter }),
    setHistoryDate: (historyDate) => set({ historyDate }),
    setCustomer: (customer) => set({ customer }),
    setCustomerPhone: (customerPhone) => set({ customerPhone }),
    setPicName: (picName) => set({ picName }),
    setScaleNote: (scaleNote) => set({ scaleNote }),
    setSaleDate: (saleDate) => set({ saleDate, saleKey: uid() }),
    setPayment: (payment) => set({ payment }),
    openModal: (modal) => set({ modal }),
    closeModal: () => {
      if (!get().pending) set({ modal: { kind: "none" } });
    },
    showToast: (toast) => {
      set({ toast });
      setTimeout(() => {
        if (get().toast === toast) set({ toast: null });
      }, 5000);
    },
    saveProduct: (payload) => saveForm("product", payload),
    receiveBatch: (payload) => saveForm("batch", payload),
    addPond: (name) => saveForm("pond", { name }),
    toggleProduct: async (id) => {
      try {
        await saveForm("toggle-product", { id });
        return true;
      } catch {
        return false;
      }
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
    completeSale: async (payload) => {
      const { saleId } = await mutation("checkout", payload);
      set({
        cart: [],
        customer: "",
        saleDate: nowLocal(),
        saleKey: uid(),
        payment: "cash",
        checkoutSavedUntil: Date.now() + 6000,
        checkoutSavedId: saleId || "",
        modal: { kind: "receipt", saleId, fresh: true },
      });
      return saleId;
    },
    updateSaleRecord: (id, patch) => saveForm("edit-sale", { id, patch }),
    deleteSaleRecord: async (id, pin) => {
      try {
        const result = await saveForm("delete-sale", { id, pin });
        if (result) get().showToast("Transaksi dihapus. Stok dikembalikan.");
      } catch {}
    },
    settleDebt: (id, cleared) => mutation("settle-debt", { id, cleared }),
    saveLoss: (payload) => saveForm("loss", payload),
    editLoss: (id, payload) => saveForm("loss-edit", { id, ...payload }),
    deleteLossRecord: (id, pin) => saveForm("loss-delete", { id, pin }),
    saveReason: (payload) => mutation("loss-reason", payload),
    saveOfficer: (payload) => mutation("officer", payload),
    saveCustomer: (payload) => mutation("customer", payload),
    saveExpense: (payload) => mutation("expense", payload),
    saveDeposit: (payload) => mutation("deposit", payload),
    saveCashDeposit: (payload) => mutation("cash-deposit", payload),
    mergePonds: () => mutation("pond-merge", {}),
    editBatch: (payload) => saveForm("batch-edit", payload),
    deleteBatchRecord: (id, pin) => saveForm("batch-delete", { id, pin }),
    renamePond: (id, name) => mutation("pond-rename", { id, name }),
    disablePond: (id) => mutation("pond-off", { id }),
    movePond: (id, dir) => mutation("pond-move", { id, dir }),
    setPondStock: (payload) => mutation("pond-stock", payload),
    transferPond: (payload) => mutation("pond-transfer", payload),
    restoreTrashItem: (id) => mutation("trash-restore", { id }),
    dropTrashItem: (id, pin) => mutation("trash-drop", { id, pin }),
    unhideRecord: (list, id) => mutation("unhide", { list, id }),
    purgeHidden: (list, id, pin) => mutation("purge-hidden", { list, id, pin }),
    setDeletePin: (pin) => mutation("set-pin", { pin }),
    setPrices: (payload) => mutation("set-prices", payload),
    setKasir: (open) => mutation("set-kasir", { open: open !== false }),
    setHeader: (image) => mutation("set-header", { image: image || "" }),
    setQuickNav: (keys) => mutation("set-quick", { keys }),
    markFeePaid: (key, amount) => mutation("fee-paid", { key, amount }),
    restoreBackup: (id) => mutation("restore-backup", { id, confirm: true }),
    addUser: async (payload) => {
      await mutation("add-user", payload);
      get().showToast("Pengguna baru disimpan.");
    },
    removeUser: (username) => mutation("remove-user", { username }),
    resetDemo: async () => {
      try {
        const result = await saveForm("reset-sales", { confirm: true });
        if (!result) return;
        get().clearCart();
        get().showToast("Penjualan dikosongkan. Stok dikembalikan.");
      } catch {}
    },
    backupJson: async () => {
      const backup = JSON.parse(JSON.stringify(get().shop));
      const entries = [...backup.products, ...backup.batches, ...backup.sales];
      const refs = new Set(
        entries
          .flatMap((e) => [e.photo, ...(e.photos || [])])
          .filter((p) => p?.startsWith("/api/photos/")),
      );
      const converted = new Map();
      for (const ref of refs) {
        const res = await fetch(ref, { credentials: "same-origin" });
        if (!res.ok)
          throw new Error("Foto backup belum dapat diunduh. Coba kembali.");
        const blob = await res.blob();
        const value = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () =>
            reject(new Error("Gagal membaca foto backup."));
          reader.readAsDataURL(blob);
        });
        converted.set(ref, value);
      }
      for (const e of entries) {
        if (e.photo) e.photo = converted.get(e.photo) || e.photo;
        if (e.photos) e.photos = e.photos.map((p) => converted.get(p) || p);
      }
      return JSON.stringify(
        { ...backup, backup_at: new Date().toISOString() },
        null,
        2,
      );
    },
  };
});
