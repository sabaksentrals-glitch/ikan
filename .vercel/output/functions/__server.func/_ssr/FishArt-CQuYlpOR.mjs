import "../_runtime.mjs";
import { G as require_react, W as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { L as stockOf, V as useIkanin, y as isPhotoDataUrl } from "./ReferenceArt-MnEen3_m.mjs";
import { t as cn } from "./utils-DyT6slSX.mjs";
import { z as Fish } from "../_libs/lucide-react.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var FISH_PHOTOS = {
	Nila: "/fish/nila.webp",
	Bawal: "/fish/bawal.webp",
	Lele: "/fish/lele.webp",
	Gurame: "/fish/gurame.webp",
	Patin: "/fish/patin.webp"
};
var FISH_ART_CROPS = {
	Bawal: "326 299 350 150",
	Gurame: "765 298 368 150",
	Lele: "1210 300 372 149",
	Nila: "330 618 457 144",
	Patin: "866 620 476 143"
};
function catalogPhoto(product) {
	if (!product) return null;
	if (product.photo && isPhotoDataUrl(product.photo)) return product.photo;
	return FISH_PHOTOS[product.name] || null;
}
function FishVisual({ product, className }) {
	const crop = FISH_ART_CROPS[product?.name];
	if (crop && !(product.photo && isPhotoDataUrl(product.photo))) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: cn("fish-reference", className),
		viewBox: crop,
		preserveAspectRatio: "xMidYMid slice",
		role: "img",
		"aria-label": product.name,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("image", {
			href: "/assets/catalog-reference-art.webp",
			width: "1672",
			height: "941"
		})
	});
	const src = catalogPhoto(product);
	if (src) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		className: cn("fish-photo", className),
		alt: product?.name || "Ikan",
		src,
		loading: "lazy",
		decoding: "async"
	});
	if (Number.isInteger(product?.illustration) && (product?.illustration ?? -1) >= 0 && (product?.illustration ?? 9) < 5) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("fish-art", className),
		role: "img",
		"aria-label": "Ilustrasi " + (product?.name ?? "ikan"),
		style: { backgroundPosition: `${(product?.illustration ?? 0) * 25}% center` }
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, { "aria-hidden": "true" });
}
function FishThumb({ product }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fish-thumb",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishVisual, { product })
	});
}
function ProductImage({ product }) {
	const shop = useIkanin((s) => s.shop);
	const grams = product?.id && shop ? stockOf(shop, product.id) : 0;
	const label = product?.active === false ? "Nonaktif" : grams > 0 ? "Tersedia" : "Habis";
	const photo = catalogPhoto(product);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "product-image",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishVisual, { product }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pill " + (label === "Tersedia" ? "good" : ""),
				children: label
			}),
			photo ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "image-caption",
				children: "Ilustrasi produk"
			})
		]
	});
}
//#endregion
export { FishVisual as n, ProductImage as r, FishThumb as t };
