import { createFileRoute } from "@tanstack/react-router";
import "@/lib/ikanin/kasir-neon.server";
import { dbSource } from "@/lib/db";
import { writePhotos } from "@/lib/ikanin/shop-write";

const unsupported = () =>
  Response.json({ error: "Metode tidak didukung." }, { status: 405, headers: { "cache-control": "no-store" } });

export const Route = createFileRoute("/api/shop-photos")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          if (process.env.NODE_ENV === "production" && dbSource !== "neon") {
            return Response.json({ ok: false, error: "Database belum terhubung." }, { status: 503 });
          }
          const body = await request.json();
          const list = Array.isArray(body) ? body : body?.row ? [body.row] : [body];
          const rows = list
            .filter((row: { id?: unknown; data?: unknown }) => typeof row?.id === "string" && typeof row?.data === "string" && String(row.data).startsWith("data:image/"))
            .map((row: { id: string; data: string }) => ({ id: row.id, data: row.data }));
          if (!rows.length) return Response.json({ ok: false, error: "Foto tidak valid." }, { status: 400 });
          const result = await writePhotos(rows);
          return Response.json(result);
        } catch (error) {
          return Response.json(
            { ok: false, error: error instanceof Error ? error.message : "Gagal menyimpan foto." },
            { status: 500 },
          );
        }
      },
      GET: unsupported,
      PUT: unsupported,
      PATCH: unsupported,
      DELETE: unsupported,
      HEAD: unsupported,
    },
  },
});
