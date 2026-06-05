export function TimelineEvent({ event }) {
  return (
    <li
      className="timeline-event"
      data-testid={`timeline-event-${event.id}`}
      data-event-id={event.id}
      data-event-seq={event.seq}
      data-event-incident={event.incidentId}
    >
      <span className="event-type">{event.type}</span>
      <span className="event-actor">{event.actor}</span>
      <span className="event-body">{event.body}</span>
    </li>
  );
}
