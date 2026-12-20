// @ts-nocheck
import * as React from "react";
import { useIkanin, kg, rp, todayWIB, wibDay, productOf, pondOf, groupedPonds, payStatus } from "../lib/store.js";
import { PageHeading } from "../components/Heading.jsx";
import { DRAWER_NAV, QUICK_NAV } from "../lib/navigation.js";

function shrinkImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gambar tidak bisa dibaca."));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 720 / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => reject(new Error("Gambar tidak bisa dibaca."));
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function useSave(run) {
  const [error, setError] = React.useState("");
  async function submit(event, payload) {
    event?.preventDefault?.();
    setError("");
    try {
      await run(payload);
    } catch (err) {
      setError(err?.message || "Gagal menyimpan.");
    }
  }
  return { error, submit };
}

export function TransitionBanner() {
  const shop = useIkanin((s) => s.shop);
  const role = useIkanin((s) => s.session)?.role;
  if (role === "cashier" || shop?.sync_status?.active === false) return null;
  return (
    <div className="info-callout" style={{ marginBottom: 16 }}>
      Data dari aplikasi lama masuk sendiri tiap 5 menit. Catat penjualan hanya di aplikasi ini.
    </div>
  );
}

export function PondPanel() {
  const shop = useIkanin((s) => s.shop);
  const renamePond = useIkanin((s) => s.renamePond);
  const disablePond = useIkanin((s) => s.disablePond);
  const movePond = useIkanin((s) => s.movePond);
  const transferPond = useIkanin((s) => s.transferPond);
  const setPondStock = useIkanin((s) => s.setPondStock);
  const groups = groupedPonds(shop);
  const products = (shop.products || []).filter((row) => row.active);
  const mergePonds = useIkanin((s) => s.mergePonds);
  const duplicated = groups.some((group) => group.ids.length > 1);
  const [move, setMove] = React.useState({ product_id: products[0]?.id || "", from_pond_id: groups[0]?.canonicalId || "", to_pond_id: groups[1]?.canonicalId || groups[0]?.canonicalId || "", kg: "" });
  return (
    <section className="panel">
      <div className="table-wrap">
        <table>
          <thead><tr><th>Kolam</th><th>Sisa</th><th>Urutan</th><th>Aksi</th></tr></thead>
          <tbody>
            {groups.map((group) => {
              const grams = (shop.batches || []).filter((b) => group.ids.includes(b.pond_id || "pond-1") && b.remaining_grams > 0).reduce((n, b) => n + b.remaining_grams, 0);
              return (
                <tr key={group.canonicalId}>
                  <td><strong>{group.name}</strong>{group.ids.length > 1 ? " · " + group.ids.length + " data" : ""}</td>
                  <td>{kg(grams)}</td>
                  <td>
                    <button className="button small-btn" type="button" onClick={() => movePond(group.canonicalId, -1)}>Naik</button>{" "}
                    <button className="button small-btn" type="button" onClick={() => movePond(group.canonicalId, 1)}>Turun</button>
                  </td>
                  <td>
                    <button className="button small-btn" type="button" onClick={() => {
                      const next = window.prompt("Nama kolam", group.name);
                      if (next && next.trim() && next.trim() !== group.name) renamePond(group.canonicalId, next.trim());
                    }}>Ganti nama</button>{" "}
                    <button className="button small-btn danger" type="button" onClick={() => {
                      if (window.confirm("Nonaktifkan " + group.name + "? Batch tidak dihapus dan stok tidak dikosongkan.")) disablePond(group.canonicalId);
                    }}>Nonaktif</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <form className="user-form" style={{ padding: 16 }} onSubmit={(e) => {
        e.preventDefault();
        const grams = Math.round(Number(move.kg) * 1000);
        transferPond({ ...move, grams });
      }}>
        <h2>Pindah stok antar kolam</h2>
        <div className="field-grid">
          <div className="field"><label>Ikan</label>
            <select value={move.product_id} onChange={(e) => setMove({ ...move, product_id: e.target.value })}>
              {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div className="field"><label>Berat (kg)</label>
            <input type="number" min="0.001" step="0.001" value={move.kg} onChange={(e) => setMove({ ...move, kg: e.target.value })} required />
          </div>
        </div>
        <div className="field-grid">
          <div className="field"><label>Dari</label>
            <select value={move.from_pond_id} onChange={(e) => setMove({ ...move, from_pond_id: e.target.value })}>
              {groups.map((p) => <option key={p.canonicalId} value={p.canonicalId}>{p.name}</option>)}
            </select>
          </div>
          <div className="field"><label>Ke</label>
            <select value={move.to_pond_id} onChange={(e) => setMove({ ...move, to_pond_id: e.target.value })}>
              {groups.map((p) => <option key={p.canonicalId} value={p.canonicalId}>{p.name}</option>)}
            </select>
          </div>
        </div>
        <button className="button primary" type="submit">Pindahkan</button>
      </form>
      <form className="user-form" style={{ padding: 16 }} onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setPondStock({ product_id: data.get("product_id"), pond_id: data.get("pond_id"), grams: Math.round(Number(data.get("kg")) * 1000) });
      }}>
        <h2>Atur stok kolam</h2>
        <div className="field-grid">
          <div className="field"><label>Ikan</label><select name="product_id">{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div className="field"><label>Kolam</label><select name="pond_id">{groups.map((p) => <option key={p.canonicalId} value={p.canonicalId}>{p.name}</option>)}</select></div>
          <div className="field"><label>Stok jadi (kg)</label><input name="kg" type="number" min="0" step="0.001" required /></div>
        </div>
        <button className="button" type="submit">Simpan stok</button>
      </form>
      {duplicated ? (
        <p style={{ padding: 16 }}>
          Ada kolam dengan nama sama. Tampilan sudah digabung.{" "}
          <button className="button" type="button" onClick={() => {
            if (window.confirm("Gabungkan kolam bernama sama? Batch dipindah ke satu kolam. Id lain tidak dihapus, hanya dinonaktifkan.")) mergePonds();
          }}>Gabungkan kolam yang sama</button>
        </p>
      ) : null}
    </section>
  );
}

function reasonLabel(shop, id) {
  return (shop.loss_reasons || []).find((row) => row.id === id)?.label || id || "—";
}

async function fileToPhoto(file) {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) throw new Error("Foto tidak dapat dibaca.");
  const scale = Math.min(1, 960 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.8);
}

export function LossPanel() {
  const shop = useIkanin((s) => s.shop);
  const saveLoss = useIkanin((s) => s.saveLoss);
  const editLoss = useIkanin((s) => s.editLoss);
  const deleteLossRecord = useIkanin((s) => s.deleteLossRecord);
  const saveReason = useIkanin((s) => s.saveReason);
  const [pin, setPin] = React.useState("");
  const [photos, setPhotos] = React.useState([]);
  const [editing, setEditing] = React.useState(null);
  const [error, setError] = React.useState("");
  const groups = groupedPonds(shop);
  const products = (shop.products || []).filter((row) => row.active);
  const reasons = (shop.loss_reasons || []).filter((row) => row.active !== false);
  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const payload = {
      product_id: data.product_id,
      pond_id: data.pond_id,
      grams: Math.round(Number(data.grams)),
      reason: data.reason,
      note: data.note || "",
      occurred_on: data.occurred_on,
      photos: photos.length ? photos : (shop.losses || []).find((loss) => loss.id === editing)?.photos || [],
      actor: data.pic_name,
    };
    try {
      if (editing) await editLoss(editing, payload);
      else await saveLoss(payload);
      setEditing(null);
      setPhotos([]);
      setError("");
      e.currentTarget.reset();
    } catch (err) {
      setError(err?.message || "Gagal menyimpan.");
    }
  }
  const currentLoss = (shop.losses || []).find((loss) => loss.id === editing);
  return (
    <section className="panel">
      <form key={editing || "baru"} className="user-form" style={{ padding: 16 }} onSubmit={onSubmit}>
        <div className="field-grid">
          <div className="field"><label>Tanggal</label><input name="occurred_on" type="date" defaultValue={currentLoss?.occurred_on || todayWIB()} required /></div>
          <div className="field"><label>Jenis ikan</label><select name="product_id" defaultValue={currentLoss?.product_id}>{products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div className="field"><label>Kolam</label><select name="pond_id" defaultValue={currentLoss?.pond_id}>{currentLoss?.pond_id && !groups.some((g) => g.canonicalId === currentLoss.pond_id) ? <option value={currentLoss.pond_id}>{pondOf(shop, currentLoss.pond_id)?.name}</option> : null}{groups.map((p) => <option key={p.canonicalId} value={p.canonicalId}>{p.name}</option>)}</select></div>
          <div className="field"><label>Berat (gram)</label><input name="grams" type="number" min="1" step="1" required defaultValue={currentLoss?.grams || ""} /></div>
          <div className="field"><label>Alasan</label><select name="reason" defaultValue={currentLoss?.reason}>{reasons.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}</select></div>
          <div className="field"><label>Penanggung jawab</label><select name="pic_name" defaultValue={currentLoss?.actor}>{(shop.officers || []).filter((o) => o.active !== false).map((o) => <option key={o.id}>{o.name}</option>)}</select></div>
        </div>
        <div className="field"><label>Catatan</label><input name="note" maxLength={240} defaultValue={currentLoss?.note || ""} /></div>
        <div className="field">
          <label>Foto kamera <span className="quick-count">{photos.length}/4</span></label>
          <input type="file" accept="image/*" capture="environment" multiple disabled={photos.length >= 4} onChange={async (e) => {
            const incoming = Array.from(e.target.files || []);
            const next = [...photos];
            for (const file of incoming) {
              if (next.length >= 4) break;
              next.push(await fileToPhoto(file));
            }
            setPhotos(next.slice(0, 4));
            e.target.value = "";
          }} />
        </div>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="button primary" type="submit">{editing ? "Simpan perubahan" : "Catat masalah"}</button>
        {editing ? <button className="button" type="button" onClick={() => setEditing(null)}>Batal ubah</button> : null}
      </form>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Tanggal</th><th>Ikan</th><th>Kolam</th><th>Berat</th><th>Alasan</th><th>Catatan</th><th /></tr></thead>
          <tbody>
            {(shop.losses || []).map((loss) => (
              <tr key={loss.id}>
                <td>{loss.occurred_on}</td>
                <td>{productOf(shop, loss.product_id)?.name}</td>
                <td>{pondOf(shop, loss.pond_id)?.name}</td>
                <td>{kg(loss.grams)}</td>
                <td>{reasonLabel(shop, loss.reason)}</td>
                <td>{loss.note || "—"}</td>
                <td>
                  <button className="button small-btn" type="button" onClick={() => { setPhotos(loss.photos || []); setEditing(loss.id); }}>Ubah</button>{" "}
                  <button className="button small-btn danger" type="button" onClick={() => deleteLossRecord(loss.id, pin)}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="user-form" style={{ padding: 16 }}>
        <label>PIN untuk hapus<input value={pin} onChange={(e) => setPin(e.target.value)} inputMode="numeric" placeholder="PIN" /></label>
        <h2>Daftar alasan</h2>
        <ul>
          {(shop.loss_reasons || []).map((row) => (
            <li key={row.id}>{row.label} {row.active === false ? "(nonaktif)" : ""}{" "}
              <button className="button small-btn" type="button" onClick={() => {
                const label = window.prompt("Nama alasan", row.label);
                if (label && label.trim()) saveReason({ id: row.id, label: label.trim() });
              }}>Ganti nama</button>{" "}
              <button className="button small-btn" type="button" onClick={() => saveReason({ id: row.id, remove: true })}>Hapus</button>
            </li>
          ))}
        </ul>
        <form onSubmit={(e) => { e.preventDefault(); saveReason({ label: new FormData(e.currentTarget).get("label") }); e.currentTarget.reset(); }}>
          <input name="label" placeholder="Alasan baru" required /> <button className="button" type="submit">Tambah alasan</button>
        </form>
      </div>
    </section>
  );
}

export function LogPanel() {
  const shop = useIkanin((s) => s.shop);
  const logs = shop.stock_logs || [];
  return (
    <section className="panel table-wrap">
      <table>
        <thead><tr><th>Waktu</th><th>Jenis</th><th>Ikan</th><th>Kolam</th><th>Gram</th><th>PJ</th><th>Catatan</th></tr></thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id}>
              <td>{String(log.at || "").slice(0, 16).replace("T", " ")}</td>
              <td>{log.kind}</td>
              <td>{log.product_name}</td>
              <td>{log.pond_name}</td>
              <td>{log.grams}</td>
              <td>{log.pic_name || log.actor || "—"}</td>
              <td>{log.note}{log.photos?.length ? " · foto" : ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!logs.length ? <p className="muted" style={{ padding: 16 }}>Belum ada riwayat stok.</p> : null}
    </section>
  );
}

export function CustomersPage() {
  const shop = useIkanin((s) => s.shop);
  const saveCustomer = useIkanin((s) => s.saveCustomer);
  const [editing, setEditing] = React.useState(null);
  const current = (shop.customers || []).find((row) => row.id === editing);
  return (
    <>
      <PageHeading title="Pelanggan" sub="Nama, WhatsApp, dan catatan." />
      <form key={editing || "baru"} className="panel" onSubmit={(e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        saveCustomer(editing ? { ...data, id: editing } : data);
        setEditing(null);
        e.currentTarget.reset();
      }}>
        <div className="field"><label>Nama</label><input name="name" required defaultValue={current?.name || ""} /></div>
        <div className="field"><label>WhatsApp</label><input name="phone" defaultValue={current?.phone || ""} /></div>
        <div className="field"><label>Catatan</label><input name="note" defaultValue={current?.note || ""} /></div>
        <button className="button primary" type="submit">{editing ? "Simpan perubahan" : "Simpan pelanggan"}</button>
        {editing ? <button className="button" type="button" onClick={() => setEditing(null)}>Batal</button> : null}
      </form>
      <div className="table-wrap"><table>
        <thead><tr><th>Nama</th><th>WA</th><th>Catatan</th><th /></tr></thead>
        <tbody>{(shop.customers || []).map((row) => (
          <tr key={row.id}>
            <td>{row.name}</td>
            <td>{row.phone}</td>
            <td>{row.note}</td>
            <td>
              <button className="button small-btn" type="button" onClick={() => setEditing(row.id)}>Ubah</button>{" "}
              <button className="button small-btn danger" type="button" onClick={() => saveCustomer({ id: row.id, remove: true })}>Hapus</button>
            </td>
          </tr>
        ))}</tbody>
      </table></div>
    </>
  );
}

function askPin() {
  return window.prompt("PIN untuk hapus") || "";
}

function ExpensePanel() {
  const shop = useIkanin((s) => s.shop);
  const saveExpense = useIkanin((s) => s.saveExpense);
  const officers = (shop.officers || []).filter((o) => o.active !== false);
  const [expenseId, setExpenseId] = React.useState(null);
  const expense = (shop.expenses || []).find((row) => row.id === expenseId);
  return (
    <>
      <form key={"exp-" + (expenseId || "baru")} className="panel" onSubmit={(e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        saveExpense({ ...data, amount_rp: Number(data.amount_rp), id: expenseId || undefined });
        setExpenseId(null);
      }}>
        <h2>{expenseId ? "Ubah pengeluaran" : "Pengeluaran baru"}</h2>
        <div className="field"><label>Judul</label><input name="title" required defaultValue={expense?.title || ""} /></div>
        <div className="field"><label>Jumlah</label><input name="amount_rp" type="number" required defaultValue={expense?.amount_rp || ""} /></div>
        <div className="field"><label>Tanggal</label><input name="occurred_on" type="date" defaultValue={expense?.occurred_on || todayWIB()} required /></div>
        <div className="field"><label>PJ</label><select name="pic_name" defaultValue={expense?.pic_name}>{officers.map((o) => <option key={o.id}>{o.name}</option>)}</select></div>
        <div className="field"><label>Catatan</label><input name="note" defaultValue={expense?.note || ""} /></div>
        <button className="button primary" type="submit">{expenseId ? "Simpan perubahan" : "Simpan pengeluaran"}</button>
        {expenseId ? <button className="button" type="button" onClick={() => setExpenseId(null)}>Batal</button> : null}
      </form>
      <div className="table-wrap"><table>
        <thead><tr><th>Tanggal</th><th>Judul</th><th>PJ</th><th>Catatan</th><th>Jumlah</th><th /></tr></thead>
        <tbody>
          {(shop.expenses || []).map((row) => (
            <tr key={row.id}>
              <td>{row.occurred_on}</td>
              <td>{row.title}</td>
              <td>{row.pic_name}</td>
              <td>{row.note || "—"}</td>
              <td>{rp(row.amount_rp)}</td>
              <td>
                <button className="button small-btn" type="button" onClick={() => setExpenseId(row.id)}>Ubah</button>{" "}
                <button className="button small-btn danger" type="button" onClick={() => {
                  const pin = askPin();
                  if (pin) saveExpense({ id: row.id, remove: true, pin });
                }}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
      {(shop.expenses || []).length ? null : <p className="muted">Belum ada pengeluaran.</p>}
    </>
  );
}

export function ExpensesPage() {
  return (
    <>
      <PageHeading title="Pengeluaran" sub="Mengurangi kas. Hapus perlu PIN." />
      <ExpensePanel />
    </>
  );
}

function SalaryPanel() {
  const shop = useIkanin((s) => s.shop);
  const saveDeposit = useIkanin((s) => s.saveDeposit);
  const officers = (shop.officers || []).filter((o) => o.active !== false);
  const [depositId, setDepositId] = React.useState(null);
  const deposit = (shop.deposits || []).find((row) => row.id === depositId);
  return (
    <>
      <form key={"dep-" + (depositId || "baru")} className="panel" onSubmit={(e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        saveDeposit({ ...data, amount_rp: Number(data.amount_rp), id: depositId || undefined });
        setDepositId(null);
      }}>
        <h2>{depositId ? "Ubah setoran gaji" : "Setoran gaji baru"}</h2>
        <div className="field-grid">
          <div className="field"><label>PJ</label><select name="pic_name" defaultValue={deposit?.pic_name} required>{officers.map((o) => <option key={o.id}>{o.name}</option>)}</select></div>
          <div className="field"><label>Jumlah</label><input name="amount_rp" type="number" required defaultValue={deposit?.amount_rp || ""} /></div>
          <div className="field"><label>Periode dari</label><input name="from" type="date" required defaultValue={deposit?.from || ""} /></div>
          <div className="field"><label>Periode sampai</label><input name="to" type="date" required defaultValue={deposit?.to || ""} /></div>
          <div className="field"><label>Tanggal catat</label><input name="recorded_on" type="date" defaultValue={deposit?.recorded_on || todayWIB()} /></div>
        </div>
        <div className="field"><label>Catatan</label><input name="note" defaultValue={deposit?.note || ""} placeholder="sudah di kasih" /></div>
        <button className="button primary" type="submit">{depositId ? "Simpan perubahan" : "Simpan setoran gaji"}</button>
        {depositId ? <button className="button" type="button" onClick={() => setDepositId(null)}>Batal</button> : null}
      </form>
      <div className="table-wrap"><table>
        <thead><tr><th>PJ</th><th>Periode</th><th>Jumlah</th><th>Catatan</th><th>Pencatat</th><th /></tr></thead>
        <tbody>
          {(shop.deposits || []).map((row) => (
            <tr key={row.id}>
              <td>{row.pic_name}</td>
              <td>{row.from} – {row.to}</td>
              <td>{rp(row.amount_rp)}</td>
              <td>{row.note || "—"}</td>
              <td>{row.actor || "—"}</td>
              <td>
                <button className="button small-btn" type="button" onClick={() => setDepositId(row.id)}>Ubah</button>{" "}
                <button className="button small-btn danger" type="button" onClick={() => {
                  const pin = askPin();
                  if (pin) saveDeposit({ id: row.id, remove: true, pin });
                }}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
      {(shop.deposits || []).length ? <p className="muted">{(shop.deposits || []).length} setoran gaji.</p> : <p className="muted">Belum ada setoran gaji.</p>}
    </>
  );
}

export function WalletPage() {
  const shop = useIkanin((s) => s.shop);
  const [tab, setTab] = React.useState("gaji");
  const omzetTunai = (shop.sales || []).reduce((n, sale) => {
    if (sale.payment_method !== "cash") return n;
    return n + (Number(sale.paid_rp) || Number(sale.total_rp) || 0);
  }, 0);
  const pengeluaran = (shop.expenses || []).reduce((n, row) => n + (Number(row.amount_rp) || 0), 0);
  const gaji = (shop.deposits || []).reduce((n, row) => n + (Number(row.amount_rp) || 0), 0);
  const kas = omzetTunai - pengeluaran - gaji;
  return (
    <>
      <PageHeading title="Dompet" sub="Kas dihitung saat tampil. Tidak ditulis ke data toko." />
      <section className="wallet-card" aria-label="Perkiraan kas">
        <span>Perkiraan kas</span>
        <strong>{rp(kas)}</strong>
        <p>Omzet tunai − pengeluaran − setoran gaji. Hanya penjualan Tunai. QRIS, transfer, dan hutang tidak masuk.</p>
        <div className="wallet-lines">
          <div><span>Omzet tunai</span><strong>{rp(omzetTunai)}</strong></div>
          <div><span>Pengeluaran</span><strong>{rp(pengeluaran)}</strong></div>
          <div><span>Setoran gaji</span><strong>{rp(gaji)}</strong></div>
        </div>
      </section>
      <div className="tabs" role="tablist">
        <button className={"tab" + (tab === "gaji" ? " active" : "")} type="button" onClick={() => setTab("gaji")}>Setoran gaji</button>
        <button className={"tab" + (tab === "keluar" ? " active" : "")} type="button" onClick={() => setTab("keluar")}>Pengeluaran</button>
      </div>
      {tab === "gaji" ? <SalaryPanel /> : <ExpensePanel />}
    </>
  );
}

function normName(value) {
  return String(value || "").trim().toLowerCase();
}
function cashHeld(sale) {
  if (sale.payment_method !== "cash") return 0;
  return Number(sale.paid_rp) || Number(sale.total_rp) || 0;
}

export function DepositsPage() {
  const shop = useIkanin((s) => s.shop);
  const saveCashDeposit = useIkanin((s) => s.saveCashDeposit);
  const [tab, setTab] = React.useState("uang");
  const [cashId, setCashId] = React.useState(null);
  const [day, setDay] = React.useState(todayWIB());
  const [pj, setPj] = React.useState("");
  const cash = (shop.cash_deposits || []).find((row) => row.id === cashId);
  const officers = (shop.officers || []).filter((row) => row.active !== false);
  const daySales = (shop.sales || []).filter((sale) => wibDay(sale.occurred_at) === day);
  const dayCash = (shop.cash_deposits || []).filter((row) => wibDay(row.occurred_on || row.created_at) === day);
  const labels = new Map();
  function remember(name) {
    const key = normName(name);
    if (key && !labels.has(key)) labels.set(key, String(name).trim());
  }
  officers.forEach((row) => remember(row.name));
  daySales.forEach((sale) => remember(sale.pic_name));
  dayCash.forEach((row) => remember(row.from_name));
  const balances = [...labels.entries()]
    .map(([key, label]) => {
      const held = daySales.reduce((n, sale) => (normName(sale.pic_name) === key ? n + cashHeld(sale) : n), 0);
      const setor = dayCash.reduce((n, row) => (normName(row.from_name) === key ? n + (Number(row.amount_rp) || 0) : n), 0);
      return { key, label, held, setor, belum: held - setor };
    })
    .filter((row) => (pj ? row.key === normName(pj) : row.held || row.setor || officers.some((o) => normName(o.name) === row.key)))
    .sort((a, b) => a.label.localeCompare(b.label, "id"));
  const shownCash = dayCash.filter((row) => !pj || normName(row.from_name) === normName(pj));
  const payerOptions = [...labels.entries()].map(([key, label]) => ({ key, label }));
  if (cash?.from_name && !labels.has(normName(cash.from_name))) payerOptions.push({ key: normName(cash.from_name), label: cash.from_name });
  return (
    <>
      <PageHeading title="Setoran" sub="Saldo belum setor dihitung saat tampil. Tidak ditulis ke data toko." />
      <div className="setor-filters">
        <div className="field">
          <label htmlFor="setor-day">Hari</label>
          <input id="setor-day" type="date" value={day} onChange={(e) => setDay(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="setor-pj">PJ</label>
          <select id="setor-pj" value={pj} onChange={(e) => setPj(e.target.value)}>
            <option value="">Semua PJ</option>
            {payerOptions.map((row) => (
              <option key={row.key} value={row.label}>{row.label}</option>
            ))}
          </select>
        </div>
      </div>
      <section className="setor-cards" aria-label="Uang belum disetor">
        {balances.length ? balances.map((row) => (
          <article key={row.key} className={"setor-card" + (row.belum === 0 ? " zero" : " due")}>
            <span>{row.label}</span>
            <strong>{rp(row.belum)}</strong>
            <p>{row.belum === 0 ? "Sudah setor." : "Belum disetor."}</p>
            <small>Tunai {rp(row.held)} − setoran {rp(row.setor)}</small>
          </article>
        )) : <p className="muted">Tidak ada PJ untuk filter ini.</p>}
      </section>
      <p className="muted">Belum disetor = penjualan tunai yang dipegang PJ pada hari itu, dikurangi setoran uang yang namanya sama. QRIS, transfer, dan hutang tidak dihitung. Setelah jumlah setoran menyamai tunai, saldo kembali ke nol.</p>
      <div className="tabs" role="tablist">
        <button className={"tab" + (tab === "uang" ? " active" : "")} type="button" onClick={() => setTab("uang")}>Setoran uang</button>
        <button className={"tab" + (tab === "gaji" ? " active" : "")} type="button" onClick={() => setTab("gaji")}>Setoran gaji</button>
      </div>
      {tab === "gaji" ? (
        <SalaryPanel />
      ) : (
        <>
          <form key={"kas-" + (cashId || "baru") + day + pj} className="panel" onSubmit={(e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.currentTarget));
            saveCashDeposit({ ...data, amount_rp: Number(data.amount_rp), id: cashId || undefined });
            setCashId(null);
          }}>
            <h2>{cashId ? "Ubah setoran uang" : "Setoran uang baru"}</h2>
            <p className="muted">Nama penyetor harus sama dengan PJ di nota. Simpan setoran baru tetap lewat tombol di bawah.</p>
            <div className="field-grid">
              <div className="field"><label>Tanggal</label><input name="occurred_on" type="date" required defaultValue={cash?.occurred_on || day} /></div>
              <div className="field"><label>Jumlah</label><input name="amount_rp" type="number" required defaultValue={cash?.amount_rp || ""} /></div>
              <div className="field"><label>Penyetor</label>
                {payerOptions.length ? (
                  <select name="from_name" required defaultValue={cash?.from_name || pj || payerOptions[0]?.label || ""}>
                    {payerOptions.map((row) => <option key={row.key}>{row.label}</option>)}
                  </select>
                ) : (
                  <input name="from_name" required defaultValue={cash?.from_name || pj} placeholder="Nama PJ" />
                )}
              </div>
              <div className="field"><label>Penerima</label><input name="to_name" required defaultValue={cash?.to_name || ""} /></div>
            </div>
            <div className="field"><label>Catatan</label><input name="note" defaultValue={cash?.note || ""} /></div>
            <button className="button primary" type="submit">{cashId ? "Simpan perubahan" : "Simpan setoran uang"}</button>
            {cashId ? <button className="button" type="button" onClick={() => setCashId(null)}>Batal</button> : null}
          </form>
          <div className="table-wrap"><table>
            <thead><tr><th>Tanggal</th><th>Penyetor</th><th>Penerima</th><th>Catatan</th><th>Jumlah</th><th /></tr></thead>
            <tbody>
              {shownCash.map((row) => (
                <tr key={row.id}>
                  <td>{row.occurred_on}</td>
                  <td>{row.from_name}</td>
                  <td>{row.to_name}</td>
                  <td>{row.note || "—"}</td>
                  <td>{rp(row.amount_rp)}</td>
                  <td>
                    <button className="button small-btn" type="button" onClick={() => setCashId(row.id)}>Ubah</button>{" "}
                    <button className="button small-btn danger" type="button" onClick={() => {
                      const pin = askPin();
                      if (pin) saveCashDeposit({ id: row.id, remove: true, pin });
                    }}>Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
          {shownCash.length ? null : <p className="muted">Tidak ada setoran uang untuk filter ini.</p>}
        </>
      )}
    </>
  );
}

export function TrashPage() {
  const shop = useIkanin((s) => s.shop);
  const session = useIkanin((s) => s.session);
  const restoreTrashItem = useIkanin((s) => s.restoreTrashItem);
  const dropTrashItem = useIkanin((s) => s.dropTrashItem);
  const unhideRecord = useIkanin((s) => s.unhideRecord);
  const purgeHidden = useIkanin((s) => s.purgeHidden);
  const [pin, setPin] = React.useState("");
  const trash = shop.trash || [];
  const archive = session?.role === "admin" ? shop.archive || [] : [];
  return (
    <>
      <PageHeading title="Tempat sampah" sub="Pulihkan atau buang permanen. Buang permanen perlu PIN." />
      <div className="field"><label>PIN buang permanen</label><input value={pin} onChange={(e) => setPin(e.target.value)} inputMode="numeric" placeholder="PIN" /></div>
      {!trash.length && !archive.length ? <p className="muted">Tempat sampah kosong.</p> : null}
      <ul>
        {trash.map((item) => (
          <li key={item.id}>{item.label} · {item.detail}
            <button className="button" type="button" onClick={() => restoreTrashItem(item.id)}>Pulihkan</button>
            <button className="button danger" type="button" onClick={() => dropTrashItem(item.id, pin)}>Buang</button>
          </li>
        ))}
        {archive.map((item) => (
          <li key={item.list + item.id}>
            Disembunyikan dari aplikasi lama · {item.list} · {item.name || item.receipt_no || item.label || item.id}
            <button className="button" type="button" onClick={() => unhideRecord(item.list, item.id)}>Pulihkan</button>
            <button className="button danger" type="button" onClick={() => purgeHidden(item.list, item.id, pin)}>Buang</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export function DebtsPage() {
  const shop = useIkanin((s) => s.shop);
  const settleDebt = useIkanin((s) => s.settleDebt);
  const rows = (shop.sales || []).filter((sale) => sale.payment_method === "hutang");
  const open = rows.filter((sale) => !sale.debt_cleared_at);
  return (
    <>
      <PageHeading title="Hutang / Piutang" sub={open.length + " nota belum lunas."} />
      <div className="table-wrap"><table>
        <thead><tr><th>Nota</th><th>Tanggal</th><th>Pelanggan</th><th>Total</th><th>Status</th><th /></tr></thead>
        <tbody>
          {rows.map((sale) => (
            <tr key={sale.id}>
              <td>{String(sale.receipt_no || "").replace(/^IKN-/, "PIS-")}</td>
              <td>{String(sale.occurred_at || "").slice(0, 10)}</td>
              <td>{sale.customer_label}{sale.customer_phone ? " · " + sale.customer_phone : ""}</td>
              <td>{rp(sale.total_rp)}</td>
              <td>{payStatus(sale)}</td>
              <td>{sale.debt_cleared_at ? "Lunas" : <button className="button small-btn" type="button" onClick={() => settleDebt(sale.id, true)}>Sudah lunas</button>}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
      {rows.length ? null : <p className="muted">Tidak ada nota hutang.</p>}
    </>
  );
}

export function SettingsExtra() {
  const shop = useIkanin((s) => s.shop);
  const session = useIkanin((s) => s.session);
  const saveOfficer = useIkanin((s) => s.saveOfficer);
  const setDeletePin = useIkanin((s) => s.setDeletePin);
  const restoreTrashItem = useIkanin((s) => s.restoreTrashItem);
  const dropTrashItem = useIkanin((s) => s.dropTrashItem);
  const unhideRecord = useIkanin((s) => s.unhideRecord);
  const purgeHidden = useIkanin((s) => s.purgeHidden);
  const setPrices = useIkanin((s) => s.setPrices);
  const setKasir = useIkanin((s) => s.setKasir);
  const shopReady = useIkanin((s) => s.shopReady);
  const setHeader = useIkanin((s) => s.setHeader);
  const setQuickNav = useIkanin((s) => s.setQuickNav);
  const restoreBackup = useIkanin((s) => s.restoreBackup);
  const [pin, setPin] = React.useState("");
  const [rename, setRename] = React.useState("");
  const [picked, setPicked] = React.useState(shop.quick_nav?.length ? shop.quick_nav : QUICK_NAV.map((item) => item.key));
  const [headerError, setHeaderError] = React.useState("");
  if (session?.role !== "admin") return null;
  const sync = shop.sync_status || {};
  const clock = sync.at
    ? new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
        .format(new Date(sync.at))
        .replace(":", ".")
    : "belum";
  const nota = sync.summary?.sales?.added || 0;
  const kasirOn = shop.kasir_open !== false;
  return (
    <>
      <section className={"panel kasir-switch" + (!shopReady ? "" : kasirOn ? "" : " off")} aria-busy={shopReady ? "false" : "true"}>
        <h2>{shopReady ? (kasirOn ? "Kasir hidup" : "Kasir mati") : "Memuat…"}</h2>
        <p>{shopReady ? (kasirOn ? "Hanya admin yang bisa mematikan. Saat mati, fungsi staf dan kasir ikut terkunci." : "Penjualan dan fungsi staf dikunci. Hanya admin yang bisa menghidupkan lagi.") : "Status kasir sedang dimuat dari server."}</p>
        {shopReady ? (
          <button className={"button" + (kasirOn ? " danger" : " primary")} type="button" onClick={() => setKasir(!kasirOn)}>
            {kasirOn ? "Matikan kasir" : "Hidupkan kasir"}
          </button>
        ) : null}
      </section>
      <section className="panel">
        <h2>Gambar ikan</h2>
        <p>Gambar ini tampil di atas halaman. Utuh, dan bisa diganti.</p>
        <img className="header-preview" src={shop.header_image || "/ikan-header.png"} alt="Gambar ikan" loading="lazy" decoding="async" />
        <form className="header-form" onSubmit={async (event) => {
          event.preventDefault();
          setHeaderError("");
          const file = event.currentTarget.photo.files?.[0];
          if (!file) return;
          try {
            await setHeader(await shrinkImage(file));
            event.currentTarget.reset();
          } catch (err) {
            setHeaderError(err?.message || "Gagal mengganti gambar.");
          }
        }}>
          <input
            id="header-photo"
            className="header-file"
            name="photo"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            required
            onChange={(event) => {
              if (window.matchMedia("(max-width: 480px)").matches && event.currentTarget.files?.[0]) {
                event.currentTarget.form?.requestSubmit();
              }
            }}
          />
          <button className="button header-submit" type="submit">Ganti gambar</button>
          <label className="button header-pick" htmlFor="header-photo">Ganti gambar</label>
        </form>
        {shop.header_image ? <button className="button small-btn" type="button" onClick={() => setHeader("")}>Pakai gambar bawaan</button> : null}
        {headerError ? <p>{headerError}</p> : null}
      </section>
      <section className="panel">
        <h2>Tombol bawah <span className="quick-count">{picked.length}/5</span></h2>
        <p>Pilih sampai 5 menu. Yang dipilih tampil di bar bawah dan tidak diulang di daftar menu.</p>
        <div className="quick-picks">
          {DRAWER_NAV.map((item) => (
            <label key={item.key}>
              <input
                type="checkbox"
                checked={picked.includes(item.key)}
                onChange={() => {
                  const next = picked.includes(item.key)
                    ? picked.filter((key) => key !== item.key)
                    : picked.length >= 5
                      ? picked
                      : [...picked, item.key];
                  if (next === picked) return;
                  setPicked(next);
                  if (next.length) setQuickNav(next);
                }}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </section>
      <section className="panel" style={{ marginTop: 18 }}>
        <h2>Sinkron aplikasi lama</h2>
        <p>Sinkron aplikasi lama: terakhir {clock} WIB, +{nota} nota. Otomatis tiap 5 menit dan setiap ada revisi baru. Aplikasi ini tidak menulis ke data lama.</p>
        <p>{sync.backup_note || `Backup harian jam ${shop.backup_hour || 20}.00 WIB. Folder Drive: ${shop.backup_folder || "belum dipilih"}.`}</p>
        <p><a href="/dompet">Dompet</a> · <a href="/pelanggan">Pelanggan</a> · <a href="/setoran">Setoran</a> · <a href="/pengeluaran">Pengeluaran</a> · <a href="/sampah">Tempat sampah</a> · <a href="/hutang">Hutang</a></p>
      </section>
      <section className="panel">
        <h2>Cadangan harian</h2>
        <ul className="backup-list">
          {(shop.backups || []).map((row) => (
            <li key={row.id}>
              <span className="backup-name">{row.backup_date} · {row.filename}</span>
              <span className="backup-actions">
                <a className="button small-btn" href={"/api/backups/" + row.id}>Unduh</a>
                {row.kind === "json" ? (
                  <button className="button small-btn" type="button" onClick={() => {
                    if (window.confirm("Pulihkan cadangan ini? Stok dan nota saat ini diganti. Cadangan pengaman dibuat dulu.")) restoreBackup(row.id);
                  }}>Pulihkan</button>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
        {(shop.backups || []).length ? null : <p>Belum ada file cadangan aplikasi baru.</p>}
      </section>
      <section className="panel">
        <h2>Penanggung jawab</h2>
        <ul className="officer-list">{(shop.officers || []).map((o) => (
          <li key={o.id} className="officer-row">
            <strong>{o.name} {o.active === false ? "(nonaktif)" : ""}</strong>
            <span className="officer-actions">
              <button className="button small-btn" type="button" onClick={() => saveOfficer({ id: o.id, active: o.active === false })}>{o.active === false ? "Aktif" : "Nonaktif"}</button>
              <button className="button small-btn" type="button" onClick={() => {
                const name = window.prompt("Nama PJ", o.name);
                if (name && name.trim()) saveOfficer({ id: o.id, name: name.trim() });
              }}>Ganti nama</button>
              <button className="button small-btn danger" type="button" onClick={() => saveOfficer({ id: o.id, purge: true })}>Hapus</button>
            </span>
          </li>
        ))}</ul>
        <form onSubmit={(e) => { e.preventDefault(); const name = rename || new FormData(e.currentTarget).get("name"); saveOfficer({ name }); setRename(""); e.currentTarget.reset(); }}>
          <input name="name" placeholder="Nama PJ" required value={rename} onChange={(e) => setRename(e.target.value)} /> <button className="button" type="submit">Tambah</button>
        </form>
      </section>
      <section className="panel">
        <h2>PIN hapus</h2>
        <p>{shop.delete_pin_set ? "PIN sudah diatur." : "PIN belum diatur."} PIN tidak ditampilkan.</p>
        <form onSubmit={(e) => { e.preventDefault(); setDeletePin(new FormData(e.currentTarget).get("pin")); }}>
          <input name="pin" inputMode="numeric" placeholder="PIN baru" required /> <button className="button" type="submit">Simpan PIN</button>
        </form>
      </section>
      <section className="panel">
        <h2>Harga bertingkat</h2>
        <p>Batas kg saat ini: {(shop.price_breaks || [1, 5, 10]).join(", ")}. Upah PJ Rp{shop.pj_fee_rate_rp || 0}/kg.</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setPrices({ breaks: String(data.get("breaks")).split(",").map((n) => Number(n.trim())), fee_rate: Number(data.get("fee")) });
        }}>
          <input name="breaks" defaultValue={(shop.price_breaks || [1, 5, 10]).join(", ")} />
          <input name="fee" type="number" defaultValue={shop.pj_fee_rate_rp || 1000} />
          <button className="button" type="submit">Simpan</button>
        </form>
      </section>
      <section className="panel">
        <h2>Tempat sampah</h2>
        <input value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN untuk buang permanen" />
        <ul>
          {(shop.trash || []).map((item) => (
            <li key={item.id}>{item.label} · {item.detail}
              <button className="button" type="button" onClick={() => restoreTrashItem(item.id)}>Pulihkan</button>
              <button className="button danger" type="button" onClick={() => dropTrashItem(item.id, pin)}>Buang</button>
            </li>
          ))}
          {(shop.archive || []).map((item) => (
            <li key={item.list + item.id}>
              Disembunyikan dari aplikasi lama · {item.list} · {item.name || item.receipt_no || item.label || item.id}
              <button className="button" type="button" onClick={() => unhideRecord(item.list, item.id)}>Pulihkan</button>
              <button className="button danger" type="button" onClick={() => purgeHidden(item.list, item.id, pin)}>Buang</button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
