import { createFileRoute } from "@tanstack/react-router";
import { ikanHandlers } from "@/lib/ikan-api-handlers";

export const Route = createFileRoute("/api/login")({
  server: { handlers: ikanHandlers },
});
