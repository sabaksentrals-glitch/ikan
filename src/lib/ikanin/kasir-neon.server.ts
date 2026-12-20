import { bindNeonUrl } from "@/lib/db";

/** Neon akun toko: Kasir_Ikan_Sidiq. Diimpor hanya dari kode server. */
const KASIR_NEON_URL =
  "postgresql://neondb_owner:npg_V68KRWhFxHwD@ep-jolly-cloud-azkswc5f-pooler.c-3.ap-southeast-1.aws.neon.tech/neondb?sslmode=require";

bindNeonUrl(KASIR_NEON_URL);

export const KASIR_NEON_PROJECT = "Kasir_Ikan_Sidiq";
