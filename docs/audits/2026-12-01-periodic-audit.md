# Audit: periodic full audit and v10.26.0 reconcile (2026-12-01)

- **Baseline:** `e6064d6857d7871a6d51e3a5462caccfa5aba64e` (`main`, after PR #307).
- **Kind:** Full eight-area periodic audit (superseding freshness of `docs/audits/2026-11-23-full-openbando.md`).
- **Scope and method:** Verified static checks, Angular/tools typechecks, full Vitest suite, production Angular build, i18n and contrast gates, harness parity (`v10.26.0`), backlog integrity, and merged PRs #304–#307 (including their CI browser/e2e/race-browser runs). Checked means inspected, not defect-free.

## Per-area results

### code
`npm run check:conventions` (189 files, no unused exports), `npm run lint`, `npm run format:check`, `npm run check:tooling`, all four `tsc --noEmit` projects (`tsconfig.app.json`, `tools/examples`, `tools/i18n`, `tools/racing`), and `npx ng build` pass with zero errors.
- **Limits:** Local audit did not re-run Playwright browser shards (verified on PR #307 CI run 46137285430 and executed again on this PR's CI).

### logic
Full Vitest suite (89 spec files) passes across `core/`, `state/`, `services/`, `three/`, and `ui/` domain contracts; `check:i18n` passes (853 texts, 0 missing Italian); `check:contrast` passes (53 pairs AA 4.5:1).
- **Limits:** Unit tests and CI headless browser shards; physical device and visual/pointer reviews stay tracked on their owning records.

### tests
Ran `npx ng test --watch=false` (89 spec files passing). CI runs coverage enforcement (`coverage.enforce: true`), `e2e (1)`–`e2e (4)`, `race-browser` and `CodeQL` on every PR.
- **Limits:** No live external map/geocoder calls or real-hardware runs.

### documentation
Checked `AGENTS.md`, `design-system/README.md`, `docs/BACKLOG-RULES.md`, `docs/archive/reconciliation-2026.md` and `docs/backlog/steps.md` (reconciled to `v10.26.0`).
- **Limits:** Recorded clips and media updates remain tracked on their owning backlog items (`F-031`).

### harness
Reconciled `project-harness` from `v10.24.2` to `v10.26.0` (3 copied files byte-identical, `docs/backlog/steps.md` adapted, maintenance receipt re-recorded). `check-harness --strict`, `check:rules`, `check:rule-load`, `check:maintenance`, `check:integrations` and `check:audits` pass.
- **Limits:** `reviews.token` and `reviews.skills` remain tracked under `F-055-T03`; behaviour runner not invoked.

### security
Checked privacy rules (no private bando coordinates/addresses, neutral test coordinates only), `CodeQL` required check intact, and no secrets committed.
- **Limits:** Static inspection only; live CodeQL runs in PR CI.

### delivery
Verified PRs #304, #305, #306 and #307 merged on green CI (`check`, `e2e (1)`–`(4)`, `race-browser` all green on run 46137285430). Production bundle builds cleanly (`dist/openbando`).
- **Limits:** GitHub Pages deploy is triggered on merge to `main`.

### backlog
Verified source-owned records and tasks (`check:work` and `check:backlog` pass). Reconciled PRs #304–#307 (`B-060` closed in #306) in `docs/archive/reconciliation-2026.md`.
- **Limits:** Open PR #290 (`F-053`) and owner checks (`B-045`, etc.) remain tracked in their records.

## Checks performed

- `npx ng test --watch=false`, `npx ng build`, `npm run lint`, `npm run format:check`, `npm run check:tooling`
- `npx tsc -p tsconfig.app.json --noEmit --noUnusedLocals --noUnusedParameters` and tools tsconfigs (`examples`, `i18n`, `racing`)
- `npm run check:i18n`, `npm run check:contrast`, `npm run check:conventions`
- `node tools/check-harness.mjs --strict`, `npm run check:work`, `npm run check:backlog`, `npm run check:rules`, `npm run check:rule-load`, `npm run check:maintenance`, `npm run check:audits`, `npm run check:integrations`
- `npm run ci:status -- 304 305 306 307`

## Remaining risks and next actions

- Complete token and skills periodic reviews under `F-055-T03`.
- No audit guarantees all defects or dead code have been found.
