<!-- Written by tools/coverage-table.mjs from the coverage summary: run the tests with coverage, then the script. -->

# Code coverage

How much of the code the unit tests run, per folder. It says what ran, not that the behaviour is checked; branches say the most. A table to find untested parts, never a number to hit: CI reports fresh coverage; optional enforcement fails regressions against the main-branch baseline.

| Folder | Files | Lines | Statements | Branches | Functions |
|---|---|---|---|---|---|
| `src/app/core/` | 75 | 94.0 % | 91.1 % | 82.5 % | 90.9 % |
| `src/app/three/` | 23 | 71.0 % | 70.4 % | 59.5 % | 67.1 % |
| `src/app/services/` | 33 | 43.4 % | 41.7 % | 36.1 % | 44.1 % |
| `src/app/state/` | 7 | 88.7 % | 84.2 % | 73.7 % | 81.2 % |
| `src/app/ui/` | 49 | 4.1 % | 4.1 % | 2.6 % | 3.4 % |
| **all** | 192 | 56.3 % | 55.2 % | 48.8 % | 52.0 % |

## Browser tests

What the browser tests ran (Chromium, mapped to the sources; lines only).

| Folder | Files | Lines | Statements | Branches | Functions |
|---|---|---|---|---|---|
| `src/app/core/` | 72 | 69.1 % | 69.1 % | – | – |
| `src/app/three/` | 22 | 90.0 % | 90.0 % | – | – |
| `src/app/services/` | 32 | 60.4 % | 60.4 % | – | – |
| `src/app/state/` | 7 | 94.3 % | 94.3 % | – | – |
| `src/app/ui/` | 50 | 77.3 % | 77.3 % | – | – |
| **all** | 183 | 73.6 % | 73.6 % | – | – |

## Combined

What unit or browser tests ran, each line counted once (lines only).

| Folder | Files | Lines | Statements | Branches | Functions |
|---|---|---|---|---|---|
| `src/app/core/` | 75 | 95.4 % | 95.4 % | – | – |
| `src/app/three/` | 23 | 95.2 % | 95.2 % | – | – |
| `src/app/services/` | 33 | 73.0 % | 73.0 % | – | – |
| `src/app/state/` | 7 | 97.9 % | 97.9 % | – | – |
| `src/app/ui/` | 50 | 77.2 % | 77.2 % | – | – |
| **all** | 188 | 85.4 % | 85.4 % | – | – |

## Files no unit test runs

- `src/app/three/`: `orbit-controls.ts`
- `src/app/services/`: `backup.service.ts`, `example-bandos.service.ts`, `export.service.ts`, `live-link.service.ts`, `log-parse.worker.ts`, `race-links.service.ts`
- `src/app/ui/`: `dom.ts`, `float-box.ts`, `mascot.ts`, `stacking.ts`, `toast-host.ts`, `tour-overlay.ts`, `version-badge.ts`, `panel/canvas-widget.ts`, `panel/panel.ts`, `panels/attitude-panel.ts`, `panels/blackbox-panel.ts`, `panels/features-panel.ts`, `panels/flights-panel.ts`, `panels/fly-panel.ts`, `panels/guide-panel.ts`, `panels/help-panel.ts`, `panels/live-panel.ts`, `panels/path-panel.ts`, `panels/racing-controls.ts`, `panels/radio-panel.ts`, `panels/render-panel.ts`, `panels/simulator-panel.ts`, `panels/speed-panel.ts`, `panels/timeline-panel.ts`, `panels/video-panel.ts` and 18 more
