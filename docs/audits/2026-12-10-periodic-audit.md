# Audit: periodic full audit with the v12.7.0 reconcile (2026-12-10)

- **Baseline:** `23c2a8cdcc10224d85c9ae16e1286dbe9feeaff4` (`main`, after PR #311), plus the reconcile in PR #312.
- **Kind:** Full eight-area periodic audit (supersedes the freshness of `docs/audits/2026-12-01-periodic-audit.md`).
- **Scope and method:** Ran the static checks, conventions, i18n, the Angular build and unit tests, harness parity at v12.7.0, the backlog checks and the dependency audit, and read the CI of the PRs merged since the last audit. Checked means inspected, not defect-free. Reviewed by an agent in NERV Queue B batch 3.

## Per-area results

### code
`npm run check:conventions` (189 files, no unused exports; `docs/entities.json` registers flight, block, race and radio mapping), `lint`, `format:check` and `build` (`dist/openbando`) pass.
- **Limits:** The entity registry is a first pass over `src/app/core`. It found two small types declared more than once: the point `Pt` in `elements.ts`, `footprint.ts`, `measure.ts` and `scatter.ts`, and `Vec` in `math3d.ts` and `shapes.ts` (finding 2).

### logic
The core geometry, flight, race, radio and guide logic runs in the unit suite.
- **Limits:** Unit tests only in this run. The WebGL browser suite and the race relay ran in CI on #311 (every check passed), not locally.

### tests
`npm test -- --watch=false`: 605/605 passed.
- **Limits:** The browser suite (four shards) and race-browser were not run locally; they run in CI on this PR.

### documentation
Checked `AGENTS.md`, `docs/BACKLOG-RULES.md` and the adapted `docs/backlog/` pages after the reconcile (three-way merged from v10.27.0 to v12.7.0, project lines kept, the records row's project note kept and marked).
- **Limits:** The public guide pages were not re-read against the app.

### harness
Reconciled from v10.27.0 to v12.7.0 (PR #312): 24 copied files updated, 8 tools added, 12 adapted files merged, `.github/dependabot.yml` added. `check-harness --strict` against the v12.7.0 tag: copied files match. `check:rules`, `check:rule-load`, `check:tooling`, `check:integrations` pass; maintenance review recorded after the timed reconcile.
- **Limits:** No behaviour model run (the reconcile changes no project rule).

### security
`deps:audit` reports no high or critical finding in production dependencies. A grep for committed keys, secrets, tokens and passwords finds none. The five actions of the Pages deploy workflow were pinned to commits in this PR (setup-node v4.4.0, checkout v4.4.0, configure-pages v5.0.0, upload-pages-artifact v3.0.1, deploy-pages v4.0.5), resolved from the actions' own repositories.
- **Limits:** Static inspection; no live penetration test of the Pages site.

### delivery
PRs #308 to #311 merged with every check passing. The Pages deploy last succeeded on 2026-12-04. The daily Maintenance freshness workflow failed on 2026-12-08 and 2026-12-09 because the weekly review was stale; this reconcile records it again. Open: PR #290 (F-053).
- **Limits:** The deployed site was not opened.

### backlog
`check:work`, `check:backlog` and `check:overlap` pass. F-058 was split into four steps:
- T01: this reconcile.
- T02: built views and the UI baseline, after the Harness.
- T03: records as JSON with feature plans and the queue order.
- T04: the axe pass per route.

The F-058 record's Next line named F-057-T01 by mistake; it now names F-058's own steps.
- **Limits:** Only F-058 was re-read in full; the other 22 records were checked by the tools.

## Findings

- **audit-2026-12-10-1**: The weekly maintenance review went stale on 2026-12-08 and the daily workflow failed twice before it was renewed (fixed in #312).
- **audit-2026-12-10-2**: `Pt` is declared in four core modules and `Vec` in two. They are small geometry types and may differ on purpose; B-061 settles them, either as one type or as separate names.
- **audit-2026-12-10-3**: Records as JSON need feature plans, which this project has off; F-058-T03 owns that.

## Checks performed

- `npm run check:conventions`, `lint`, `format:check`, `check:tooling`, `check:i18n`, `check:conflict-markers`, `check:overlap`, `deps:audit`
- `npm test -- --watch=false`, `npm run build`
- `node tools/check-harness.mjs --strict` (template at v12.7.0), `check:work`, `check:backlog`, `check:rules`, `check:rule-load`, `check:maintenance`, `check:audits`, `check:integrations`

## Remaining risks and next actions

- F-058-T03 and F-058-T04 can start now; F-058-T02 waits for the Harness.
- No audit guarantees all defects or dead code have been found.
