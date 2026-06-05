import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { server, resetPageDelays, resetRequestLog } from "./__fixtures__/server.js";
import { timelineSocket } from "../src/lib/ws.js";
import { App } from "../src/App.jsx";

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  server.resetHandlers();
  resetPageDelays();
  resetRequestLog();
  timelineSocket.reset();
});
afterAll(() => server.close());

function getRenderedIds() {
  return screen
    .getAllByTestId(/timeline-event-/)
    .map((node) => node.getAttribute("data-event-id"));
}

describe("incidentflow smoke", () => {
  test("initial load renders the most recent history for the first incident", async () => {
    render(<App />);
    await screen.findByTestId("timeline-event-ev-108");
    const ids = getRenderedIds();
    expect(ids).toContain("ev-105");
    expect(ids).toContain("ev-108");
    expect(ids).toHaveLength(4);
  });

  test("load older brings in earlier history", async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByTestId("timeline-event-ev-108");
    await user.click(screen.getByTestId("load-older"));
    await screen.findByTestId("timeline-event-ev-101");
    expect(getRenderedIds()).toHaveLength(8);
  });

  test("a live pushed event shows up in the timeline", async () => {
    render(<App />);
    await screen.findByTestId("timeline-event-ev-108");
    timelineSocket.push({
      id: "ev-109",
      incidentId: "inc-1",
      seq: 9,
      type: "comment",
      actor: "Priya",
      body: "Cache hit ratio back to normal"
    });
    await screen.findByTestId("timeline-event-ev-109");
    expect(screen.getByText(/Cache hit ratio back to normal/)).toBeInTheDocument();
  });

  test("switching tabs shows the other incident's history", async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByTestId("timeline-event-ev-108");
    await user.click(screen.getByTestId("tab-inc-2"));
    await screen.findByTestId("timeline-event-ev-204");
    expect(screen.getByText(/Restarted token service replicas/)).toBeInTheDocument();
  });

  test("acknowledge click submits an action and shows the result line", async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByTestId("timeline-event-ev-108");
    await user.click(screen.getByTestId("acknowledge"));
    await screen.findByTestId("action-result");
    expect(screen.getByTestId("action-result").textContent).toMatch(/acknowledge submitted/);
  });
});
