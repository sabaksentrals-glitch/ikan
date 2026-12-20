// @ts-nocheck
import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { useIkanin } from "../lib/store.js";
import { Brand } from "../components/Brand.jsx";
import { LoginArt } from "../components/ReferenceArt.jsx";
export function LoginPage() {
  const session = useIkanin((s) => s.session),
    hydrate = useIkanin((s) => s.hydrate),
    hydrated = useIkanin((s) => s.hydrated);
  const needsSetup = useIkanin((s) => s.needsSetup),
    bootError = useIkanin((s) => s.bootError);
  const [error, setError] = useState(""),
    [show, setShow] = useState(false),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    hydrate();
  }, [hydrate]);
  if (hydrated && session)
    return (
      <Navigate to={session.role === "cashier" ? "/penjualan" : "/"} replace />
    );
  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const message = needsSetup
      ? await useIkanin.getState().setup(values)
      : await useIkanin.getState().login(values.username, values.password);
    if (message) setError(message);
    setBusy(false);
  }
  return (
    <div className="login-page">
      <section className="login-story">
        <Brand />
        <div>
          <h1>Penjualan Ikan Sidiq</h1>
          <p>Perikanan Sabak Sentral</p>
        </div>
        <LoginArt />
      </section>
      <div className="login-form-wrap">
        <form className="login-form" onSubmit={onSubmit}>
          <h2>{needsSetup ? "Siapkan toko Anda" : "Masuk ke toko"}</h2>
          <p>
            {needsSetup
              ? "Buat akun admin pertama untuk mulai mengelola toko."
              : "Gunakan akun admin atau kasir toko."}
          </p>
          {(error || bootError) && (
            <div className="form-error" role="alert">
              {error || bootError}
              {bootError && (
                <button
                  type="button"
                  className="button"
                  onClick={() => location.reload()}
                >
                  Coba lagi
                </button>
              )}
            </div>
          )}
          <fieldset
            disabled={busy || Boolean(bootError)}
            className="form-fieldset"
          >
            {needsSetup && (
              <>
                <div className="field">
                  <label htmlFor="displayName">Nama admin</label>
                  <input
                    id="displayName"
                    name="displayName"
                    minLength={2}
                    maxLength={80}
                    required
                    autoComplete="name"
                  />
                </div>
              </>
            )}
            <div className="field">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                name="username"
                required
                maxLength={40}
                autoComplete="username"
                autoCapitalize="none"
                suppressHydrationWarning
              />
            </div>
            <div className="field">
              <label htmlFor="password">Kata sandi</label>
              <div className="password-row">
                <input
                  id="password"
                  name="password"
                  type={show ? "text" : "password"}
                  minLength={needsSetup ? 6 : 1}
                  maxLength={128}
                  required
                  autoComplete={
                    needsSetup ? "new-password" : "current-password"
                  }
                  suppressHydrationWarning
                />
                <button
                  type="button"
                  className="password-toggle"
                  aria-label={show ? "Sembunyikan sandi" : "Tampilkan sandi"}
                  onClick={() => setShow(!show)}
                >
                  {show ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>
            <button className="button primary block" type="submit">
              {busy ? "Memproses…" : needsSetup ? "Buat akun admin" : "Masuk"}{" "}
              <ArrowRight />
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
