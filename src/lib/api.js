export async function fetchTimelinePage(incidentId, beforeSeq) {
  const suffix = beforeSeq == null ? "" : `?before=${beforeSeq}`;
  const res = await fetch(`/api/incidents/${incidentId}/timeline${suffix}`);
  if (!res.ok) throw new Error(`timeline fetch failed ${res.status}`);
  return res.json();
}

export async function postIncidentAction(payload) {
  const res = await fetch("/api/incident-actions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`action failed ${res.status}`);
  return res.json();
}
