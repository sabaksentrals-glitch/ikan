import { a as object, i as number, o as string, r as literal, s as union } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/preview-bridge-schemas-B9xHqj6q.js
var EnvelopeSchema = object({
	channel: literal("grok-preview-bridge"),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function parseHostMessage(data, version) {
	const envelope = EnvelopeSchema.safeParse(data);
	if (!envelope.success || envelope.data.version !== version) return null;
	if (HelloSchema.safeParse(data).success) return { type: "hello" };
	const navigate = NavigateSchema.safeParse(data);
	if (navigate.success) return {
		type: "navigate",
		path: navigate.data.path
	};
	const history = HistorySchema.safeParse(data);
	if (history.success) return {
		type: "history",
		delta: history.data.delta
	};
	if (ConnectorTokenReadySchema.safeParse(data).success) return { type: "connector-token-ready" };
	return null;
}
//#endregion
export { parseHostMessage };
