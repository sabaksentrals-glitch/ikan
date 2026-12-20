import type { Officer, ShopState } from "./types";

export const SEED_OFFICERS: Officer[] = [
  { id: "off-dores", name: "Dores", active: true },
  { id: "off-bowo", name: "Bowo", active: true },
];

export function listedOfficers(shop?: ShopState | null) {
  const list = shop?.officers?.length ? shop.officers : SEED_OFFICERS;
  return list;
}

export function activeOfficers(shop?: ShopState | null) {
  return listedOfficers(shop).filter((item) => item.active);
}

export function pjFeeRate(shop: ShopState | null | undefined) {
  const rate = shop?.pj_fee_rate_rp;
  if (typeof rate === "number" && Number.isFinite(rate) && rate >= 0) return rate;
  const mapped = Object.values(shop?.pj_fee_per_kg || {}).find((n) => typeof n === "number" && n > 0);
  return mapped || 0;
}

export function pjFeePerKg(shop: ShopState | null | undefined, _name?: string) {
  return pjFeeRate(shop);
}

export function pjFeeTotal(grams: number, perKg: number) {
  return Math.round((grams / 1000) * Math.max(0, perKg));
}

export function feeMarkKey(from: string, to: string, name: string) {
  return from + "|" + to + "|" + name.trim().toLowerCase();
}

export function ensureOfficers(shop: ShopState): ShopState {
  return {
    ...shop,
    officers: shop.officers?.length ? shop.officers : SEED_OFFICERS.map((item) => ({ ...item })),
    pj_fee_per_kg: shop.pj_fee_per_kg || {},
    pj_fee_rate_rp: shop.pj_fee_rate_rp || 0,
  };
}
