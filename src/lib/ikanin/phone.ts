export function whatsAppPhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "62" + digits.slice(1);
  else if (digits.startsWith("8")) digits = "62" + digits;
  if (!/^62\d{8,13}$/.test(digits)) {
    throw new Error("Nomor WhatsApp tidak valid. Contoh: 081234567890.");
  }
  return digits;
}

export function phoneText(stored: string) {
  const digits = stored.replace(/\D/g, "");
  if (digits.startsWith("62")) return "0" + digits.slice(2);
  return digits;
}
