import { useState } from "react";
import { IncidentTimeline } from "./components/IncidentTimeline.jsx";

const TABS = [
  { id: "inc-1", title: "Checkout latency spike" },
  { id: "inc-2", title: "Login errors burst" }
];

export function App() {
  const [activeId, setActiveId] = useState("inc-1");

  return (
    <main>
      <nav className="incident-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            data-testid={`tab-${tab.id}`}
            aria-pressed={tab.id === activeId}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.title}
          </button>
        ))}
      </nav>
      <IncidentTimeline incidentId={activeId} />
    </main>
  );
}
