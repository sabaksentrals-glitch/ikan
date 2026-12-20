import { dateShift, hourWIB, todayWIB } from "./format";
import type { BackupCadence, BackupTarget, ShopState } from "./types";

export function shopBackupTargets(shop: ShopState): BackupTarget[] {
  return shop.backup_targets?.length ? shop.backup_targets : ["drive", "phone"];
}

export function localBackupDue(shop: ShopState): boolean {
  if (!shopBackupTargets(shop).includes("phone")) return false;
  const last = shop.backup_local_last || "";
  const today = todayWIB();
  const hour = shop.backup_hour ?? 22;
  const nowH = hourWIB();
  const cadence: BackupCadence = shop.backup_cadence || "daily";
  if (last >= today) return false;
  if (cadence === "weekly" && last && last >= dateShift(today, -6)) return false;
  if (cadence === "monthly" && last && last.slice(0, 7) === today.slice(0, 7)) return false;
  if (!last) return nowH >= hour;
  if (last >= dateShift(today, -1) && nowH < hour) return false;
  return true;
}
