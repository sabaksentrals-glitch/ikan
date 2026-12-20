import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/kasir")({
  beforeLoad() {
    throw redirect({ to: "/penjualan", replace: true });
  },
});
