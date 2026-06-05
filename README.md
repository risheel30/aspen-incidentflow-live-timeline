# incidentflow substrate

Small React frontend for an incident management timeline. On-call engineers watch a live incident timeline where new events stream in while older history loads through pagination. Acknowledge and escalate actions submit against the current incident context.

## Local run

```bash
npm install
npm test
```

Smoke tests in `tests/test_smoke.test.jsx` walk the normal flows: initial history load, loading older pages, a live event arriving, switching incident tabs, and submitting an acknowledge action.

## Layout

- `src/App.jsx` incident tabs
- `src/components/` timeline view and event rows
- `src/hooks/` timeline data hook
- `src/reducer/` timeline state
- `src/lib/` api, socket, action payload, clock
- `tests/__fixtures__/` MSW handlers and seed data
