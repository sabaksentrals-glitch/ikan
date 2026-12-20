import type { ShopState } from "./types";

export const SHOP_ID = "sidiq";
export const KASIR_NEON_PROJECT = "Kasir_Ikan_Sidiq";
export const KASIR_NEON_HOST = "ep-jolly-cloud-azkswc5f";

export function asShop(value: unknown): ShopState | null {
  if (!value || typeof value !== "object") return null;
  const shop = value as ShopState;
  if (!Array.isArray(shop.products) || !Array.isArray(shop.batches) || !Array.isArray(shop.sales)) {
    return null;
  }
  return shop;
}
