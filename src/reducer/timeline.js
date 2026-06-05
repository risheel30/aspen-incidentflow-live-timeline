export const initialTimelineState = {
  incidentId: null,
  events: [],
  loadingPage: false
};

export function mergeEvents(existing, incoming) {
  const byId = new Map();
  for (const evt of existing) {
    byId.set(evt.id, evt);
  }
  for (const evt of incoming) {
    if (!byId.has(evt.id)) {
      byId.set(evt.id, evt);
    }
  }
  const merged = Array.from(byId.values());
  merged.sort((a, b) => a.receivedAt - b.receivedAt);
  return merged;
}

export function timelineReducer(state, action) {
  switch (action.type) {
    case "VIEW_INCIDENT":
      return { incidentId: action.incidentId, events: [], loadingPage: false };
    case "PAGE_REQUESTED":
      return { ...state, loadingPage: true };
    case "PAGE_RECEIVED":
      return {
        ...state,
        loadingPage: false,
        events: mergeEvents(state.events, action.events)
      };
    case "PAGE_FAILED":
      return { ...state, loadingPage: false };
    case "LIVE_EVENT":
      return {
        ...state,
        events: mergeEvents(state.events, [action.event])
      };
    default:
      return state;
  }
}
