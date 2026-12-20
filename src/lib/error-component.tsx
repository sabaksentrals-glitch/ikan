import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

const FALLBACK_MESSAGE = "Terjadi kendala. Muat ulang halaman.";
const CHUNK_RE = /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i;

function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;
  return FALLBACK_MESSAGE;
}

async function loadFresh() {
  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set("baru", String(Date.now()));
  window.location.replace(url.toString());
}

export function AppErrorComponent({ error }: ErrorComponentProps) {
  const raw = errorMessage(error);
  const staleChunk = CHUNK_RE.test(raw);

  return (
    <main
      className={
        "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center " +
        "bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50"
      }
    >
      <span className="text-red-500" aria-hidden="true">
        <TriangleAlert className="size-10" strokeWidth={2} />
      </span>
      <h1 className="text-lg font-semibold">{staleChunk ? "Halaman belum terbuka" : "Terjadi kendala"}</h1>
      <p className="max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400">
        {staleChunk
          ? "File aplikasi belum selesai diunduh. Biasanya karena jaringan lambat. Data toko di database tidak hilang. Tunggu sinyal stabil, lalu muat ulang."
          : raw}
      </p>
      <button className="button primary" type="button" onClick={() => void loadFresh()}>
        Muat ulang
      </button>
    </main>
  );
}