import type { Pond, ShopState } from "./types";

export function pondOf(state: ShopState, id?: string | null) {
  return state.ponds?.find((p) => p.id === id);
}

export function activePonds(state: ShopState) {
  return (state.ponds || []).filter((p) => p.active);
}

export function ensurePonds(shop: ShopState): ShopState {
  const ponds = shop.ponds?.length ? shop.ponds : [];
  const fallback = ponds[0]?.id || "pond-1";
  return {
    ...shop,
    ponds,
    batches: shop.batches.map((batch) => ({
      ...batch,
      pond_id: batch.pond_id || fallback,
    })),
  };
}
