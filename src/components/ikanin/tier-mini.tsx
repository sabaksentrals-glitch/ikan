import { productTiers } from "@/lib/ikanin/engine";
import { num, rp } from "@/lib/ikanin/format";
import type { Product, ShopState } from "@/lib/ikanin/types";

export function TierMiniTable({
  product,
  shop,
}: {
  product: Pick<Product, "price_per_kg_rp" | "price_tiers">;
  shop: ShopState;
}) {
  const list = productTiers(product, shop);
  return (
    <table className="tier-mini">
      <tbody>
        {list.map((tier, i) => {
          const next = list[i + 1];
          const label = next
            ? `${num(tier.min_kg, tier.min_kg % 1 ? 1 : 0)}–${num(next.min_kg, next.min_kg % 1 ? 1 : 0)} kg`
            : `${num(tier.min_kg, tier.min_kg % 1 ? 1 : 0)} kg+`;
          return (
            <tr key={label + i}>
              <td>{label}</td>
              <td>{rp(tier.price_per_kg_rp)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
