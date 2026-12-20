import { z } from "zod";

const EnvelopeSchema = z.object({
  channel: z.literal("grok-preview-bridge"),
  version: z.number().int().positive(),
  type: z.string().min(1),
});

const HelloSchema = EnvelopeSchema.extend({ type: z.literal("hello") });
const NavigateSchema = EnvelopeSchema.extend({
  type: z.literal("navigate"),
  path: z.string().min(1),
});
const HistorySchema = EnvelopeSchema.extend({
  type: z.literal("history"),
  delta: z.union([z.literal(-1), z.literal(1)]),
});
const ConnectorTokenReadySchema = EnvelopeSchema.extend({
  type: z.literal("connector-token-ready"),
});

export type HostCommand =
  | { type: "hello" }
  | { type: "navigate"; path: string }
  | { type: "history"; delta: -1 | 1 }
  | { type: "connector-token-ready" };

export function parseHostMessage(data: unknown, version: number): HostCommand | null {
  const envelope = EnvelopeSchema.safeParse(data);
  if (!envelope.success || envelope.data.version !== version) return null;
  if (HelloSchema.safeParse(data).success) return { type: "hello" };
  const navigate = NavigateSchema.safeParse(data);
  if (navigate.success) return { type: "navigate", path: navigate.data.path };
  const history = HistorySchema.safeParse(data);
  if (history.success) return { type: "history", delta: history.data.delta };
  if (ConnectorTokenReadySchema.safeParse(data).success) return { type: "connector-token-ready" };
  return null;
}
