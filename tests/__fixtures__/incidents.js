export const INCIDENTS = {
  "inc-1": { id: "inc-1", title: "Checkout latency spike", severity: "high", status: "active" },
  "inc-2": { id: "inc-2", title: "Login errors burst", severity: "medium", status: "active" }
};

export const TIMELINE = {
  "inc-1": [
    { id: "ev-101", incidentId: "inc-1", seq: 1, type: "opened", actor: "Aarav", body: "Incident opened for checkout latency" },
    { id: "ev-102", incidentId: "inc-1", seq: 2, type: "comment", actor: "Priya", body: "p95 latency above 4s on checkout service" },
    { id: "ev-103", incidentId: "inc-1", seq: 3, type: "severity", actor: "Priya", body: "Severity raised to high" },
    { id: "ev-104", incidentId: "inc-1", seq: 4, type: "comment", actor: "Vikram", body: "Rolled back deploy 2041 on checkout" },
    { id: "ev-105", incidentId: "inc-1", seq: 5, type: "ownership", actor: "Aarav", body: "Ownership moved to payments on-call" },
    { id: "ev-106", incidentId: "inc-1", seq: 6, type: "comment", actor: "Sneha", body: "Latency recovering on two pods" },
    { id: "ev-107", incidentId: "inc-1", seq: 7, type: "status", actor: "Sneha", body: "Status moved to monitoring" },
    { id: "ev-108", incidentId: "inc-1", seq: 8, type: "comment", actor: "Vikram", body: "Error rate back under threshold" }
  ],
  "inc-2": [
    { id: "ev-201", incidentId: "inc-2", seq: 1, type: "opened", actor: "Kabir", body: "Incident opened for login errors" },
    { id: "ev-202", incidentId: "inc-2", seq: 2, type: "comment", actor: "Meera", body: "Token service returning 500 in bursts" },
    { id: "ev-203", incidentId: "inc-2", seq: 3, type: "severity", actor: "Kabir", body: "Severity set to medium" },
    { id: "ev-204", incidentId: "inc-2", seq: 4, type: "comment", actor: "Meera", body: "Restarted token service replicas" }
  ]
};
