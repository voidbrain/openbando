# Closed backlog — 2026

Closed records, moved from the [active backlog](../BACKLOG.md) with their full history. Dated evidence, not current status.

One file per year; records follow their closing date, under a heading per day.

<!-- archive-recap:start -->
## Weekly closure recaps

Closed records in this archive, grouped by closing date (Monday–Sunday). Links open the first section for that week; current status stays in the active backlog.

| Closing week | Features closed | Bugs closed |
|---|---:|---:|
| [2026-12-28 – 2027-01-03](#archive-week-2026-12-28) | 5 | 12 |
| [2026-12-21 – 2026-12-27](#archive-week-2026-12-21) | 6 | 8 |
| [2026-12-14 – 2026-12-20](#archive-week-2026-12-14) | 5 | 1 |
| [2026-11-23 – 2026-11-29](#archive-week-2026-11-23) | 6 | 5 |
| [2026-11-02 – 2026-11-08](#archive-week-2026-11-02) | 1 | 5 |
| [2026-10-26 – 2026-11-01](#archive-week-2026-10-26) | 27 | 24 |
<!-- archive-recap:end -->

## Closed 27–29 October 2026, before the record layout

| ID | Item | Closure evidence | PR |
|---|---|---|---|
| B-004 | Warehouse wall/terrain flicker | User confirmed on 27 October 2026 that the warehouse/ground intersection looks correct. | [#100](https://github.com/voidbrain/openbando/pull/100) |

B-001 was reopened later on 28 October after a new failed browser run. Its earlier acceptance below is historical; the active backlog records the new investigation and correction.

Closed priorities use a neutral grey square (◻️) while retaining their original P1/P2/P3 label. Historical closure records keep this appearance; reopening restores the coloured priority cue in the active backlog.

Opened dates refer to first entry in the backlog, not the potentially earlier original bug report.

User visual/functional acceptance on 28 October 2026 closes these items. B-013 is supported by the complete successful [PR #116 CI run](https://github.com/voidbrain/openbando/actions/runs/40595652166), including all unit and browser jobs. Historical next-action text below is retained as context, not outstanding work. F-008 and F-012 stay active only for the new B-011 notes.

| ID | Priority | Status | Item | Historical scope / evidence | PR / evidence | Opened | Verification | Closed |
|---|---|---|---|---|---|---|---|---|
| B-001 | ◻️ P1 | Closed | [3D guide timeout](../audits/2026-10-27.md#b-001--3d-guide-timeout) | Action-level failure diagnostics now identify the guide operation and phase. Use a complete PR browser run to diagnose any remaining timeout; sharding and a shorter AI prompt did not establish a fix. | [#98](https://github.com/voidbrain/openbando/pull/98), [#99](https://github.com/voidbrain/openbando/pull/99) (mitigations); [#103](https://github.com/voidbrain/openbando/pull/103) (diagnostics); [CI](https://github.com/voidbrain/openbando/actions/runs/40546232814) (failed) | 2026-10-27 | Human · 2026-10-28 · accepted in conversation | 2026-10-28 |
| B-005 | ◻️ P2 | Closed | Hill gallery road and portals | User reports visible flickering inside the Playground hill tunnel on 27 October 2026 (screenshot shows horizontal stripes). The vault shell and slab duplicated the floor at the same height; the shell no longer draws that bottom face. Verify a close moving view. Review road/terrain junction and both tunnel ends from above, front, rear and both sides on sloped terrain; compare with [bug reference](working-plan/bugs/bug1.jpg). Road draping and cuts have automated tests, but visual confirmation is pending. | [#93](https://github.com/voidbrain/openbando/pull/93) (road); [#96](https://github.com/voidbrain/openbando/pull/96) (tunnel connections); [#109](https://github.com/voidbrain/openbando/pull/109) (merged; visual/browser verification pending) | 2026-10-27 | Human · 2026-10-28 · accepted in conversation | 2026-10-28 |
| B-006 | ◻️ P2 | Closed | Road overlaps | Check priority and flicker on slopes in both draw orders, including [reference](working-plan/bugs/bug2.jpg); automated geometry/priority coverage exists. | [#70](https://github.com/voidbrain/openbando/pull/70) (road overlaps); [#93](https://github.com/voidbrain/openbando/pull/93) (draping) | 2026-10-27 | Human · 2026-10-28 · accepted in conversation | 2026-10-28 |
| B-007 | ◻️ P2 | Closed | Basement lighting and connections | User reports the warehouse basement looks correct on 27 October 2026; independently verify other lighting and tunnel/room connections. Inspect shadows under G and through its opening; fly through openings to overlapping box rooms and curved tunnels. Test independently sized and rotated basements. | [#92](https://github.com/voidbrain/openbando/pull/92) (shadows); [#94](https://github.com/voidbrain/openbando/pull/94), [#96](https://github.com/voidbrain/openbando/pull/96) (connections) | 2026-10-27 | Human · 2026-10-28 · accepted in conversation | 2026-10-28 |
| B-008 | ◻️ P2 | Closed | Flight descent smoothing | Compare the demo CSV descent with its corresponding video; unit coverage does not verify the visual result. | — | 2026-10-27 | Human · 2026-10-28 · accepted in conversation | 2026-10-28 |
| B-010 | ◻️ P1 | Closed | Tunnel unit test timeout in CI | The `check` job in PR #103 timed out in `site-model.spec.ts` after 5 seconds. The test now reuses the rendered model and uses a smaller grid containing the whole hill and both tunnel portals; the next check passed, while the complete browser run remains in progress. | [#103 CI](https://github.com/voidbrain/openbando/actions/runs/40555115536) (failed); [#104 CI](https://github.com/voidbrain/openbando/actions/runs/40556707739) (check passed; run in progress) | 2026-10-27 | Human · 2026-10-28 · accepted in conversation | 2026-10-28 |
| B-012 | ◻️ P2 | Closed | Villetta store central columns and annex walls | Release 10 provides a 1 m clear gap between indoor column faces, removes the duplicate south partition, extends the south wall after its first opening and raises the east segments to the first floor while retaining both openings. Check the fresh example and avoid overwriting saved copies. | [#109](https://github.com/voidbrain/openbando/pull/109) (merged; visual/browser verification pending) | 2026-10-27 | Human · 2026-10-28 · accepted in conversation | 2026-10-28 |
| B-013 | ◻️ P1 | Closed | Vault floor regression times out in CI | The vault geometry test timed out at five seconds in CI. Test the actual underground geometry directly instead of building the entire scene and meadow; rerun CI without increasing the timeout. | [#111](https://github.com/voidbrain/openbando/pull/111) (test optimization; CI pending) | 2026-10-27 | Unit/integration + Browser/accessibility · 2026-10-27 · [complete CI passed](https://github.com/voidbrain/openbando/actions/runs/40595652166); Human · 2026-10-28 · accepted CI evidence | 2026-10-28 |
| F-007 | ◻️ P2 | Closed | Villetta against survey and photos | Release 9 moves the greenhouse end frame from the annex-side end to the opposite end; review its structure against IMG_4341. Check annex walls/openings, centre roof strip, ladder cabin, east walkway and estimated dimensions against the [archived survey](working-plan/working-plan-2026-10-27.md#bando-villetta--specs) and fresh example. Do not overwrite existing user copies. | [#106](https://github.com/voidbrain/openbando/pull/106) (frame relocation; visual review pending) | 2026-10-27 | Human · 2026-10-28 · accepted in conversation | 2026-10-28 |
| B-014 | ◻️ P2 | Closed | First video shows Sync again | Saved offsets are restored automatically for a matching flight and file; the action is consistently labelled Auto-sync. Verify first load and restored offsets in the browser. | [#112](https://github.com/voidbrain/openbando/pull/112) (fix; browser checks pending) | 2026-10-27 | Human · 2026-10-28 · accepted in conversation | 2026-10-28 |
| B-015 | ◻️ P2 | Closed | Welcome mascot resumes instead of restarting | The mascot restarts at the first frame when Welcome opens. Verify reopening and reduced-motion behavior in a browser. | [#112](https://github.com/voidbrain/openbando/pull/112) (fix; browser checks pending) | 2026-10-27 | Human · 2026-10-28 · accepted in conversation | 2026-10-28 |

### Completed maintenance and documentation

Closed on 28 October after checking the merged documentation and recorded verification evidence. Pending product/media work remains in the active backlog; closing these maintenance records does not close those features.

| Signal | Change | PR / evidence | Status | Verification | Closed |
|:---:|---|---|---|---|---|
| 🔵 | Replace ambiguous Verify/Done statuses with Implemented/Verified/Closed; record verification date, method, result and evidence separately from ledger review. | [#120](https://github.com/voidbrain/openbando/pull/120) | Closed | Documentation · 2026-10-28 · table schema checked | 2026-10-28 |
| 🔵 | Follow-up code/documentation audit; refresh CI evidence and generated guide text without claiming clip regeneration. | [#125](https://github.com/voidbrain/openbando/pull/125); [audit](../audits/2026-10-28.md) | Closed | Documentation · 2026-10-28 · audit report and evidence checked; remaining media work tracked separately in F-011 | 2026-10-28 |
| 🔵 | Add first-column status signals with a legend; retain written status and separate priority, and preserve ID ordering. | [#126](https://github.com/voidbrain/openbando/pull/126) | Closed | Documentation · 2026-10-28 · row/legend consistency checked | 2026-10-28 |
| 🔵 | Add distinct priority shapes beside P1/P2/P3 and document the separate status/priority cues. | [#127](https://github.com/voidbrain/openbando/pull/127) | Closed | Documentation · 2026-10-28 · priority labels, markers and table widths checked | 2026-10-28 |
| 🔵 | Use neutral grey priority markers for Closed and Blocked items, retaining historical P1/P2/P3; apply to the closed archive and document reopening behavior. | [#128](https://github.com/voidbrain/openbando/pull/128) | Closed | Documentation · 2026-10-28 · closed priorities and table widths checked | 2026-10-28 |
| 🔵 | Add compact lifecycle legend with requirements, conditional transitions and priority-cue effects. | [#129](https://github.com/voidbrain/openbando/pull/129) | Closed | Documentation · 2026-10-28 · six statuses and transition/colour rules reviewed | 2026-10-28 |
| 🔵 | Add final Human action required column to bugs/features, retaining user legend edits and distinguishing human dependencies from agent work. | [#130](https://github.com/voidbrain/openbando/pull/130) | Closed | Documentation · 2026-10-28 · all 23 rows and original-field preservation checked | 2026-10-28 |
| 🔵 | Repair maintenance table formatting and archive completed documentation changes. | [#131](https://github.com/voidbrain/openbando/pull/131) | Closed | Documentation · 2026-10-28 · eight contiguous six-column rows checked; active bug/feature rows preserved | 2026-10-28 |
| 🔵 | Consolidate backlog maintenance rules and add a repeatable PR/CI and stale-state review procedure. | [#132](https://github.com/voidbrain/openbando/pull/132) | Closed | Documentation · 2026-10-28 · merged #132 reviewed; rule links and product-row preservation checked | 2026-10-28 |
| 🔵 | Reconcile README, AGENTS, design/mascot/racing guides and backlog ownership, exceptions and stale status references. | [#133](https://github.com/voidbrain/openbando/pull/133) | Closed | Documentation + Browser/accessibility · 2026-10-28 · merged #133 reviewed; all jobs passed in [CI](https://github.com/voidbrain/openbando/actions/runs/40664998050) | 2026-10-28 |
| 🔵 | Adopt the project-harness template: the backlog, freshness, CI-status and conventions tools became its v1.1.1 copies with settings in `.harness.json`, plus `check-harness`; output unchanged. | [#195](https://github.com/voidbrain/openbando/pull/195) | Closed | Script + Browser/accessibility · 2026-10-29 · check output identical before/after; all jobs passed in [CI](https://github.com/voidbrain/openbando/actions/runs/40868129641) | 2026-10-29 |
| 🔵 | Harness template 1.2.0: `tools/check-harness.mjs` copied (warns when the template clone is missing, behind, ahead, dirty or unreachable), the AGENTS Work-tracking bullet reconciled (pull the template first), `.harness.json` on 1.2.0. | [#196](https://github.com/voidbrain/openbando/pull/196) | Closed | Script · 2026-10-29 · `check:freshness` reported "Harness: on template v1.2.0"; all required jobs passed in [CI](https://github.com/voidbrain/openbando/actions/runs/40870198301) | 2026-10-29 |
| 🔵 | Harness template 1.3.0: the AGENTS Work-tracking bullet on harness changes asked from a project, `.harness.json` on 1.3.0; no copied file changed. | [#197](https://github.com/voidbrain/openbando/pull/197) | Closed | Script · 2026-10-29 · `check:freshness` reported "Harness: on template v1.3.0"; all required jobs passed in [CI](https://github.com/voidbrain/openbando/actions/runs/40882878042) | 2026-10-29 |
| 🔵 | Harness template 1.4.0: `tools/check-harness.mjs` copied (forked files, override markers), the AGENTS Work-tracking bullets reconciled, `.harness.json` on 1.4.0 with an empty `forked`. | [#198](https://github.com/voidbrain/openbando/pull/198) | Closed | Script · 2026-10-29 · `check:freshness` reported "Harness: on template v1.4.0"; all required jobs passed in [CI](https://github.com/voidbrain/openbando/actions/runs/40887744213) | 2026-10-29 |

### B-001 closure after reopening

This supersedes the earlier acceptance record: reopening led to the elapsed-time correction in #123 and the complete successful #124 browser run. No required human check remains for this timeout fix.

| Signal | ID | Priority | Status | Item | Resolution / evidence | PR / evidence | Opened | Verification | Closed | Human action required |
|:---:|---|---|---|---|---|---|---|---|---|---|
| 🔵 | B-001 | ◻️ P1 | Closed | 3D guide timeout (reopened) | Resolved after all PR #124 browser shards passed the unchanged timeout; closed on 28 October 2026. | [#121 CI](https://github.com/voidbrain/openbando/actions/runs/40645425377) (failed shard 2); [#123](https://github.com/voidbrain/openbando/pull/123) (animation clock and static shadows) | 2026-10-27 | Unit/integration + Browser/accessibility · 2026-10-28 · 513 tests and all browser jobs passed in [PR #124 CI](https://github.com/voidbrain/openbando/actions/runs/40652964649) | 2026-10-28 | **No**<br />No remaining action; automated acceptance criteria passed. |

### B-016 verified Reset workflow

Closed after checking the focused browser test and every job in PR #134 CI, not from merge alone.

| Signal | ID | Priority | Status | Item | Resolution / evidence | PR / evidence | Opened | Verification | Closed | Human action required |
|:---:|---|---|---|---|---|---|---|---|---|---|
| 🔵 | B-016 | ◻️ P2 | Closed | Reset UI after Hide all | Reset after repeated Hide all restores the working panel set and default geometry/appearance; a subsequent Reset preserves an explicitly closed panel. | [#112](https://github.com/voidbrain/openbando/pull/112) (fix; browser checks pending); [#119](https://github.com/voidbrain/openbando/pull/119) (merged; browser checks pending)  [#134](https://github.com/voidbrain/openbando/pull/134) (focused Reset workflow); | 2026-10-27 | Unit/integration + Browser/accessibility · 2026-10-28 · focused Reset regression passed (5.3 s); all jobs passed in [#134 CI](https://github.com/voidbrain/openbando/actions/runs/40675787359) | 2026-10-28 | **No**<br />No remaining action; focused automated acceptance passed. |

### Verified automated closure — PR #136

Closed on 28 October after inspecting all jobs and the focused browser log in [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297). All nine focused tests passed, including diagonal export/import at both rotations and the English/Italian credential notice. B-002 also has passing mesh/raycast/collision regression evidence; browser captures are diagnostics rather than a claimed human visual review.

| Signal | ID | Priority | Status | Item | Resolution / evidence | PR / evidence | Opened | Verification | Closed | Human action required |
|:---:|---|---|---|---|---|---|---|---|---|---|
| 🔵 | B-002 | ◻️ P1 | Closed | [Diagonal interior partitions render/collide in the wrong place](../audits/2026-10-27.md#b-002--diagonal-interior-partitions) | Diagonal mesh/raycast/collision checks and real browser plan/3D floor isolation passed on G/−1 at 0° and 37°. Scope is automated geometry and browser regression, not a new human review of every camera angle. | [#103](https://github.com/voidbrain/openbando/pull/103) (fix; merged); [CI](https://github.com/voidbrain/openbando/actions/runs/40555115536) (check failed; see B-010)  [#136](https://github.com/voidbrain/openbando/pull/136) (diagonal browser round trip); [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297) (all jobs passed); | 2026-10-27 | Unit/integration + Browser/accessibility · 2026-10-28 · [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297); focused editor/racing job: 9 tests passed | 2026-10-28 | **No**<br />No remaining action for the recorded acceptance criteria. |
| 🔵 | B-003 | ◻️ P1 | Closed | [Accepted basement outline can be lost on sanitization](../audits/2026-10-27.md#b-003--basement-outline-coordinate-limit) | Browser vertex edit/undo/redo, Save, actual exported-file outline/partition checks, original-fixture deletion and re-import passed at 0° and 37°. | [#103](https://github.com/voidbrain/openbando/pull/103) (fix; merged); [CI](https://github.com/voidbrain/openbando/actions/runs/40555115536) (check failed; see B-010)  [#136](https://github.com/voidbrain/openbando/pull/136) (diagonal browser round trip); [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297) (all jobs passed); | 2026-10-27 | Unit/integration + Browser/accessibility · 2026-10-28 · [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297); focused editor/racing job: 9 tests passed | 2026-10-28 | **No**<br />No remaining action for the recorded acceptance criteria. |
| 🔵 | F-010 | ◻️ P2 | Closed | AI server credential persistence | English and Italian disclosure visibility, accessible input description and actual token persistence passed after correcting test setup. | [#105](https://github.com/voidbrain/openbando/pull/105) (disclosure; browser check pending)  [#135](https://github.com/voidbrain/openbando/pull/135) (credential notice checks);  [#136](https://github.com/voidbrain/openbando/pull/136) (test setup correction); [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297) (all jobs passed); | 2026-10-27 | Browser/accessibility · 2026-10-28 · [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297); focused editor/racing job: 9 tests passed | 2026-10-28 | **No**<br />No remaining action for the recorded acceptance criteria. |
| 🔵 | F-014 | ◻️ P2 | Closed | Dock Inspector by default | Default Inspector docking and reserved plan/3D canvas width passed in the focused editor workflow. | [#119](https://github.com/voidbrain/openbando/pull/119) (implemented; browser checks pending)  [#135](https://github.com/voidbrain/openbando/pull/135) (expanded Studio checks); [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297) (all jobs passed); | 2026-10-28 | Browser/accessibility · 2026-10-28 · [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297); focused editor/racing job: 9 tests passed | 2026-10-28 | **No**<br />No remaining action for the recorded acceptance criteria. |
| 🔵 | F-015 | ◻️ P3 | Closed | Ground coordinate debug mode | Plan and 3D debug checks passed: sample ground while editing −1, update coordinates on another click, retain floor selection and hide output when disabled. | [#119](https://github.com/voidbrain/openbando/pull/119) (implemented; browser checks pending)  [#135](https://github.com/voidbrain/openbando/pull/135) (expanded Studio checks); [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297) (all jobs passed); | 2026-10-28 | Browser/accessibility · 2026-10-28 · [PR #136 CI](https://github.com/voidbrain/openbando/actions/runs/40684523297); focused editor/racing job: 9 tests passed | 2026-10-28 | **No**<br />No remaining action for the recorded acceptance criteria. |

### Completed review-procedure follow-up

| Signal | Change | PR / evidence | Status | Verification | Closed |
|:---:|---|---|---|---|---|
| 🔵 | Require active reassessment of status/actions/verification and execution of authorized feasible next steps on every change/review. | [#136](https://github.com/voidbrain/openbando/pull/136) | Closed | Documentation · 2026-10-28 · merged #136 rules reviewed; CI passed | 2026-10-28 |

### F-013 close-zoom verification

Closed after inspecting every job in [run 40708072276](https://github.com/voidbrain/openbando/actions/runs/40708072276), including the focused log showing all nine tests passed. This closure records the final correction after the earlier failed #137/#138 test setups; their history remains below in the PR evidence. Closure reconciliation: [#140](https://github.com/voidbrain/openbando/pull/140).

| Signal | ID | Priority | Status | Item | Resolution / evidence | PR / evidence | Opened | Verification | Closed | Human action required |
|:---:|---|---|---|---|---|---|---|---|---|---|
| 🔵 | F-013 | ◻️ P2 | Closed | Close editor zoom and drone dimensions | SVG wheel forwarding uses the map limits. Browser checks passed >100 px/metre plan detail and two distinct 3D ground samples less than 10 cm apart. Physical quad versus scaled replay marker is documented in README. | [#119](https://github.com/voidbrain/openbando/pull/119) (implemented; browser checks pending) [#137](https://github.com/voidbrain/openbando/pull/137) (overlay wheel fix); [#138](https://github.com/voidbrain/openbando/pull/138) (ground-target test correction after #137 merge); [#139](https://github.com/voidbrain/openbando/pull/139) (sequential sampling correction); [#139](https://github.com/voidbrain/openbando/pull/139) (sequential sampling correction; merged); | 2026-10-28 | Unit/integration + Browser/accessibility · 2026-10-28 · all jobs passed in [#139 CI](https://github.com/voidbrain/openbando/actions/runs/40708072276); nine focused browser tests passed | 2026-10-28 | **No**<br />No remaining action for the recorded zoom criteria. |

### Completed zoom follow-up

| Signal | Change | PR / evidence | Status | Verification | Closed |
|:---:|---|---|---|---|---|
| 🔵 | Reconcile #136 verification, close five accepted automated items and fix the remaining overlay zoom limit. | [#137](https://github.com/voidbrain/openbando/pull/137) | Closed | Documentation + Browser/accessibility · 2026-10-28 · merged #137/#138/#139 reconciled; final [CI](https://github.com/voidbrain/openbando/actions/runs/40708072276) passed | 2026-10-28 |

### Accepted interface palette — 28 October

| Signal | ID | Priority | Status | Item | Resolution | PR / evidence | Opened | Verification | Reviewed | Human action required |
|:---: |---|---|---|---|---|---|---|---|---|---|
| 🔵 | F-016 | ◻️ P3 | Closed | Indigo/purple interface chrome trial | Dark blue/purple panels, buttons, fields and overlays replace green chrome; lime active controls and existing semantic/data/tool colours retained. Accepted by the user on 28 October; retained as the current palette. Closed after all #144 CI jobs passed. | [#144](https://github.com/voidbrain/openbando/pull/144) | 2026-10-28 | Documentation + contrast checks · 2026-10-28 · semantic/tool tokens unchanged; text, dim, warning and danger >=4.5:1 on opaque surfaces, active buttons 12.49:1; Browser/accessibility · 2026-10-28 · all jobs passed in [#144 CI](https://github.com/voidbrain/openbando/actions/runs/40730326801); Human · 2026-10-28 · “nice, keep new colors” accepted | 2026-10-28 | **No**<br />No action remains. |

<a id="archive-week-2026-10-26"></a>
## Closed 2026-10-28

### B-021

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-021 | ◻️ P2 | Closed | Stored model after showcase exit |

**Next action / closure evidence:** Closed 2026-10-28: exit/load integration and the full showcase continuation passed, including selecting an imported saved model after Welcome. No remaining action.

**Human action required:** 💻 **No**<br />No action remains.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#150](https://github.com/voidbrain/openbando/pull/150) (closure reconciliation); [#148](https://github.com/voidbrain/openbando/pull/148); [#149](https://github.com/voidbrain/openbando/pull/149) (CI fixes and readable record layout) |
| Opened | 2026-10-28 |
| Verification | Browser/accessibility · 2026-10-28 · [#149 shard 4](https://github.com/voidbrain/openbando/actions/runs/40745098159/job/123016650449) passed full showcase, stopped replay and saved-model continuation; earlier history (resolved by #149): Unit/integration · 2026-10-28 · exit + visible stored-model join passed; Browser/accessibility · Pending; Browser/accessibility · 2026-10-28 · [#148 CI](https://github.com/voidbrain/openbando/actions/runs/40738619197) failed in repeated contrast probes and continuation fixture; fixes pending new browser run. |
| Reviewed | 2026-10-28 |

</details>

### B-020

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-020 | ◻️ P2 | Closed | Shared foreground/background contrast |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-28 after all #150 CI jobs passed. The 53 shared text/surface pairs and page-wide plus representative hover/focus contrast checks passed for Welcome, Views/Guide, the selected editor, Library, assistant and guide caption. No action remains; coverage is representative, not every possible content/state combination.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#151](https://github.com/voidbrain/openbando/pull/151) (closure reconciliation); [#150](https://github.com/voidbrain/openbando/pull/150); [#145](https://github.com/voidbrain/openbando/pull/145); [#146](https://github.com/voidbrain/openbando/pull/146) (green CI); [#148](https://github.com/voidbrain/openbando/pull/148); [#149](https://github.com/voidbrain/openbando/pull/149) (CI fixes and readable record layout) |
| Opened | 2026-10-28 |
| Verification | Browser/accessibility + Unit/integration · 2026-10-28 · all [#150 CI jobs](https://github.com/voidbrain/openbando/actions/runs/40751380759) passed; [shard 1](https://github.com/voidbrain/openbando/actions/runs/40751380759/job/123038674265) passed all four accessibility scenes. Earlier #148/#149 timeouts were corrected by #150. |
| Reviewed | 2026-10-28 |

</details>

**Fly entry, video feedback and Welcome navigation — closed 28 October**

Closed after reading every job of the #154 and #158 CI runs: each item's own browser tests passed in both runs (B-023's in #158, after it existed). Those runs' other failures belong to F-019, F-020 and B-025.

### F-017

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-017 | ◻️ P2 | Closed | Returning-pilot Welcome and Fly workspace |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-28: the returning-pilot and Fly-entry browser workflow passed in #154 and #158 CI; no human check was required. Historical scope: Completed Welcome promotes Open the bandos; replay remains available. Video/log loading exposes the matching panel. Bandos use active badge and Fly opens telemetry except Live link, closes Bandos and selects the 3D model. Flights sits below Video; Views can close and reopen from its menu. New browser workflow and unit checks added; CI pending.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#154 CI](https://github.com/voidbrain/openbando/actions/runs/40765189126); [#158 CI](https://github.com/voidbrain/openbando/actions/runs/40778367395); [#154](https://github.com/voidbrain/openbando/pull/154) |
| Opened | 2026-10-28 |
| Verification | Unit/integration + Documentation · 2026-10-28 · local checks recorded in PR; Browser/accessibility · 2026-10-28 · "returning pilots open bandos, Fly opens telemetry, and Views can close and reopen" passed in [#154 CI](https://github.com/voidbrain/openbando/actions/runs/40765189126) and [#158 CI](https://github.com/voidbrain/openbando/actions/runs/40778367395) |
| Reviewed | 2026-10-28 |

</details>

### B-022

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-022 | ◻️ P2 | Closed | Video first-frame loading feedback |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-28: the loading/undecodable-video browser case passed in #154 and #158 CI. Historical scope: Show Loading video until decoded data/canplay, reset it on replacement and replace it with an error message on decode failure. Unit checks pass; browser presentation remains pending.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#154 CI](https://github.com/voidbrain/openbando/actions/runs/40765189126); [#158 CI](https://github.com/voidbrain/openbando/actions/runs/40778367395); [#154](https://github.com/voidbrain/openbando/pull/154) |
| Opened | 2026-10-28 |
| Verification | Unit/integration + Documentation · 2026-10-28 · local checks recorded in PR; Browser/accessibility · 2026-10-28 · "loading either recording exposes the other panel and undecodable video has an explanation" passed in [#154 CI](https://github.com/voidbrain/openbando/actions/runs/40765189126) and [#158 CI](https://github.com/voidbrain/openbando/actions/runs/40778367395) |
| Reviewed | 2026-10-28 |

</details>

### B-023

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-023 | ◻️ P2 | Closed | Welcome navigation leaves tour overlays; focus detaches on resize |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-28: the navigation-cancellation, destination and resize-focus browser case passed in #158 CI. The Views follow-up (#157) is tracked by F-020. Historical scope: Welcome links and a real user close cancel/clean the tour before navigation, suppressing the tour’s return-to-Welcome restoration. Focus follows its live target bounds each frame and clears if removed. Unit checks cover cancellation during preparation and moving/resizing/detached targets; browser workflow added. Stop remains the separate return-to-Welcome action.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#158 CI](https://github.com/voidbrain/openbando/actions/runs/40778367395); [#156](https://github.com/voidbrain/openbando/pull/156) |
| Opened | 2026-10-28 |
| Verification | Unit/integration + Documentation · 2026-10-28 · local checks passed; Browser/accessibility · 2026-10-28 · "Welcome navigation cancels the tour overlays and keeps the requested destination" (includes viewport resize focus tracking) passed in [#158 CI](https://github.com/voidbrain/openbando/actions/runs/40778367395) |
| Reviewed | 2026-10-28 |

</details>

## Closed 2026-10-29

**Welcome countdown and Views hierarchy — closed 29 October**

Closed after reading every job of [#159 CI](https://github.com/voidbrain/openbando/actions/runs/40784413716): all passed without retries.

### F-019

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-019 | ◻️ P2 | Closed | Tour step remaining-time ring |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: every #159 CI job passed with no retries, including the countdown ring, the corrected pause hold and Welcome timing (the B-011 human presentation review stays with B-011). Historical scope: Emptying ring beside the tour title resets per snippet; Welcome uses rendered progress through one 19.7-second mascot loop and replay uses playback progress. Other guides use an explicitly labelled active-time estimate that retains a small remainder while unfinished. Pause holds progress. New browser checks exercise the circle and pause. In CI the pause check failed in #155–#157 and needed a retry in #158: the test read the ring immediately after Pause, before the last mascot frame (≈20 ms of progress) reached it on the next 30 ms refresh. The ring does freeze; the test now waits until two readings 300 ms apart agree, then checks it holds (passed 4/4 locally). Final Welcome presentation review remains B-011.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#159 CI](https://github.com/voidbrain/openbando/actions/runs/40784413716); [#155](https://github.com/voidbrain/openbando/pull/155); [#159](https://github.com/voidbrain/openbando/pull/159) (settled pause read) |
| Opened | 2026-10-28 |
| Verification | Unit/integration · 2026-10-28 · local suite passed; Browser/accessibility · 2026-10-29 · “showcase keeps Welcome open for a complete mascot loop” (ring, pause hold, card films) passed without retry in [#159 CI](https://github.com/voidbrain/openbando/actions/runs/40784413716); earlier history: pause check failed in #155–#157 CI and was flaky in #158 (test read the ring before the last frame landed), corrected in #159 |
| Reviewed | 2026-10-28 |

</details>

### F-020

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-020 | ◻️ P2 | Closed | Views hierarchy and scoped camera options |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: the Views hierarchy test and the Reset UI case passed in #159 CI with no retries. Historical scope: Flights/Timeline/Video then Bandos editor remain directly available; user follow-up: the editor is now a plain `.vis` row at the end (no accent full-width row), the text "Follow replay" label is removed (the Follow icon keeps its replay title/aria-label in Chase/FPV) and Options icons are 18px so the five fit one row. Telemetry, Simulator and Tools default folded, preserving saved preferences; Reset restores default folds. Camera groups hide in Video main mode. Options is closed by default. Quick rows now carry the same Show / Hide title as grouped rows: #156 dropped it, so the Reset UI browser case (and any title lookup) could no longer find Timeline, and Speed is inside the folded Telemetry section. Orbit/Top follow the drone; Chase/FPV reuse the Follow icon for replay-follow. Roof visibility affects shared geometry, satellite has separate main/Studio controls, X-ray retains FPV camera-near fading, and Reset returns to Orbit/parks the simulator. Browser checks pending.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#159 CI](https://github.com/voidbrain/openbando/actions/runs/40784413716); [#156](https://github.com/voidbrain/openbando/pull/156); [#157](https://github.com/voidbrain/openbando/pull/157) (follow-up: quick order, plain editor row, Follow label, 18px icons); [#159](https://github.com/voidbrain/openbando/pull/159) (quick-row titles, Reset UI test) |
| Opened | 2026-10-28 |
| Verification | Unit/integration + Documentation · 2026-10-28 · local checks passed; Browser/accessibility · 2026-10-29 · “Views promotes workflow panels…”, “active Views icon buttons retain contrast on hover” and “Reset UI restores hidden panels…” (4–7 s) passed in [#159 CI](https://github.com/voidbrain/openbando/actions/runs/40784413716); earlier history: Reset UI failed in #156–#158 CI (6 min locator wait), the Views test failed in #156 (ambiguous FPV locator, corrected by #157) |
| Reviewed | 2026-10-28 |

</details>

## Closed 2026-10-29, continued

Correction 2026-11-27 (B-060): this heading was added afterwards. Without it the harness and maintenance table below, whose four 🔵 rows are changes, not records, read as part of F-020 above, so the live index (`tools/backlog-index.mjs`, harness 10.25.0) refused this archive ("openbando:F-020: unsupported multiple/missing summary rows"). Archive lines never change: the heading only ends F-020 before the table. Everything below it still closed on 29 October.

**Harness and maintenance — closed 29 October**

Closed after reading every job of each PR's CI with `npm run ci:status`. Lesson recorded: stacked PRs (#160, #161) merged into feature branches without CI and needed #162 to reach main; PRs now target main.

| Signal | Change | PR / evidence | Status | Verification | Closed |
|:---:|---|---|---|---|---|
| 🔵 | Harness checks: `npm run check:conventions` in CI (AGENTS Angular conventions, `core/` imports, unused exports); Playwright `actionTimeout` 90 s; Welcome wordmark through `NgOptimizedImage`. | [#161](https://github.com/voidbrain/openbando/pull/161), recovered to main by [#162](https://github.com/voidbrain/openbando/pull/162) | Closed | Unit/integration + Browser/accessibility · 2026-10-29 · [#162 CI](https://github.com/voidbrain/openbando/actions/runs/40788710587) all jobs passed | 2026-10-29 |
| 🔵 | AGENTS.md split: conventions, architecture, checks, joins, pitfalls, privacy and work tracking stay; area rules move verbatim to `docs/agents/areas.md`. | [#163](https://github.com/voidbrain/openbando/pull/163) | Closed | Unit/integration + Browser/accessibility · 2026-10-29 · [#163 CI](https://github.com/voidbrain/openbando/actions/runs/40788783214) passed (one Auto-sync retry, B-025) | 2026-10-29 |
| 🔵 | `npm run ci:status` (per-PR jobs, failed and retried tests, PRs not based on main); Verification cells hold the current state. | [#164](https://github.com/voidbrain/openbando/pull/164) | Closed | Unit/integration + Browser/accessibility · 2026-10-29 · [#164 CI](https://github.com/voidbrain/openbando/actions/runs/40789398212) all jobs passed | 2026-10-29 |
| 🔵 | Untrack the `node_modules` symlink #166 committed; `.gitignore` ignores `/node_modules` in either form. | [#169](https://github.com/voidbrain/openbando/pull/169) | Closed | Unit/integration + Browser/accessibility · 2026-10-29 · [#169 CI](https://github.com/voidbrain/openbando/actions/runs/40791582789) all jobs passed, no retries | 2026-10-29 |

### F-011

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-011 | ◻️ P3 | Closed | Guide and historical documentation drift |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: re-recorded media merged in #167 and its CI passed (the one Auto-sync retry is B-025). Re-recorded 2026-10-29: all 13 guide clips (`npm run clips`, GPU) and the three Welcome films (`npm run films`). Reviewed frames at 40 % and 95 % of every clip and 10/50/90 % of every film against the current UI (indigo chrome, caption countdown ring, current Views): the old clips still showed the pre-indigo Views panel. The first fly film filmed the tour caption: the recorder added its hiding style after the page loaded, too late in a parallel run; it now injects it before load (re-recorded, no caption). The place clip types Chiari e Forti's published coordinates (a public example), as before. Clips still end on about a second after the step's panels close, as the old ones did. Guide Markdown unchanged. History: README and AGENTS corrected for diagonal Cut/Wing, 3D vertices, release 11 and showcase exit. Regenerated guide pages and corrected generator entry instructions. Clips and Welcome films last changed 24 October; re-record and visually review them against current UI.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#167](https://github.com/voidbrain/openbando/pull/167) (re-recorded clips and films, recorder fix); [#102](https://github.com/voidbrain/openbando/pull/102) (audit) |
| Opened | 2026-10-27 |
| Verification | Media review · 2026-10-29 · agent frame review of every re-recorded clip and film; Browser/accessibility · 2026-10-29 · [#167 CI](https://github.com/voidbrain/openbando/actions/runs/40790645601) passed |
| Reviewed | 2026-10-29 |

</details>

**Auto-sync on CI and 3D indoor tools — closed 29 October**

Closed after reading every job of the listed runs with `npm run ci:status`.

### B-025

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-025 | ◻️ P1 | Closed | Auto-sync demo offset drifts on CI runners |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: with the averaged motion match (#168) Auto-sync found −0.70, −0.72, −0.72, −0.71 and −0.71 s in five consecutive CI runs (#168, #169, #170, #171, #172), every one a motion match and none retried, against `DEMO_OFFSET` −0.69 s and a 0.15 s tolerance. The check is ready to be required by branch protection. History: Second fix ([#168](https://github.com/voidbrain/openbando/pull/168)): after #162 the check still failed once on CI (#163: −0.84 s, then −0.56 s on retry), from a motion match. Nine local scans (normal, 4× and 6× slowed CPU) were captured and replayed offline: the final refinement on the first flip (10 s window) was the scatter (sd 0.045 s, range 0.15 s), while each motion pair's whole-flight offset was steady (sd 0.010–0.032 s). The matcher now averages the confident motion matches (weighted by r) and skips the flip refinement when it has them (refinement stays the fallback): on the same scans sd 0.016 s, range −0.67 … −0.72 s. `DEMO_OFFSET` −0.69 s (that mean); tolerance unchanged at 0.15 s. Earlier: Cause found with a CPU-throttled probe (local Chromium, 8–9 scans per variant): the result depended on the machine. (1) Motion (pan, diff) is measured between two frames but was dated at the later one, so every sample landed half a frame gap late; a slow machine decodes fewer frames, so the gap and the shift grew with load. (2) With fewer frames the sky/ground brightness match (up vs tb) won and gave about −0.87 s, while motion matches gave −0.60 … −0.66 s; brightness lags because the camera's exposure follows the attitude. Fix: `gridFromSamples` dates motion at the interval midpoint and brightness at its frame; the matcher keeps a high-confidence motion match over brightness. After the fix every scan used a motion match: −0.54 … −0.71 s at normal and 4× slowed CPU (mean −0.64, previously −0.51 … −0.89). `DEMO_OFFSET` is now that mean (it came from one scan); the e2e tolerance stays 0.15 s and the test logs the offset and match it found. A playback-rate back-off when frames drop was tried and dropped (no clearer result, slower scans). Remaining: per-run scatter of about ±0.09 s is the method's precision. Close after the check passes in several CI runs without retries.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#168](https://github.com/voidbrain/openbando/pull/168) (averaged motion match); [#163 CI](https://github.com/voidbrain/openbando/actions/runs/40788783214) (failed −0.84 s, passed on retry −0.56 s); [#162 CI](https://github.com/voidbrain/openbando/actions/runs/40788710587) (passed, −0.61 s); [#162](https://github.com/voidbrain/openbando/pull/162) (recovery: #160 merged into the #159 branch after #159 had merged, without CI, and never reached main); [#160](https://github.com/voidbrain/openbando/pull/160) (midpoint dating, motion preference, measured `DEMO_OFFSET`); [#159 rerun](https://github.com/voidbrain/openbando/actions/runs/40785592494) (failed both attempts, 0.18 s); [#159 CI](https://github.com/voidbrain/openbando/actions/runs/40784413716) (passed); [#154 CI](https://github.com/voidbrain/openbando/actions/runs/40765189126) (fail, pass on retry); [#155](https://github.com/voidbrain/openbando/actions/runs/40765867282), [#156](https://github.com/voidbrain/openbando/actions/runs/40769519651), [#157](https://github.com/voidbrain/openbando/actions/runs/40773605465) (failed); [#158 CI](https://github.com/voidbrain/openbando/actions/runs/40778367395) (passed) |
| Opened | 2026-10-28 |
| Verification | Unit/integration · 2026-10-29 · averaging case and 538 tests; offline replay sd 0.016 s; Browser/accessibility · 2026-10-29 · five consecutive clean CI runs: [#168 CI](https://github.com/voidbrain/openbando/actions/runs/40791302389), [#169 CI](https://github.com/voidbrain/openbando/actions/runs/40791582789), [#170 CI](https://github.com/voidbrain/openbando/actions/runs/40792623908), [#171 CI](https://github.com/voidbrain/openbando/actions/runs/40793446722), [#172 CI](https://github.com/voidbrain/openbando/actions/runs/40793669586) |
| Reviewed | 2026-10-29 |

</details>

### F-005

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-005 | ◻️ P2 | Closed | 3D indoor tools and handles |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: 3D indoor placement (walls, voids, columns, stairs, doors, windows) on −1/G/L1 of a rotated building, the automatic stairwell, and the 3D building handles (hover cursor, move with undo/redo, resize) all passed in CI. Keyboard use goes through the inspector fields and the −1 vertex keys (F-003); the 3D handles themselves have no keyboard path, which is recorded rather than required. History: 2026-10-29: #165 added real-pointer door/window placement on −1/G/L1 and the automatic stairwell on −1/G (passed in [#165 CI](https://github.com/voidbrain/openbando/actions/runs/40789259441)). `feat/f005-3d-handle-cursor` gives 3D handles hover feedback (`move` / `grab` / `grabbing` cursor; none before) and a browser test that finds them by that cursor, moves the rotated building (undo/redo checked on the plan) and resizes it outwards. Keyboard: the inspector's fields move and size buildings, and −1 vertices have their arrow-key buttons (F-003); there is no keyboard path on the 3D handles themselves. Earlier: Browser-test wall, void, door, window, column and stair placement, rotated buildings, upper floors and −1; exercise move/resize handles and keyboard/accessibility. The #147 floor matrix exposed Wall selection resetting itself to Select on all floors; corrected the indoor-entry order. New real-pointer tests cover column/wall/void placement at −1/G/L1 on a rotated building, column undo/redo, exported floor isolation and axe ([#147](https://github.com/voidbrain/openbando/pull/147); failed historically; corrected in #148). Added 3D stairs placement on −1/G/L1 with undo/redo, exported floor elevation, rotation and floor-isolation assertions; the optional stairwell is disabled where an upper floor exists; the top-floor test asserts that control is absent. Basement/G passed #152 CI; its L1 test failed on an invalid checkbox expectation, corrected in [#153](https://github.com/voidbrain/openbando/pull/153); L1 passed [#153 CI](https://github.com/voidbrain/openbando/actions/runs/40760899876/job/123072222211). Doors, windows, automatic stairwell creation and full handle coverage remain open.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#171](https://github.com/voidbrain/openbando/pull/171) (handle cursor, handles test); [#165](https://github.com/voidbrain/openbando/pull/165) (openings, stairwell); [#153](https://github.com/voidbrain/openbando/pull/153) (top-floor test correction); [#152](https://github.com/voidbrain/openbando/pull/152) (stair-placement browser coverage); [#86](https://github.com/voidbrain/openbando/pull/86), [#88](https://github.com/voidbrain/openbando/pull/88), [#95](https://github.com/voidbrain/openbando/pull/95) (implementation and partial browser coverage); [#148](https://github.com/voidbrain/openbando/pull/148) (Wall selection fix); history: [#147 CI](https://github.com/voidbrain/openbando/actions/runs/40734777783) failed at Wall activation on every floor (corrected in #148); #152 L1 failed on a stairwell checkbox absent on the top floor (corrected in #153); [PR #124 CI](https://github.com/voidbrain/openbando/actions/runs/40652964649) passed selected workflows |
| Opened | 2026-10-27 |
| Verification | Browser/accessibility · 2026-10-29 · openings and stairwell in [#165 CI](https://github.com/voidbrain/openbando/actions/runs/40789259441); 3D handles in [#171 CI](https://github.com/voidbrain/openbando/actions/runs/40793446722); floor placement matrix in #148 and #153 CI |
| Reviewed | 2026-10-29 |

</details>

### F-006

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-006 | ◻️ P3 | Closed | Studio controls and vegetation |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: the studio layout case passed in [#179 CI](https://github.com/voidbrain/openbando/actions/runs/40829131627) (#179 restored the suite budget after #174 merged with it failing). The whole scope is covered: vegetation brush in both views, 3D gesture previews, measures, compass, expand/dock and the editor inside the window. History: #174 merged while its layout test still failed on CI shard 4 (first a wrong width proxy, fixed in #174; then its own 120 s limit under software WebGL); [#179](https://github.com/voidbrain/openbando/pull/179) restores the suite budget. Agent review 2026-10-29 (`test/f006-vegetation-brush`): a new browser test drags a hedge square in 2D (dashed preview during the drag, shrubs planted, one undo/redo step) and a bramble circle in 3D, then checks the exported materials; its screenshots are kept for review. It found two defects, both fixed: (1) no 3D gesture preview was ever drawn: `effect(() => this.r?.setDrawLine(this.drawLine()))` never read the signal while the renderer was missing, so it never subscribed (fence, bridge, tunnel lines and live 3D measures too); the 3D line is now a polyline and the brush draws its area ring; `check:conventions` flags that effect pattern. (2) The brush hint said “trees” for hedges and brambles, and three of its hints had no Italian. Compass and expand/dock ([#174](https://github.com/voidbrain/openbando/pull/174)): Expand studio fills the window in 2D and 3D with the inspector docked and the 3D compass in its bottom-left corner, and Restore returns the panel to its size. The review found the editor opening wider than the window: widening the studio kept its left edge, so a panel opened right of centre ran 27 px off the right edge and cut the inspector; it now slides back inside. Nothing remains in this item's scope. Earlier scope: Review compass consistency, expand/dock controls, 3D construction previews, measures and hedge/bramble brush shapes in both views.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#179](https://github.com/voidbrain/openbando/pull/179) (test budget); [#174 CI](https://github.com/voidbrain/openbando/actions/runs/40798237127) (failed: layout test timeout); [#174](https://github.com/voidbrain/openbando/pull/174) (expand/dock and compass test, editor inside the window); `test/f006-vegetation-brush` (brush test, 3D preview fix, hints); [#84](https://github.com/voidbrain/openbando/pull/84), [#85](https://github.com/voidbrain/openbando/pull/85), [#90](https://github.com/voidbrain/openbando/pull/90) (partial coverage) |
| Opened | 2026-10-27 |
| Verification | Browser/accessibility · 2026-10-29 · vegetation brush and 3D previews in [#170 CI](https://github.com/voidbrain/openbando/actions/runs/40792623908); studio layout in [#179 CI](https://github.com/voidbrain/openbando/actions/runs/40829131627) |
| Reviewed | 2026-10-29 |

</details>

### F-004

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-004 | ◻️ P3 | Closed | More flexible basement vertex edits |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: option A (user decision) merged in #185 and its [CI passed](https://github.com/voidbrain/openbando/actions/runs/40836347241); open-wall footprint restoration passed in #166. History: Decision 2026-10-29 (user): option A, migrate. [#185](https://github.com/voidbrain/openbando/pull/185): `migrateCompassDoors` (run by `sanitizeSpec` on every load) puts each legacy compass door of a shaped basement back where it was on the outline\'s bounding box when that spot is on an outline wall with room for it, as a positioned door that is drawn and collides; the others stay in `doors`, unseen. Edits no longer refuse a shaped basement with leftover compass doors: they keep them untouched. A still-rectangular basement keeps its compass doors as they are. Investigation 2026-10-29. (1) Open-wall topology: footprint restoration with a different topology now reuses the Cut/Wing remap (`reshapePerimeter`): a new edge keeps an old edge's state only where it lies exactly on it, collinear same-state edges are joined, and the restore is allowed only when every open span survives whole; otherwise it is refused unchanged as before (no case that was protected can now lose data). (2) Legacy compass doors on a shaped floor: `listOpenings`, the renderer and colliders ignore `level.doors` once a floor has a footprint, so such doors are invisible data; normal reshaping converts them to `wallOpenings` first, so they come only from old saved files. A safe migration exists (place each on the bounding-box side it was authored on, accept only if that point lies on an outline edge), but it would make doors appear in pilots' saved bandos: a product decision. Until then the guard stays. History: Cut/Wing passed #141 CI. Length/width now scale the existing outline, preserving edge identity and item world positions; footprint restoration supports matching normalized boundaries with either winding, and validates closed-wall topology replacement. Rejects ambiguous open-wall topology/legacy shaped compass-door data and destructive edits. Resize/restore browser checks passed in #142 CI. Ambiguous open-wall topology changes and legacy shaped compass-door migration remain guarded; investigate safe correspondence before relaxing those guards.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#185](https://github.com/voidbrain/openbando/pull/185) (option A); [#101](https://github.com/voidbrain/openbando/pull/101) (context); [#122](https://github.com/voidbrain/openbando/pull/122) (perimeter visibility); [#141](https://github.com/voidbrain/openbando/pull/141) (open-edge Cut/Wing); [#142](https://github.com/voidbrain/openbando/pull/142) (safe resize and footprint restoration); [#166](https://github.com/voidbrain/openbando/pull/166) (open-wall restoration) |
| Opened | 2026-10-27 |
| Verification | Unit/integration + Browser/accessibility · 2026-10-29 · migration and restore cases; all jobs in [#185 CI](https://github.com/voidbrain/openbando/actions/runs/40836347241) |
| Reviewed | 2026-10-29 |

</details>

### F-002

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-002 | ◻️ P3 | Closed | Basement perimeter holes and disconnected islands |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: courtyards and separate pieces are implemented (#178, #180, #181, #182, #183, #186) with every PR's CI passed ([#186 CI](https://github.com/voidbrain/openbando/actions/runs/40837944977)); vertex editing of pieces and openings / floor items in pieces are not planned unless a pilot asks (user decision, option b). History: Decision 2026-10-29 (user, option b): vertex editing of separate pieces and openings / floor items inside pieces are not planned unless a pilot asks (delete and redraw a piece; put doors and items in the main basement). Phase 5 docs done (plan status, README, area notes); no guide step or media shows basements. The record had shown “no human action” while that decision was pending: BACKLOG-RULES now says a pending decision makes the cue Yes. Wall switches ([#186](https://github.com/voidbrain/openbando/pull/186)): each courtyard and piece has a switch per wall in the inspector (`setRingWall`); a switched-off courtyard wall is neither drawn nor solid. Phase 4 ([#183](https://github.com/voidbrain/openbando/pull/183)): separate pieces have their own derived floor (walls, floor, colliders), their own volume (terrain cut, floor under the drone), show in the indoor −1 view and on the plan, and are added by the Basement piece tool and deleted from the inspector. Phase 3 tool ([#182](https://github.com/voidbrain/openbando/pull/182)): a Courtyard tool on −1 only (Room group, colour `tool-courtyard`, 2D and 3D drag) adds courtyards through `addCourtyard` (refused with a reason when invalid); the plan draws them; the inspector lists them with Delete; undo/redo; saved with the bando. Phase 3, guards ([#181](https://github.com/voidbrain/openbando/pull/181)): every basement edit refuses a result that leaves a courtyard outside the outline or crossing it, grows into a separate piece, or puts a floor item in a courtyard (`ringsFit` in vertex moves, resize, restore and Cut/Wing; `ringsKept` in saved floor edits); nothing changes when refused. Phase 2 ([#180](https://github.com/voidbrain/openbando/pull/180)): courtyards are drawn and cut. `basementVolume` passes them as runtime `UndergroundSpec.holes`; `insideVolume` keeps the ground (no cut in `cutMask` or `three/underground-cut.ts`) and gives no basement floor there (`floorUnder`); `basementBuilding` passes them to the derived floor (`LevelSpec.courtyards`), so the scene, the indoor −1 view and previews draw a floor with holes and walls with colliders around each courtyard. Phase 1 ([#178](https://github.com/voidbrain/openbando/pull/178)): `core/basement-rings.ts` with `BasementSpec.courtyards` / `pieces`, shape cleaning and placement rules (courtyard strictly inside, ≥ 1 m, clear of other courtyards and floor items; piece apart from the perimeter and other pieces), applied per building by `sanitizeSpec`; invalid rings are dropped, never reshaped; old files unchanged. Nothing is drawn yet. Design 2026-10-29 ([plan](plans/basement-holes-plan.md), [#176](https://github.com/voidbrain/openbando/pull/176)): `BasementSpec.courtyards` (holes through the basement, walls around, ground kept) and `BasementSpec.pieces` (further perimeters), optional with defaults so old files load; validation and caps; five phases: model and validation, courtyard geometry (slabs, walls, volume holes for terrain cut and floorUnder, colliders), courtyard editing (2D/3D, undo, Cut/Wing/resize guards), separate pieces, docs. Earlier: Design a representation and editing, saving, terrain cuts, floor/wall rendering and collision for courtyards and separate pieces; currently one simple perimeter only. Floor voids are separate and already exist.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#186](https://github.com/voidbrain/openbando/pull/186) (wall switches); [#183](https://github.com/voidbrain/openbando/pull/183) (separate pieces); [#182](https://github.com/voidbrain/openbando/pull/182) (tool, inspector, plan); [#181](https://github.com/voidbrain/openbando/pull/181) (edit guards); [#180](https://github.com/voidbrain/openbando/pull/180) (courtyard geometry; [CI passed](https://github.com/voidbrain/openbando/actions/runs/40829931405) after merge); [#178](https://github.com/voidbrain/openbando/pull/178) (phase 1 model); [#176](https://github.com/voidbrain/openbando/pull/176) (design); [#101](https://github.com/voidbrain/openbando/pull/101) (context; limitation remains) |
| Opened | 2026-10-27 |
| Verification | Unit/integration + Browser/accessibility · 2026-10-29 · geometry, guard, tool and wall-switch cases (geometry cases fail with the change disabled); all jobs in [#186 CI](https://github.com/voidbrain/openbando/actions/runs/40837944977); plan and indoor 3D screenshots reviewed |
| Reviewed | 2026-10-29 |

</details>

### F-003

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-003 | ◻️ P2 | Closed | 3D basement vertex handles |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: the 3D pointer drag on a rotated building with undo, redo and save passed in [#188 CI](https://github.com/voidbrain/openbando/actions/runs/40840075605); keyboard vertex controls are covered by the basement editor regression. History: Pointer check automated 2026-10-29 (user: proceed with the checks; [#188](https://github.com/voidbrain/openbando/pull/188)): on a 37° building, indoor −1 in 3D, a vertex handle found by its hover cursor is dragged outwards; the plan shows the vertex moved, Undo restores it, Redo moves it again, and the export holds the grown outline with the rotation kept (passed 2/2 locally). Keyboard vertex controls are already covered by the basement editor regression. 3D indoor −1 now has draggable vertex handles and keyboard move/insert/remove controls using the 2D validation and undo paths. Verify pointer, keyboard, rotated buildings, persistence and accessibility in browser CI.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#188](https://github.com/voidbrain/openbando/pull/188) (3D pointer drag, undo, redo, save); [#101](https://github.com/voidbrain/openbando/pull/101) (2D); [#116](https://github.com/voidbrain/openbando/pull/116) (merged; [CI](https://github.com/voidbrain/openbando/actions/runs/40595652166) passed; pointer review pending); history: unit + browser passed in [#116 CI](https://github.com/voidbrain/openbando/actions/runs/40595652166), 2026-10-27 |
| Opened | 2026-10-27 |
| Verification | Browser/accessibility · 2026-10-29 · 3D vertex drag, undo/redo and save in [#188 CI](https://github.com/voidbrain/openbando/actions/runs/40840075605) |
| Reviewed | 2026-10-29 |

</details>

### F-018

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-018 | ◻️ P2 | Closed | Guided Fly procedure |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: the Fly checklist (#173) and its guide step and live-route case (#177) passed CI; the racing/relay branch points to Flights and there is one guide step for the checklist (recorded limits). History: Implemented 2026-10-29 ([#173](https://github.com/voidbrain/openbando/pull/173)): the Fly checklist panel (`FlyChecklist`, Tools group) with Replay / Simulator / Live routes from the plan. Steps are pure (`core/fly-guide.ts`, unit-tested) and ticked from app state, so the list resumes by itself; route and skipped steps persist; Back reopens the last skip, Cancel closes it and keeps files and edits; missing recordings make sync/alignment explain why they are unavailable; the simulator route opens panels and never arms (the arm step has no button). Saved-bando Fly opens it beside the replay workspace. Browser tests cover a replay with a missing video, Back, a real log ticking its step, the simulator route without arming, a reload resuming route and skips, and axe on the panel. #173 CI passed. Follow-up ([#177](https://github.com/voidbrain/openbando/pull/177)): guide step "Follow the Fly checklist" (Flight section, Full and Fly tours, Italian captions, clip recorded and reviewed, guide pages regenerated) and a live-route browser case (opens Live link, connects nothing). Recorded limits: one guide step for the checklist rather than one per route; the racing/relay branch points to Flights. Earlier: [Workflow proposal](plans/fly-workflow-plan.md) separates bando selection, recording availability, simulator setup and live/multi-pilot branches. Planning only; interactive wizard and guide/media updates are not implemented.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#177](https://github.com/voidbrain/openbando/pull/177) (guide step, live case); [#173](https://github.com/voidbrain/openbando/pull/173) (checklist); [#154](https://github.com/voidbrain/openbando/pull/154) |
| Opened | 2026-10-28 |
| Verification | Unit/integration + Browser/accessibility · 2026-10-29 · checklist cases and axe in [#173 CI](https://github.com/voidbrain/openbando/actions/runs/40794614309); guide step and live route in #177 CI |
| Reviewed | 2026-10-29 |

</details>

### B-027

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-027 | ◻️ P1 | Closed | A survey photo published the private Villetta location |

**→ Human action required:** 💻 **No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-29: the photo is out of the tree ([#191](https://github.com/voidbrain/openbando/pull/191), [#191 CI](https://github.com/voidbrain/openbando/actions/runs/40846131546) passed); by user decision the git history is not purged (removal from now on). History: Found 2026-10-29 while preparing to move the working plan: `docs/working-plan/bando-img/IMG_4352.DNG`, committed 26 October in `6d2f161` to this public repository, carried GPS metadata with the private Villetta position (AGENTS: never in the repository). A scan of every tracked image and video found no other file with GPS metadata. [#191](https://github.com/voidbrain/openbando/pull/191) removes it from the tree; it remains in history, in existing clones and possibly in GitHub's caches. Purging needs a history rewrite of every commit since 26 October and a force push (blocked by "protect main" until relaxed), then GitHub support for cached views. Do not repeat the coordinates anywhere.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#191](https://github.com/voidbrain/openbando/pull/191) (removed from the tree) |
| Opened | 2026-10-29 |
| Verification | Documentation · 2026-10-29 · metadata scan of all tracked media, only this file had GPS; [#191 CI](https://github.com/voidbrain/openbando/actions/runs/40846131546) passed; Human · 2026-10-29 · history purge declined by the user |
| Reviewed | 2026-10-29 |

</details>

## Closed 2026-10-30

### F-036

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-036 | ◻️ P3 | Closed | Fence materials: one list, not three |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Found 2026-10-30 while listing the value couplings (F-033): the same list is written by hand in `core/fences.ts` (`FenceMaterial`), `core/site-spec.ts` (`WallSpec.material`) and the editor's icon map, and nothing keeps them equal. Closes when one source feeds the others (or a test fails when they differ) and the coupling in `.harness.json` says so. Closed 2026-10-30: merged in [#229](https://github.com/voidbrain/openbando/pull/229) with every check green (CodeQL included). Done 2026-10-30 ([#229](https://github.com/voidbrain/openbando/pull/229)): `FENCE_MATERIALS` (core/fences.ts) is the one list; `FenceMaterial` and `WallSpec.material` derive from it, `FENCE_ICON` is typed by it; `fences.spec.ts` checks the menu offers exactly that list.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#229](https://github.com/voidbrain/openbando/pull/229); found in [#224](https://github.com/voidbrain/openbando/pull/224) (F-033) |
| Opened | 2026-10-30 |
| Verification | Unit · 2026-10-30 · the one-list tests passed; [#229](https://github.com/voidbrain/openbando/pull/229) CI passed |
| Reviewed | 2026-10-30 |

</details>

### F-037

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-037 | ◻️ P3 | Closed | Roof kinds: one list, not four |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Found 2026-10-30 while listing the value couplings (F-033): the same list is written by hand in `core/site-spec.ts`, `core/ai-commands.ts`, `core/ai-prompt.ts` and the editor template, and nothing keeps them equal. Closes when one source feeds the others (or a test fails when they differ) and the coupling in `.harness.json` says so. Closed 2026-10-30: merged in [#229](https://github.com/voidbrain/openbando/pull/229) with every check green (CodeQL included). Done 2026-10-30 ([#229](https://github.com/voidbrain/openbando/pull/229)): `ROOF_KINDS` (core/site-spec.ts) is the one list; `LevelSpec.roof`, the AI command type and its check, `AI_SCHEMA` and the editor's Roof → shape menu read it; `ai-commands.spec.ts` checks the schema, `set_roof` for each kind, and that the prompt's prose (which cannot read the list) mentions each.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#229](https://github.com/voidbrain/openbando/pull/229); found in [#224](https://github.com/voidbrain/openbando/pull/224) (F-033) |
| Opened | 2026-10-30 |
| Verification | Unit · 2026-10-30 · the one-list tests passed; [#229](https://github.com/voidbrain/openbando/pull/229) CI passed |
| Reviewed | 2026-10-30 |

</details>

### B-037

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-037 | ◻️ P2 | Closed | The camera can go below the terrain |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-30: [#230](https://github.com/voidbrain/openbando/pull/230) merged with every check green ([CI](https://github.com/voidbrain/openbando/actions/runs/41000307747), race-browser with the editor close-up case). History: Reported 2026-10-30. Cause: the orbit keeps its angle above the point it looks at, not above the ground under the camera, so a hill between them (or a pan over a hill) puts the camera inside it; the chase camera sits 2.5 m over and 6 m behind the drone, inside a slope behind; the editor's 3D view has the same orbit limits. A first fix (PR #228, 2026-10-30) lifted every orbit, chase and editor camera to 1.5 m above the terrain surface under it: CI failed the close-up case in `editor-regressions.e2e.ts` (two clicks 0.17 m apart instead of under 0.1 m: the zoomed-in editor camera was lifted), and the same rule would wrongly lift cameras in basements (the indoor view of −1 is below ground on purpose) and in tunnels. The fix was taken out of #228. Reworked 2026-10-30 ([#230](https://github.com/voidbrain/openbando/pull/230)): `keepAbove` (three/camera-rig.ts) lifts the orbit and chase cameras and the editor's 3D view to `SiteCollider.groundAt` under them with the camera's height (terrain, floors, a tunnel or basement floor when inside one) plus `CAMERA_CLEARANCE` 0.3 m, still aimed at the target; a target under the terrain (a drone in a tunnel or basement) is left alone, and the editor's indoor and basement views are not lifted. The Welcome films' chase shots may differ slightly: re-recording them is F-031.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | Report 2026-10-30; first fix withdrawn from [#228](https://github.com/voidbrain/openbando/pull/228) after CI (race-browser, editor-regressions close-up); reworked in [#230](https://github.com/voidbrain/openbando/pull/230) |
| Opened | 2026-10-30 |
| Verification | Unit · 2026-10-30 · camera-rig tests (hill, slope, close-up, tunnel) passed; Browser · 2026-10-30 · `editor-regressions.e2e.ts` passed locally (11/11, close-up included); [#230 CI](https://github.com/voidbrain/openbando/actions/runs/41000307747) passed |
| Reviewed | 2026-10-30 |

</details>

### F-035

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-035 | ◻️ P3 | Closed | Drag the take-off pad in the editor's 3D view |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-30: [#231](https://github.com/voidbrain/openbando/pull/231) merged with every check green ([#231 CI](https://github.com/voidbrain/openbando/actions/runs/41001725088)). History: Split from F-021 on 2026-10-30 at the user's request: F-021 moves the pad in the 2D plan (select, drag, right-click menus) but not in the 3D view. Done 2026-10-30 ([#231](https://github.com/voidbrain/openbando/pull/231)): the take-off pad and its start marker are pickable in the 3D view (`{ kind: 'pad' }`, the last pad only); a click selects it (the inspector shows the pad), and the selected pad has one move handle that drags it through the plan's `pad` gesture (`moveTakeoff`, one undo step). `e2e/takeoff-pad.e2e.ts` drags it in 3D and checks the export; `site-pick.spec.ts` checks that only the take-off pad is picked.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#231](https://github.com/voidbrain/openbando/pull/231); F-021 ([#210](https://github.com/voidbrain/openbando/pull/210)) did the 2D plan only |
| Opened | 2026-10-30 |
| Verification | Unit · 2026-10-30 · pad pick test passed; Browser · 2026-10-30 · `takeoff-pad.e2e.ts` (3 tests, the 3D drag included) passed locally; [#231 CI](https://github.com/voidbrain/openbando/actions/runs/41001725088) passed |
| Reviewed | 2026-10-30 |

</details>

### B-035

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-035 | ◻️ P2 | Closed | Two buildings flush against each other flicker where their walls meet |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-30: [#232](https://github.com/voidbrain/openbando/pull/232) merged with every check green ([#232 CI](https://github.com/voidbrain/openbando/actions/runs/41003866157)). History: Found 2026-10-29 (user screenshot of Bardwell House: the dark wall flickering behind the windows). Each side wall is a 0.5 m box centred on the building's edge, so two buildings snapped flush put two identical boxes in one place, and their faces fight in the depth buffer (z-fighting), visible through windows and doors. Bardwell House is fixed in the example (release 4: the wing has no wall on the shared side). General plan: when the site is built, find sides of two buildings that lie on the same line with opposite faces and overlapping spans, and build that stretch once (or inset one of them), keeping both colliders correct; cover it with a model test (two flush buildings: no coincident wall faces) and a screenshot. Done 2026-10-30 ([#232](https://github.com/voidbrain/openbando/pull/232)): `core/flush-walls.ts` `flushWalls` finds wall edges of two buildings on one line (site coordinates, any rotation, rectangles and shaped buildings, more than 10 cm shared); the later building's wall there is built `FLUSH_INSET` (3 cm) thinner on each face, so it sits inside the other and only one face shows. Colliders keep (almost) the same boxes. `flush-walls.spec.ts` covers the pairs; `site-model.spec.ts` checks two flush buildings draw no two wall boxes in one place (it fails with the inset at 0). Not done: a screenshot test (the WebGL e2e cannot see depth fighting reliably).

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#232](https://github.com/voidbrain/openbando/pull/232); report 2026-10-29; Bardwell House worked around earlier (release 4 of the example) |
| Opened | 2026-10-29 |
| Verification | Unit · 2026-10-30 · flush-walls and site-model tests passed (the model test fails without the fix); [#232 CI](https://github.com/voidbrain/openbando/actions/runs/41003866157) passed |
| Reviewed | 2026-10-29 |

</details>

### B-036

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-036 | ◻️ P2 | Closed | Road curves are angular: a sharp corner at every map point |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-30: [#233](https://github.com/voidbrain/openbando/pull/233) merged with every check green ([#233 CI](https://github.com/voidbrain/openbando/actions/runs/41002412627)). History: Reported 2026-10-29 ("roads curves are not very good", with a screenshot). B-033 fixed the wedge-shaped gaps at the bends; the road still turns in straight pieces with a corner at each point of the map's line. The rounding has to be applied where the ground under the road is levelled too (`levelRoad`), or the road and the levelled strip part at the corners. Split from B-033 on 2026-10-30 at the user's request. Done 2026-10-30 ([#233](https://github.com/voidbrain/openbando/pull/233)): `roadLine` (core/layers.ts) rounds every corner with a curve tangent to both segments, `roadRadius` wide (1.5 × the width, at least 3 m), never using more than half of either segment; the 3D strip, the levelled ground and the plan (road and its highlight) all draw it, so road and levelled strip stay together at the bends. `layers.spec.ts` checks the curve (tangent points, no step over 30°), that straight and dense lines stay, and that the ground is levelled along the curve; a local screenshot of the plan showed the rounded corners (not a committed test).

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#233](https://github.com/voidbrain/openbando/pull/233); report 2026-10-29; B-033 ([#215](https://github.com/voidbrain/openbando/pull/215)) fixed the gaps only |
| Opened | 2026-10-30 |
| Verification | Unit · 2026-10-30 · road curve tests passed; Visual · 2026-10-30 · local plan screenshot, corners rounded; [#233 CI](https://github.com/voidbrain/openbando/actions/runs/41002412627) passed |
| Reviewed | 2026-10-30 |

</details>

### F-032

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-032 | ◻️ P2 | Closed | Element and impact map, generated from the code |

💻 **→ Human action required: No**<br />No action remains; the tips check continues in F-026.

**Next action / closure evidence:** Closed 2026-10-30: steps 1–5 merged, the last in [#238](https://github.com/voidbrain/openbando/pull/238) with every check green ([#238 CI](https://github.com/voidbrain/openbando/actions/runs/41010015998)). History: Requested 2026-10-29 (decided with the user: element level, generated by a script). Step 1 (this PR): `tools/build-element-map.mjs` (`npm run element-map`) writes `docs/agents/element-map.md`: every control the templates show (406) with its label, `data-tour` mark, the guide steps that show it as a tip on hover (9 controls) and the guide steps whose clips use it (18); CI fails when the page differs from the code. The readable impact table is the harness's `docs/agents/impact-map.md` (1.12.0 and later, F-033), not this page: a first version of this PR had it here too, removed so there is one place. Missing rows added (the user noticed the promised full table and rows had been dropped): README and area notes, panels ↔ Views and guide steps, the element map itself. Lesson recorded in the harness: plans given to the user become records at once (template release after this). Step 2 (2026-10-30, [#235](https://github.com/voidbrain/openbando/pull/235)): the builder also writes `docs/guide/clip-sources.json` (each guide clip's component files: the files of the controls its step acts on, with their siblings), checked by the same CI step; `check:media` names the clips whose own controls changed, besides the set-wide warning, which stays because a clip shows more than its controls. 8 of the 14 clips map to controls; the other 6 act on nothing the templates mark, so they rely on the set-wide warning. Step 3 (2026-10-30, [#236](https://github.com/voidbrain/openbando/pull/236)): the element map has a Keys table, every global key the app handles (`ShortcutsService`, the flight keys in `core/radio/radio-input.ts`) and whether the Help panel names it; the builder fails (and so CI) when one is missing. It found Esc (cancel a pin) missing from Help, now added with its Italian. The editor's own keys are left out: they are named in its hints and titles where they apply. Step 4 (2026-10-30, [#237](https://github.com/voidbrain/openbando/pull/237)): a Design-system guides table, each guide with the files and CSS classes its `Source:` line names; the builder fails when a guide has no Source line or names a file or class the code no longer has (tried: a renamed class fails it). CameraCompass had no Source line and ViewsPanel's was inline: fixed. The element-map impact row now also watches the guides and the two key files (step 3 had missed them); the design-system README says every guide ends with a Source line. Step 5 (2026-10-30, [#238](https://github.com/voidbrain/openbando/pull/238)): a Tips per file table (controls, with a tip on hover, with a title, with neither: 407, 9, 116, 286), the inventory F-026 asked for; the check that fails when a control has no tip depends on the rework F-026 must agree first, so it moves there.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#221](https://github.com/voidbrain/openbando/pull/221) (step 1); [#235](https://github.com/voidbrain/openbando/pull/235) (step 2); [#236](https://github.com/voidbrain/openbando/pull/236) (step 3); [#237](https://github.com/voidbrain/openbando/pull/237) (step 4); [#238](https://github.com/voidbrain/openbando/pull/238) (step 5); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Script · 2026-10-29 · page generated: 406 controls, 9 with a tip, 116 with a title, 18 in clips, 32 names in bound expressions; CI step added; Script · 2026-10-30 · clip-sources.json written for 8 clips, check:media named 6 clips whose controls changed; Script · 2026-10-30 · Keys table: 19 keys, the builder failed on Esc before it was added to Help; Script · 2026-10-30 · 24 guides resolved, a renamed class made the builder fail; Script · 2026-10-30 · Tips per file table written; [#238 CI](https://github.com/voidbrain/openbando/actions/runs/41010015998) passed |
| Reviewed | 2026-10-30 |

</details>

### F-028

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-028 | ◻️ P2 | Closed | Impact map: what must follow when something changes, reminded on every PR |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-30 (late: missed by earlier reconciles): [#216](https://github.com/voidbrain/openbando/pull/216) merged with every check green ([#216 CI](https://github.com/voidbrain/openbando/actions/runs/40953446065)). History: Requested 2026-10-29: the BACKLOG-RULES consistency rule ("for every modification, check README, AGENTS…") names no derived things, so updates depend on memory (today `check:i18n` missed fence labels written in TypeScript). Plan (decided with the user): a harness template feature, an impact-map file where each row says which files trigger it, what must follow, the command and what checks it; `check-freshness` reads it and lists, on every PR, "this branch changes X: update Y" (a warning, never blocking); AGENTS and BACKLOG-RULES point to it. Rows here: tour → guide pages; UI shown by a clip or film → the clip or film; user-facing text → Italian; controls → their tips; keys → Help panel; spec fields and AI commands → AI schema and prompt; example builder → examples and catalogue; tokens and components → design-system guides; features → README and area notes. The automatic checks are F-029, F-030, F-031 and F-026. Done 2026-10-29: harness 1.11.0 (template #14) and nine rows in `.harness.json` here (guide pages, clips and films, texts and tips in templates, texts in TypeScript data, Help panel keys, spec and AI commands, example bandos, catalogue, design system); each names what checks it, or "nothing yet" with the record that will.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#216](https://github.com/voidbrain/openbando/pull/216) (CI green); template [#14](https://github.com/voidbrain/project-harness/pull/14) (v1.11.0); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Script · 2026-10-29 · `check:freshness` on this branch: harness files listed, no impact row triggered (the branch touches none of their files); template `test:tools` 19/19; [#216 CI](https://github.com/voidbrain/openbando/actions/runs/40953446065) passed |
| Reviewed | 2026-10-29 |

</details>

### F-029

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-029 | ◻️ P3 | Closed | CI fails when the guide pages differ from their source |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-30 (late: missed by earlier reconciles): [#219](https://github.com/voidbrain/openbando/pull/219) merged with every check green ([#219 CI](https://github.com/voidbrain/openbando/actions/runs/40966883992)). History: Requested 2026-10-29 (part of F-028): the guide pages are generated from the tour source, and nothing checks they were regenerated. Done 2026-10-29: CI step "Guide pages match the tour" runs `node tools/build-guide.mjs` and fails on any difference in `docs/guide` (the committed pages were current); the impact row now names it.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#219](https://github.com/voidbrain/openbando/pull/219); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | CI · 2026-10-29 · the step passes on current main; it fails on a tour change that is not regenerated (diff); [#219 CI](https://github.com/voidbrain/openbando/actions/runs/40966883992) passed |
| Reviewed | 2026-10-29 |

</details>

### F-030

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-030 | ◻️ P3 | Closed | `check:i18n` also reads texts in TypeScript data |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-30 (late: missed by earlier reconciles): [#219](https://github.com/voidbrain/openbando/pull/219) merged with every check green ([#219 CI](https://github.com/voidbrain/openbando/actions/runs/40966883992)). History: Requested 2026-10-29 (part of F-028). Found the same day: fence hints such as "Boards on posts" have no Italian, and the check passed because it reads only templates. Done 2026-10-29: `check:i18n` also reads `label` and `hint` in TypeScript data (comments left out); it found 43 texts without Italian (fence hints, tree and brush hints, context-menu labels, AI model descriptions, Railway, Greenhouse…), all translated now; model names stay English (`keep-english.txt`). The impact row now names it.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#219](https://github.com/voidbrain/openbando/pull/219); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Script · 2026-10-29 · `check:i18n` 841 texts, 0 missing (43 missing before the translations); [#219 CI](https://github.com/voidbrain/openbando/actions/runs/40966883992) passed |
| Reviewed | 2026-10-29 |

</details>

### F-038

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-038 | ◻️ P3 | Closed | Code coverage table, per folder, with a warning when it drops |

💻 **→ Human action required: No**<br />No action remains; browser-test coverage is F-039.

**Next action / closure evidence:** Closed 2026-10-30 (late: missed by earlier reconciles): steps 1–2 merged in [#227](https://github.com/voidbrain/openbando/pull/227) with every check green ([#227 CI](https://github.com/voidbrain/openbando/actions/runs/40978557648)); step 3 is F-039. History: Requested 2026-10-30. Coverage is evidence of what the tests run, not that behaviour is verified (BACKLOG-RULES); branch coverage says the most; no fixed minimum (a number to hit invites tests written for it): a table to find untested parts, and a warning when a folder drops. Recorded at once (plans become records). Done 2026-10-30: steps 1–2 (template [#26](https://github.com/voidbrain/project-harness/pull/26), here [#227](https://github.com/voidbrain/openbando/pull/227), CI green): `docs/agents/coverage.md` and its baseline, CI warnings on drops; step 3 is F-039.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#227](https://github.com/voidbrain/openbando/pull/227); [#226](https://github.com/voidbrain/openbando/pull/226) (plan); request 2026-10-30 |
| Opened | 2026-10-30 |
| Verification | Script · 2026-10-30 · first table written (all 53.8 % of lines; ui 0.8 %, browser tests not counted); CI step runs on every PR; [#227 CI](https://github.com/voidbrain/openbando/actions/runs/40978557648) passed |
| Reviewed | 2026-10-30 |

</details>

### F-034

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-034 | ◻️ P3 | Closed | Merge only when every check passes, CodeQL included |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Closed 2026-10-30: a throwaway PR ([#241](https://github.com/voidbrain/openbando/pull/241)) with a deliberate alert (`js/incomplete-sanitization`) had every other check green and CodeQL failing, and GitHub held it BLOCKED; it was closed without merging and its branch deleted. History: Found 2026-10-30: the required checks (ruleset "protect main") did not include CodeQL, and the agent's merge watcher waited only for the required ones, so a PR could merge with an open code-scanning alert (#221 had four: incomplete sanitization in two build tools, fixed in that PR). Decided 2026-10-30 (user): option (c), CodeQL made a required check of "protect main" through the API (required now: check, e2e (1)–(4), race-browser, CodeQL), so GitHub blocks the merge whoever merges; AGENTS names it (a project line). The watcher, a session script, stops on any failing check too.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | Ruleset 25780506 updated 2026-10-30; [#223](https://github.com/voidbrain/openbando/pull/223) (AGENTS); found on [#221](https://github.com/voidbrain/openbando/pull/221) |
| Opened | 2026-10-30 |
| Verification | Settings · 2026-10-30 · the ruleset lists CodeQL among the required checks (API); PR · 2026-10-30 · [#238](https://github.com/voidbrain/openbando/pull/238) lists CodeQL among its checks and merged only after it passed; blocking while it fails · 2026-10-30 · [#241](https://github.com/voidbrain/openbando/pull/241): CodeQL failed, all else green, merge state BLOCKED |
| Reviewed | 2026-10-30 |

</details>

### B-038

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-038 | ◻️ P1 | Closed | The telemetry bridge served the drone's GPS position to the whole network |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30: [#243](https://github.com/voidbrain/openbando/pull/243) merged with every check green ([#243 CI](https://github.com/voidbrain/openbando/actions/runs/41047320294)); the owner chose "won't fix" for alert 1 (the UDP listener must take the backpack's Wi-Fi packets and only receives), dismissed with that reason the same day. History: Found 2026-10-30 while checking main's code-scanning alerts after the F-034 test: alert 1 (`py/bind-socket-all-network-interfaces`, open since 2026-10-26) on `tools/elrs_bridge.py` line 95, the UDP listener. Reading the file showed a bigger exposure CodeQL does not flag: the WebSocket that publishes the telemetry (GPS position included, the pilot's secret) listened on `0.0.0.0`, so anyone on the same Wi-Fi could follow the drone, though the page connects to `localhost`. Fixed in [#243](https://github.com/voidbrain/openbando/pull/243): the WebSocket binds `127.0.0.1` by default, `--ws-host` opens it on purpose (the racing README says when: a bridge on another device); the UDP listener keeps every interface by default (it receives the backpack's packets over Wi-Fi), with `--udp-host` to narrow it. Smoke test: `--simulate` listens on `127.0.0.1` only (`lsof`). 

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#243](https://github.com/voidbrain/openbando/pull/243); code-scanning alert 1 |
| Opened | 2026-10-30 |
| Verification | Manual · 2026-10-30 · the simulated bridge listens on 127.0.0.1 only (`lsof`); compiles; [#243 CI](https://github.com/voidbrain/openbando/actions/runs/41047320294) passed; Human · 2026-10-30 · alert 1 dismissed as won't fix by the owner's decision |
| Reviewed | 2026-10-30 |

</details>

### B-011

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-011 | ◻️ P1 | Closed | Welcome tour presentation and exit |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30: the owner reviewed Welcome on the live site ("B-011 is ok, guy timing is fine"). History: [#155](https://github.com/voidbrain/openbando/pull/155) fits card films into the mascot thirds and holds its final frame during the showcase, preventing the accidental second search/run/sit; Pause holds mascot and film. Ring countdown (F-019) is closed; see the archive. [#154](https://github.com/voidbrain/openbando/pull/154) also suppresses saved-sync restoration notices during the showcase (normal loads retain them). Video first-frame feedback (B-022) is closed; see the [archive](archive/backlog-2026-10-28.md). User reports truncated Fly, a trailing mascot wait and leaked path after return. Replaced fixed waits with complete card films and three mascot checkpoints; replay now waits for the full flight. Entry restores 3D overview/Follow off and render boundary suppresses paths. All #149 showcase browser checks passed; final human presentation review remains. The #148 eight-second card completion/distributed mascot, reduced-motion and Stop checks passed; full replay reached completion but its continuation assumed a nonexistent saved demo card. The #149 saved fixture continuation passed.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#155](https://github.com/voidbrain/openbando/pull/155) (one-loop timing); [#150](https://github.com/voidbrain/openbando/pull/150); [#124](https://github.com/voidbrain/openbando/pull/124) (merged; action-order checks passed in #124 CI); [CI failure](https://github.com/voidbrain/openbando/actions/runs/40650990021/job/122690744193); [#107](https://github.com/voidbrain/openbando/pull/107) (fix; browser checks pending); [#109](https://github.com/voidbrain/openbando/pull/109) (merged; visual/browser verification pending); [#119](https://github.com/voidbrain/openbando/pull/119) (merged; browser checks pending); [#148](https://github.com/voidbrain/openbando/pull/148); [#149](https://github.com/voidbrain/openbando/pull/149) (CI fixes and readable record layout); history: #148 continuation failure, corrected by #149 |
| Opened | 2026-10-27 |
| Verification | Browser/accessibility · 2026-10-28 · [#149 shard 4](https://github.com/voidbrain/openbando/actions/runs/40745098159/job/123016650449) passed full replay/continuation, distributed card films, reduced motion, Stop and Auto-sync; Human presentation review · Pending; Human · 2026-10-30 · the owner: Welcome and the mascot's timing are fine |
| Reviewed | 2026-10-30 |

</details>

### F-008

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-008 | ◻️ P3 | Closed | Welcome mascot and Features |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30: the owner reviewed Welcome on the live site ("B-011 is ok, guy timing is fine"). History: User accepted the animation apart from the Welcome tour timing in B-011; retain responsive and reduced-motion checks.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#108](https://github.com/voidbrain/openbando/pull/108) (timing; browser checks pending); [#119](https://github.com/voidbrain/openbando/pull/119) (merged; browser checks pending); history: timing/reduced-motion passed in [#119 CI](https://github.com/voidbrain/openbando/actions/runs/40643805473) |
| Opened | 2026-10-27 |
| Verification | Human · 2026-10-28 · mascot accepted; Browser/accessibility · 2026-10-28 · complete showcase and timing/reduced-motion tests passed in [PR #124 CI](https://github.com/voidbrain/openbando/actions/runs/40652964649); Human · 2026-10-30 · the owner: Welcome and the mascot's timing are fine |
| Reviewed | 2026-10-30 |

</details>

### B-026

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-026 | ◻️ P2 | Closed | Welcome wordmark downloads 902 kB on every first visit |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check on the live site: "seems equal to previous, seems ok". History: Approved 2026-10-29 (user: smaller export, sharp pixel edges). [#184](https://github.com/voidbrain/openbando/pull/184): the master has 170,025 colours (a smooth generated image, so no lossless palette); Welcome draws it at most 720 CSS px. Exported at 1440 × 367 px (Lanczos), then 256 colours without dithering: 135 kB instead of 902 kB, NG0913 gone; compared at display size and 2× zoom with the original and a full-colour 1440 px export (499 kB), no visible difference. The master is kept at `docs/mascot/openbando-wordmark-master.png`; the wordmark guide says how to re-export. Earlier: `public/mascot/openbando-wordmark.png` is 2172 × 554 px and 902 kB, drawn at a fraction of that width in Welcome; Angular warns NG0913 (oversized image) on every first visit. The image now uses `NgOptimizedImage` with its intrinsic size and `priority` (`check:conventions` requires it), which does not shrink the file. The generated master is not an exact pixel grid, so a smaller export can change letter edges: prepare candidates (nearest-neighbour at the rendered width × 2, and an optimised PNG at the current size) for the wordmark guide's visual review before replacing the approved file.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#184](https://github.com/voidbrain/openbando/pull/184) (1440 px, 256-colour export); [#162](https://github.com/voidbrain/openbando/pull/162) (NgOptimizedImage, size attributes; recovered #161); [audit](audits/2026-10-28.md) (found 2026-10-28) |
| Opened | 2026-10-29 |
| Verification | Browser/accessibility · 2026-10-29 · Welcome wordmark and first-visit a11y cases passed locally; visual comparison reviewed by the agent; Human look · Pending; Human · 2026-10-30 · the owner on the live site: "seems equal to previous, seems ok" |
| Reviewed | 2026-10-30 |

</details>

### B-030

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-030 | ◻️ P2 | Closed | The tool palette hid half its tools behind long press or right click |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check on the live site: every tool is in the palette, no long-press menu: "can close". History: Reported 2026-10-29 (the user could not find Cut and Wing). The palette showed one button per group (paint-program style, from 66dfacb, 2026-10-22, with no record or decision); Merge, Cut, Wing, Tree brush, Surface, Water, Tunnel, Courtyard, Void… opened only by long press, right click or a 10 px corner triangle. Decided 2026-10-29 (user): every tool visible, two columns. Now each tool on offer has its own button (`aria-label`, `aria-pressed`), one 2-column block per group; the tree brush's shape and the terrain operation are picked in the options bar (their menus already existed; the sculpt hint moved there); a short editor scrolls the palette; a hairline separates every category (user, 2026-10-29). The wider palette covered the 3D view's vertex box (top left), which #205's first CI run caught (two editor-regressions cases): that box and the keyboard measure box moved to the top right. The flyout code, its styles, the `z-flyout` token and the "hold or click the corner" texts are gone; `ToolPalette.md`, `tokens.json` and the editor area note updated. Covered by `e2e/tool-palette.e2e.ts` (16 outdoor tools visible, two to a row, one click arms, terrain operation from the options bar); the vegetation, courtyard and indoor-placement cases now click the tool's own button. Not checked: a short editor window on a device.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#205](https://github.com/voidbrain/openbando/pull/205) (CI green on its last run; the first run caught the covered 3D vertex box); report 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Browser · 2026-10-29 · `tool-palette`, vegetation, courtyard and indoor-placement e2e passed locally; screenshot of the 2D editor reviewed by the agent; live-site check · Pending; Human · 2026-10-30 · the owner on the live site: every tool is in the palette, no long-press menu: "can close" |
| Reviewed | 2026-10-30 |

</details>

### B-031

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-031 | ◻️ P2 | Closed | A picture menu near the bottom of the page pushed the page up, leaving a black band |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check on the live site: the picture menu opens on top when there is no room below. History: Reported 2026-10-29. `PickMenu` always opened its list below the button, up to 320 px, and moved the focus into it with a plain `focus()` (and `scrollIntoView` for the active choice): with the button near the bottom of the window the browser scrolled the page (and the panel body) to show the list, leaving a black band. Now the list opens above when there is more room there, is as tall as the room in the window allows (it scrolls inside), keeps inside the window's right edge, and takes the focus with `preventScroll`; the active choice is scrolled into view inside the list only. Covered by `e2e/pick-menu.e2e.ts` (window ending just below the Trees options: the list opens upwards inside the window, no element of the page scrolls on opening or on End; fails on the old menu at the opening). `PickMenu.md` updated. Not checked: a phone-sized window. Reopened 2026-10-29 (user): in a Trees options bar dragged to the bottom of the editor the menu still opened downwards, out of sight: the room was measured against the window, but the editor's work area clips it. Now the room is the window cut by every ancestor that clips its content; `e2e/pick-menu-clip.e2e.ts` (fails on the previous fix) covers it.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#205](https://github.com/voidbrain/openbando/pull/205) (CI green); report 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Browser · 2026-10-29 · `pick-menu.e2e.ts` passed locally; live-site check · Pending; Human · 2026-10-30 · the owner on the live site: the picture menu opens on top when there is no room below |
| Reviewed | 2026-10-30 |

</details>

### B-032

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-032 | ◻️ P2 | Closed | A panel expanded near the bottom of the window was cut, and a click inside it scrolled the page |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check on the live site: the panel opens on top when there is no room below. History: Reported 2026-10-29. Expanding (or showing) a panel never checked that it still fits the window, so its lower part hung past the bottom edge; a click inside focused a control there and the browser scrolled the page (whose overflow is hidden but can still be scrolled by focus) to show it, so everything jumped up. Now a panel that is shown or expanded and reaches past the bottom moves up until it fits (`Panel` constructor effect, only on show / expand and only when the place changes: a first version looped, NG0103), and the app root undoes any page scroll. Covered by `e2e/panel-fit.e2e.ts` (collapse, drag to the bottom, expand: the panel fits; a click inside keeps the page at 0, 0 and the panel in place; no console errors); fails without the fix. Related: B-031 (the same page scroll from a picture menu).

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#211](https://github.com/voidbrain/openbando/pull/211) (replaces [#208](https://github.com/voidbrain/openbando/pull/208): green CI, then a backlog conflict with #206); report 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Browser · 2026-10-29 · `panel-fit`, studio layout, fly entry, a11y, guide, pick menu and new bando e2e passed locally; live-site check · Pending; Human · 2026-10-30 · the owner on the live site: the panel opens on top when there is no room below |
| Reviewed | 2026-10-30 |

</details>

### B-033

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-033 | ◻️ P2 | Closed | Road bends left wedge-shaped gaps |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check on the live site: "roads bends better now, seems ok on Bardwell House". History: Reported 2026-10-29 with a screenshot. Each segment of a road was its own strip with square ends, so every bend opened a wedge on its outer side. Now a road is one strip along its whole line, mitred at each bend (`stripFrames` in `core/layers.ts`: the shared frame's normal bisects the two segments, half-width stretched by 1 / cos of half the turn, capped at 2×). Covered by `layers.spec.ts` (straight, right-angle, hairpin, repeated point) and a 3D screenshot reviewed by the agent. The centre line itself is unchanged (the ground is levelled along it); rounding sharp corners is not done.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#215](https://github.com/voidbrain/openbando/pull/215) (all CI jobs green); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Unit · 2026-10-29 · `stripFrames` cases passed; 3D screenshot reviewed; live-site look · Pending; Human · 2026-10-30 · the owner on the live site: "roads bends better now, seems ok on Bardwell House" |
| Reviewed | 2026-10-30 |

</details>

### B-034

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-034 | ◻️ P2 | Closed | Fences did not follow the terrain |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check on the live site: "fences seem fine now". History: Requested 2026-10-29. A fence was one level-topped box from the lowest ground under it up to its height above the highest, so on a slope it was too tall at the low end and its pieces stepped at the joints. Now the panel follows the ground (`groundRibbon`: sampled every metre, its foot 30 cm into the ground, its top `height` above it), posts stand on the ground under them at the fence's height, and the collider is a 1 m staircase of boxes each from the ground to its height there. Covered by `site-model.spec.ts` (a fence over a hill: solid at height − 0.2 m and clear at height + 0.6 m all along; fails on the old code).

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#215](https://github.com/voidbrain/openbando/pull/215) (all CI jobs green); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Unit · 2026-10-29 · slope case passed (fails on the previous build); 3D screenshot reviewed; live-site look · Pending; Human · 2026-10-30 · the owner on the live site: "fences seem fine now" |
| Reviewed | 2026-10-30 |

</details>

### F-012

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-012 | ◻️ P2 | Closed | Compass visibility and controls |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check on the live site: the compass hiding and clearance are fine ("is ok"). History: User accepted compass controls. Hide on every Welcome screen and blank scene, and show with a nonblank model; regression checks passed for initial/final Welcome and model load in [#143 CI](https://github.com/voidbrain/openbando/actions/runs/40729835588) ([#143](https://github.com/voidbrain/openbando/pull/143)). Keep the widget above the version badge.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#109](https://github.com/voidbrain/openbando/pull/109) (merged); [#115](https://github.com/voidbrain/openbando/pull/115) (first axe fix failed); [#116](https://github.com/voidbrain/openbando/pull/116) (vector fix; browser verification pending); [#119](https://github.com/voidbrain/openbando/pull/119) (merged; browser checks pending); history: [PR #124 CI](https://github.com/voidbrain/openbando/actions/runs/40652964649) passed (selected workflows) |
| Opened | 2026-10-27 |
| Verification | Human · 2026-10-28 · compass controls accepted; Browser/accessibility · 2026-10-28 · [#143](https://github.com/voidbrain/openbando/pull/143) full CI passed, including final Welcome compass hiding; Human · 2026-10-30 · the owner on the live site: the compass hiding and clearance are fine ("is ok") |
| Reviewed | 2026-10-30 |

</details>

### B-019

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-019 | ◻️ P2 | Closed | Indoor measures |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check: measuring works and the 3D labels are fine now (pills). History: 2026-10-30, the owner: measuring works, but the 3D labels were inconsistent (wide dark bars with small text in one bando, rounded pills elsewhere). Cause: each 3D label was a fixed 768 × 100 canvas, filled to the edges, its text centred whatever its length. [#248](https://github.com/voidbrain/openbando/pull/248) draws it as the Readout pill (`--overlay-soft`, `--line` border, `--mono` text), sized to its text, at a fixed share of the view's height; a screenshot of the editor's 3D view showed the pill. History: Focused editor workflow passed indoor 2D measurements, debug coordinates, basement keyboard editing, 3D view and measure selection. Review indoor 3D measurement placement specifically; this is not every floor/tool combination.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#119](https://github.com/voidbrain/openbando/pull/119) (implemented; browser checks pending) |
| Opened | 2026-10-28 |
| Verification | Unit/integration + Browser/accessibility · 2026-10-28 · focused editor checks passed in [PR #124 CI](https://github.com/voidbrain/openbando/actions/runs/40652964649); Human + 3D indoor placement · Pending; Visual · 2026-10-30 · local screenshot of a 3D measure label (pill sized to the text); Human · 2026-10-30 · measuring works (owner); Human · 2026-10-30 · the owner: measuring works and the 3D labels are fine now (pills) |
| Reviewed | 2026-10-30 |

</details>

### B-024

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-024 | ◻️ P1 | Closed | Shown panels stay transparent or invisible (Safari) |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check: Views appears at once in Safari, no half-transparent freeze. History: 2026-10-30, the owner: "still a bit of freeze with partial opacity on Views panel reopening; it happens only with the Views panel". Not reproduced in Playwright WebKit (the first frame after reopening is fully opaque there), so this is a candidate fix: [#249](https://github.com/voidbrain/openbando/pull/249) lets Views appear without the entrance slide (the other panels keep it), since a big blurred panel moving is what Safari composites worst; the opacity regression also checks that Views has no entrance animation (Chromium and WebKit pass). The Panel guide had kept the old 0.7 s fade-in description: corrected. History: WebKit check 2026-10-29 (Playwright WebKit 27.2, the engine behind Safari): the opacity regression, Fly entry (Open the bandos, close Views, reopen from the menu button), Views and Welcome cases pass; sampling every frame for 400 ms after Open the bandos and after the menu button, Views is at opacity 1 from the first frame. Real Safari not run. User report (Safari): Welcome's Open the bandos hid the menu button but Views did not appear; the menu button left the Views area semi-transparent, loading slowly or never. Cause: every panel's 0.7 s entrance animated opacity from 0 with fill both; when frames stall (WebKit entrance on a backdrop-filter element leaving display none, or a busy 3D main thread) the panel stayed near opacity 0 while the app counted it as shown. The entrance is now a 0.35 s transform-only slide. New browser regression freezes entrance animations at their start and requires opacity 1 for Views and Bandos after Open the bandos and after the menu button; it fails on the old fade in Chromium and WebKit and passes with the fix.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#158](https://github.com/voidbrain/openbando/pull/158); history: local Chromium and WebKit (Desktop Safari) regression passed with the fix and failed (opacity 0) without it, 2026-10-28 |
| Opened | 2026-10-28 |
| Verification | Browser/accessibility · 2026-10-28 · opacity regression passed in [#158 CI](https://github.com/voidbrain/openbando/actions/runs/40778367395) shard 1 (Chromium); Browser · 2026-10-29 · WebKit 27.2 locally: 4 cases passed, Views opaque from the first frame on both entry points; real Safari · Pending; Browser · 2026-10-30 · the opacity regression with the no-entrance check passed locally in Chromium and WebKit; real Safari · Pending; Human · 2026-10-30 · the owner: Views appears at once in Safari, no half-transparent freeze |
| Reviewed | 2026-10-30 |

</details>

### B-029

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-029 | ◻️ P2 | Closed | The 1 · Area frame drifts from the map on wheel zoom and can be cut by the map edge |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check: zooming in refines the area as described. History: Changed 2026-10-30 ([#250](https://github.com/voidbrain/openbando/pull/250)), the owner: the margin rule was meant to keep the frame in view, not to stop zooming in to refine it. `refineFrame` shrinks the area when the pilot zooms in past the fit (the frame keeps its place, turn and shape on screen), down to `MIN_HALF`, where the zoom stops; zooming out does not grow it back; a turn or a smaller panel still zooms the map out and keeps the area. Two bugs found on the way: `size` was set as a new object on every map move, so `keepFrame` ran before the refine and undid every zoom (now it changes only on a real resize, and the refine runs first); and zoom limits off the map's 0.25 snap grid left + enabled at the end (now rounded down to the grid). `new-bando.e2e.ts` now checks the refine (the frame inside at every step, the area smaller, unchanged on zooming out, unchanged on a turn and a resize). History: 2026-10-30, the owner: "seems better; is the zoom level the max I can get? seems not enough". The maximum zoom in 1 · Area is the one where the frame reaches `FRAME_MARGIN` from the map's edge (`keepFrame`, the owner's rule: the frame is never cut and never changes size by itself), so it depends on the area's size and the panel's. History: Reported 2026-10-29 (several reports the same day). Causes: the frame is held in metres about the view's centre, while Leaflet's wheel zooms about the cursor, so each wheel step moved the map under the frame; nothing limited zooming in, so the frame grew past the map, was drawn clipped (`fb` capped it at the view) and its handles were out of reach (the pilot had to reload). [#202](https://github.com/voidbrain/openbando/pull/202) shrank the area to fit after each zoom: wrong, the user never asked for the area to change by itself (replaced here). Now (`keepFrame`): the area never changes size by itself; in 1 · Area the wheel and pinch zoom about the view's centre, as the frame does; zooming in stops where the frame would come within `FRAME_MARGIN` (36 px: handles, turn knob, search bar) of the map's edge (`setMaxZoom`, the + button turns off); a turn, a smaller panel or a reopened area zooms the map out instead; an edge drag stops at the margin. Only if even zoom 15 is too close does the area shrink. Covered by `e2e/new-bando.e2e.ts` ("never cut by the map edge and keeps its size": edge past the map, zoom to the limit, off-centre wheel keeps the map's centre, 45° turn, smaller window, size readout unchanged; fails on #202's code). Not checked: pinch zoom on a touch device.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#203](https://github.com/voidbrain/openbando/pull/203) (zoom limit, centred wheel, margin; replaces #202's shrinking; all CI jobs green, no retries); [#202](https://github.com/voidbrain/openbando/pull/202) (all CI jobs green, no retries); report 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Browser · 2026-10-29 · `new-bando.e2e.ts`, guide, studio layout, a11y and editor regressions passed locally (one editor-regressions case timed out under parallel load and passed alone); live-site check · Pending; Browser · 2026-10-30 · `new-bando.e2e.ts` (3 tests, the refine included) passed locally; unit 588 passed; Human · 2026-10-30 · the owner: zooming in refines the area as described |
| Reviewed | 2026-10-30 |

</details>

### F-022

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-022 | ◻️ P3 | Closed | Gambrel (barn) roof |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check: the gambrel roof looks right. History: Requested 2026-10-29 for Bardwell House (house and barn both have gambrel roofs; decided with the user: a real roof kind rather than an approximation). `LevelSpec.roof` gains `'gambrel'`: the gable's builder takes a cross-section, so a gambrel shares the ridge direction, repeat count, turn, ruin holes and the roof-high collider; its steep lower slope covers 36 % of each half-span and climbs 65 % of `roofRise` (`GAMBREL_KNEE`). Editor Roof → shape lists it; the assistant's `set_roof` accepts it (schema, prompt, normalisation). Older builds read an unknown roof as a vault. Covered by `site-model.spec.ts` (knee point, steeper lower slope, collider to the ridge, starts at the wall top) and `ai-commands.spec.ts` (set_roof gambrel; unknown shapes refused). A 3D screenshot of a gambrel house and barn was reviewed by the agent.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#206](https://github.com/voidbrain/openbando/pull/206) (all CI jobs green); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Unit · 2026-10-29 · roof geometry, collider and AI cases passed locally; 3D screenshot reviewed; live-site check · Pending; Human · 2026-10-30 · the owner: the gambrel roof looks right |
| Reviewed | 2026-10-30 |

</details>

### B-039

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-039 | ◻️ P2 | Closed | Opening a bando during the Welcome showcase left its flight and video playing |

💻 **→ Human action required: No**<br />No action remains.

**Next action / closure evidence:** Verified and closed 2026-10-30 on the owner's check on the live site ("B-039 ok"). History: Reported 2026-10-30 by the owner. Only Welcome's own buttons ended the showcase (`leaveForNavigation`). Now every Bandos action that opens or switches a bando (its title, Fly, Edit, Open a fresh copy, New bando) ends a running guide first when the click is the pilot's (`isTrusted`; the guide's own clicks are synthetic), so the replay and video stop and the pilot stays where they went. `showcase.e2e.ts` reproduces the report (fails without the fix, passes with it).

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#253](https://github.com/voidbrain/openbando/pull/253); report 2026-10-30 |
| Opened | 2026-10-30 |
| Verification | Browser · 2026-10-30 · `showcase.e2e.ts` (all 6, the new case included), `new-bando.e2e.ts`, `takeoff-pad.e2e.ts` passed locally; the new case fails without the fix; Human · 2026-10-30 · the owner: opening a bando stops the showcase |
| Reviewed | 2026-10-30 |

</details>

## Closed 2026-10-31

### B-040

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-040 | ◻️ P2 | Closed | Dragging the timeline sometimes does not move the video |

💻 **→ Human action required: No**<br />None: closed.

**Next action / closure evidence:** Verified and closed 2026-10-31 on the owner's check on the live site ("b-40 is solved"). A different stuck-video report stays open as B-045. 2026-10-30, the owner (after the first fix): it fails when, after Auto-sync, the timeline is clicked without pressing Play first. In Chromium and WebKit headless the video's time follows those clicks (within 0.04 s), so the time is right and the picture is not: Safari does not redraw a video that never played after a paused seek. Second fix ([#260](https://github.com/voidbrain/openbando/pull/260)): a newly loaded video is started once, muted, and paused again where the replay is (`VideoService.prime`; invisible, the replay reads the video's clock only while playing); a unit test checks it starts once per video and ends paused at the replay's time; the video e2e (timeline drags, the showcase, the Fly checklist) pass. History: Candidate fix 2026-10-30 ([#257](https://github.com/voidbrain/openbando/pull/257)). The owner's details: the Timeline chart, paused, the old frame stays, mid-video; only a seek to the start and Play unstuck it. Not reproduced in Chromium or WebKit headless (the video followed every drag within 0.1 s). Likely cause: the browser dropped a seek after fast drags; the video then reported the target time while showing the old frame, and both guards (`currentTime` already at the target in the timeline seek; the target unchanged in the frame sync) skipped asking again. Now every app seek goes through `seekVideo`, pending until `seeked`; while paused a seek pending for over a second is issued again, and the timeline seek no longer trusts `currentTime` while one is pending. `services.spec.ts` fakes a stalled seek (fails without the fix); `timeline-video.e2e.ts` checks drags keep the video in step with the real demo files. History: Reported 2026-10-30 by the owner, replaying the Villetta demo flight with its video (Auto-sync offset −0.69 s). A related case was fixed before: a timeline click undone while the video played (the seek-with-a-playing-video case in `services.spec.ts`). To check: a drag (many seeks in a row) while playing and while paused, at the speeds used (0.25×), and a drag that ends where the video is still seeking.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | Report 2026-10-30 |
| Opened | 2026-10-30 |
| Verification | Unit · 2026-10-30 · the stalled-seek case passes (fails without the fix); Browser · 2026-10-30 · `timeline-video.e2e.ts` passed locally; the real stall not reproduced, owner's check · Pending; Human · 2026-10-31 · the owner: solved |
| Reviewed | 2026-10-31 |

</details>

---

### F-023

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-023 | ◻️ P3 | Closed | Bardwell House example, place hidden |

💻 **→ Human action required: No**<br />None: closed.

**Next action / closure evidence:** Verified and closed 2026-10-31 on the owner's check on the live site ("F-023 seems fine"). Requested 2026-10-29 with the generated bando (private coordinates, never committed), two top views and two oblique photos. Decided with the user: a gambrel roof kind (F-022), the map's "concrete" over the west fields dropped, the real ground baked in. The input is the app's own place-hidden export (`tools/examples/data/bardwell-house.hidden.json`: embedded relative heights, origin 0, 0, no coordinates, terrain key or map names, checked before commit); `npm run examples` builds `library/bandos/bardwell-house-no-place.json` with the refinements measured on the photos (≈ 8 cm a pixel, scaled on the generated house and barn; the store's place agrees within ~2 m between the two top views): gambrel house and flat-roofed wing, gambrel barn, store, three sheds, patio and stepped brick wall, the drive's wooden fence, a camper and a car; duplicate trees removed. The FPV simulators' models of the place are game assets and were not used. Covered by `examples.spec.ts` (listed, hidden, origin 0, 0, no coordinates or names, embedded ground, gambrel roofs, store and sheds, no map surface over the fields). AGENTS' privacy rule names the place as private. Not checked: shapes and heights against the real place beyond the photos (porch, dormers, the wing's exact depth are estimates). Release 2 (user review 2026-10-29, with two more photos): the house turned a quarter (gambrel ends east and west, the flat-roofed wing south), the second drive from the lane to the front of the house under three big trees, the take-off pad in front of the house, the hedge along the south side and the south end of the east side, roads and trees cut to the area of the real heights (the map's roads ran hundreds of metres out) and the grass around ending 5 m past it; trees on a road removed. Release 3 ([#217](https://github.com/voidbrain/openbando/pull/217)): the drive's fence is the white post-and-rail fence (F-027). Release 4 ([#218](https://github.com/voidbrain/openbando/pull/218), user report with a screenshot): the dark wall flickered behind the windows of the house and its wing: the wing's north wall and the main block's south wall stood in one place (z-fighting); the wing has no north wall now (B-035 tracks the general case).

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#209](https://github.com/voidbrain/openbando/pull/209) (all CI jobs green), after [#206](https://github.com/voidbrain/openbando/pull/206) (the gambrel roof); [#214](https://github.com/voidbrain/openbando/pull/214) release 2 (all CI jobs green); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Unit/visual · 2026-10-29 · `examples.spec.ts` passed locally; 2D plan compared with the top views and a 3D view reviewed by the agent; pilot's comparison · Pending; Human · 2026-10-31 · the owner: the model matches |
| Reviewed | 2026-10-31 |

</details>

---

### F-027

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | F-027 | ◻️ P3 | Closed | Post-and-rail fence (white, three planks) |

💻 **→ Human action required: No**<br />None: closed.

**Next action / closure evidence:** Verified and closed 2026-10-31 on the owner's check on the live site ("F-027 ok": the post-and-rail fence looks right). Click A, preview, click B for every line tool is F-043. Requested 2026-10-29 for the library (Bardwell House has one). New fence material `rail`: posts every 2.4 m, three planks (`RAIL_PLANKS`) nailed to their face with open gaps between them, white by default, each plank following the ground; solid for the drone like the other fences. Material menu entry with its own icon and Italian. Covered by `site-model.spec.ts` (6 posts and 3 planks on a 12 m fence, solid). Bardwell House's drive fence is `rail` ([#217](https://github.com/voidbrain/openbando/pull/217), release 3 of the example).

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#215](https://github.com/voidbrain/openbando/pull/215) (all CI jobs green); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Unit · 2026-10-29 · rail case passed; 3D screenshot reviewed; live-site look · Pending; Human · 2026-10-31 · the owner: looks right |
| Reviewed | 2026-10-31 |

</details>

---

### B-042

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-042 | ◻️ P2 | Closed | During the showcase, a panel the pilot opened from Views was closed again by its next step |

💻 **→ Human action required: No**<br />None: closed.

**Next action / closure evidence:** Verified and closed 2026-10-31: [#267](https://github.com/voidbrain/openbando/pull/267) merged with every CI job green ([run 41137304890](https://github.com/voidbrain/openbando/actions/runs/41137304890)), the showcase e2e included; #264 and #266 then passed with it. Found 2026-10-30 when the B-039 showcase e2e failed twice on #264 (a docs-only PR): the pilot opened Bandos from Views during the showcase replay; the showcase's next step rearranged the panels, closing Bandos (and once covering Views with the video panel), so the example to open was hidden. Decided by the owner 2026-10-30: a pilot's own click in Views stops the showcase. A real click on a panel toggle in Views now ends a playing guide or showcase through `leaveForNavigation()` (as opening a bando does: replay stopped, the pilot keeps the layout), then shows or hides the panel. The showcase e2e now checks that: the caption bar goes, the replay stays paused, the Bandos panel stays open, and an example then opens (passed 3 times locally). Area note added (Welcome and showcase sequencing). What follows (impact map): no clip, film or guide step changes (the guide's own clicks are not trusted, so they never end it), the element map is unchanged, no new text.

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#267](https://github.com/voidbrain/openbando/pull/267); found on [#264](https://github.com/voidbrain/openbando/pull/264)'s CI (e2e (4), both attempts) |
| Opened | 2026-10-30 |
| Verification | Browser · 2026-10-30 · showcase e2e (Views click during the replay) passed 3 times locally; Browser · 2026-10-31 · [#267 CI](https://github.com/voidbrain/openbando/actions/runs/41137304890) passed |
| Reviewed | 2026-10-31 |

</details>

---

### B-046

| Signal | ID | Priority | Status | Item |
|:---:|---|---|---|---|
| 🔵 | B-046 | ◻️ P3 | Closed | The version badge's number ignored the pointer: no commit on hover, no selecting it |

💻 **→ Human action required: No**<br />None: closed.

**Next action / closure evidence:** Verified and closed 2026-10-31: [#269](https://github.com/voidbrain/openbando/pull/269) merged with every CI job green ([run 41151599966](https://github.com/voidbrain/openbando/actions/runs/41151599966)), the badge e2e included. Reported 2026-10-31 by the owner: hovering "v1.280" shows no commit and the text cannot be selected; the inspector shows the main 3D canvas under the pointer. Cause: the badge row has `pointer-events: none` (so its corner does not block the view) and only the flag and Views buttons turned them back on; the design guideline even said "No pointer events" for the number, against its own "the commit sha is its `title`". Now the number takes the pointer and its text is selectable; the guideline says so, and says where the number comes from (the deploy workflow writes `src/app/version.ts`: `1.` + its run number, and the short sha). `a11y.e2e.ts` checks the element under the number's centre is the number (fails without the fix: the canvas).

<details>
<summary>PR history, dates and verification</summary>

| Field | Value |
|---|---|
| PR / evidence | [#269](https://github.com/voidbrain/openbando/pull/269); report 2026-10-31 |
| Opened | 2026-10-31 |
| Verification | Browser · 2026-10-31 · the badge e2e passes, and fails without the fix; [#269 CI](https://github.com/voidbrain/openbando/actions/runs/41151599966) passed |
| Reviewed | 2026-10-31 |

</details>

---

### F-044

**Compact backlog records, mandatory recaps and maintained estimates**

| Signal | Priority | Status | Effort | Complete |
|:---:|---|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small | ~100% |

💻 **→ Human action required: No**<br />No action remains for this record’s acceptance criteria.

| | |
|---|---|
| **Issue** | Some records omit the recap; long actions and introduction obscure active work. |
| **Reproduce** | Open this ledger and run check:backlog, including agent-owned and unchanged records. |
| **Check** | Every active record has visible title, signals, human cue and all three recap rows; details stay collapsed; estimates are reassessed on direct and collateral updates. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Verified and closed 2026-10-31: [#272](https://github.com/voidbrain/openbando/pull/272) merged with [CI 41196898791](https://github.com/voidbrain/openbando/actions/runs/41196898791) and CodeQL green. The example-info interaction/axe case passed on its first attempt. Shard 4’s separate showcase-panel case passed on retry (one flaky test); that is not evidence of field or device acceptance. Media rerecording remains in F-031. Historical implementation notes: Template 2.0.0 merged first in [project-harness #39](https://github.com/voidbrain/project-harness/pull/39), commit da681770b0bc2ba34b911d6ed57d63fe10bdf049, with [CI 41196190379](https://github.com/voidbrain/project-harness/actions/runs/41196190379) and all job steps green. User authorized template publication. The owner explicitly requested updating OpenBando before the upstream tag was available (2026-10-31): reconciled directly from that merged commit, with the untagged source noted in .harness.json; it is not a published release. Next: project CI, merge and close this documentation/tooling record on its green CI. The missing upstream tag is tracked in the template repository and does not block this authorized project update. No product status was advanced by formatting. All 20 prior records retain their actions and historical metadata; recaps and estimate rationale added. Introduction trimmed and guidance/history moved to the end.

**Estimates:** Reassessed 2026-10-31 after merge and browser acceptance: no remaining work in this record, ~100% complete. Historical remaining-effort category Small retained for the archive.

| Field | Value |
|---|---|
| PR / evidence | Owner request 2026-10-31; branch `fix/compact-backlog-info`; [#272](https://github.com/voidbrain/openbando/pull/272); [#273](https://github.com/voidbrain/openbando/pull/273) (reconciliation) |
| Opened | 2026-10-31 |
| Verification | Documentation + Unit/integration + Browser/accessibility · 2026-10-31 · [CI 41196898791](https://github.com/voidbrain/openbando/actions/runs/41196898791) and CodeQL green; 597 unit tests, tooltip interactions and axe passed. One showcase test recovered on retry. Closed 2026-10-31. |
| Reviewed | 2026-10-31 |

</details>

---

### F-045

**Example descriptions in an info tooltip beside the bando title**

| Signal | Priority | Status | Effort | Complete |
|:---:|---|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small | ~100% |

💻 **→ Human action required: No**<br />No action remains for this record’s acceptance criteria.

| | |
|---|---|
| **Issue** | Always-visible example descriptions make the Bandos list long. |
| **Reproduce** | Bandos → Examples: hover or focus the i beside an example name; tap it and dismiss with Escape. |
| **Check** | The description opens without a permanent text row, stays readable on hover, and is accessible from keyboard and touch. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Verified and closed 2026-10-31: [#272](https://github.com/voidbrain/openbando/pull/272) merged with [CI 41196898791](https://github.com/voidbrain/openbando/actions/runs/41196898791) and CodeQL green. The example-info interaction/axe case passed on its first attempt. Shard 4’s separate showcase-panel case passed on retry (one flaky test); that is not evidence of field or device acceptance. Media rerecording remains in F-031. Historical implementation notes: Implemented locally with existing tokens and Italian text. Browser regression includes hover, focus, Escape, click and axe. Local browser download returned invalid/truncated archives; browser acceptance awaits a working Playwright installation or project CI. The owner authorized applying the merged template commit directly (F-044); no template-tag dependency remains here. Media regeneration remains tracked under F-031.

**Estimates:** Reassessed 2026-10-31 after merge and browser acceptance: no remaining work in this record, ~100% complete. Historical remaining-effort category Small retained for the archive.

| Field | Value |
|---|---|
| PR / evidence | Owner request 2026-10-31; branch `fix/compact-backlog-info`; [#272](https://github.com/voidbrain/openbando/pull/272); [#273](https://github.com/voidbrain/openbando/pull/273) (reconciliation) |
| Opened | 2026-10-31 |
| Verification | Documentation + Unit/integration + Browser/accessibility · 2026-10-31 · [CI 41196898791](https://github.com/voidbrain/openbando/actions/runs/41196898791) and CodeQL green; 597 unit tests, tooltip interactions and axe passed. One showcase test recovered on retry. Closed 2026-10-31. |
| Reviewed | 2026-10-31 |

</details>

---


## Closed 31 October 2026 — harness adoption reconciliation

### F-046

**Reconcile OpenBando with published harness releases (current: v3.1.1)**

| Signal | Priority | Status | Effort | Complete |
|:---:|---|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small | 100% |

💻 **→ Human action required: No**<br />None; published v3.1.1 adoption is verified and merged.

| | |
|---|---|
| **Issue** | The prior v2.2.2 adoption passed merged #274 CI; the requested v3.1.1 adoption adds input-bound maintenance, timed reconciliation, scope-aware dated audits and hardened merge/coverage checks. |
| **Reproduce** | Compare published v2.2.2 with v3.1.1 at 7a81b930; run read-only preview, copied parity, maintenance/audit, backlog and existing app checks. Preserve project-specific rules and dated history. |
| **Check** | All copied files match published v3.1.1; project rules/history/privacy survive; startup/PR/daily checks enforce current maintenance evidence; audit scope is honest, coverage remains warning-only, and app/browser/security checks remain enabled. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Verified and closed 31 October 2026: #275 merged at 3f7b844; CI 41245176140 passed check, all four e2e shards and race-browser; all three CodeQL languages and aggregate check passed. Exact copied parity and the required receipt are verified. Product audit/human/device checks remain separate (F-047 and their owning IDs). Earlier pending statements below are labelled historical evidence, not current blockers.

**Estimates:** Complete; 100%. No adoption action remains.

| Field | Value |
|---|---|
| PR / evidence | [#275](https://github.com/voidbrain/openbando/pull/275); [#274](https://github.com/voidbrain/openbando/pull/274); [template v3.1.1](https://github.com/voidbrain/project-harness/tree/v3.1.1); [new scoped review](../audits/2026-10-31-harness-v3.1.1.md); [prior scoped audit](../audits/2026-10-31-harness.md) |
| Opened | 2026-10-31 |
| Verification | Automated/source review · 2026-10-31 · #275 CI 41245176140 and CodeQL all passed; merged 3f7b844; verified and closed |
| Reviewed | 2026-10-31 |

</details>

---

<a id="archive-week-2026-11-02"></a>
## Closed 2026-11-04

### B-041

**A pin armed while the Bandos editor showed its 3D view did nothing**

| Signal | Priority | Status | Effort | Complete |
|:---:|---|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small | 100% |

💻 **→ Human action required: No**<br />None: closed.

| | |
|---|---|
| **Issue** | A pin armed while the Bandos editor showed its 3D view did nothing. |
| **Reproduce** | Arm Adjust position or Pin this moment, then Pin start or Pin end and click the ground in each view. |
| **Check** | Pin modes cancel each other; the selected start/end moves in the main 3D view, editor plan and editor 3D view. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Verified and closed 2026-11-04: #276 merged at e88b557; CI 41841651036 passed check, all four e2e shards and race-browser; CodeQL passed. History: Arming Pin start/end/moment now cancels an unfinished Adjust position preview before pin selection; the reverse transition already cancels pins. The added moment-pins browser case checks Adjust position → Pin start mutual exclusion before the existing plan/Studio 3D placement checks. Run the new PR’s browser suite and verify each view before closure. Historical owner failure on 31 October remains valid evidence against the prior implementation (#259); it is not acceptance of this fix.

**Estimates:** Complete; 100%. No action remains.

| Field | Value |
|---|---|
| PR / evidence | Full audit fix; [#276](https://github.com/voidbrain/openbando/pull/276); [#259](https://github.com/voidbrain/openbando/pull/259); report 2026-10-30 |
| Opened | 2026-10-30 |
| Verification | Unit/static · 2026-10-31 · full suite/build pass; new browser mode-transition assertion · Pending; CI · 2026-11-04 · #276 merge run 41841651036 passed; verified and closed |
| Reviewed | 2026-11-04 |

</details>

---

### B-044

**Obstacles stop the 3D camera; it should pass through them, only the ground stops it**

| Signal | Priority | Status | Effort | Complete |
|:---:|---|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small | 100% |

💻 **→ Human action required: No**<br />None: closed.

| | |
|---|---|
| **Issue** | Obstacles stop the 3D camera; it should pass through them, only the ground stops it. |
| **Reproduce** | Orbit around a building or obstacle in the main and editor 3D views. |
| **Check** | The camera passes through model obstacles; the ground still limits it. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Verified and closed 2026-11-04: #276 merged at e88b557; CI 41841651036 passed check, all four e2e shards and race-browser; CodeQL passed. History: The camera callbacks reused aircraft groundAt, which includes building standing floors/roofs. Both main and Studio now use cameraGroundAt (terrain and underground floors only); aircraft groundAt is unchanged. A regression uses a real SiteCollider to check that a camera above a roof is not lifted and a camera below terrain still is. Run the current PR’s browser/security CI before closure.

**Estimates:** Complete; 100%. No action remains.

| Field | Value |
|---|---|
| PR / evidence | Full audit fix; [#276](https://github.com/voidbrain/openbando/pull/276); [#268](https://github.com/voidbrain/openbando/pull/268) (recorded); Report 2026-10-31 |
| Opened | 2026-10-31 |
| Verification | Unit/integration · 2026-10-31 · camera regression and full 602-test suite pass; current browser/security CI · Pending; CI · 2026-11-04 · #276 merge run 41841651036 passed; verified and closed |
| Reviewed | 2026-11-04 |

</details>

---

### B-047

**A new video/log pair inherits the previous pair’s sync offset**

| Signal | Priority | Status | Effort | Complete |
|:---:|---|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small | 100% |

💻 **→ Human action required: No**<br />None: closed.

| | |
|---|---|
| **Issue** | Selecting an unsaved pair reset synced but retained its predecessor’s offset and diagnostics. |
| **Reproduce** | Restore an offset of 12.5 s for pair A, select new video or flight B without a saved sync. |
| **Check** | B has zero offset and unsynced state; A still restores its own finite saved offset; corrupt nonfinite offsets are ignored. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Verified and closed 2026-11-04: #276 merged at e88b557; CI 41841651036 passed check, all four e2e shards and race-browser; CodeQL passed. History: Inspect the fix’s CI and close after green merge. Unit/integration · 2026-10-31 · original fails 0 versus 12.5; regression and full suite pass; browser/security CI · Pending

**Estimates:** Complete; 100%. No action remains.

| Field | Value |
|---|---|
| PR / evidence | [#276](https://github.com/voidbrain/openbando/pull/276); [Full audit](../audits/2026-10-31-full-openbando.md) |
| Opened | 2026-10-31 |
| Verification | Unit/integration · 2026-10-31 · original fails 0 versus 12.5; regression and full suite pass; browser/security CI · Pending; CI · 2026-11-04 · #276 merge run 41841651036 passed; verified and closed |
| Reviewed | 2026-11-04 |

</details>

---

### B-048

**Legacy library migration discards recovery data before durable save**

| Signal | Priority | Status | Effort | Complete |
|:---:|---|---|---|---|
| 🔵 | ◻️ P1 | Closed | 🟢 Small | 100% |

💻 **→ Human action required: No**<br />None: closed.

| | |
|---|---|
| **Issue** | Quota or IndexedDB write failure left only a memory copy after deleting legacy sources. |
| **Reproduce** | Migrate legacy entries while localStorage rejects writes or an IndexedDB transaction fails; restart. |
| **Check** | Sources survive failed saves/retry; successful IDB commit clears recovery data only afterwards; error plus abort counts once. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Verified and closed 2026-11-04: #276 merged at e88b557; CI 41841651036 passed check, all four e2e shards and race-browser; CodeQL passed. History: Inspect the durable-commit regressions and CI; close after green merge. Unit/integration · 2026-10-31 · quota regression fails before fix; quota retry and IDB commit/error/abort checks pass; full suite passes; CI · Pending

**Estimates:** Complete; 100%. No action remains.

| Field | Value |
|---|---|
| PR / evidence | [#276](https://github.com/voidbrain/openbando/pull/276); [Full audit](../audits/2026-10-31-full-openbando.md) |
| Opened | 2026-10-31 |
| Verification | Unit/integration · 2026-10-31 · quota regression fails before fix; quota retry and IDB commit/error/abort checks pass; full suite passes; CI · Pending; CI · 2026-11-04 · #276 merge run 41841651036 passed; verified and closed |
| Reviewed | 2026-11-04 |

</details>

---

### B-049

**Angular builder’s transitive Vite has published security advisories**

| Signal | Priority | Status | Effort | Complete |
|:---:|---|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small | 100% |

💻 **→ Human action required: No**<br />None: closed.

| | |
|---|---|
| **Issue** | Locked builder used Vite 8.3.2 with six npm advisories, including high-severity entries in development tooling. |
| **Reproduce** | Run npm audit on the baseline lockfile and inspect the nested builder dependency. |
| **Check** | Reproducible npm ci and app/browser/build checks with patched Vite; npm audit reports zero advisories. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Verified and closed 2026-11-04: #276 merged at e88b557; CI 41841651036 passed check, all four e2e shards and race-browser; CodeQL passed. `npm audit` on main reports 0 vulnerabilities (Vite 8.3.5 locked); the six open Dependabot alerts (Vite ≤ 8.3.2, last updated 2026-10-26) predate the override and close on its next scan. History: Verify browser/build CI for the targeted Vite 8.3.5 override, then close. Revisit the override when a compatible builder patch supplies the fixed dependency. Dependency audit · 2026-10-31 · baseline 2 affected package entries/6 advisories; patched lockfile npm audit zero, clean npm ci and build pass; browser/security CI · Pending

**Estimates:** Complete; 100%. No action remains.

| Field | Value |
|---|---|
| PR / evidence | [#276](https://github.com/voidbrain/openbando/pull/276); [Full audit](../audits/2026-10-31-full-openbando.md) |
| Opened | 2026-10-31 |
| Verification | Dependency audit · 2026-10-31 · baseline 2 affected package entries/6 advisories; patched lockfile npm audit zero, clean npm ci and build pass; browser/security CI · Pending; CI · 2026-11-04 · #276 merge run 41841651036 passed; verified and closed |
| Reviewed | 2026-11-04 |

</details>

---

### F-047

**Establish explicit full product audit coverage under the adopted procedure**

| Signal | Priority | Status | Effort | Complete |
|:---:|---|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small | 100% |

💻 **→ Human action required: No**<br />None: closed.

| | |
|---|---|
| **Issue** | Existing narrative audits are preserved but do not automatically certify machine-readable full coverage; a harness-only review leaves product areas unclassified. |
| **Reproduce** | Run check:audits after this adoption: scoped harness evidence cannot refresh code, logic, tests or security product review. |
| **Check** | All eight areas have an evidence-backed review result at a named baseline, with real limits, defect/hypothesis/proposal classification and owning records; no stale narrative is silently promoted. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Verified and closed 2026-11-04: #276 merged at e88b557; CI 41841651036 passed check, all four e2e shards and race-browser; CodeQL passed. History: All eight areas reviewed at main 3f7b844 plus the documented working-tree fixes. The dated full report/manifest classifies confirmed defects, outstanding agreed work, async-operation hypotheses and report-only proposals. Local checks pass; the audit PR’s own browser/security CI remains pending. Close this audit outcome after its green merge independently of product human/device checks. Seven-day area freshness enforcement is now enabled; historical reports remain unchanged.

**Estimates:** Complete; 100%. No action remains.

| Field | Value |
|---|---|
| PR / evidence | [#276](https://github.com/voidbrain/openbando/pull/276); [Full audit](../audits/2026-10-31-full-openbando.md); [#275](https://github.com/voidbrain/openbando/pull/275); [Scoped adoption review](../audits/2026-10-31-harness-v3.1.1.md); [audit procedure](../agents/audit.md) |
| Opened | 2026-10-31 |
| Verification | Documentation/source review · 2026-10-31 · all eight areas reviewed, 602 tests/build/types pass; current browser/security CI · Pending; CI · 2026-11-04 · #276 merge run 41841651036 passed; verified and closed |
| Reviewed | 2026-11-04 |

</details>

---

<a id="archive-week-2026-11-23"></a>
## Closed 2026-11-23

### B-052

**The showcase "Views stops the replay" e2e check fails intermittently in CI**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P1 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-23: e2e (4) green on three runs since the fix, with no retry.

| | |
|---|---|
| **Issue** | `e2e/showcase.e2e.ts` "the pilot opening a panel from Views…" failed both attempts in CI (#273 first run, #276): the video stayed unpaused past 5 s, then on retry the video panel intercepted the Views click. |
| **Reproduce** | CI shard e2e (4) on software WebGL; passes locally. |
| **Check** | The test waits for the replay transport (timeline Play on), not an unpaused video that may only be priming; presses Views buttons by keyboard (trusted, not interceptable); allows 30 s for the pause. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-23: e2e (4) green with no retry on #276 (41841651036), #277 (41845649869) and #278 (45266928463). The test read an unpaused `<video>` as a playing replay, but loading primes the video with a short muted play, so the click could land during the load step while panels moved; ending the tour then left the priming play pending. Test-only change; app behaviour unchanged. Watch e2e (4) on #276 and later PRs before closure.

**Estimates:** No remaining effort: closed 2026-11-23 on three green CI runs.

| Field | Value |
|---|---|
| PR / evidence | [#276](https://github.com/voidbrain/openbando/pull/276); failing runs 41198464903, 41249038556 |
| Opened | 2026-11-04 |
| Verification | e2e local · 2026-11-04 · 3/3; CI e2e (4) · 2026-11-23 · green on runs 41841651036, 41845649869, 45266928463 |
| Reviewed | 2026-11-23 |

</details>

---

### F-048

**Reconcile the harness from v3.1.1 to v10.3.0**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-23: #278 merged with every required check green.

| | |
|---|---|
| **Issue** | OpenBando was on harness v3.1.1; v10.3.0 is published, so the copied tools, the AGENTS layout and the backlog rules were behind. |
| **Reproduce** | `npm run check:freshness` listed 21 copied files to update and 8 adapted files to reconcile. |
| **Check** | `check:freshness` reports "on template v10.3.0; copied files match it"; `check:backlog`, `check:rules`, `check:conventions`, `check:maintenance` pass; CI green. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-23: [#278](https://github.com/voidbrain/openbando/pull/278) merged at `878c675`; CI [45266928463](https://github.com/voidbrain/openbando/actions/runs/45266928463): check, e2e (1)–(4), race-browser and CodeQL green; on template v10.3.1 with copied files matching it. Done 2026-11-23 on branch `harness/reconcile-10.3.0`: the 21 copied files were updated from v10.3.0, and 23 new guides and tools were adopted: `check-rules`, `rule-load`, `check-tooling`, `code-map`, `reconcile-draft`, `verification`, the two reviewer subagents, the procedure guides in `docs/agents/` and the backlog rule files in `docs/backlog/`. AGENTS.md now holds the safety rules and a procedures table, and the Angular rules moved to `docs/agents/angular.md`. Every project line was kept, marked `<!-- project -->`. Migrations: completion percentages removed (4.0.0); human-action cues name Procedure or Decision (8.0.0); `## Other changes` was moved to `docs/archive/reconciliation-2026.md` (8.6.0). CI action versions pinned to verified commit SHAs and a CycloneDX SBOM step added. Not adopted (optional): source-owned records and work items, task claims, work usage, the push guard, archive recaps, the quiet reporter, browser coverage, solution refresh, CI on push to `main` and `reviews.skills`. Prettier and ESLint (5.0.0) follow in F-049; rule-load budget warnings in F-050. Closes once the PR's required checks pass and it merges. Blocked on main too: CodeQL flagged `tools/check-rules.mjs` (copied from v10.3.0), fixed in the template as B-048 ([template #234](https://github.com/voidbrain/project-harness/pull/234), released [v10.3.1](https://github.com/voidbrain/project-harness/releases/tag/v10.3.1)) and copied here; the stamp is on 10.3.1; `check` fails on every PR, main included, until a new full audit report lands (the last one is 2026-10-31). Review: fresh-context design review 2026-11-23 (Opus subagent): copied files byte-identical to v10.3.0, safety block identical to the template, no project rule lost; should-fix items fixed (backlog legend, a missing project marker, audit scope line); blockers are the two above.

**Estimates:** No remaining effort: closed 2026-11-23 when #278 merged on green CI.

| Field | Value |
|---|---|
| PR / evidence | [#278](https://github.com/voidbrain/openbando/pull/278) |
| Opened | 2026-11-23 |
| Verification | CI · 2026-11-23 · run 45266928463 all jobs and CodeQL green; check-harness: copied files match v10.3.1 |
| Reviewed | 2026-11-23 |

</details>

---

### F-049

**Adopt Prettier and ESLint (harness 5.0.0, `check:tooling`)**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-23: Prettier (#279) and ESLint (#280) merged on green CI; `check:tooling` runs in CI.

| | |
|---|---|
| **Issue** | Harness 5.0.0 requires a formatter check and a linter in CI for every stack; OpenBando has neither, so `check:tooling` fails and is not yet in CI. |
| **Reproduce** | `npm run check:tooling`: no `format:check` and no `lint` script. |
| **Check** | `npm run format:check`, `npm run lint` and `npm run check:tooling` pass locally and as CI steps; AGENTS lists both commands. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-23: [#280](https://github.com/voidbrain/openbando/pull/280) merged at `b5e1f86`; CI [45280905075](https://github.com/voidbrain/openbando/actions/runs/45280905075): check (lint, format:check, check:tooling), e2e (1)–(4), race-browser and CodeQL green. Step 2 done 2026-11-23 ([#280](https://github.com/voidbrain/openbando/pull/280)): ESLint 10 with typescript-eslint, angular-eslint (templates and their accessibility, inline templates included) and eslint-config-prettier, all pinned; `core/` may import only `signal`, `computed`, `untracked` from Angular (probe: `inject` and `@angular/common` rejected); copied harness tools and `tools/prototypes/` not linted. 19 findings: 9 code fixes (`const`, needless initial values, `this` alias, `any` in a test, a bare signal read written as `void`, a control-character sentinel), 7 template-rule firings at 5 places disabled on their line with the reason, 3 in `tools/prototypes/` (now not linted) (a listbox with `aria-activedescendant`, controls inside `@if`/`@for` the rule cannot see, pointer conveniences over focusable children). `lint`, `format:check` and `check:tooling` in CI. Step 1 merged as #279 (CI green). Review: fresh-context design review 2026-11-23, no blockers: `Quat.multiply` identical on 20,000 random cases, the five disables exact and hiding no defect, the same 852 i18n texts, the core/ rule probed; its wording nit fixed. Step 1 done 2026-11-23 ([#279](https://github.com/voidbrain/openbando/pull/279)): `.prettierrc` on the template options (printWidth 120: the unused 100-wide config matched 1 of 278 files and changed 5,400 more lines), `.prettierignore`, `format` / `format:check` on `src/` and `e2e/`, Prettier pinned to 3.9.10, `format:check` in CI. One mechanical reformat of 266 files in `src/` and `e2e/`: the position-free TypeScript syntax tree matches for every .ts file but `underground.ts` (`a ?? (b ?? c)` → `a ?? b ?? c`, same value); `styles.scss` compiles to the same CSS except `0.90` → `0.9`; `bando-editor.html` parses to the same Angular template (independent review); three `prettier-ignore` comments where Prettier 3.9 is not idempotent on back-to-back interpolations. Two project tools read templates as text and broke on the new layout (check-i18n saw 653 of 852 texts, the element map mislabelled controls): both fixed and shown to give the same output on the old and new source. The a11y e2e check found the Library button by exact text (`/^\W*Library$/`); the reformat put its text on its own line, so Angular keeps one trailing space and the match failed (the visible label and accessible name are unchanged): the locator now allows trailing whitespace (`\s*$`), not a changed requirement. The reformat touches every source file, so the media checker now lists every clip and film as changed since recording (they were already stale, F-031). Step 2: ESLint (`angular/eslint.config.mjs`, with the `core/` rule allowing `signal`, `computed`, `untracked`), `lint` in CI, then `check:tooling` in CI. Agreed with the owner 2026-11-23 (reconcile F-048): adopt in follow-up PRs rather than in the reconcile. PR 1: `.prettierrc.json`, `.prettierignore`, `format` / `format:check` scripts and the whole-repository reformat, nothing else (verify unit, build and e2e unchanged). PR 2: `eslint.config.mjs` (angular-eslint), the `lint` script and fixes. Then add the "Formatter check, and that formatter and linter are enforced" CI step and remove the AGENTS project line that defers it. This replaces the 2.2.2 stamp note that ESLint was skipped on purpose.

**Estimates:** No remaining effort: closed 2026-11-23 on #280's green CI.

| Field | Value |
|---|---|
| PR / evidence | [#279](https://github.com/voidbrain/openbando/pull/279) (Prettier, merged on green CI); [#280](https://github.com/voidbrain/openbando/pull/280) (ESLint) |
| Opened | 2026-11-23 |
| Verification | CI · 2026-11-23 · #279 and #280 all jobs green; lint, format:check and check:tooling in CI |
| Reviewed | 2026-11-23 |

</details>

---

## Closed 2026-11-24

### F-050

**Rule-load budgets: split the area notes and trim always-loaded rules**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-24: always-loaded rules within budget after #281 and the v10.5.0 reconcile; remaining warnings have recorded reasons.

| | |
|---|---|
| **Issue** | `check:rule-load` (adopted in F-048) warns: the always-loaded rules are about 4,700 tokens (budget 3,500), `docs/agents/areas.md` about 18,900 (budget 2,000 per file), and 20 triggers read more than 5,000 tokens. |
| **Reproduce** | `npm run check:rule-load`. |
| **Check** | `check:rule-load` prints no warning, or each remaining one has a recorded reason; no rule is lost (`check:rules` passes). |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-24: [#281](https://github.com/voidbrain/openbando/pull/281) merged at `1684030`, CI [45283575523](https://github.com/voidbrain/openbando/actions/runs/45283575523) green; the template made AGENTS lean ([project-harness F-090](https://github.com/voidbrain/project-harness/pull/238), v10.5.0, owner-approved) and the reconcile [#283](https://github.com/voidbrain/openbando/pull/283) rebuilt AGENTS on it: always-loaded 4,557 → 3,454 tokens, under the 3,500 budget, every OpenBando sentence traced to AGENTS or its area file. Remaining `check:rule-load` warnings, with reasons: five area files at 2,050–3,100 tokens (one area each, read only when it changes); four triggers just over 5,000 (parallel work, skills, rule review, audit) because those copied template guides are long, which is the template's to trim, not this project's. Done 2026-11-23 ([#281](https://github.com/voidbrain/openbando/pull/281)): `docs/agents/areas.md` (18,865 tokens) is now an index over 13 files in `docs/agents/areas/` (the editor in three), each linked from the AGENTS area table and measured by `rules.procedures`; the "Adding things" recipes moved to `docs/agents/adding-things.md` (a procedures row); area pitfalls and the two-bugs lesson moved to their area files; the "never" rule, the calibration-through-the-store rule and `userData.pick` stay in AGENTS (review: they reach flight and builder code too); every link resolves and `check:rules` passes. AGENTS.md 4,665 → 4,527 tokens. Remaining warnings, with their reason: (1) always-loaded 4,557 > 3,500 and the per-trigger totals > 5,000 that follow from it: the template's own AGENTS is about 3,160 tokens with placeholders (the template repository itself loads 3,522), so any project rules exceed the budget; the 1,115 tokens of OpenBando lines are rules, not procedure detail. A budget for a real project is the template's question, raised to the owner. (2) Five area files at 2,100–3,100 tokens (editor tools, terrain, flights, welcome, sharing): each is one area read only when that area changes; splitting further would scatter one area's rules. Found 2026-11-23 while reconciling F-048. Warnings only; CI does not fail on them.

**Estimates:** No remaining effort: closed 2026-11-24.

| Field | Value |
|---|---|
| PR / evidence | [#281](https://github.com/voidbrain/openbando/pull/281); [#283](https://github.com/voidbrain/openbando/pull/283) (v10.5.0 reconcile) |
| Opened | 2026-11-23 |
| Verification | CI · 2026-11-24 · #281 green; rule-load · always-loaded 3,454 / 3,500 after #283 |
| Reviewed | 2026-11-23 |

</details>

---

### F-051

**Update Angular to 22.3 and drop the Vite override**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-24: Angular 22.3 merged on green CI; Vite override gone; 3D captures checked.

| | |
|---|---|
| **Issue** | B-049 (31 October) pinned the builder's Vite to 8.3.5 to clear six advisories, to be reassessed once the builder ships a fixed Vite. `@angular/build` 22.3.0 depends on Vite 8.3.8 (full audit 2026-11-23). |
| **Reproduce** | `npm view @angular/build@22.3.0 dependencies.vite`; `npm ls vite` shows `vite@8.3.5 overridden`. |
| **Check** | `package.json` has no Vite override; `npm ls vite` shows the builder's own version; `npm audit` 0; unit, build and every e2e job green; the 3D views looked at (impact row `lockfile`). |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-24: [#282](https://github.com/voidbrain/openbando/pull/282) merged at `26389b8`; CI [45286115366](https://github.com/voidbrain/openbando/actions/runs/45286115366): check, e2e (1)–(4), race-browser and CodeQL green. 3D views looked at by the agent in that run's `playwright-report-4` captures (warehouse visual test: terrain, vegetation-brush shrubs, the editor 3D view and the main 3D model render normally); not a pixel comparison with the previous release. Done 2026-11-23 ([#282](https://github.com/voidbrain/openbando/pull/282)): `ng update` to Angular 22.3.0 (core, CLI, build; no migration applied, the one optional migration is for library projects); the `overrides.@angular/build.vite` pin removed, Vite now the builder's own 8.3.8; `npm audit` 0. The reinstall re-resolved build tooling (142 versions, mostly Babel, Inquirer, lmdb); three, Playwright, TypeScript, Vitest, rxjs unchanged. 602 unit tests, build, types, lint, i18n, relay, examples regenerated unchanged. Rendering (impact row `lockfile`): the CI e2e jobs run every guide step and the 3D views in a browser; no three.js change. Found by the [23 November full audit](audits/2026-11-23-full-openbando.md). Run `ng update @angular/core@22.3 @angular/cli@22.3`, remove the override, regenerate the lockfile, then run the full checks. A library upgrade can change rendering: follow the `lockfile` impact row (clips and films, F-031).

**Estimates:** No remaining effort: closed 2026-11-24.

| Field | Value |
|---|---|
| PR / evidence | [#282](https://github.com/voidbrain/openbando/pull/282) |
| Opened | 2026-11-23 |
| Verification | CI · 2026-11-24 · run 45286115366 all jobs green; visual · 2026-11-24 · CI captures looked at (agent), no regression seen |
| Reviewed | 2026-11-23 |

</details>

---

### F-052

**Backlog records as source files (harness source-owned records)**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-24: #285 merged at 1111576 with every required check green (CI below); records migrated byte for byte; work:close works here since the v10.8.1 reconcile (#286), which this close exercises.

| | |
|---|---|
| **Issue** | Owner request 2026-11-24: standardize on the harness's source-owned records if it adds little noise. The hand-edited ledger made parallel PRs conflict and every closure a hand edit. |
| **Reproduce** | Before: every record lived in `docs/BACKLOG.md`; closing one meant moving text by hand. |
| **Check** | Each active record is `docs/work/records/<ID>.md`; `docs/BACKLOG.md` is generated (`npm run work:build`) and `check:work` in CI keeps it equal to its sources; `work:close` closes a record; no task files are required (`featurePlans` off). |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-24: #285 merged at 1111576 with every required check green (CI below); records migrated byte for byte; work:close works here since the v10.8.1 reconcile (#286), which this close exercises. Review 2026-11-24 (fresh context): every record line migrated (only relative links rebased); blocker: `work:close` crashes on a fresh clone because git keeps no empty `docs/work/tasks` and the copied tool reads it even with featurePlans off; a placeholder file is no fix (the build rejects non-task files), so the fix goes to the template (patch 10.8.1) and this record closes with `work:close` after that reconcile. Its doc gaps are fixed: the ledger legend, the BACKLOG-RULES row and the documentation line name the record sources; AGENTS lists `check:work`. Done 2026-11-24 ([#285](https://github.com/voidbrain/openbando/pull/285)): `tools/work-items.mjs` copied from template v10.7.0; `workItems` enabled with `featurePlans` off; `work-items migrate` moved the 20 records into `docs/work/records/` and verified the rebuilt ledger byte for byte before the first build; `work:build`, `check:work`, `work:close` and `work:next` scripts; `check:work` in CI; an impact row (record sources → ledger). The migration found B-050 and B-051 filed under Features: moved to Bugs in ID order. Measured noise before adopting: no task files, one CI step, three small config files; the generated ledger is a short summary per record linking its source.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | [#285](https://github.com/voidbrain/openbando/pull/285) |
| Opened | 2026-11-24 |
| Verification | CI · 2026-11-24 · #285 check, e2e (1)–(4), race-browser, CodeQL green; work:close · 2026-11-24 · this closure without a tasks folder |
| Reviewed | 2026-11-24 |

</details>

---

## Closed 2026-11-26

### F-054

**Skip: bricks (openbando keeps its own design system)**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-26: owner decision 2026-11-26, records only; PR #297, green CI.

| | |
|---|---|
| **Issue** | The solution's shared-assets rule (coordinator DOMAINS.md, "Shared assets" and "Recorded skips") asks a project that does not use a shared asset to record the skip with its reason. openbando has its own design system ([design-system](../design-system/README.md): tokens and component guides) and had neither a bricks adoption record nor a recorded skip (cross-project audit 2026-11-26, proposal 14). |
| **Reproduce** | `design-system/` exists; no record mentions bricks. |
| **Check** | `Skip: bricks, own design system` is recorded with its reason. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-26: owner decision 2026-11-26, records only; PR #297, green CI. 2026-11-26: **Skip: bricks.** Reason: openbando has its own design system (`design-system/`: tokens, component guides, the mascot and the racing look) that the app and its guides are built on, and bricks adds components only on real demand, with no openbando demand. The owner accepted all 17 cross-project audit proposals in chat on 2026-11-26 ("accept all 17 proposals"); this is proposal 14, the recommended skip. If openbando later wants bricks, it opens an adoption record and bricks gets an openbando inventory then. The coordinator lists whole-project skips in DOMAINS.md "Recorded skips" (its own change). PR [#297](https://github.com/voidbrain/openbando/pull/297).

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | [#297](https://github.com/voidbrain/openbando/pull/297) |
| Opened | 2026-11-26 |
| Verification | Decision recorded 2026-11-26; no code |
| Reviewed | 2026-11-26 |

</details>

---

## Closed 2026-11-27

### B-050

**Investigate delayed AI replies against a changed editor draft**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-27: #295 merged at d02f0b3, CI 45790352219 green (check, e2e 1–4, race-browser).

| | |
|---|---|
| **Issue** | `AiService.send` built the prompt from the draft at the time of asking but ran the answer's commands on the current draft: an answer arriving after another bando was opened, or after an edit, changed that bando or overwrote the edit. Reproduced 2026-11-26. |
| **Reproduce** | Hold an AI completion, switch or edit the bando, then release the deferred reply in a service test. |
| **Check** | A stale reply cannot modify another bando or silently overwrite intervening edits; unchanged-draft responses still apply through undo. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-27: #295 merged at d02f0b3, CI 45790352219 green (check, e2e 1–4, race-browser). 2026-11-26 (B-050-T01): reproduced. `ai.service.spec.ts` holds the model's answer, opens another bando or renames the building by hand, then releases it: before the fix the answer renamed the other bando's building and overwrote the hand rename (2 of 3 cases failed, committed first). Cause: no check that the draft was still the one the question was asked about. Fix: `send` applies nothing when `editor.draft()` is no longer the draft it read (every edit and every load sets a new draft), and the chat says so; an unchanged draft still applies as one undo step. Next: close after the PR merges on green CI.

Earlier: Write the deferred-completion regression to confirm or refute the stale-response hypothesis; fix only if reproduced. Source review · 2026-10-31 · async boundary identified; reproduction and fix not established

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | [#276](https://github.com/voidbrain/openbando/pull/276); [Full audit](../audits/2026-10-31-full-openbando.md); [#295](https://github.com/voidbrain/openbando/pull/295) |
| Opened | 2026-10-31 |
| Verification | Unit/integration · 2026-11-27 · Test: src/app/services/ai.service.spec.ts passed in #295 CI 45790352219 |
| Reviewed | 2026-11-27 |

</details>

---

### B-051

**Investigate an Auto-sync result after changing its video/log pair**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-27: #296 merged at 87e96f2, CI 45793007572 green (check, e2e 1–4, race-browser).

| | |
|---|---|
| **Issue** | Auto-sync scanned the flight and video it started with, but `applySync` stored the offset under the pair selected when the scan ended: choosing another flight during the scan synced that flight with the old result. Reproduced 2026-11-26. |
| **Reproduce** | Hold an Auto-sync scan, load a different video or select another flight, then release the scan. |
| **Check** | Old work cannot store an offset or diagnostics on the new pair; cancellation cleans decoding resources and busy state. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-27: #296 merged at 87e96f2, CI 45793007572 green (check, e2e 1–4, race-browser). 2026-11-26 (B-051-T01): reproduced in the browser. `e2e/autosync-pair.e2e.ts` starts Auto-sync on the demo flight and video, loads another flight while it scans and waits for the scan to end: before the fix the offset was stored as `abando-sync:demo.mp4:…|other.csv` (committed first, failing). Cause: nothing tied the scan to its pair. Fix: a new video or flight (`VideoService.restoreSync`) stops the scan in progress; the stopped scan stores nothing, shows no result, says so in a toast, and its decoding video is paused and released and `busy` cleared. The showcase Auto-sync case still finds −0.68 s. Next: close after the PR merges on green CI.

Earlier: Add a deferred-scan service/browser test to confirm or refute stale pair application; keep separate from the fixed saved-offset leak B-047. Source review · 2026-10-31 · async boundary identified; reproduction and fix not established

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | [#276](https://github.com/voidbrain/openbando/pull/276); [Full audit](../audits/2026-10-31-full-openbando.md); [#296](https://github.com/voidbrain/openbando/pull/296) |
| Opened | 2026-10-31 |
| Verification | Browser/accessibility · 2026-11-27 · Test: e2e/autosync-pair.e2e.ts passed in #296 CI 45793007572 |
| Reviewed | 2026-11-27 |

</details>

---

### B-059

**Playwright specs and Angular specs are type-checked in CI**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-27: #298 merged at 1787292, CI 45797342863 green (check, e2e 1–4, race-browser).

| | |
|---|---|
| **Issue** | The 23 Playwright specs and their helpers (`e2e/contrast.ts` among them) were in no `tsconfig`, and the Angular spec files were outside the CI type check (it ran `tsconfig.app.json`, which excludes `*.spec.ts`). Playwright and Vitest strip types without checking them, so a wrong call in a test ran unchecked. Found by the coordinator's dormant-checks sweep, 2026-11-26 (T4, T5; proposals 5 and 9). |
| **Reproduce** | On `main` `87e96f2`: `.github/workflows/ci.yml` Type check runs `tsconfig.app.json` and three tool folders only; no `tsconfig` names `e2e/`. |
| **Check** | CI's Type check also runs `tsc -p tsconfig.spec.json --noEmit` and `tsc -p tsconfig.e2e.json` (new, like bricks' `tsconfig.e2e.json`); both pass on the branch. Both found no error when added (2026-11-26), so no test changed. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-27: #298 merged at 1787292, CI 45797342863 green (check, e2e 1–4, race-browser). 2026-11-26: owner accepted every fix of the dormant-checks sweep in chat ("Accept all fixes"). B-059-T01 implemented: `tsconfig.e2e.json` (27 files: specs, recordings, helpers, `playwright.config.ts`) and the spec config added to the CI type check; both pass with no error. Closes when the PR merges on green CI.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | [#298](https://github.com/voidbrain/openbando/pull/298) |
| Opened | 2026-11-26 |
| Verification | Unit/integration · 2026-11-27 · No test: CI type-check configuration gap, verified by Type check step in #298 CI 45797342863 |
| Reviewed | 2026-11-27 |

</details>

---

### B-060

**The live index refuses the 2026 archive at F-020**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-11-27: #305 merged on green CI (main 9390745, CI 45967377381); the coordinator's index build on main (harness v10.25.3 tools) reports 0 problem rows, 90 records.

| | |
|---|---|
| **Issue** | The coordinator's live index refused `docs/archive/backlog-2026.md` with "openbando:F-020: unsupported multiple/missing summary rows": the harness and maintenance table after F-020 (four 🔵 change rows, closed 29 October) has no heading of its own, so readers took it as part of F-020. |
| **Reproduce** | On `main` `45bf5b2`: `node ~/Projects/coordinator/tools/backlog-index.mjs build --db /tmp/ob.sqlite --repo openbando --source .` then `dump --db /tmp/ob.sqlite`: one problem row, the message above. |
| **Check** | The same build on the committed fix, with `solution.mjs` from harness v10.25.1 (project-harness:B-131: an archive's legacy tables before the record layout no longer fail the whole file), reports no problem row (`"problems": []`). Archive lines unchanged: the fix only adds a `## Closed 2026-10-29, continued` heading and a dated correction note before the table. |

<details>
<summary>Next action, estimates and PR history</summary>

**Next action / closure evidence:** Closed 2026-11-27: #305 merged on green CI (main 9390745, CI 45967377381); the coordinator's index build on main (harness v10.25.3 tools) reports 0 problem rows, 90 records. 2026-11-27: B-060-T01 implemented. No test file: an archive data fix, checked by the index build above (one problem row before, none after, run on the committed branch); the coordinator's own fix of the same kind was coordinator#121. With the coordinator's 10.25.0 tool the F-020 problem goes and the next one shows: "unheaded IDs have no supported record headings" (the 27–29 October legacy tables, which this repository's closure rules keep as they are); that is the reader's, fixed in project-harness:B-131 (v10.25.1). Closes when the PR merges on green CI and the build reports no problem row.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | [#305](https://github.com/voidbrain/openbando/pull/305); owner request 2026-11-27 (chat "yep") |
| Opened | 2026-11-27 |
| Verification | Index build · 2026-11-27 · node ~/Projects/coordinator/tools/backlog-index.mjs build on main 9390745: problems [] (one before the fix) |
| Reviewed | 2026-11-27 |

</details>

---

<a id="archive-week-2026-12-14"></a>
## Closed 2026-12-14

### F-062

**Reconcile to 🦺 Harness 13.2.0**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-14: PR #325 merged, green CI; check-harness matches v13.2.0.

| | |
|---|---|
| **Issue** | Harness v13.2.0 (2026-12-14) changes copied tools (backlog-index tar from a file, merged-worktree warning, record-number clashes, work-items refusals) and three adapted backlog pages; this repository is on 13.1.1 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update and the adapted pages to reconcile |
| **Check** | check-harness matches v13.2.0; CI's work-items check step has GH_TOKEN; checks and CI green |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-14: PR #325 merged, green CI; check-harness matches v13.2.0. 2026-12-13: opened; first step F-062-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

</details>

---

### F-063

**Reconcile Harness v14.0.0 (archive check in CI)**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-14: PR #326 merged, green CI; check-harness matches v14.0.0.

| | |
|---|---|
| **Issue** | Harness v14.0.0 (2026-12-14, with 13.2.1) is a major: check:tooling fails while a project carrying tools/archive-recap.mjs has no check:archive-recap CI step; the archive check refuses interleaved record blocks; copied tools changed and adapted pages gain the UI-library bullet and UI families. This repository is on 13.2.0 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update and the adapted pages to reconcile |
| **Check** | check-harness matches v14.0.0; CI runs check:archive-recap; checks and CI green |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-14: PR #326 merged, green CI; check-harness matches v14.0.0. 2026-12-14: opened; first step F-063-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### F-066

**Reconcile Harness 14.1.0 -> 14.2.0**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-14: PR #330 merged, green CI; check-harness matches v14.2.0.

| | |
|---|---|
| **Issue** | Harness v14.2.0 (2026-12-14) is a minor: the copied docs/agents/skills.md gains "Adopted external skills" (modern-web-guidance pinned to 1.0.4, telemetry off) and tools/behaviour.mjs a grader fix. This repository is on 14.1.0 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update |
| **Check** | check-harness --strict matches v14.2.0; checks and CI green |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-14: PR #330 merged, green CI; check-harness matches v14.2.0. 2026-12-14: opened; first step F-066-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### F-067

**Reconcile Harness 14.2.0 -> 14.2.1**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-14: PR #332 merged, green CI; check-harness matches v14.2.1.

| | |
|---|---|
| **Issue** | Harness v14.2.1 (2026-12-14) is a patch: the copied tools/work-items.mjs makes work:pr refuse a record ID of a JSON record unless --all-steps (B-175; a wrong call named 56 steps in one PR), tools/verification.mjs gains a JSDoc block, docs/agents/pull-requests.md names the step form. This repository is on 14.2.0 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update |
| **Check** | check-harness --strict matches v14.2.1; checks and CI green |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-14: PR #332 merged, green CI; check-harness matches v14.2.1. 2026-12-14: opened; first step F-067-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### F-024

**Take-off pad indoors, on an upper floor or on a flat roof**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟡 Medium |

💻 **→ Human action required: No**<br />Closed 2026-12-14: PR #331 merged, green CI; e2e case fails without the fix.

| | |
|---|---|
| **Issue** | Take-off pad indoors, on an upper floor or on a flat roof. |
| **Reproduce** | Hide a building roof while indoors; move the take-off pad onto its flat roof. |
| **Check** | The roof becomes visible again and the pad stands visibly at the correct height; older ground pads still work. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-14: PR #331 merged, green CI; e2e case fails without the fix. Next: the owner flies from a roof on the live site and confirms the roof and the pad show (F-024-T01 built 2026-12-14: choosing "roof" in the pad's "stands on" menu leaves the indoor view and turns the roofs back on in 2D and 3D). The owner 2026-10-31, on the live site: the pad indoors with the roof hidden; moved onto the roof, the view still shows the indoors, and the pad moves but cannot be seen. The roof should appear when the pad stands on it. Next: a pad set on the roof turns the hidden roof back on (or draws the pad over it), with a browser case. Restored 2026-10-30: this record was set Implemented in #225 and put back to Open by a later backlog conflict resolution (the agent's merge helper; fixed). Requested 2026-10-29: the take-off pad (F-021) can stand inside a building on any floor, or on a flat roof; other roofs and more complex cases only on request. Plan: an optional take-off level in the spec (absent = ground, old bandos unchanged), set from the editor (Indoors on a floor, or the pad's menu "on the roof" for a flat roof), the pad and the drone drawn and started at that height, the ground under it not levelled for it. Closes with unit cases (height per level and roof, old specs) and a browser case placing it on a floor and a roof. Done 2026-10-30 ([#225](https://github.com/voidbrain/openbando/pull/225), every check green): `SiteSpec.takeoffOn` (`{ building, level }`, absent = ground, older bandos unchanged); `core/takeoff-place.ts`: `standingLevels` (upper floors, a flat roof; none for open shells or deep ruins) is the one source for the inspector's "stands on" menu, `takeoffHeight` and the model's standing surfaces; the collider's `groundAt` returns a floor or flat roof under the drone, so it rests, takes off and lands there; a roof stands `ROOF_CLEARANCE` (0.15 m, the collider margin) above its box, or every move from the pad would be a collision; the pad and the start marker are drawn at that height and the simulator starts there; in the 2D plan the take-off pad is now drawn over the buildings (it could not be picked inside one). Covered by `takeoff-place.spec.ts` (choices and heights, a vanished floor falls back to the ground, old specs, a drone resting on a roof stays clear of it and takes off) and `takeoff-pad.e2e.ts` (the menu offers ground / floor L1 / roof, the export keeps it). Not done: holes in floors (a stairwell) still count as floor; a drone flying up from below still passes through upper slabs (they are not solid); dragging the pad in 3D (F-035, since done in [#231](https://github.com/voidbrain/openbando/pull/231)). Verification: Unit/integration · 2026-10-30 · `takeoff-place.spec.ts` passed ([#225 CI](https://github.com/voidbrain/openbando/actions/runs/40977633280)); Browser/accessibility · 2026-12-14 · `takeoff-pad.e2e.ts` "the take-off pad can stand on a flat roof" (indoors, pad on floor L1, then on the roof: indoor view left, roofs shown, pad visible) passed locally and fails without the fix; CI · Pending; Human · Pending · flying from a roof on the live site (2026-10-31 the owner: on the roof the pad is not visible, the roof stays hidden; fixed in F-024-T01) PR / evidence: [#225](https://github.com/voidbrain/openbando/pull/225); [#331](https://github.com/voidbrain/openbando/pull/331) (F-024-T01, started by a NERV API job); request 2026-10-29

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-29 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### B-063

**Maintenance of 2026-12-13: Dependabot alerts and PRs, first token and skills reviews**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-14: PR #322 merged, green CI; npm audit 0, no open Dependabot alerts, Pages deploy on main passes.

| | |
|---|---|
| **Issue** | The coordinator's health on 2026-12-13 reads for OpenBando: security-alerts due (Dependabot #12 minimatch < 11.0.10, #13-#15 cross-spawn < 7.1.1, #18 css-what < 8.1.0; dev, transitive), dependency-currency due (Dependabot PRs #313 setup-node, #314 checkout, #315 deploy-pages, #316 configure-pages, #317 upload-pages-artifact, #318 minimatch) and the token and skills reviews never run (reviews.token and reviews.skills set at 30 days). |
| **Reproduce** | gh api repos/voidbrain/openbando/dependabot/alerts?state=open; gh pr list -R voidbrain/openbando --author app/dependabot; npm run check:freshness |
| **Check** | After the PR merges: npm audit 0, the five Dependabot alerts read fixed, #313-#318 close, the Pages deploy on main passes with the new actions, docs/reviews/token and docs/reviews/skills hold a 2026-12-13 report. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-14: PR #322 merged, green CI; npm audit 0, no open Dependabot alerts, Pages deploy on main passes. 2026-12-13: opened; B-063-T01 implemented in [#322](https://github.com/voidbrain/openbando/pull/322): lockfile and Pages workflow actions bumped (supersedes #313-#318), npm audit 0; first token and skills reviews, no change proposed. The Pages deploy on main is checked after the merge.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

</details>

---

<a id="archive-week-2026-12-21"></a>
## Closed 2026-12-21

### F-055

**Turn on the dormant procedure settings: reviews, coverage enforcement, work usage, behaviour runner**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-21: F-055-T01 and T02 verified in #298 (CI 45797342863); F-055-T03 done in #322 (CI 49168206882): docs/reviews/token/2026-12-13.md and docs/reviews/skills/2026-12-13.md; closing sweep #343, 2026-12-21.

| | |
|---|---|
| **Issue** | The 2026-11-26 dormant-checks sweep (coordinator `docs/audits/2026-11-26-dormant-checks.md`, rows S1, S2, S3, S5) found no periodic reviews (`reviews` unset), coverage regressions that only warn (`coverage.enforce: false`), work-usage measurement off and no `behaviour.runner`. |
| **Reproduce** | `.harness.json` on `main` `87e96f2`: no `reviews`, `coverage.enforce: false`, no `workUsage`, no `behaviour`. |
| **Check** | `.harness.json` sets `reviews` (token, architecture, skills at 30 days), `coverage.enforce: true`, `workUsage.enabled: true` and `behaviour.runner`; the first architecture review with its outside-landscape comparison is in `docs/reviews/architecture/2026-11-26.md`; CI passes with enforcement on (or a real coverage drop is fixed or recorded). First token and skills reviews: F-055-T03. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-21: F-055-T01 and T02 verified in #298 (CI 45797342863); F-055-T03 done in #322 (CI 49168206882): docs/reviews/token/2026-12-13.md and docs/reviews/skills/2026-12-13.md; closing sweep #343, 2026-12-21. Next: F-055-T03, the first token and skills reviews. 2026-11-27: [#298](https://github.com/voidbrain/openbando/pull/298) merged on green CI (run 45797342863: check with coverage enforced, e2e 1–4, race-browser green); F-055-T01 and F-055-T02 verified and closed. Next: F-055-T03. 2026-11-26: owner decisions in chat: "Accept all fixes", "coverage enforcement all", "work-usage all", and "ok" to the behaviour runner (Claude Code, `claude -p`). F-055-T01 (settings; AGENTS.md coverage line updated) and F-055-T02 (first architecture review) implemented. No behaviour campaign was run (each run costs agent time; it runs on demand). `tools/work-usage.mjs` and `tools/behaviour.mjs` are not in this repository yet: they arrive with the reconcile that adds the scripts a copied procedure names (project-harness, sweep proposal 11); until then usage is unmeasured, not zero. Next: F-055-T03. Verification: Unit/integration · 2026-11-27 · F-055-T01 and F-055-T02 verified in #298 CI 45797342863 (coverage enforced, architecture review current); Documentation · Pending (F-055-T03) PR / evidence: [#298](https://github.com/voidbrain/openbando/pull/298) (CI 45797342863 green)

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-11-26 |
| Verification | Pending |
| Reviewed | 2026-11-27 |

</details>

---

## Closed 2026-12-22

### B-009

**Simulator and selected-flight/video regression**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-22: live-site check passed 2026-12-16 (B-009-T01, agent); [#336](https://github.com/voidbrain/openbando/pull/336) merged on green CI (runs 49776531164 and train 49779222204); closed by the audit of 2026-12-22.

| | |
|---|---|
| **Issue** | Simulator entry, collisions and a selected flight with its video might regress after editor and racing changes. |
| **Reproduce** | Live site: open a bando, Fly the simulator, hit a wall; then select a recorded flight with its video and play it. [Owner checks](../owner-checks.md#b-009-simulator-and-selected-flight-replay). |
| **Check** | The simulator starts on the pad, a crash stops it, the flight replays in step with its video. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-22: live-site check passed 2026-12-16 (B-009-T01, agent); [#336](https://github.com/voidbrain/openbando/pull/336) merged on green CI (runs 49776531164 and train 49779222204); closed by the audit of 2026-12-22. 2026-12-16: B-009-T01 implemented on branch `queue/x2o-1216`: the live-site check passed (evidence in the step). Manually check simulator entry, collisions and selected-flight/video replay: [steps and expected results](../owner-checks.md#b-009-simulator-and-selected-flight-replay). Manually exercise simulator entry/exit, collision and selected-flight/video replay and synchronization after editor/racing changes. Verification: Live-site check · 2026-12-16 · pass, B-009-T01 (agent, headless Chrome; crash-toast finding B-064) PR / evidence: —; owner check page [#291](https://github.com/voidbrain/openbando/pull/291)

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-27 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### B-028

**New bando: grey map after a hidden bando, full addresses not found, Generate before a place**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-22: live-site check passed 2026-12-16 (B-028-T01, agent); [#336](https://github.com/voidbrain/openbando/pull/336) merged on green CI (runs 49776531164 and train 49779222204); closed by the audit of 2026-12-22.

| | |
|---|---|
| **Issue** | New bando: grey map after a hidden bando, full street addresses not found, Generate before a place. |
| **Reproduce** | Live site: open a hidden bando, then New; search a full street address. [Owner checks](../owner-checks.md#b-028-new-bando-after-a-hidden-one). |
| **Check** | The map shows, the matches list fills (first match chosen), Generate waits for a place. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-22: live-site check passed 2026-12-16 (B-028-T01, agent); [#336](https://github.com/voidbrain/openbando/pull/336) merged on green CI (runs 49776531164 and train 49779222204); closed by the audit of 2026-12-22. 2026-12-16: B-028-T01 implemented on branch `queue/x2o-1216`: the live-site check passed (evidence in the step). On the live site after merge: open a hidden bando, then New; search a full street address; check the map, the matches list and Generate: [steps and expected results](../owner-checks.md#b-028-new-bando-after-a-hidden-one). Reported 2026-10-29 on the live site (Bandos → New → search). Causes and fixes: (1) the editor's "place hidden" state read the draft of the bando open before, so New after a hidden bando showed a grey map, "no map · place hidden" and a disabled Area step: a new bando is never place-hidden. (2) Nominatim answers nothing when OpenStreetMap lacks the street or its number (checked against the reported address): the search now retries without the house number, then without the leading parts (`coarserQueries`, two parts kept), at one request a second (Nominatim policy), and says the exact address was not found. (3) Go with several matches only opened a list: it now moves to the first match and lists all matches, the shown one marked (`aria-pressed`); another row moves the map there; the list closes with ✕ or a map drag. (4) Generate 3D was enabled before any place was chosen: on a new bando it waits for a picked match, typed coordinates or a map drag (the standalone guide step sets the place). Covered by `coarserQueries` and map-search unit cases and `e2e/new-bando.e2e.ts` (which fails with the old place-hidden check). Not checked: a real geocoder answer for a coarse fallback in a browser, pointer use on a device. Verification: Unit/browser · 2026-10-29 · unit suite, `new-bando.e2e.ts` and the guide steps passed locally and in #201's CI; live-site check · 2026-12-16 · pass, B-028-T01 (agent, headless Chrome) PR / evidence: [#201](https://github.com/voidbrain/openbando/pull/201) (all CI jobs green, no retries); report 2026-10-29; owner check page [#291](https://github.com/voidbrain/openbando/pull/291)

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-29 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### B-064

**A crash in the simulator never says so: the Disarmed toast replaces Crash at once**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-22: [#340](https://github.com/voidbrain/openbando/pull/340) merged on green CI (run 51065446495); the unit test fails without the fix; the crash message read on screen in local Chrome 2026-12-22 (B-064-T02).

| | |
|---|---|
| **Issue** | In the simulator a crash shows "Crash — motors off" and, in the same frame, setArmed(false) shows "Disarmed · log saved (N pts)", which replaces it: once more than 5 points are recorded the pilot never sees that the drone crashed (found in B-009-T01 on the live site, 2026-12-16). |
| **Reproduce** | Live site v1.340: a bando with trees round the pad, Fly → Simulator → Arm + record, throttle up and pitch forward into a tree: the toast reads "Disarmed · log saved (19 pts)", never "Crash — motors off". |
| **Check** | After a crash the toast names the crash (and that the log was saved); a unit test of SimulatorService fails before the fix. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-22: [#340](https://github.com/voidbrain/openbando/pull/340) merged on green CI (run 51065446495); the unit test fails without the fix; the crash message read on screen in local Chrome 2026-12-22 (B-064-T02). 2026-12-16: opened; first step B-064-T01. 2026-12-21: B-064-T01 implemented (NERV job): the crash names itself in the disarm toast; failing unit test committed first. Human check still pending: crash into a tree on the live site and read the toast. 2026-12-22: B-064-T01 closed: #340 is on main on green CI, and the test passes there and fails with the fix taken out. Next: B-064-T02, an agent crashes the simulator drone in a browser and reads the toast (this replaces the human check above); then the record closes. 2026-12-22: B-064-T02 closed. In local Chrome on main's code, an invented yard with walls: a drone flown into a wall while recording shows "Crash — motors off · log saved (56 pts)". It stays about 2.4 s, and no other message takes its place.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-16 |
| Verification | Unit + Browser · 2026-12-22 |
| Reviewed | 2026-12-16 |

</details>

---

### F-064

**Export a site model for simulators: mesh plus scale and origin**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-22: [#342](https://github.com/voidbrain/openbando/pull/342) merged in train [#351](https://github.com/voidbrain/openbando/pull/351) on green CI (run 51060813059); unit tests read back extent and origin; a real export imported in MuJoCo 4.2.0 on 2026-12-22.

| | |
|---|---|
| **Issue** | Owner 2026-12-14, on 🚦 Coordinator:F-027-T03 (👺 J. F. Sebastian Army): "ok sebastian, with openbando sites". The Army's real places come from OpenBando's 3D site models (the generated bando model, or a point cloud built from flight video, F-053), imported as simulator worlds (a MuJoCo mesh, a Gazebo model) instead of heightmaps from photos or elevation data. OpenBando has no export of a site model today: the model lives only in the browser scene. |
| **Reproduce** | Open a bando in the editor: no action writes its 3D model to a file; grep src for GLTFExporter, STLExporter or OBJExporter finds none (2026-12-14). |
| **Check** | One action exports a site's 3D model as a mesh file a simulator imports (glTF binary .glb, with STL or OBJ for MuJoCo's mesh loader), plus a small JSON beside it giving units (metres), scale, the origin (the site's take-off pad or its geographic anchor, latitude, longitude, height) and the axis convention (Z up for MuJoCo and Gazebo); a test exports an invented site and reads back the vertex extent in metres and the origin; nothing private (real coordinates of an owner site) is committed. Cites 🚦 Coordinator:F-027-T03. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-22: [#342](https://github.com/voidbrain/openbando/pull/342) merged in train [#351](https://github.com/voidbrain/openbando/pull/351) on green CI (run 51060813059); unit tests read back extent and origin; a real export imported in MuJoCo 4.2.0 on 2026-12-22. 2026-12-14: opened; first step F-064-T01. 2026-12-21: F-064-T01 implemented. Bandos panel, "Export 3D": the open bando's model (`buildSiteFromSpec`, visible meshes, instances expanded, plain colours, no textures) as `<name>.glb` (Y up, as glTF requires), `<name>.stl` (binary, Z up, +X east, +Y north, for MuJoCo and Gazebo) and `<name>.mesh.json` (units metres, scale 1, origin = the ground point under the take-off pad, `geo` lat/lon/bearing left out for a hidden bando, axes per file). `src/app/three/mesh-export.spec.ts` exports an invented site at Milan centre and reads back the STL extent and the origin. Unit tests did not run in the job sandbox (`ng test` cannot read `~/.angular-config.json`); CI runs them. Open: the origin height is the site ground (0), not a terrain elevation above sea level; a pad on a roof or floor is still at height 0 in the sidecar; a simulator import (MuJoCo, Gazebo) is not tried. 2026-12-22: after the review of #342 the mesh is shifted in height too, so the ground under the pad is 0 (on a hill, and under a pad on a roof); `origin.siteY` gives that ground in site metres. `geo` is the mesh origin, not the site's centre, with the bearing as the app uses it (0 = +X east, clockwise); a turned site gives its axes as compass headings. `origin.padHeightM` is the pad's height above that ground (a floor or a roof): a drone starts there. A hidden bando has a neutral name and no bearing (B-065). The tooltip warns that a placed bando's exact coordinates are written. Still open: the height above the sea is not in the sidecar, and no simulator import was tried. 2026-12-22: F-064-T01 closed. "Export 3D" in the app (local Chrome, main's code, an invented hidden yard with two sheds) gave the `.glb`, `.stl` and `.mesh.json` under a neutral name. MuJoCo 4.2.0 loaded the STL: 1,980 triangles, the same extent in metres as the file (149.6 × 135.6 × 13.3), Z up. A ray straight down at the origin met the take-off slab 0.22 m above the ground, and one at each shed its roof at 12.3 m. Gazebo and the `.glb` were not tried in a simulator, and the height above the sea is still not in the sidecar. PR / evidence: [#327](https://github.com/voidbrain/openbando/pull/327) (record)

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Unit + Simulator import · 2026-12-22 |
| Reviewed | 2026-12-14 |

</details>

---

### B-067

**Any web page can read the drone's live position from the telemetry bridge**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-22: [#358](https://github.com/voidbrain/openbando/pull/358), landed in [#359](https://github.com/voidbrain/openbando/pull/359).

| | |
|---|---|
| **Issue** | tools/elrs_bridge.py accepts a WebSocket from any page: ws_handler never reads the Origin header. While the bridge runs, a page open in the pilot's browser can connect to it on localhost and receive the GPS position, unless the browser itself stops or asks about local network access (not tested in a browser) (B-038 closed the network side only). A compiled copy, tools/__pycache__/elrs_bridge.cpython-314.pyc, is tracked too and .gitignore does not cover it |
| **Reproduce** | Run the bridge with --simulate and open a WebSocket with Origin https://untrusted.invalid: it answers 101 and sends lat and lon (run 2026-12-22 on 573e68d with simulated data) |
| **Check** | A connection whose Origin is not the site, localhost or an address named by option is refused with 403 and gets no data; a client with no Origin is refused too; a test fails before the fix; the .pyc is untracked and __pycache__ ignored |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-22: [#358](https://github.com/voidbrain/openbando/pull/358), landed in [#359](https://github.com/voidbrain/openbando/pull/359). 2026-12-22: opened; first step B-067-T01. 2026-12-22: the step is ready. Decided by the coordinator: a client that sends no Origin is refused too, since the only client is the page, which always sends one. 2026-12-22: B-067-T01 implemented. The bridge answers only the published site and `http://localhost` or `http://127.0.0.1` on any port; `--origin` names any other address the app is opened from. Any other Origin, or none, gets 403 and no data, and the bridge prints the refused address. Any local port is accepted because a program on this computer can send any Origin anyway: the check is for web pages. `tools/elrs-bridge.test.mjs` runs the bridge on its simulated flight and is in CI; it was committed failing first. The compiled copy is untracked and `__pycache__/` ignored. Not tried: a real receiver, and a browser's own prompt for local network access.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Unit + Security review · 2026-12-22 · tools/elrs-bridge.test.mjs (failing first) and the reviewer's own probe: a foreign, missing or lookalike Origin gets 403 and no position. A real receiver not tried; follow-ups in B-070 |
| Reviewed | 2026-12-22 |

</details>

---

## Closed 2026-12-23

### B-069

**Two browser tests read the plan before it has redrawn**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-23: #353 merged on green CI.

| | |
|---|---|
| **Issue** | Two browser tests read the plan once, right after a click, and sometimes before Angular has redrawn it. `e2e/takeoff-pad.e2e.ts` ("the take-off pad can be selected, dragged and moved from the ground menu") then finds the pad at its old spot, 20.09 px away where 6 are allowed. `e2e/basement-vertices-3d.e2e.ts` reads no knobs at all after the switch back to 2D, and its check that the outline changed passes on that empty text. The product is right: the pad stands exactly under the click on the next redraw, about 28 ms later. Either failure can stop any PR |
| **Reproduce** | On main's code, one browser, 2026-12-22: the first test with `--repeat-each=3` failed 1 of 3, the second with `--repeat-each=5` failed 3 of 5 |
| **Check** | Each test waits for what it reads (the pad under the click, the four knobs), with every tolerance unchanged, and passes 10 times in a row in one browser |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-23: #353 merged on green CI. 2026-12-22: B-069-T01 implemented; both tests passed 10 of 10 locally in Chrome with one worker. CI pending. Remark: a user sees no jump. In the logged run the pad stayed at its old spot for about 28 ms after the menu click, then stood at the new one in a single redraw, with no position between. Nothing to fix in the product.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### B-070

**The simulated telemetry stops after about 9.5 seconds**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-23: #360 merged on green CI.

| | |
|---|---|
| **Issue** | tools/elrs_bridge.py --simulate sends the heading (0 to 360 degrees) as the yaw of a CRSF attitude frame, a signed 16-bit number of radians x 10000. Above about 188 degrees it does not fit, struct.pack fails and the simulation thread ends. The page stays connected with no new data |
| **Reproduce** | Run python tools/elrs_bridge.py --simulate, connect the page and wait 10 seconds: the drone stops and the terminal shows a struct.error |
| **Check** | The simulated flight keeps sending through full turns and for hours; a real heading above 188 degrees reads right; --origin with a trailing slash says what to write; sharing.md names the Origin check |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-23: #360 merged on green CI. 2026-12-22: opened; first step B-070-T01. 2026-12-22: B-070-T01, found by the security review of B-067-T01. The simulated yaw is wrapped to -180..180 before it is encoded. The simulated battery voltage would have ended the thread the same way after about 100 minutes, below 0 V; it now stops falling at 19.8 V. A test runs three simulated hours on a fake clock. Real telemetry was not affected: only the simulator encodes frames, the GPS heading is an unsigned number up to 360 degrees and reads right (tested at 270), and the page takes its heading from the GPS, not from the yaw. A sender that puts a 0 to 360 yaw in the signed field would show a wrong `yaw`; the page does not use that value. Same step, follow-ups to B-067-T01: a refused page on the local network (a private IPv4 address) gets the bridge's own command line with its `--origin` added, ready to copy; an outside site never gets one. An `--origin` with a path or a trailing slash prints what to write instead. Not tried: Windows, a real receiver.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### B-072

**Enter on a button also arms the simulator**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-23: #361 merged on green CI.

| | |
|---|---|
| **Issue** | ShortcutsService arms or disarms the simulator on every Enter outside a text field, so Enter on a focused button does both: it presses the button and arms the simulator. The next one disarms it and adds a simulator flight, which becomes the active flight in place of the pilot's own (found on Adjust position and on the moments inside a solid, review of #361) |
| **Reproduce** | Load a flight, move the focus to Adjust position with Tab, press Enter, finish, and press Enter on it again: the toast says Armed, then Sim flight 1 is the active flight |
| **Check** | Enter on a focused button only presses it; Enter elsewhere still arms the simulator |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-23: #361 merged on green CI. 2026-12-22: opened; first step B-072-T01. 2026-12-22: B-072-T01 implemented with F-041-T01. A unit test failed first; `e2e/inside-solid.e2e.ts` presses Enter on two buttons and finds no simulator flight. The same holds for fold-out headings, links and `role=button`. In Chrome a clicked button keeps the focus, so Enter right after a click presses it again instead of arming.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### B-079

**README matches the 3D context menu, the backlog cues, the harness and the solution**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-23: #367 merged on green CI.

| | |
|---|---|
| **Issue** | README.md says the 3D context menu is still to come (F-042-T01 built it), links a missing angular-cli-ghpages repository, keeps a pending mascot check that was accepted (docs/mascot/README.md says the same), describes backlog cues that no longer exist, names harness v3.1.1, says no MCP server and no coordinator are configured, and describes a Vite override package.json no longer has. |
| **Reproduce** | Read README.md beside the code, npm and the step records on origin/main (2026-12-23); compare with .mcp.json, package.json, docs/backlog/human-action.md and docs/archive/backlog-2026.md. |
| **Check** | None of these sentences is left; every link in the changed lines answers. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-23: #367 merged on green CI. 2026-12-22: opened; first step B-079-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### F-042

**Right-click in the editor's 3D view: the same context menu as on the plan**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-23: #363 merged on green CI.

| | |
|---|---|
| **Issue** | Right-click in the editor's 3D view: the same context menu as on the plan. |
| **Reproduce** | Editor 3D view: right-click a building, another element and empty ground. |
| **Check** | The same contextual actions as the plan open for the picked element or ground point. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-23: #363 merged on green CI. 2026-12-22: F-042-T01 implemented. A right click in the 3D view that does not move the view opens the plan's menu for the measure, element or ground point under it; a right drag still pans. As on the plan, the element is selected first, a selected group of columns stays selected, sculpting has no menu and a right click ends a measure in progress. macOS and Linux ask for the menu on the press, Windows after the release: `e2e/context-menu-3d.e2e.ts` covers both orders. The menu follows what is under the pointer, not the earlier selection, and a drawing gesture that a Ctrl + click started on a Mac ends before the menu opens (both found in review, each with a failing case first). Not tried: a real Windows machine, a long press on a phone. Known limits: until the model is rebuilt after a delete, a pick by index (tree, fence, road, column) can name the element that took the deleted one's place; and, from reading the code only, a right click on one of several selected columns in the basement probably keeps just that one selected. The owner 2026-10-31: a right-click on the ground (on every element) in 3D does nothing; it could open the contextual menu as in 2D. Next: reuse the plan's menu with the 3D pick (`userData.pick`, the ground point), a browser case for a building and the ground. PR / evidence: [#268](https://github.com/voidbrain/openbando/pull/268) (recorded); Request 2026-10-31

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-31 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### F-097

**Reconcile Harness 14.2.1 -> 14.2.2**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-23: its step is closed, CI green.

| | |
|---|---|
| **Issue** | Harness v14.2.2 (2026-12-14) is a patch, released at agent speed: the copied tools/merge-when-green.mjs regenerates the archive recap in a merge train (B-177, which broke Bricks train #384) and, in an Angular project, tools/check-conventions.mjs skips files git ignores (B-176). This repository is on 14.2.1 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update |
| **Check** | check-harness --strict matches v14.2.2; checks and CI green |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-23: its step is closed, CI green. 2026-12-14: opened; first step F-097-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### F-100

**Reconcile 🦺 Harness 14.11.0 to 14.13.0**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-23: #368 merged on green CI.

| | |
|---|---|
| **Issue** | 🦺 Harness 14.13.0 is prepared: a safer lander and sweep, records-only PRs that skip the heavy CI steps, and a check:freshness that knows an old checkout. OpenBando is on 14.11.0. |
| **Reproduce** | Once v14.13.0 is tagged, npm run check:freshness lists the template files changed since v14.11.0. |
| **Check** | check-harness --strict matches v14.13.0: every copied file byte-identical with the tag, adapted files carry the template diff with every project line kept; checks and CI green. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-23: #368 merged on green CI. 2026-12-22: opened; first step F-100-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### F-099

**A PR that changes only records skips the heavy CI steps**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-23: #368 and #369 CI runs, one of each kind.

| | |
|---|---|
| **Issue** | CI runs every step on every PR (53 min, 6 jobs, median of eight runs on 2026-12-22), also when only records changed: the verification planner is off here. Owner 2026-12-22 in chat, about running only the tests a change needs: "shouldnt have been already ??", then "on on all". |
| **Reproduce** | Open a PR that changes only docs/work/**: every test step runs. |
| **Check** | A records-only PR skips the heavy steps, says so in the job summary and still reports every check under its own name; any other change, a train, a push to main and a failed plan run everything. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-23: #368 and #369 CI runs, one of each kind. 2026-12-22: opened; first step F-099-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

<a id="archive-week-2026-12-28"></a>
## Closed 2026-12-30

### B-074

**Panels open partly off a narrow screen**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: every step read on main and closed. Test: src/app/ui/panel-defs.spec.ts. B-074-T01: e2e/panel-narrow.e2e.ts opens every panel at 390 px and checks its box and Close; src/app/ui/panel-defs.spec.ts; green in CI run 52647322002 (e16d67bf, the same files as main 289b89c5).

| | |
|---|---|
| **Issue** | Panels open at a fixed distance from the left or right edge (panel-defs.ts anchors, such as left 280 or right 360), so on a 390 px wide screen some open partly outside it |
| **Reproduce** | At 390 px wide open Flight path and the other panels from Views: some are partly outside the screen (review of #361, 2026-12-22) |
| **Check** | Every panel opens fully inside a 390 px wide screen, with its title bar and Close reachable |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: every step read on main and closed. Test: src/app/ui/panel-defs.spec.ts. B-074-T01: e2e/panel-narrow.e2e.ts opens every panel at 390 px and checks its box and Close; src/app/ui/panel-defs.spec.ts; green in CI run 52647322002 (e16d67bf, the same files as main 289b89c5). 2026-12-22: opened; first step B-074-T01. 2026-12-28: B-074-T01 implemented on branch coding/b-074-t01-c7cf23d4 (#384): `firstBox` (panel-defs.ts) pulls a panel's first place and width inside the window, and Panel uses it, so every panel opens inside 390 px (unit test per panel). Review on the same day: `e2e/panel-narrow.e2e.ts` opens every panel at 390 px in a browser; a panel on the right edge or in the middle follows the window again when its size changes, which the first version had lost. A panel dragged on a wide screen keeps its remembered place on a narrow one, as before. A look on a real phone is left to the owner.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### B-082

**The AI proxy's limits have no test and are not complete**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: every step read on main and closed. Test: tools/ai-proxy.test.mjs, tools/overpass-proxy.test.mjs. B-082-T01: tools/ai-proxy.test.mjs:125-234 (each limit and refusal, the whole day at :172, a block's length at :149) and tools/overpass-proxy.test.mjs, both against a local stand-in; green in CI run 52647322002 (e16d67bf, the same files as main 289b89c5).

| | |
|---|---|
| **Issue** | tools/ai-proxy.php adds a paid key to each request. No test runs its limits, and they are not complete. The exact points are in the owner's private note, not here. Also, a block description asks for a longer answer than the proxy allows, so the answer can be cut |
| **Reproduce** | No test file names tools/ai-proxy.php. Read in the code on 2026-12-28; not run |
| **Check** | A test runs the proxy against a local stand-in, like tools/overpass-proxy.test.mjs, and proves each limit and refusal the page docs/security/threats.md names, one of them for the whole day, and that a block answer of the length the app asks for arrives whole. The owner's private note lists the exact cases; each defect's test fails before its fix |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: every step read on main and closed. Test: tools/ai-proxy.test.mjs, tools/overpass-proxy.test.mjs. B-082-T01: tools/ai-proxy.test.mjs:125-234 (each limit and refusal, the whole day at :172, a block's length at :149) and tools/overpass-proxy.test.mjs, both against a local stand-in; green in CI run 52647322002 (e16d67bf, the same files as main 289b89c5). 2026-12-28: opened; first step B-082-T01. 2026-12-29: repaired. The proxy has a test for each limit and refusal, a limit for the whole day, and room for the longest answer the app asks for. tools/overpass-proxy.php was read for the same forms: its storage folder, its counter and the size of an answer got the same care. A host who runs a copy has to upload the new file; the steps are at its top.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

</details>

---

### B-084

**One stray GPS fix in a log freezes the page while the Path panel is open**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: every step read on main and closed. Test: src/app/core/flight/solid-stretches.spec.ts. B-084-T01: src/app/core/flight/solid-stretches.spec.ts:54: a log with one fix far away takes under 2,000 checks and lists the same moments; green in CI run 52647322002 (e16d67bf, the same files as main 289b89c5).

| | |
|---|---|
| **Issue** | The Path panel checks the replayed path against the model's solids every 0.25 m, on the page's own thread and with no upper limit (core/flight/solid-stretches.ts, F-041). A log with one fix far away makes that path hundreds of kilometres long, so the page does not answer while it is checked. The log readers keep such a fix; only a CSV row whose latitude or longitude is 0 is dropped. |
| **Reproduce** | Measured 2026-12-28 in Node with 300 solids and an invented flight of 600 fixes: 8 ms as it is, 2.1 s with one fix 1 degree away, 18.4 s with one fix 10 degrees away. In the app: load such a log with the Path panel open. |
| **Check** | A log with one fix 10 degrees away keeps the page answering, and the moments of the rest of the path are still listed; a test with that log fails before the fix. The moments of the demo flight stay the same. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: every step read on main and closed. Test: src/app/core/flight/solid-stretches.spec.ts. B-084-T01: src/app/core/flight/solid-stretches.spec.ts:54: a log with one fix far away takes under 2,000 checks and lists the same moments; green in CI run 52647322002 (e16d67bf, the same files as main 289b89c5). 2026-12-28: opened; first step B-084-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

</details>

---

### F-039

**Coverage of the browser tests in the coverage table**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: every step read on main and closed. F-039-T01: docs/agents/coverage.md has "Browser tests" and "Combined", built by tools/coverage-table.mjs and tools/browser-coverage.mjs in the coverage job; green in CI run 52647322002 (e16d67bf, the same files as main 289b89c5).

| | |
|---|---|
| **Issue** | Coverage of the browser tests in the coverage table. |
| **Reproduce** | Run unit and Chromium browser coverage, then generate the coverage table; repeat without browser coverage configured. |
| **Check** | Configured projects show unit/browser/combined coverage; unconfigured projects retain current output and warning-only behaviour. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: every step read on main and closed. F-039-T01: docs/agents/coverage.md has "Browser tests" and "Combined", built by tools/coverage-table.mjs and tools/browser-coverage.mjs in the coverage job; green in CI run 52647322002 (e16d67bf, the same files as main 289b89c5). Adopt the harness browser coverage collector (shipped in 3.3.0): Playwright fixture, shard artifacts merged in CI. 2026-11-26: unblocked; the upstream support shipped in project-harness v3.3.0 (`tools/browser-coverage.mjs`, coverage guide "Browser and combined coverage"), so the step F-039-T01 can start. Earlier: blocked on published optional browser/combined coverage support tracked by [project-harness F-032, PR #59](https://github.com/voidbrain/project-harness/pull/59). After its compatible release, reconcile the helper here, integrate the OpenBando Playwright fixture, upload per-shard artifacts, merge them in CI and refresh the optional summary. The template owns generic contracts, collectors and its own acceptance; this record owns only OpenBando integration. Historical plan split from F-038 on 30 October; the former foreign implementation steps have been moved to their owner. 2026-12-26 (F-039-T01, branch `coding/f-039-t01-8f8b0fdd`): the browser tests take `test` from `e2e/coverage.ts` (lint refuses Playwright's own), each e2e shard uploads what its tests ran, and the new CI job `coverage` merges the four shards with the unit run into the Unit, Browser and Combined tables. - First CI run read on 2026-12-28 (PR #382): browser lines 73.6 %, combined 85.4 %, and `docs/agents/coverage.md` and `coverage.json` are committed from its `coverage-page` artifact. The six sources it could not match (`main.ts`, `app.ts`, `app.config.ts`, `version.ts`, `i18n/it.ts`, the mascot's timeline) lie outside the table's five folders. The e2e shards took 16 to 25 minutes, against 9 to 25 in five earlier runs; their limit is 40. - Open question for the owner: the coverage drop check moved from the required job `check` to `coverage`, because it needs the shards. The lander stops on any failing check, but the ruleset "protect main" does not require `coverage` yet: add it to the required checks? Verification: Unit/integration 2026-12-26: `tools/compact-browser-coverage.test.mjs` passes (two shards with inline source maps, merged into browser and combined figures), and Playwright lists all 108 tests. Browser and unit: passed in CI on 2026-12-28 (#382). PR / evidence: Split from F-038, 2026-10-30; [#292](https://github.com/voidbrain/openbando/pull/292)

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-30 |
| Verification | Pending |
| Reviewed | 2026-12-26 |

</details>

---

### F-056

**Threat map with the NERV checker**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: every step read on main and closed. F-056-T02: docs/security/threats.md: ten rows, each gap with its record (B-082, B-083, F-061, F-101); its checker and tests, green in CI run 52647322002 (e16d67bf, the same files as main 289b89c5).

| | |
|---|---|
| **Issue** | openbando: `tools/ai-proxy.php` adds a paid key server-side, so a visitor's input reaches a model through a key the visitor never sees. NERV keeps a threat map (OWASP LLM top 10 rows, each citing a test or a gap record) and a checker (`tools/check-threat-map.mjs`, `docs/security/agentic-threats.md`); no other repository has either. NERV's map still cites closed records as gaps (report N6), so the checker here also fails on a gap that cites a closed record. Evidence: [NERV practices transfer report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md), inventory 10; class B item B1; N6. Owner decision 2026-11-26 in chat: "NERV practices inventory accept all" (all 22 proposals of the [report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md); this record is proposal 18). |
| **Reproduce** | Search openbando for a threat map or a security page naming prompt injection, tool or key misuse: none. |
| **Check** | A short threat map lists each applicable LLM top 10 risk with the test or the gap record that covers it, and a checker in CI fails on a row without either and on a gap that cites a closed record (F-056-T01, F-056-T02). The map covers the proxy first: input limits, key exposure, cost abuse and output handling. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: every step read on main and closed. F-056-T02: docs/security/threats.md: ten rows, each gap with its record (B-082, B-083, F-061, F-101); its checker and tests, green in CI run 52647322002 (e16d67bf, the same files as main 289b89c5). 2026-12-28: F-056-T02 implemented on the NERV job branch coding/f-056-t02-65e043c2 (Q-03, batch 77): [docs/security/threats.md](../security/threats.md), ten rows for seven of the ten risks and the reason the other three do not apply. Five rows cite tests, five cite gaps: B-082 (the proxy's limits, two rows), B-083 (the bando's name sent to the server), F-101 (model files unchecked) and F-061 (key rotation). The first three were opened with the map. A missing map now fails the checker, and its fixture changed on purpose, as the note of 2026-12-21 says. The risks were read in the code; the proxy was not run. Next: F-056-T02's PR merges, then the record can close. 2026-12-22: F-056-T01 closed, merged with #357. 2026-12-21, F-056-T01 implemented on the NERV job branch (Q-03, batch 31), commits 3a23128 (failing test) and 1d53989 (checker): - `npm run check:threat-map` (in `check:fast` and CI) reads every table of `docs/security/threats.md` that has an `Evidence` column. That cell cites a test file (`….spec.ts`, `….test.mjs`, `….e2e.ts`; in backticks, plain, with a line number or as a link), a gap record of this repository, or both. - It fails on a row with neither, a test file that does not exist, a gap record that is not open (its status is closed, or it is not in `docs/work/records`), and a map with no row. A record of another repository (`coordinator:F-016`) is no evidence here. - `npm run test:threat-map` (in CI) runs eleven tests on invented maps. The first six were committed failing before the checker, the other five before the changes the review of 2026-12-22 asked for (closed records that stay in place, uncited forms of a missing test, foreign records, skipped rows). All eleven pass. - Written from the acceptance, not copied: the NERV source was not readable from the job. - For F-056-T02: while the map does not exist the checker says so and passes. The change that adds the map makes a missing map fail, and updates its fixture on purpose. - Project-only change to `package.json` and `ci.yml` (adapted harness files): the shared form stays with coordinator:F-016. 2026-11-26: opened from the NERV practices transfer report, accepted by the owner in chat. Planning only: no code, tool or template text changed. Source to port: nerv `tools/check-threat-map.mjs`, its test and `docs/security/agentic-threats.md` at origin/main (read only); a shared form may later become a coordinator:F-016 asset. Next: F-056-T01. PR / evidence: [#299](https://github.com/voidbrain/openbando/pull/299) (plan, CI 45807006746 green); [report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md); owner decision 2026-11-26

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-11-26 |
| Verification | Pending |
| Reviewed | 2026-12-21 |

</details>

---

### B-068

**The map-data proxy keeps every area asked for on disk and lets anyone without an Origin use it**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: #378 merged, read on main 2026-12-26 by a reader who did not build it: expiry, size limit, limit per address and the header comment. Test: tools/overpass-proxy.test.mjs.

| | |
|---|---|
| **Issue** | tools/overpass-proxy.php caches each answer under overpass-cache and never deletes one (an old file is only not served as fresh). Each file covers an area a pilot framed, so the host gathers the places. A request with no Origin header passes the site check and nothing limits its rate, so anyone can fill the disk or spend the host's allowance at Overpass. tools/ai-proxy.php has a token and a limit; this one has neither. Whether a copy is deployed is not known |
| **Reproduce** | Read tools/overpass-proxy.php: the Origin test applies only when the header is set; no unlink and no counter in the file (static reading 2026-12-22, not run) |
| **Check** | Expired cache files are deleted, the cache has a size limit, requests are limited per address like ai-proxy.php, the cache folder is not served by the web server, and the header comment says what the host stores |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: #378 merged, read on main 2026-12-26 by a reader who did not build it: expiry, size limit, limit per address and the header comment. Test: tools/overpass-proxy.test.mjs. 2026-12-22: opened; first step B-068-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### B-073

**Space does nothing on a focused button**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: #383 and #391 merged on green CI: Space presses a button that has the focus by keyboard, and raises the throttle otherwise. Test: e2e/space-throttle.e2e.ts.

| | |
|---|---|
| **Issue** | RadioService prevents the default of every Space keydown outside a text field, because Space is the simulator's throttle, so Space does not press a focused button anywhere in the app. Keyboard users expect it to (WCAG 2.1.1; Enter works) |
| **Reproduce** | Move the focus to any button with Tab and press Space: nothing happens (review of #361, 2026-12-22) |
| **Check** | Space presses a focused button, and still raises the throttle when no button has the focus |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: #383 and #391 merged on green CI: Space presses a button that has the focus by keyboard, and raises the throttle otherwise. Test: e2e/space-throttle.e2e.ts. 2026-12-22: opened; first step B-073-T01. 2026-12-28: the first repair (#383) let every focused button take Space. The case it missed: a button keeps the focus after a mouse click or a tap, so after a click on Arm or Reset, Space pressed that button again instead of raising the throttle. Now Space presses a button only when the focus came by keyboard; after a click or a tap it is the throttle. `e2e/space-throttle.e2e.ts` checks click, tap and Tab in Chromium (click and tap failed before the repair); Firefox and Safari were not tried.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### B-075

**The basement browser test sometimes finds no debug readout**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: #375 merged, read on main 2026-12-26 by a reader who did not build it: the cause is named and the unchanged test passed 10 times in a row. Test: e2e/press-after-pick.e2e.ts.

| | |
|---|---|
| **Issue** | The browser test for the basement controls fails now and then: after a click on the floor with Debug coordinates on, the readout never appears. Seen on a loaded Mac only. The editor loses the click (see Notes) |
| **Reproduce** | Run e2e/editor-regressions.e2e.ts with -g basement.controls --repeat-each=3: on 2026-12-22 one run in three failed at line 162 with main's code (bcb9e0a) and one in three with F-042-T01's change; the machine's load was above 50 |
| **Check** | The cause is named, and the test passes 10 times in a row with its assertions and timeouts unchanged |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: #375 merged, read on main 2026-12-26 by a reader who did not build it: the cause is named and the unchanged test passed 10 times in a row. Test: e2e/press-after-pick.e2e.ts. 2026-12-23: B-075-T01 implemented. The editor was at fault, not the test. A tool or mode just picked reached the page only with the next redraw, and a press goes to what the page shows; a press faster than the redraw was lost or went to the element below. With Debug coordinates just ticked, a press on a building selected it and one on open ground went to the map; the first point of Measure was lost too, in the plan and in the 3D view. The editor now redraws right after a click, a change or a key press inside it, so a click on any tool is covered; Space or Enter that returns to Select still waits for the normal redraw. `e2e/press-after-pick.e2e.ts` picks and presses in one task, so it does not depend on the machine's speed; its four cases were committed failing first. If that redraw throws, the error is logged and the event goes through: otherwise one malformed element in a bando stopped typing and ticking (review of #375, with a test). The basement test is unchanged. It passed 10 times in a row (load 27 to 50); in an earlier series 9 of 10, the last one stopped by its 180 seconds in a later part, with the load above 100. 2026-12-22: opened; first step B-075-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### B-077

**The browser test for a column's right-click menu clicks before the 3D view has recentred**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: #375 merged, read on main 2026-12-26 by a reader who did not build it: 20 of 20 alone and 20 of 20 under load. Test: e2e/context-menu-3d.e2e.ts.

| | |
|---|---|
| **Issue** | e2e/context-menu-3d.e2e.ts, the column case: after the roof is clicked the 3D view recentres on the building in the next frame, and the other column is at the test's point only in that view. A fast run right-clicks in the old picture, where that point is the building's floor, and gets the building's menu. The app acts on what it shows; the test is at fault |
| **Reproduce** | npx playwright test context-menu-3d -g 'on a column' --repeat-each=15, one worker: on 2026-12-22 every one of 11 runs with main's code failed at the second 'Column' (Received: Shed). CI passed |
| **Check** | The case passes 20 times in a row, alone and under load, with its assertions and timeouts unchanged |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: #375 merged, read on main 2026-12-26 by a reader who did not build it: 20 of 20 alone and 20 of 20 under load. Test: e2e/context-menu-3d.e2e.ts. 2026-12-23: B-077-T01 implemented ([#375](https://github.com/voidbrain/openbando/pull/375)). The test was too fast in two places. Until the building is drawn a right click counts as open ground and clears the selection, so the view is framed differently and every retry misses too; it now waits until the canvas shows the drag cursor over one of the building's handles. After the click on the roof it waits for the next drawn frame, because the view recentres there. With the drawing delayed on purpose by 0.7 seconds the old test failed 4 of 4 (Received: Ground) and the new one passed 4 of 4. On a production build the new one passed 20 of 20 alone and 20 of 20 under load (four at once, load 55). The old one passed 20 of 20 under that load too on this Mac, so only the delayed drawing tells them apart here; the review of #375 saw the old one pass 1 of 10. 2026-12-22: opened; first step B-077-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### B-078

**The assistant cuts the height of a structure to 6 metres**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: #374 merged, read on main 2026-12-26 by a reader who did not build it: a structure up to 300 m, doors and windows as before. Test: src/app/core/ai-commands.spec.ts.

| | |
|---|---|
| **Issue** | normalizeCommands limits every height to 0.3 to 6 metres, a range for doors and windows, also for add_structure. A pilot who asks the assistant for a silo 12 metres high, or a chimney of 30, gets one of 6 metres, and the reply can still say 12 |
| **Reproduce** | normalizeCommands([{ op: 'add_structure', structure: 'silo', height: 12 }]) returns height 6 (src/app/core/ai-commands.ts, the list with ['height', 0.3, 6]). Found on 2026-12-22 by the evaluation pack's builder (F-057-T02), which refuses an expected command the app would change |
| **Check** | A structure gets the height asked for, within a range that fits structures; doors and windows keep theirs; a test covers both |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: #374 merged, read on main 2026-12-26 by a reader who did not build it: a structure up to 300 m, doors and windows as before. Test: src/app/core/ai-commands.spec.ts. 2026-12-23: B-078-T01 implemented. A structure's height may be 0.3 to 300 metres; doors and windows keep 0.3 to 6. The upper limit is a choice: the editor sets none, and the tallest default is a crane of 40. The test was committed failing first. 2026-12-22: opened; first step B-078-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### B-080

**Agent rules describe the project as it is on main**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: #371 merged, read on main 2026-12-26 by a reader who did not build it: the rules match main and stand once. No test: the fault was in the words of a page, which no test reads.

| | |
|---|---|
| **Issue** | The harness notes say coverage only warns, but CI enforces it; the future notes list rounded exports, an option that is gone; three rules are written twice. |
| **Reproduce** | Read the lines named in the Issue at the commit before this fix, against the files, scripts, records and GitHub settings they describe (prompt audit, 2026-12-23). |
| **Check** | Both lines match .harness.json and src/app/core/site-spec.ts; each of the three rules stands once. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: #371 merged, read on main 2026-12-26 by a reader who did not build it: the rules match main and stand once. No test: the fault was in the words of a page, which no test reads. 2026-12-23: opened; first step B-080-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-23 |
| Verification | Pending |
| Reviewed | 2026-12-23 |

</details>

---

### B-083

**The assistant sends the bando's name, which can be its address, to the AI server**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: #400 merged on green CI with the test first: the name is in no request and the panel says what is sent. Test: src/app/core/ai-prompt.spec.ts.

| | |
|---|---|
| **Issue** | With the provider Server / home PC, every message carries the bando's name. The name can be the street address or the clicked coordinates (B-065), and a bando's coordinates are the pilot's secret. The model does not need it, and the panel only says that messages and the building list are sent |
| **Reproduce** | buildContext in src/app/core/ai-prompt.ts starts with the site's name; AiService.send puts it in the system message that serverChat posts. Read on 2026-12-28 |
| **Check** | A test gives the bando an invented address as its name and finds it in no request to the server; it fails before the fix. The panel's text names what is sent: the messages, and the buildings and structures with their names |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: #400 merged on green CI with the test first: the name is in no request and the panel says what is sent. Test: src/app/core/ai-prompt.spec.ts. 2026-12-28: opened; first step B-083-T01. 2026-12-29: B-083-T01 implemented on branch coding/job-b-083-t01-a951e6ee: the test first (ai-prompt.spec.ts), then buildContext without the site name and the panel text. CI has yet to run the new test.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

</details>

---

### B-087

**A bando file with a malformed part is accepted and then cannot be drawn**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: #401 merged on green CI with the tests first: the four malformed files are refused or cleaned. Test: src/app/core/site-spec-import.spec.ts.

| | |
|---|---|
| **Issue** | sanitizeSpec (core/site-spec.ts) checks basements, structures, terrain and layers of an imported file, but takes building floors, free-standing walls and pads as they are. A file with a malformed one is imported and saved, and then building its 3D model throws each time it is opened. |
| **Reproduce** | Checked 2026-12-28 with sanitizeSpec and buildSiteFromSpec: a building without levels, an inner wall written as { a, c }, a wall without its ends and a pad that is null are each accepted, and the model then throws a TypeError. e2e/press-after-pick.e2e.ts uses the inner wall case on purpose. |
| **Check** | Each of the four files is either refused with the message for an invalid file or opens without its malformed part, with a test per case that fails before the fix; every example and an exported bando still import unchanged. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: #401 merged on green CI with the tests first: the four malformed files are refused or cleaned. Test: src/app/core/site-spec-import.spec.ts. 2026-12-28: opened; first step B-087-T01. 2026-12-29: B-087-T01 implemented on the job branch coding/job-b-087-t01-b43aec23: sanitizeSpec drops a building without levels, an inner wall that is not a pair of points, a free-standing wall without both ends and a pad that is not an object (tests in src/app/core/site-spec-import.spec.ts, committed first). The unit runner could not start in the job's sandbox (ng cannot read its home config), so neither the failing run nor the passing run was seen here; CI runs them. e2e/press-after-pick.e2e.ts now makes the app throw with a floor without sides, since the { a, c } wall is cleaned; that case was not run here either.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

</details>

---

### F-001

**Cut/Wing for diagonal basement outlines**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: checked in the editor 2026-12-23 (F-001-T01, #373): Cut and Wing follow the diagonal and the outline survives export and import.

| | |
|---|---|
| **Issue** | Cut and Wing on diagonal basement outlines. |
| **Reproduce** | Editor: a building with a diagonal basement, Indoors −1, Cut and Wing; save, export, import. [Owner checks](../owner-checks.md#f-001-cut-and-wing-on-diagonal-basements). |
| **Check** | The edits work and the outline survives saving and importing. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: checked in the editor 2026-12-23 (F-001-T01, #373): Cut and Wing follow the diagonal and the outline survives export and import. Review diagonal Cut/Wing editing and saved/imported outlines: [steps and expected results](../owner-checks.md#f-001-cut-and-wing-on-diagonal-basements). Recovered #117 onto current main: its merge into the former feature branch did not reach main. Diagonal Cut/Wing and 3D floor-height previews are implemented; verify browser editing and persistence. Open perimeter edges remain guarded for Cut/Wing (F-004). Verification: Unit/integration · 2026-10-28 · 504 tests passed locally; Browser/accessibility + Human · Pending PR / evidence: [#101](https://github.com/voidbrain/openbando/pull/101) (context); [#117](https://github.com/voidbrain/openbando/pull/117) (merged to former feature branch); [#121](https://github.com/voidbrain/openbando/pull/121) (recovery targeting main); owner check page [#291](https://github.com/voidbrain/openbando/pull/291) 2026-12-23: F-001-T01 passed on the live site, [evidence](../acceptance/editor-checks-2026-12-23.md); F-001-T02 closed with it.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-27 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### F-021

**Move the take-off pad in the editor**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: #356 merged; checked on the live site 2026-12-23 (F-021-T02): the pad drags with a live preview, stays visible, one Undo takes it back.

| | |
|---|---|
| **Issue** | Move the take-off pad in the editor. |
| **Reproduce** | Select and drag the take-off pad slab in editor 3D, including onto the raised greenhouse. |
| **Check** | The slab itself drags with live preview, remains visible on drop, and moves in one undo step. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: #356 merged; checked on the live site 2026-12-23 (F-021-T02): the pad drags with a live preview, stays visible, one Undo takes it back. 2026-12-23: F-021-T02 passed on the live site, [evidence](../acceptance/editor-checks-2026-12-23.md). 2026-12-22: F-021-T01 closed, merged with [#356](https://github.com/voidbrain/openbando/pull/356). Next: F-021-T02, the owner checks the three fixes on the live site ([steps](../owner-checks.md#f-021-take-off-pad-dragged-in-3d)). F-021-T01 built 2026-12-21, failing tests committed first. (1) The 3D view waited for a 220 ms pause before it rebuilt, so a moving drag showed nothing: it now rebuilds at a steady pace, for every 3D drag: 60 ms after an edit, or later on a slow site, where the view rests as long as the last rebuild took, counted from its end (review of 2026-12-22: an edit after a pause does not wait for it). (2) The pad's blue box is gone: a press on the visible pad or start marker drags it once the pointer moves, a plain click selects it. (3) The raised greenhouse's solid platform covered the pad: with no floor chosen the pad now stands on the platform, which is the ground there (F-024 unchanged), and the drone can rest on it. Limit: under a glazed greenhouse the glass is in front, so a 3D press takes the building; the plan still drags the pad. The owner 2026-10-31, on the live site: it works, but (1) dragging in 3D shows no preview: the result appears only on release (the same issue other drags had; the rule: every drag previews its result live); (2) only the blue box on top of the pad can be grabbed: the pad itself should be what drags (and the box avoided); (3) dragging it onto the greenhouse, which stands above the ground, makes the pad disappear. Next: each one fixed with a browser case (the 3D drag previews; a press on the pad slab drags it; a drop on a raised building keeps it visible, on the ground or its roof as F-024 decides). Done 2026-10-30 ([#254](https://github.com/voidbrain/openbando/pull/254)): (1) `takeoffPadIndex` (core/site-spec.ts) is the one source: the pad under the start, or none, then the start marker (`START_MARKER`, 4 m, shared by 2D and 3D) is the take-off spot; `moveTakeoff`, the 3D pick and box, the 2D drawing (`takeoffRect`), the take-off height and area trimming read it; a new browser case (start off every pad) picks and drags the marker in 2D and 3D and keeps the slab where it is; (3) and (4) the inspector preview has a `pad` target, checked before the selected building (a screenshot of Playground shows the marker); (5) one `at (x, z) m` field with its Italian. A bare start marker is drawn under the buildings, a real pad over them: on the first CI run the marker covered the centre of buildings in three editor tests and took their click. (2) not reproduced: in Chromium and WebKit headless one pad element exists during a drag and no trail shows; left to the owner's Safari check. `areas.spec.ts` set up its take-off pad by the old rule (a pad away from the start): the fixture now puts the start on it. Reopened 2026-10-30 (owner, live site, with two screenshots): (1) in 3D the selection box is much bigger than the pad and the pad cannot be dragged; (2) in 2D a drag leaves a trail of pad copies; (3) the inspector shows no 3D preview of the pad; (4) selecting the pad sometimes leaves the previous object in the inspector's preview; (5) the two x / z fields are verbose. Cause of (1), found: the code takes the last pad as the take-off pad and assumes it stands at `droneStart`, but in Playground (pad at −14, 0; start at −30, 128) and Villetta (pad at 0, 0; start at 40, −50) it does not, and Chiari e Forti has no pad: the box spans a slab and the far start marker. Plan: (1) the take-off pad is the pad under `droneStart`, or none (then the start marker alone is the take-off spot); `moveTakeoff`, the 3D pick and box, the 2D drawing and the take-off height use that one source; (2) reproduce the trail (not seen in Chromium or WebKit headless; maybe a Safari repaint of the moved SVG rect); (3) and (4) the inspector preview gets a pad target and follows the pick; (5) a compact position readout with a Move to coordinates action instead of two fields. History: Requested 2026-10-29: the take-off pad (where flights start, `droneStart`, drawn as the last pad) could not be selected or moved in the editor; a never-called `SiteService.setTakeoffAt` moved the start without the drawn pad. Now `moveTakeoff` (core) moves the last pad and the drone start together, keeping their offset (older bandos' road pads stay). In 2D the pad has a red outline; Select picks it (the inspector shows x / z in metres) and drags it in one undo step; its right-click menu has "Move to coordinates…", and the ground's right-click menu has "Move the take-off pad here". `setTakeoffAt` removed. Covered by a `layers.spec.ts` case and `e2e/takeoff-pad.e2e.ts` (drag, ground menu: the pad lands under the click, export has pad and start together). Not done: moving it in the 3D editor view. Verification: Unit/browser · 2026-10-29 · `layers.spec.ts` and `takeoff-pad.e2e.ts` passed locally; live-site check · Pending; Unit + Browser · 2026-10-30 · 591 unit (take-off pad choice, move off a pad, pad preview); `takeoff-pad.e2e.ts` 4/4 and `editor-regressions.e2e.ts` 11/11 locally; inspector screenshot on Playground; Human · 2026-10-31 · the owner: works; no 3D preview, only the box drags, vanishes over the greenhouse; Unit · 2026-12-21 · F-021-T01: `site-view.spec.ts`, `site-pick.spec.ts`, `site-model.spec.ts` and `takeoff-place.spec.ts` fail before and pass after (run with Vitest directly, `ng test` could not start in the job's sandbox); Browser · 2026-12-22 · `e2e/takeoff-pad-3d.e2e.ts`, one case per defect: the three fail on main's code and pass with the fixes, with `takeoff-pad.e2e.ts` and `building-handles.e2e.ts` passing beside them (local Chrome, main merged in); CI · Pending. Test: `e2e/takeoff-pad-3d.e2e.ts` PR / evidence: [#210](https://github.com/voidbrain/openbando/pull/210) (replaces [#207](https://github.com/voidbrain/openbando/pull/207): green CI, then a backlog conflict with #206); request 2026-10-29

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-29 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### F-065

**Reconcile Harness v14.1.0 (hand-built UI baseline)**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P2 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-30: Read against the Check on 2026-12-30: #328 and #396 merged on green CI: the 14.1.0 files are in and docs/ui-baseline.json is written.

| | |
|---|---|
| **Issue** | Harness v14.1.0 (2026-12-14) is a minor: check:conventions can report hand-built UI the shared library's role map lists (conventions.uiRoles) and hold it to docs/ui-baseline.json, which every reconcile lowers; copied tools and procedure pages changed (procedure pages split by trigger, work:close outcome fix). This repository is on 14.0.0 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update and the adapted pages to reconcile |
| **Check** | check-harness --strict matches v14.1.0; checks and CI green |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-30: Read against the Check on 2026-12-30: #328 and #396 merged on green CI: the 14.1.0 files are in and docs/ui-baseline.json is written. 2026-12-28: bricks:F-062-T01 is closed: `ui-roles.json` ships since Bricks 0.41.0, so that part of F-065-T02 is met. What is left first is Bricks installed here (F-060-T02, or whichever step adds it first). 2026-12-26: F-065-T02 checked against main (job branch `coding/f-065-t02-abc15592`) and left planned: none of its acceptance is met. PR #347 is the F-098-T01 reconcile and did none of it: `@voidbrain/bricks` is not a dependency, `.harness.json` has no `conventions.uiRoles` or `conventions.uiReconciled`, and `docs/ui-baseline.json` does not exist. It needs a published Bricks release that ships `ui-roles.json` (bricks:F-062-T01, now in its dependsOn, as in F-058-T02) and Bricks installed here (F-060-T02, or whichever step adds it first). Whether a published release has the file was not checked: the job could not read npm. 2026-12-14: opened; first step F-065-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

## Closed 2026-12-31

### B-086

**The README does not name Export 3D nor the moments inside a solid**

| Signal | Priority | Status | Effort |
|:---:|---|---|---|
| 🔵 | ◻️ P3 | Closed | 🟢 Small |

💻 **→ Human action required: No**<br />Closed 2026-12-31: B-086-T01 is on main (#412): the README and the two area notes say what both do. No test: it changes only documents, read beside the code on 2026-12-31.

| | |
|---|---|
| **Issue** | Two features on main since 2026-12-22 are missing from the README, and from the area notes: Export 3D (a .glb, an .stl and a JSON for a simulator, F-064) and the Path panel's list of moments where the replay goes through a solid (F-041). The impact map asks for both with a new feature. |
| **Reproduce** | Search README.md and docs/agents/areas for 'Export 3D', '.glb' or 'inside a solid': nothing. |
| **Check** | The README says what both do, and the sharing and flights area notes name core/flight/solid-stretches.ts and three/mesh-export.ts, with what a hidden bando's export leaves out. |

<details>
<summary>Next action, estimates and evidence</summary>

**Next action / closure evidence:** Closed 2026-12-31: B-086-T01 is on main (#412): the README and the two area notes say what both do. No test: it changes only documents, read beside the code on 2026-12-31. 2026-12-28: opened; first step B-086-T01.

**Estimates:** No remaining effort.

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

</details>

---
