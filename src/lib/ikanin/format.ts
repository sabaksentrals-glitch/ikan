const DAYS_ID = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
const MONTHS_SHORT_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const WEEKDAYS_SHORT_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function parseDay(d: string): Date {
  return new Date(d.slice(0, 10) + "T12:00:00Z");
}

export function todayWIB(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function hourWIB(): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  return Number(parts.find((p) => p.type === "hour")?.value ?? "0");
}

export function nowLocal(): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value.padStart(2, "0") ?? "00";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

export function dateShift(str: string, n: number): string {
  const d = new Date(str + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string): number {
  const a = Date.parse(from.slice(0, 10) + "T12:00:00Z");
  const b = Date.parse(to.slice(0, 10) + "T12:00:00Z");
  return Math.max(1, Math.round((b - a) / 86400000) + 1);
}

export function dateText(
  d: string,
  options: { weekday?: "long" | "short"; day?: "numeric"; month?: "short" | "long"; year?: "numeric" } = {
    day: "numeric",
    month: "short",
    year: "numeric",
  },
): string {
  const dt = parseDay(d);
  const day = dt.getUTCDate();
  const month = dt.getUTCMonth();
  const year = dt.getUTCFullYear();
  const weekday = dt.getUTCDay();
  if (options.weekday === "long") return `${DAYS_ID[weekday]}, ${day} ${MONTHS_ID[month]} ${year}`;
  if (options.weekday === "short" && !options.day) return WEEKDAYS_SHORT_ID[weekday];
  const monthName = options.month === "long" ? MONTHS_ID[month] : MONTHS_SHORT_ID[month];
  if (options.year) return `${day} ${monthName} ${year}`;
  return `${day} ${monthName}`;
}

export function fmtTime(d: string): string {
  return d.slice(11, 16).replace(":", ".");
}

export function rp(n: number): string {
  return "Rp\u00a0" + formatRpInput(Math.round(n || 0));
}

export function rpShort(n: number): string {
  const v = Math.round(n || 0);
  if (v >= 1_000_000) return "Rp\u00a0" + num(v / 1_000_000) + "\u00a0jt";
  if (v >= 1_000) return "Rp\u00a0" + num(v / 1_000, 0) + "\u00a0rb";
  return rp(v);
}

export function formatRpInput(n: number | string): string {
  const digits = String(n ?? "").replace(/\D/g, "").replace(/^0+(?=\d)/, "");
  if (!digits) return "";
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function parseRp(n: number | string): number {
  return Number(String(n ?? "").replace(/\D/g, "")) || 0;
}

export function num(n: number, digits = 1): string {
  const val = Number(n || 0);
  const fixed = digits === 0 ? String(Math.round(val)) : String(Number(val.toFixed(digits)));
  const [intPart, frac] = fixed.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  if (!frac) return grouped;
  return grouped + "," + frac;
}

export function kg(g: number): string {
  return num(g / 1000, 3) + " kg";
}

export function lineTotal(grams: number, price: number): number {
  return Math.floor((grams * price + 500) / 1000);
}

export function uid(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return "id-" + Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export function paymentLabel(method: string): string {
  if (method === "cash") return "Tunai";
  if (method === "qris") return "QRIS";
  if (method === "hutang") return "Hutang";
  return "Transfer";
}

export function isOpenDebt(sale: { payment_method: string; debt_cleared_at?: string }) {
  return sale.payment_method === "hutang" && !sale.debt_cleared_at;
}

export function salePayStatus(sale: { payment_method: string; debt_cleared_at?: string }) {
  if (sale.payment_method !== "hutang") return "Lunas";
  return sale.debt_cleared_at ? "Hutang lunas" : "Hutang";
}

export function isPhotoDataUrl(photo: string): boolean {
  return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(photo);
}
