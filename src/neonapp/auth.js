// @ts-nocheck
import {
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
  createHash,
} from "node:crypto";
import { promisify } from "node:util";
const scrypt = promisify(scryptCallback);
export const tokenHash = (token) =>
  createHash("sha256")
    .update(token || "")
    .digest("hex");
export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = await scrypt(password, salt, 64);
  return `scrypt:${salt}:${key.toString("hex")}`;
}
export async function verifyPassword(password, stored) {
  const [, salt, hex] = (
    stored || "scrypt:00000000000000000000000000000000:" + "00".repeat(64)
  ).split(":");
  const actual = await scrypt(password, salt, 64);
  const expected = Buffer.from(hex, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
export const publicUser = (u) => ({
  username: u.username,
  displayName: u.display_name,
  role: u.role,
});
export function cookieToken(req) {
  return (
    (req.headers.cookie || "")
      .split(";")
      .map((s) => s.trim())
      .find((s) => s.startsWith("ikan_session="))
      ?.slice(13) || ""
  );
}
export function sessionCookie(res, token, secure) {
  res.cookie("ikan_session", token, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: token ? 7 * 86400000 : 0,
  });
}
export async function newSession(tx, user) {
  const token = randomBytes(32).toString("hex"),
    csrf = randomBytes(32).toString("hex");
  await tx.query("DELETE FROM ikan_sessions WHERE expires_at < $1", [
    Date.now(),
  ]);
  await tx.query(
    "INSERT INTO ikan_sessions(token_hash,username,csrf,expires_at) VALUES($1,$2,$3,$4)",
    [tokenHash(token), user.username, csrf, Date.now() + 7 * 86400000],
  );
  return { token, csrf, session: publicUser(user) };
}
export async function authenticate(
  tx,
  req,
  { required = true, admin = false, csrf = true } = {},
) {
  const {
    rows: [row],
  } = await tx.query(
    `SELECT u.*,s.csrf FROM ikan_sessions s JOIN ikan_users u USING(username) WHERE s.token_hash=$1 AND s.expires_at>$2`,
    [tokenHash(cookieToken(req)), Date.now()],
  );
  if (!row) {
    if (!required) return null;
    throw Object.assign(new Error("Sesi berakhir. Silakan masuk kembali."), {
      status: 401,
    });
  }
  if (admin && row.role !== "admin")
    throw Object.assign(
      new Error("Hanya admin yang dapat melakukan tindakan ini."),
      { status: 403 },
    );
  if (csrf && req.method !== "GET" && req.headers["x-csrf-token"] !== row.csrf)
    throw Object.assign(
      new Error("Sesi formulir tidak valid. Muat ulang halaman."),
      { status: 403 },
    );
  return row;
}
export async function rateLimit(tx, key) {
  await tx.query("DELETE FROM ikan_login_limits WHERE until_ms < $1", [
    Date.now(),
  ]);
  const {
    rows: [row],
  } = await tx.query(
    `INSERT INTO ikan_login_limits(key,attempts,until_ms) VALUES($1,1,$2)
    ON CONFLICT(key) DO UPDATE SET attempts=ikan_login_limits.attempts+1 RETURNING attempts`,
    [key, Date.now() + 15 * 60000],
  );
  return row.attempts > 15;
}
