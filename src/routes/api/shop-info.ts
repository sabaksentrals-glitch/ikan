import { createFileRoute } from "@tanstack/react-router";
import "@/lib/ikanin/kasir-neon.server";
import { readDbInfo } from "@/lib/ikanin/shop-write";

const unsupported = () =>
  Response.json({ error: "Metode tidak didukung." }, { status: 405, headers: { "cache-control": "no-store" } });

export const Route = createFileRoute("/api/shop-info")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const info = await readDbInfo();
          return Response.json(info);
        } catch (error) {
          return Response.json(
            { neon: false, source: "off", error: error instanceof Error ? error.message : "Gagal cek Neon." },
            { status: 500 },
          );
        }
      },
      POST: unsupported,
      PUT: unsupported,
      PATCH: unsupported,
      DELETE: unsupported,
      HEAD: unsupported,
    },
  },
});
