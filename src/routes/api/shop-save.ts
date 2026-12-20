import { createFileRoute } from "@tanstack/react-router";
import "@/lib/ikanin/kasir-neon.server";
import { dbSource } from "@/lib/db";
import { asShop, writeShop } from "@/lib/ikanin/shop-write";

const unsupported = () =>
  Response.json({ error: "Metode tidak didukung." }, { status: 405, headers: { "cache-control": "no-store" } });

export const Route = createFileRoute("/api/shop-save")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          if (process.env.NODE_ENV === "production" && dbSource !== "neon") {
            return Response.json({ ok: false, error: "Database belum terhubung." }, { status: 503 });
          }
          const body = await request.json();
          const shop = asShop(body) || asShop((body as { shop?: unknown })?.shop);
          if (!shop) return Response.json({ ok: false, error: "Data toko tidak valid." }, { status: 400 });
          const result = await writeShop(shop);
          if (result.source !== "neon") {
            return Response.json({ ok: false, error: "Gagal menyimpan ke database." }, { status: 503 });
          }
          return Response.json(result);
        } catch (error) {
          return Response.json(
            { ok: false, error: error instanceof Error ? error.message : "Gagal menyimpan." },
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
