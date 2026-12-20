// @ts-nocheck
import * as React from "react";
import { cn } from "../lib/utils.js";
function Brand({ className, compact = false }) {
  return (
    <div className={cn("brand", compact && "compact", className)}>
      <div className="brand-card">
        <img src="/logo-header.png" alt="Perikanan Sabak Sentral" />
      </div>
      {compact ? null : (
        <div className="brand-app">{"Penjualan Ikan Sidiq"}</div>
      )}
    </div>
  );
}
export { Brand };
