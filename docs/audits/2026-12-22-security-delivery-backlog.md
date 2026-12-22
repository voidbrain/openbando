# Audit: security, delivery and backlog, 2026-12-22

## Baseline

Commit `573e68d23938cc6211afc9173cb3403fb963f9c0` (`main`, after PR #343). Scoped audit of security, delivery and backlog. The other five areas keep the evidence of the full audit of the day before, [2026-12-21](2026-12-21-full.md) at `e695a49`: only records, archives and audit files changed since.

## Scope and method

The full audit of 2026-12-21 checked security with a dependency audit, the alert counts and one search for keys. This one goes deeper on privacy: metadata of every tracked image, video and compiled file; coordinates, addresses, keys and home paths in every tracked text file; the history of `main`; what a hidden bando still carries; every network call and stored value of the app; the PHP proxies, the race relay and the telemetry bridge; the published site. Searches ran in Python with a positive control, after a first `git grep` pass missed a string known to be there. No private value is written here. Reviewed by one agent; no product file changed.

## Results

| Area | Result | Evidence | Limits |
|---|---|---|---|
| security | checked | No key in the tree or, for the common key formats, in history; no tracked image or video holds a GPS position; the three place-hidden examples have origin 0, 0 and no map area; the demo log sits at the neutral 1°N 1°E; the published site serves the same files and answers 404 for the removed ones. Bridge run with simulated data, `shareCopy` run on an invented bando. 0 open code-scanning, Dependabot and secret-scanning alerts; actions pinned by commit; workflow token read-only by default; `deps:audit` clean; race relay tests 3/3 | Proxies read, not run; whether one is deployed is not known. Bridge not tried from a real browser. History searched for known formats and known places, not every blob read. Guide clips: one of 14 watched |
| delivery | checked | Runs on `main` read: Pages deploy of #343 green (`50793676331`), so finding 1 of the previous audit is cleared; scheduled Maintenance freshness failed again (`50871646139`), on the maintenance receipt this time. Logs of the failed `check` jobs of the open PRs read | The next deploy was not seen; it runs the same gate |
| backlog | checked | `check:work`, `check:backlog`, `check:dependencies`, `check:queue`, `check:overlap`; every open step's status and dependencies listed; the records of the open PRs and about ten others read; B-009 and B-028 closed on their recorded evidence; F-053's note corrected | The other records were checked by the tools only; F-041 is still over the record budget |

## Findings

| ID | Kind | Finding | Record |
|---|---|---|---|
| audit-2026-12-22-1 | Confirmed defect | A hidden export keeps the bando's name in the file and in the file name. The search and Alt+click name a bando from the map: a street or building, or the clicked coordinates when the lookup fails | B-065 (P1) |
| audit-2026-12-22-2 | Confirmed defect | The telemetry bridge accepts a WebSocket from any page's Origin and sends the live position. A compiled copy of it is tracked | B-067 (P2) |
| audit-2026-12-22-3 | Owner decision | The choice not to purge history (B-027) was made about one photo; the history holds more of the same kind. The tree and the site hold none | B-066 (P2) |
| audit-2026-12-22-4 | Confirmed by reading, impact depends on a deployment | The map-data proxy never deletes a cached area, has no request limit and accepts a request without an Origin | B-068 (P3) |
| audit-2026-12-22-5 | Confirmed, delivery | The maintenance receipt of 2026-12-14 expired on 2026-12-21 at 15:16 UTC, so `check:maintenance` fails on every PR and would stop the next Pages deploy. A new receipt needs a timed harness reconciliation from the last seven days (`maintenance.requireMeasurement`); the newest is of 2026-12-10. The harness update provides one | F-098-T01 |
| audit-2026-12-22-6 | Context | In `ci.yml` the audit and maintenance gates come before lint, unit tests and build in the same job. When one is overdue, a PR's code is never tested by CI and only the browser jobs run: this happened to the four coding PRs of 2026-12-21. A green browser run does not stand in for them | Report only: order set with F-098-T01 or F-099 |
| audit-2026-12-22-7 | Clue | A hidden copy also keeps the model's bearing and its real ground heights. Someone with public elevation data might match the ground to a place. Not tried; the ground is carried on purpose so that flights fit | Report only |
| audit-2026-12-22-8 | Context | The map, elevation and building services receive the area a pilot looks at, as any map does. Whether the app tells the pilot was not checked | Report only; the Alt+click lookup is in B-065-T01 |

## Recommendations

- F-098-T01 first: it reopens the way for every other PR.
- Then B-065: the button promises a copy without its place.
- B-066 needs only an answer from the owner.

## Backlog references

New: B-065, B-066, B-067, B-068. Closed: B-009, B-028. Corrected: F-053. Existing: F-098-T01 (harness update, receipt), F-099 (records-only PRs skip heavy CI, #345), F-056 (threat map of the AI proxy), F-061 (key rotation, owner), B-027 (closed).

## Checks performed

- `check:freshness`, `check:audits`, `check:maintenance` (fails, finding 5), `check:work`, `check:backlog`, `check:dependencies`, `check:queue`, `check:overlap`, `check:rules`, `check:rule-load`, `check:tooling`, `check:integrations`, `check:media`, `deps:audit`, `test:race-relay`
- The searches and runs named under "Scope and method"; the site's index, catalogues, hidden examples and removed paths over HTTP
- The six older open PRs were reviewed without changing them; the verdicts went to the coordinator

## Deferred work

F-098-T01, B-065-T01, B-066-T01 (owner), B-067-T01, B-068-T01. The ordering of the CI gates (finding 6).

## Limits

No audit guarantees that all defects have been found. The limits per area are in the table.
