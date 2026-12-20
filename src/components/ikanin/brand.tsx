import { cn } from "@/lib/utils";

export function Brand({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("brand", compact && "compact", className)}>
      <div className="brand-card">
        <img src="/logo-mark-192.png" alt="Perikanan Sabak Sentral" width={52} height={52} />
        {compact ? (
          <div className="brand-app-mobile">
            <span>Penjualan Ikan</span>
            <span>Sidiq</span>
          </div>
        ) : (
          <div className="brand-org">
            <span>Perikanan</span>
            <span>Sabak Sentral</span>
          </div>
        )}
      </div>
      {compact ? null : <div className="brand-app">Penjualan Ikan Sidiq</div>}
    </div>
  );
}
