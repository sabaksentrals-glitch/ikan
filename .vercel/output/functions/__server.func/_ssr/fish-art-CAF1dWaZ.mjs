import { z as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as isPhotoDataUrl } from "./store-CpqDlSxZ.mjs";
import { M as Fish } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/fish-art-CAF1dWaZ.js
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var FISH_PHOTOS = {
	Nila: "/fish/nila.jpg",
	Bawal: "/fish/bawal.jpg",
	Lele: "/fish/lele.jpg",
	Gurame: "/fish/gurame.jpg",
	Patin: "/fish/patin.jpg"
};
function catalogPhoto(product) {
	if (!product) return null;
	if (product.photo && isPhotoDataUrl(product.photo)) return product.photo;
	return FISH_PHOTOS[product.name] || null;
}
function FishVisual({ product, className }) {
	const src = catalogPhoto(product);
	if (src) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		className: cn("fish-photo", className),
		alt: product?.name || "Ikan",
		src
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
	const photo = catalogPhoto(product);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "product-image",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishVisual, { product }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pill " + (product.active ? "good" : ""),
				children: product.active ? "Tersedia" : "Nonaktif"
			}),
			photo ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "image-caption",
				children: "Ilustrasi produk"
			})
		]
	});
}
//#endregion
export { cn as i, FishVisual as n, ProductImage as r, FishThumb as t };
