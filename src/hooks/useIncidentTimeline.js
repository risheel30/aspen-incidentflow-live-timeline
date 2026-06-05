import { useEffect, useReducer, useCallback } from "react";
import { timelineSocket } from "../lib/ws.js";
import { fetchTimelinePage } from "../lib/api.js";
import { timelineReducer, initialTimelineState } from "../reducer/timeline.js";
import { nextArrival } from "../lib/clock.js";

function stamp(events) {
  return events.map((evt) => ({ ...evt, arrival: nextArrival() }));
}

export function useIncidentTimeline(incidentId) {
  const [state, dispatch] = useReducer(timelineReducer, initialTimelineState);

  useEffect(() => {
    dispatch({ type: "VIEW_INCIDENT", incidentId });
    dispatch({ type: "PAGE_REQUESTED" });
    fetchTimelinePage(incidentId, null)
      .then((page) => {
        dispatch({ type: "PAGE_RECEIVED", events: stamp(page.events) });
      })
      .catch(() => {
        dispatch({ type: "PAGE_FAILED" });
      });
  }, [incidentId]);

  useEffect(() => {
    timelineSocket.connect();
    const unsubscribe = timelineSocket.onEvent((evt) => {
      if (evt.incidentId !== incidentId) return;
      dispatch({ type: "LIVE_EVENT", event: { ...evt, arrival: nextArrival() } });
    });
    return unsubscribe;
  }, [incidentId]);

  const loadOlder = useCallback(() => {
    if (!state.events.length) return;
    const oldest = Math.min(...state.events.map((evt) => evt.seq));
    dispatch({ type: "PAGE_REQUESTED" });
    fetchTimelinePage(incidentId, oldest)
      .then((page) => {
        dispatch({ type: "PAGE_RECEIVED", events: stamp(page.events) });
      })
      .catch(() => {
        dispatch({ type: "PAGE_FAILED" });
      });
  }, [incidentId, state.events]);

  return { state, loadOlder };
}
