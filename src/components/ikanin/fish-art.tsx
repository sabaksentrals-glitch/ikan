import { Fish } from "lucide-react";
import type { Product } from "@/lib/ikanin/types";
import { isPhotoDataUrl } from "@/lib/ikanin/format";
import { cn } from "@/lib/utils";

export const FISH_PHOTOS: Record<string, string> = {
  Nila: "/fish/nila.webp",
  Bawal: "/fish/bawal.webp",
  Lele: "/fish/lele.webp",
  Gurame: "/fish/gurame.webp",
  Patin: "/fish/patin.webp",
};

export function catalogPhoto(product?: Product | null): string | null {
  if (!product) return null;
  if (product.photo && isPhotoDataUrl(product.photo)) return product.photo;
  return FISH_PHOTOS[product.name] || null;
}

export function FishVisual({
  product,
  className,
}: {
  product?: Product | null;
  className?: string;
}) {
  const src = catalogPhoto(product);
  if (src) {
    return <img className={cn("fish-photo", className)} alt={product?.name || "Ikan"} src={src} loading="lazy" decoding="async" />;
  }
  if (Number.isInteger(product?.illustration) && (product?.illustration ?? -1) >= 0 && (product?.illustration ?? 9) < 5) {
    return (
      <span
        className={cn("fish-art", className)}
        role="img"
        aria-label={"Ilustrasi " + (product?.name ?? "ikan")}
        style={{ backgroundPosition: `${(product?.illustration ?? 0) * 25}% center` }}
      />
    );
  }
  return <Fish aria-hidden="true" />;
}

export function FishThumb({ product }: { product?: Product | null }) {
  return (
    <div className="fish-thumb">
      <FishVisual product={product} />
    </div>
  );
}

export function ProductImage({ product, stockGrams = 0 }: { product: Product; stockGrams?: number }) {
  const photo = catalogPhoto(product);
  const label = product.active === false ? "Nonaktif" : stockGrams > 0 ? "Tersedia" : "Habis";
  return (
    <div className="product-image">
      <FishVisual product={product} />
      <span className={"pill " + (label === "Tersedia" ? "good" : "")}>{label}</span>
      {photo ? null : <span className="image-caption">Ilustrasi produk</span>}
    </div>
  );
}
