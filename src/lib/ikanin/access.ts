import type { AccountRecord, Role, ShopState } from "./types";

export interface ShopUser {
  username: string;
  displayName: string;
  role: Role;
}

export const DEFAULT_DELETE_PIN = "271220";
export const DELETE_SALE_PIN = DEFAULT_DELETE_PIN;

export function shopPin(shop?: { delete_pin?: string } | null) {
  return shop?.delete_pin || DEFAULT_DELETE_PIN;
}

export function needsDeletePin(role?: string | null) {
  return role !== "admin";
}
const SESSION_KEY = "ikanin.session.v1";
const USERS_KEY = "ikanin.users.v2";

export const SEED_ACCOUNTS: AccountRecord[] = [
  { username: "Admin", password: "ALfikri27", displayName: "Admin", role: "admin", created_at: "2026-09-16T00:00:00+07:00" },
  { username: "Kasir", password: "ALfikri27", displayName: "Kasir", role: "cashier", created_at: "2026-09-16T00:00:00+07:00" },
];

function keyOf(username: string) {
  return username.trim().toLowerCase();
}

export function loadAccounts(): AccountRecord[] {
  if (typeof window === "undefined") return SEED_ACCOUNTS.map((a) => ({ ...a }));
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AccountRecord[];
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch {
    /* keep seed */
  }
  return SEED_ACCOUNTS.map((a) => ({ ...a }));
}

export function saveAccounts(users: AccountRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function accountsFromShop(shop?: ShopState | null): AccountRecord[] {
  if (shop?.users?.length) return shop.users;
  return loadAccounts();
}

export function ensureShopUsers(shop: ShopState): ShopState {
  const users = shop.users?.length ? shop.users : loadAccounts();
  saveAccounts(users);
  return { ...shop, users };
}

export function verifyShopLogin(username: string, password: string, accounts = loadAccounts()): ShopUser | null {
  const name = keyOf(username);
  const account = accounts.find((a) => keyOf(a.username) === name && a.password === password);
  if (!account) return null;
  return { username: account.username, displayName: account.displayName, role: account.role };
}

export function addAccount(
  accounts: AccountRecord[],
  payload: { username: string; password: string; displayName: string; role: Role },
): AccountRecord[] {
  const username = payload.username.trim();
  const displayName = payload.displayName.trim() || username;
  const password = payload.password;
  if (!/^[A-Za-z0-9._-]{3,24}$/.test(username)) {
    throw new Error("Username 3–24 karakter, huruf/angka saja.");
  }
  if (password.length < 6) throw new Error("Kata sandi minimal 6 karakter.");
  if (accounts.some((a) => keyOf(a.username) === keyOf(username))) {
    throw new Error("Username sudah dipakai.");
  }
  return [
    ...accounts,
    {
      username,
      password,
      displayName,
      role: payload.role,
      created_at: new Date().toISOString(),
    },
  ];
}

export function removeAccount(accounts: AccountRecord[], username: string): AccountRecord[] {
  const next = accounts.filter((a) => keyOf(a.username) !== keyOf(username));
  if (next.length === accounts.length) throw new Error("Pengguna tidak ditemukan.");
  if (!next.some((a) => a.role === "admin")) throw new Error("Minimal satu admin harus tetap ada.");
  return next;
}

export function loadSession(): ShopUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ShopUser;
    if (!parsed?.username || (parsed.role !== "admin" && parsed.role !== "cashier" && parsed.role !== "staff")) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveSession(user: ShopUser | null) {
  if (typeof window === "undefined") return;
  if (!user) window.localStorage.removeItem(SESSION_KEY);
  else window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}
