import { ikanApi } from "./ikan-host.server.js";

const call = ({ request }: { request: Request }) => ikanApi(request);

export const ikanHandlers = {
  GET: call,
  POST: call,
  PUT: call,
  PATCH: call,
  DELETE: call,
  HEAD: call,
  OPTIONS: call,
};
