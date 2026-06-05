export function latestEvent(events) {
  if (!events || events.length === 0) return null;
  return events[events.length - 1];
}

export function buildActionPayload(incidentId, events, actionType) {
  const target = latestEvent(events);
  return {
    incidentId,
    actionType,
    targetEventId: target ? target.id : null,
    targetSeq: target ? target.seq : null
  };
}
