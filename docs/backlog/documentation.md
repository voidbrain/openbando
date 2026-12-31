# Documentation consistency

Read before you change documentation or close a record that changed behaviour. Part of the [backlog rules](../BACKLOG-RULES.md).

## Documentation consistency

README summarizes capabilities; AGENTS directs repository work, with per-area rules in [docs/agents/areas/](../agents/areas.md) (one file per area); BACKLOG-RULES and `docs/backlog/` own backlog procedure; BACKLOG is the generated ledger (sources: `docs/work/records/<ID>.md`, `npm run work:build`) with the quick lifecycle legend. The [design system](../../design-system/README.md) and its component guides own application UI conventions and explicitly scoped component exceptions; the mascot and wordmark guides own art requirements. User instructions take precedence. Dated archives, audits and draft articles preserve context and do not override current rules. Generated guide pages follow the tour and its generator; regenerating Markdown does not regenerate clips. <!-- project -->

When changing shared rules, reconcile linked summaries and scoped exceptions in the same PR. The design system's no-emoji rule covers the application UI: backlog markers are permitted. Scope red navigation and selection exceptions explicitly; do not generalize them into new UI colours. <!-- project --> Keep historical evidence dated rather than rewriting it as current verification.

For **every modification**, including a backlog-only edit, check README, AGENTS and its area notes, BACKLOG, BACKLOG-RULES, the design-system and component guides and the mascot and style guides that apply for affected claims, rules, links and exceptions. Update every affected document in the same PR; do not edit an unaffected file merely to mark it reviewed. Preserve user changes. State the consistency check and any outstanding discrepancy in the PR validation notes. A backlog state change can require README or guide corrections even when code did not change. <!-- project -->

A page names what exists: a path, a link, an `npm run` script. A change that renames, moves or removes a tool, a route, a script or a setting that a page names updates that page in the same PR. `check:rules` (`page-names-exist`) names each gone one with its page and line; the count of a page only goes down.

On every change or review, actively reassess whether each affected status, next action, human dependency, blocker, verification result/date and PR evidence can advance. When the next action is authorized and feasible, perform it; do not merely rewrite an “Agent can…” reminder or stop at a review. Pause only for an actual dependency or missing required human evidence, record it explicitly, and continue independent authorized work. Never advance a state without the required evidence.

Run `npm run check:backlog` after every ledger edit. CI validates active signal widths, remaining-effort colours, words and rationale, visible titles, human cues and all three recap rows on every record, collapsed next actions and metadata, dates, unique IDs, status/priority cues and balanced details. Historical archives remain outside this active-layout schema.

## Top-level documents

- Keep top-level docs (`README.md`, `docs/README.md`, `docs/INSTALL.md`, `docs/STYLE-GUIDE.md`, and general guides) concise (~150–200 lines max) and clearly structured as entry points.
- Move feature-specific, platform-specific, or deep technical details into dedicated topic files under `docs/<topic>/` (e.g. `docs/install/`, `docs/design/`, `docs/architecture/`) and link to them.
- Keep docs current and free of backlog IDs or "not yet shipped / planned" lists; document shipped behavior and point to `docs/areas.json` & [docs/BACKLOG.md](../BACKLOG.md) where needed.
