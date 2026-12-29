# Multipath racing and Fly

Area notes for OpenBando ([index](../areas.md)). Read before you change this area; the rules and lessons here are as binding as AGENTS.md. More: [flights and replay](flights.md).

### Multipath racing

- `core/racing/race.ts` defines bounded local-metre packages, common gate lap detection, interpolation and compatibility tags. Never put GPS fields or stream credentials into a race package. Tags catch accidental geometry/model-scale mismatches; they are not authentication.
- `RaceService` has its own clock/metadata and derives local tracks from FlightService. Do not advance PlaybackService/video clocks from racing. Shared tracks retain their exported coordinates: never re-project them through local GPS calibration. A site geometry/scale change clears external tracks and disconnects links.
- `RaceLinksService` owns independent WS/SSE sources and optional authenticated room snapshots. Incoming/outgoing limits, stale hiding, disconnect cleanup and opt-in broadcasting are part of the feature. The single LiveLinkService remains unchanged. Tokens live in memory and Authorization headers, never query strings/localStorage.
- `RaceRenderer` draws identity-colour non-colliding ghosts in every scene view; normal path heat colours remain outside racing. Throttle trail rebuilds, not live ghost freshness. Closed-loop timings are GPS estimates, not official timing or anti-cheat.
- `docs/racing/README.md` documents the server-free and optional relay workflows and field limitations. Relay runs separately via `npm run race:relay`; no server is provisioned by the app. `npm run test:race-relay` and `npx tsc -p tools/racing/tsconfig.json` are required alongside normal checks. The focused race-browser PR job runs alongside the full-guide browser shards.

### Fly entry

- Saved-bando Fly opens telemetry except Live link and selects 3D without arming. Keep Flights below Video and preserve timeline’s bottom anchor. Views has a close button; its bottom menu remains reachable. Video loading feedback lasts until decoded data/canplay and becomes an error on decode failure.
- Fly checklist (F-018, `ui/panels/fly-panel.ts`, steps in `core/fly-guide.ts`): Replay / Simulator / Live routes, each step ticked from app state (logs, video, sync, controller, simulator panel, armed, live status), route and skipped steps in `abando-fly-guide`. It opens panels only: it never arms the simulator or connects the live link. Saved-bando Fly opens it beside the replay workspace. The guide step `fly-checklist` shows it (marks `fly-routes`, `fly-route-<id>`, `fly-steps`); there is no separate step per route.

### A check by eye

- Villetta check (demo flight, 1:16.5): the path's position matches the video (greenhouse frame left, Annex right, looking north); the camera heading is about 10–15° right of the video's. Re-check once the model is refined from photos.
