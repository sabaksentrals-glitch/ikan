// @ts-nocheck
import * as React from "react";
import { useIkanin, accountsFromShop } from "../lib/store.js";
import { UserRoundPlus, Trash2, UsersRound, UserRound } from "lucide-react";
import { PageHeading } from "../components/Heading.jsx";
import { SettingsExtra } from "./Ops.jsx";
function SettingsPage() {
  const shop = useIkanin((s) => s.shop);
  const session = useIkanin((s) => s.session);
  const addUser = useIkanin((s) => s.addUser);
  const removeUser = useIkanin((s) => s.removeUser);
  const users = accountsFromShop(shop);
  const [error, setError] = React.useState("");
  const [username, setUsername] = React.useState("");
  const [displayName, setDisplayName] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState("cashier");
  async function onAdd(e) {
    e.preventDefault();
    setError("");
    try {
      await addUser({
        username,
        displayName,
        password,
        role,
      });
      setUsername("");
      setDisplayName("");
      setPassword("");
      setRole("cashier");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menambah pengguna.");
    }
  }
  return (
    <>
      <PageHeading title="Pengaturan" sub="Kelola akun admin dan kasir toko." eyebrow="PENGATURAN" />
      <section
        className="panel"
        style={{
          marginBottom: 22,
        }}
      >
        <div className="panel-head">
          <div className="panel-title">
            <h2><UsersRound />{"Pengguna toko"}</h2>
            <p>
              {users.length}
              {" akun terdaftar"}
            </p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{"Nama"}</th>
                <th>{"Username"}</th>
                <th>{"Peran"}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const self =
                  user.username.toLowerCase() ===
                  session?.username.toLowerCase();
                return (
                  <tr key={user.username} className={"user-row " + user.role}>
                    <td>
                      <span className="user-row-icon"><UserRound /></span>
                      <strong>{user.name || user.displayName}</strong>
                    </td>
                    <td>{user.username}</td>
                    <td>
                      <span
                        className={
                          "pill " + (user.role === "admin" ? "blue" : "good")
                        }
                      >
                        {user.role === "admin" ? "Admin" : user.role === "staff" ? "Staf" : "Kasir"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="button icon-only small-btn subtle"
                        type="button"
                        disabled={self}
                        aria-label={"Hapus " + user.username}
                        onClick={async () => {
                          try {
                            await removeUser(user.username);
                            setError("");
                          } catch (err) {
                            setError(
                              err instanceof Error
                                ? err.message
                                : "Gagal menghapus.",
                            );
                          }
                        }}
                      >
                        <Trash2 />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <section className="panel">
        <div className="panel-head">
          <div className="panel-title">
            <h2><UserRoundPlus />{"Tambah pengguna"}</h2>
            <p>{"Buat akun kasir atau admin baru."}</p>
          </div>
        </div>
        <form
          className="user-form"
          onSubmit={onAdd}
          style={{
            padding: "8px 23px 23px",
          }}
        >
          {error ? (
            <div className="form-error" role="alert">
              {error}
            </div>
          ) : null}
          <div className="field-grid">
            <div className="field">
              <label htmlFor="new-name">{"Nama tampilan"}</label>
              <input
                id="new-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={40}
                required={true}
              />
            </div>
            <div className="field">
              <label htmlFor="new-username">{"Username"}</label>
              <input
                id="new-username"
                value={username}
                autoCapitalize="none"
                autoComplete="off"
                onChange={(e) => setUsername(e.target.value)}
                maxLength={24}
                required={true}
              />
            </div>
          </div>
          <div className="field-grid">
            <div className="field">
              <label htmlFor="new-password">{"Kata sandi"}</label>
              <input
                id="new-password"
                type="password"
                value={password}
                autoComplete="new-password"
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required={true}
              />
            </div>
            <div className="field">
              <label htmlFor="new-role">{"Peran"}</label>
              <select
                id="new-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="cashier">{"Kasir"}</option>
                <option value="staff">{"Staf"}</option>
                <option value="admin">{"Admin"}</option>
              </select>
            </div>
          </div>
          <button className="button primary" type="submit">
            <UserRoundPlus />
            {" Simpan pengguna"}
          </button>
        </form>
      </section>
      <SettingsExtra />
    </>
  );
}
export { SettingsPage };
