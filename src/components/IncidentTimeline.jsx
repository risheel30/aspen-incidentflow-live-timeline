import { useState } from "react";
import { useIncidentTimeline } from "../hooks/useIncidentTimeline.js";
import { buildActionPayload } from "../lib/actionTarget.js";
import { postIncidentAction } from "../lib/api.js";
import { TimelineEvent } from "./TimelineEvent.jsx";

export function IncidentTimeline({ incidentId }) {
  const { state, loadOlder } = useIncidentTimeline(incidentId);
  const [lastAction, setLastAction] = useState(null);

  async function submitAction(actionType) {
    const payload = buildActionPayload(incidentId, state.events, actionType);
    try {
      const res = await postIncidentAction(payload);
      setLastAction({ actionType, id: res.actionId, error: false });
    } catch (err) {
      setLastAction({ actionType, id: null, error: true });
    }
  }

  return (
    <section className="incident-timeline" data-testid="incident-timeline">
      <div className="timeline-controls">
        <button type="button" data-testid="load-older" onClick={loadOlder}>
          Load older events
        </button>
        <button
          type="button"
          data-testid="acknowledge"
          onClick={() => submitAction("acknowledge")}
        >
          Acknowledge
        </button>
        <button
          type="button"
          data-testid="escalate"
          onClick={() => submitAction("escalate")}
        >
          Escalate
        </button>
      </div>
      {state.loadingPage && (
        <div role="status" data-testid="timeline-loading">
          Loading timeline
        </div>
      )}
      {lastAction && !lastAction.error && (
        <div data-testid="action-result">
          {lastAction.actionType} submitted as {lastAction.id}
        </div>
      )}
      {lastAction && lastAction.error && <div role="alert">action failed</div>}
      <ul className="timeline-list" data-testid="timeline-list">
        {state.events.map((evt) => (
          <TimelineEvent key={evt.id} event={evt} />
        ))}
      </ul>
    </section>
  );
}
