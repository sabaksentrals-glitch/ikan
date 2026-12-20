// @ts-nocheck
import * as React from "react";
import { isPhotoDataUrl, stockOf, useIkanin } from "../lib/store.js";
import { Fish } from "lucide-react";
import { cn } from "../lib/utils.js";
var FISH_PHOTOS = {
  Nila: "/fish/nila.webp",
  Bawal: "/fish/bawal.webp",
  Lele: "/fish/lele.webp",
  Gurame: "/fish/gurame.webp",
  Patin: "/fish/patin.webp",
};
// Crop only the supplied fish artwork in the approved catalog design.
// Controls, names, prices and stock remain live React elements.
const FISH_ART_CROPS = {
  Bawal: "326 299 350 150",
  Gurame: "765 298 368 150",
  Lele: "1210 300 372 149",
  Nila: "330 618 457 144",
  Patin: "866 620 476 143",
};
function catalogPhoto(product) {
  if (!product) return null;
  if (product.photo && isPhotoDataUrl(product.photo)) return product.photo;
  return FISH_PHOTOS[product.name] || null;
}
function FishVisual({ product, className }) {
  const crop = FISH_ART_CROPS[product?.name];
  if (crop && !(product.photo && isPhotoDataUrl(product.photo))) {
    return <svg className={cn("fish-reference", className)} viewBox={crop} preserveAspectRatio="xMidYMid slice" role="img" aria-label={product.name}>
      <image href="/assets/catalog-reference-art.webp" width="1672" height="941" />
    </svg>;
  }
  const src = catalogPhoto(product);
  if (src)
    return (
      <img
        className={cn("fish-photo", className)}
        alt={product?.name || "Ikan"}
        src={src}
        loading="lazy"
        decoding="async"
      />
    );
  if (
    Number.isInteger(product?.illustration) &&
    (product?.illustration ?? -1) >= 0 &&
    (product?.illustration ?? 9) < 5
  )
    return (
      <span
        className={cn("fish-art", className)}
        role="img"
        aria-label={"Ilustrasi " + (product?.name ?? "ikan")}
        style={{
          backgroundPosition: `${(product?.illustration ?? 0) * 25}% center`,
        }}
      />
    );
  return <Fish aria-hidden="true" />;
}
function FishThumb({ product }) {
  return (
    <div className="fish-thumb">
      <FishVisual product={product} />
    </div>
  );
}
function ProductImage({ product }) {
  const shop = useIkanin((s) => s.shop);
  const grams = product?.id && shop ? stockOf(shop, product.id) : 0;
  const label = product?.active === false ? "Nonaktif" : grams > 0 ? "Tersedia" : "Habis";
  const photo = catalogPhoto(product);
  return (
    <div className="product-image">
      <FishVisual product={product} />
      <span className={"pill " + (label === "Tersedia" ? "good" : "")}>{label}</span>
      {photo ? null : (
        <span className="image-caption">{"Ilustrasi produk"}</span>
      )}
    </div>
  );
}
export { FishVisual, ProductImage, FishThumb };
