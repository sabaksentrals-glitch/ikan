// @ts-nocheck
import { dateShift, todayWIB } from "../neonapp/shared/shop.js";

function wibNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type) => parts.find((part) => part.type === type)?.value || "00";
  return { day: `${get("year")}-${get("month")}-${get("day")}`, hour: Number(get("hour")) };
}

function pdfEscape(value) {
  return String(value ?? "").replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");
}

function summaryPdf(lines) {
  const commands = ["BT", "/F1 12 Tf", "50 800 Td"];
  lines.forEach((line, index) => {
    if (index) commands.push("0 -18 Td");
    commands.push(`(${pdfEscape(line)}) Tj`);
  });
  commands.push("ET");
  const stream = commands.join("\n");
  const objects = [
    "1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj",
    "2 0 obj<< /Type /Pages /Count 1 /Kids [3 0 R] >>endobj",
    "3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources<< /Font<< /F1 5 0 R >> >> >>endobj",
    `4 0 obj<< /Length ${stream.length} >>stream\n${stream}\nendstream endobj`,
    "5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj",
  ];
  let body = "%PDF-1.4\n";
  const offsets = [0];
  for (const object of objects) {
    offsets.push(body.length);
    body += object + "\n";
  }
  const xref = body.length;
  body += `xref\n0 ${offsets.length}\n`;
  body += "0000000000 65535 f \n";
  for (const offset of offsets.slice(1)) body += String(offset).padStart(10, "0") + " 00000 n \n";
  body += `trailer<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(body);
}

function xml(value) {
  return String(value ?? "")
    .replaceAll("&", String.fromCharCode(38, 97, 109, 112, 59))
    .replaceAll("<", String.fromCharCode(38, 108, 116, 59))
    .replaceAll(">", String.fromCharCode(38, 103, 116, 59))
    .replaceAll('"', String.fromCharCode(38, 113, 117, 111, 116, 59));
}

function sheet(name, rows) {
  const body = rows
    .map((row) => "<Row>" + row.map((cell) => `<Cell><Data ss:Type="String">${xml(cell)}</Data></Cell>`).join("") + "</Row>")
    .join("");
  return `<Worksheet ss:Name="${xml(name)}"><Table>${body}</Table></Worksheet>`;
}

function workbook(sheets) {
  return Buffer.from(
    `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
${sheets.join("\n")}
</Workbook>`,
  );
}

function grams(value) {
  return (Number(value || 0) / 1000).toFixed(3);
}

export function buildBackupFiles(shop, day = todayWIB()) {
  const sales = shop.sales || [];
  const paid = sales.reduce((sum, sale) => sum + (Number(sale.paid_rp) || 0), 0);
  const omzet = sales.reduce((sum, sale) => sum + (Number(sale.total_rp) || 0), 0);
  const weight = sales.reduce(
    (sum, sale) => sum + (sale.items || []).reduce((inner, item) => inner + (Number(item.grams) || 0), 0),
    0,
  );
  const stock = (shop.batches || []).reduce((sum, batch) => sum + (Number(batch.remaining_grams) || 0), 0);
  const lossGrams = (shop.losses || []).reduce((sum, loss) => sum + (Number(loss.grams) || 0), 0);
  const when = new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
  const lines = [
    "Backup Kasir Ikan Sidiq",
    "Perikanan Sabak Sentral",
    "Tanggal WIB: " + day,
    "Jam backup: " + when,
    "Cadence: " + (shop.backup_cadence || "daily"),
    "Struk penjualan: " + sales.length,
    "Omzet tercatat: Rp " + omzet,
    "Dibayar: Rp " + paid,
    "Berat terjual (kg): " + grams(weight),
    "Batch stok: " + (shop.batches || []).length,
    "Sisa stok (kg): " + grams(stock),
    "Riwayat stok: " + (shop.stock_logs || []).length,
    "Masalah/susut: " + (shop.losses || []).length + " kejadian, " + lossGrams + " g",
    "Produk katalog: " + (shop.products || []).length,
    "Password, PIN, dan foto tidak disertakan.",
  ];
  const saleRows = [["No", "Tanggal", "Pelanggan", "Total", "Bayar", "PJ", "Kasir", "Keterangan"]];
  for (const sale of sales) {
    saleRows.push([
      sale.receipt_no,
      sale.occurred_at,
      sale.customer_label,
      sale.total_rp,
      sale.payment_method,
      sale.pic_name,
      sale.cashier_name,
      sale.scale_note,
    ]);
  }
  const stockRows = [["Kode", "Ikan", "Kolam", "Masuk", "Sisa", "Supplier"]];
  for (const batch of shop.batches || []) {
    const fish = (shop.products || []).find((row) => row.id === batch.product_id)?.name || "";
    const pond = (shop.ponds || []).find((row) => row.id === batch.pond_id)?.name || "";
    stockRows.push([batch.batch_code, fish, pond, batch.initial_grams, batch.remaining_grams, batch.supplier_name]);
  }
  const logRows = [["Waktu", "Jenis", "Ikan", "Kolam", "Gram", "PJ", "Catatan"]];
  for (const log of shop.stock_logs || []) {
    logRows.push([log.at, log.kind, log.product_name, log.pond_name, log.grams, log.pic_name, log.note]);
  }
  const lossRows = [["Tanggal", "Ikan", "Kolam", "Gram", "Alasan", "Catatan", "PJ"]];
  for (const loss of shop.losses || []) {
    const fish = (shop.products || []).find((row) => row.id === loss.product_id)?.name || "";
    const pond = (shop.ponds || []).find((row) => row.id === loss.pond_id)?.name || "";
    lossRows.push([loss.occurred_on, fish, pond, loss.grams, loss.reason, loss.note, loss.actor]);
  }
  const catalogRows = [["Nama", "Harga/kg", "Aktif"]];
  for (const product of shop.products || []) catalogRows.push([product.name, product.price_per_kg_rp, product.active ? "ya" : "tidak"]);
  return {
    pdf: summaryPdf(lines),
    xls: workbook([
      sheet("Penjualan", saleRows),
      sheet("Stok", stockRows),
      sheet("Riwayat", logRows),
      sheet("Masalah", lossRows),
      sheet("Katalog", catalogRows),
    ]),
  };
}

export async function maybeDailyBackup(client) {
  const { rows } = await client.query("SELECT payload, revision FROM ikan_state WHERE id=1");
  if (!rows[0]) return { skipped: true };
  const shop = typeof rows[0].payload === "string" ? JSON.parse(rows[0].payload) : rows[0].payload;
  const hourSetting = Number(shop.backup_hour ?? 20);
  const now = wibNow();
  const target = now.hour >= hourSetting ? now.day : dateShift(now.day, -1);
  const existing = await client.query("SELECT id FROM ikan_backups WHERE backup_date=$1::date AND kind='pdf' LIMIT 1", [target]);
  if (existing.rows[0]) return { skipped: true, reason: "sudah ada" };
  await client.query("BEGIN");
  try {
    const locked = await client.query("SELECT pg_try_advisory_xact_lock(864202) AS ok");
    if (!locked.rows[0]?.ok) {
      await client.query("ROLLBACK");
      return { skipped: true, reason: "backup lain sedang berjalan" };
    }
    const files = buildBackupFiles(shop, target);
    const stamp = target.replaceAll("-", "");
    const safe = { ...shop };
    delete safe.delete_pin;
    delete safe.delete_pin_hash;
    delete safe.users;
    const json = Buffer.from(JSON.stringify(safe));
    await client.query("INSERT INTO ikan_backups(backup_date, kind, filename, body) VALUES($1::date,'pdf',$2,$3)", [
      target,
      `backup-kasir-${stamp}.pdf`,
      files.pdf,
    ]);
    await client.query("INSERT INTO ikan_backups(backup_date, kind, filename, body) VALUES($1::date,'xls',$2,$3)", [
      target,
      `backup-kasir-${stamp}.xls`,
      files.xls,
    ]);
    await client.query("INSERT INTO ikan_backups(backup_date, kind, filename, body) VALUES($1::date,'json',$2,$3)", [
      target,
      `backup-kasir-${stamp}.json`,
      json,
    ]);
    await client.query(
      `INSERT INTO shop_backups (shop_id, backup_date, payload, photo_count)
       SELECT 'sidiq', $1::date, $2, 0
       WHERE NOT EXISTS (
         SELECT 1 FROM shop_backups WHERE shop_id='sidiq' AND backup_date=$1::date
       )`,
      [target, JSON.stringify(safe)],
    );
    shop.backup_last_run = new Date().toISOString();
    shop.sync_status = {
      ...(shop.sync_status || {}),
      backup_at: shop.backup_last_run,
      backup_note:
        "Backup harian " +
        target +
        " tersimpan. Unduh di Pengaturan. Folder Drive: " +
        (shop.backup_folder || "belum dipilih") +
        ".",
    };
    await client.query("UPDATE ikan_state SET payload=$1::jsonb, revision=revision+1 WHERE id=1", [JSON.stringify(shop)]);
    await client.query("COMMIT");
    return { ok: true, day: target };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  }
}
