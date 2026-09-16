import {
  ChartNoAxesCombined,
  Fish,
  LayoutDashboard,
  Layers3,
  ReceiptText,
  ShoppingBasket,
} from "lucide-react";
import type { PageKey } from "@/lib/ikanin/types";

export function NavIcon({ name }: { name: PageKey | string }) {
  switch (name) {
    case "dashboard":
    case "layout-dashboard":
      return <LayoutDashboard />;
    case "catalog":
    case "fish":
      return <Fish />;
    case "stock":
    case "layers-3":
      return <Layers3 />;
    case "reports":
    case "chart-no-axes-combined":
      return <ChartNoAxesCombined />;
    case "sales":
    case "shopping-basket":
      return <ShoppingBasket />;
    case "history":
    case "receipt-text":
      return <ReceiptText />;
    default:
      return <LayoutDashboard />;
  }
}
