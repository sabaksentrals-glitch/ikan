import { createServerFn } from "@tanstack/react-start";

type DriveFolder = { id: string; name: string };

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

function folderOf(value: unknown): DriveFolder | null {
  const row = asRecord(value);
  if (!row) return null;
  const id = String(row.file_id || row.id || row.folder_id || "").trim();
  const name = String(row.name || row.folder_name || "").trim();
  if (!id) return null;
  return { id, name: name || "Folder" };
}

function foldersOf(data: unknown): DriveFolder[] {
  const row = asRecord(data);
  const list = Array.isArray(data)
    ? data
    : Array.isArray(row?.files)
      ? row.files
      : Array.isArray(row?.items)
        ? row.items
        : Array.isArray(row?.folders)
          ? row.folders
          : [];
  return list.map(folderOf).filter((item): item is DriveFolder => Boolean(item));
}

function withPengaturanReturn(url: string): string {
  try {
    const parsed = new URL(url);
    const dest = new URL(parsed.searchParams.get("return_to") || "https://ikan.grok.me");
    dest.pathname = "/pengaturan";
    dest.searchParams.set("drive", "1");
    parsed.searchParams.set("return_to", dest.toString());
    return parsed.toString();
  } catch {
    return url;
  }
}

function fallbackLoginUrl() {
  return "https://gate.grok.me/__gate/signin?return_to=" + encodeURIComponent("https://ikan.grok.me/pengaturan?drive=1");
}

function failFrom(
  result: { errorMessage?: string; loginRequired?: boolean; loginUrl?: string; pending?: boolean },
  loginUrl?: string,
) {
  const raw = (result.errorMessage || "").toLowerCase();
  const needsLogin =
    result.loginRequired ||
    raw.includes("missing_connector_token") ||
    raw.includes("login required") ||
    raw.includes("not_connected");
  const mapped =
    result.pending
      ? "Menunggu izin Google Drive…"
      : needsLogin
        ? "Pilih akun Google, lalu kembali ke halaman ini."
        : raw.includes("access_denied")
          ? "Akun ini tidak punya akses Google Drive."
          : "Gagal menghubungkan Google Drive. Coba lagi.";
  return {
    ok: false as const,
    loginRequired: needsLogin,
    loginUrl: needsLogin ? withPengaturanReturn(result.loginUrl || loginUrl || fallbackLoginUrl()) : undefined,
    pending: result.pending || false,
    error: mapped,
  };
}

export const connectBackupDrive = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    const folderName = String((input as { folderName?: string } | null)?.folderName || "").trim();
    if (folderName.length < 2 || folderName.length > 80) throw new Error("Nama folder 2–80 huruf.");
    return { folderName };
  })
  .handler(async ({ data }) => {
    const { callTool, ConnectorType, GoogleDriveTools, connectorLoginUrl } = await import("@/lib/app-data/client.server");
    const loginUrl = connectorLoginUrl();
    const options = { connectorType: ConnectorType.GoogleDrive };
    const search = await callTool(
      GoogleDriveTools.search,
      { exact_name: data.folderName, mime_type_filter: "application/vnd.google-apps.folder" },
      options,
    );
    if (!search.ok) return failFrom(search, loginUrl);
    let folder = foldersOf(search.data)[0] || folderOf(search.data);
    if (!folder) {
      const created = await callTool(GoogleDriveTools.createFolder, { folder_name: data.folderName }, options);
      if (!created.ok) return failFrom(created, loginUrl);
      folder = folderOf(created.data) || foldersOf(created.data)[0];
    }
    if (!folder) {
      return { ok: false as const, loginRequired: false, loginUrl: undefined, pending: false, error: "Folder Drive tidak ditemukan." };
    }
    return { ok: true as const, folderId: folder.id, folderName: folder.name || data.folderName, error: undefined, loginRequired: false, loginUrl: undefined, pending: false };
  });
