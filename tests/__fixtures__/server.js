import { setupServer } from "msw/node";
import { http, HttpResponse, delay } from "msw";
import { TIMELINE } from "./incidents.js";

let pageDelays = {};
let requestLog = [];

export function setPageDelay(incidentId, ms) {
  pageDelays[incidentId] = ms;
}

export function resetPageDelays() {
  pageDelays = {};
}

export function getRequestLog() {
  return requestLog.slice();
}

export function resetRequestLog() {
  requestLog = [];
}

export function defaultHandlers() {
  return [
    http.get("/api/incidents/:incidentId/timeline", async ({ params, request }) => {
      const incidentId = params.incidentId;
      const url = new URL(request.url);
      const beforeRaw = url.searchParams.get("before");
      const before = beforeRaw == null ? null : Number(beforeRaw);
      requestLog.push({ kind: "page", incidentId, before });
      const all = TIMELINE[incidentId] || [];
      const cutoff = before == null ? Infinity : before;
      const eligible = all.filter((evt) => evt.seq < cutoff);
      const page = eligible.slice(-4);
      const ms = pageDelays[incidentId] || 0;
      if (ms) await delay(ms);
      return HttpResponse.json({ incidentId, events: page });
    }),
    http.post("/api/incident-actions", async ({ request }) => {
      const body = await request.json();
      requestLog.push({ kind: "action", ...body });
      return HttpResponse.json({ actionId: `act-${requestLog.length}`, accepted: true });
    })
  ];
}

export const server = setupServer(...defaultHandlers());
