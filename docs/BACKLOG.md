# OpenBando backlog

Full review: 31 October 2026 against main `3f7b844` (#275); its CI 41245176140 and CodeQL passed. [Full audit](audits/2026-10-31-full-openbando.md) records current findings and limits.

Current work ledger, reviewed 27 November 2026 against main `1c7ef9b` (#302; CI 45894764840 green). [Rules](BACKLOG-RULES.md) · [Archive](archive/backlog-2026.md) · [Reading the records](#how-to-use-this-file).

## Bugs and reliability

### <a id="b-018"></a>[🐞 B-018](#top)

**Hidden-origin GPS projection distorts flight paths**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔺 P1 | 🟢 Small | 0.5 h agent + 1 h owner | — | — | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](owner-checks.md#b-018-hidden-bando-flight-paths-and-live-gps) B-018-T01 — Owner checks the corrected path against a real flight and a live GPS device (Planned).

| | |
|---|---|
| **Issue** | Bandos without their place drew GPS paths with a false sideways bend. |
| **Reproduce** | A hidden bando with your own recorded flight; then a live GPS device. [Owner checks](owner-checks.md#b-018-hidden-bando-flight-paths-and-live-gps). |
| **Check** | The path follows the real flight, and a live drone shows where it really is. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="b-018-t01"></a>B-018-T01 — Owner checks the corrected path against a real flight and a live GPS device | — | 0 h | 0 h agent + 1 h owner | Planned | — | [B-018-T02](#b-018-t02) | replay | [🧑‍🔧](owner-checks.md#b-018-hidden-bando-flight-paths-and-live-gps) |
| 🟢 Small | <a id="b-018-t02"></a>B-018-T02 — Record the B-018 result and close or reopen | 0.5 h | 0 h | 0.5 h | Planned | [B-018-T01](#b-018-t01) | — | replay | ⏳ 🤖 |
| 🟢 Small | **Total** | 0.5 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.5 h agent + 1 h owner | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-018.md)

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

### <a id="b-009"></a>[🐞 B-009](#top)

**Simulator and selected-flight/video regression**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.75 h | — | — | 🤖 | — | — |

💻 **→** Next: B-009-T01 — Agent runs the simulator and selected-flight replay check (Planned).

| | |
|---|---|
| **Issue** | Simulator entry, collisions and a selected flight with its video might regress after editor and racing changes. |
| **Reproduce** | Live site: open a bando, Fly the simulator, hit a wall; then select a recorded flight with its video and play it. [Owner checks](owner-checks.md#b-009-simulator-and-selected-flight-replay). |
| **Check** | The simulator starts on the pad, a crash stops it, the flight replays in step with its video. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas |
|---|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-009-t01"></a>B-009-T01 — Agent runs the simulator and selected-flight replay check | 0.5 h | 0 h | 0.5 h | Planned | — | [B-009-T02](#b-009-t02) | replay |
| 🟢 Small | <a id="b-009-t02"></a>B-009-T02 — Record the B-009 result and close or reopen | 0.25 h | 0 h | 0.25 h | Planned | [B-009-T01](#b-009-t01) | — | replay |
| 🟢 Small | **Total** | 0.75 h | 0 h (0 of 2 steps recorded) | 0.75 h | 0 of 2 completed | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-009.md)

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

### <a id="b-028"></a>[🐞 B-028](#top)

**New bando: grey map after a hidden bando, full addresses not found, Generate before a place**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.75 h | — | — | 🤖 | — | — |

💻 **→** Next: B-028-T01 — Agent checks New bando after a hidden bando and a full-address search (Planned).

| | |
|---|---|
| **Issue** | New bando: grey map after a hidden bando, full street addresses not found, Generate before a place. |
| **Reproduce** | Live site: open a hidden bando, then New; search a full street address. [Owner checks](owner-checks.md#b-028-new-bando-after-a-hidden-one). |
| **Check** | The map shows, the matches list fills (first match chosen), Generate waits for a place. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas |
|---|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-028-t01"></a>B-028-T01 — Agent checks New bando after a hidden bando and a full-address search | 0.5 h | 0 h | 0.5 h | Planned | — | [B-028-T02](#b-028-t02) | editor |
| 🟢 Small | <a id="b-028-t02"></a>B-028-T02 — Record the B-028 result and close or reopen | 0.25 h | 0 h | 0.25 h | Planned | [B-028-T01](#b-028-t01) | — | editor |
| 🟢 Small | **Total** | 0.75 h | 0 h (0 of 2 steps recorded) | 0.75 h | 0 of 2 completed | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-028.md)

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

### <a id="b-017"></a>[🐞 B-017](#top)

**Villetta replay misalignment with video**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.25 h agent + 0.5 h owner | — | — | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](owner-checks.md#b-017-villetta-replay-pinned-to-the-video) B-017-T01 — Owner pins the demo flight at three moments and compares with the video (Planned).

| | |
|---|---|
| **Issue** | The Villetta replay is displaced from the video by GPS drift: 14 m at the greenhouse's west face, 8 m mid-greenhouse, 6 m at the store. |
| **Reproduce** | Live site, Villetta with the demo flight and its video: pause at 0:27.6, Path panel → Pin this moment, click the bottom of the west face; again at 1:13.1 (middle of the greenhouse) and 1:35.9 (leaving the store). [Owner checks](owner-checks.md#b-017-villetta-replay-pinned-to-the-video). |
| **Check** | At each pinned moment the drone is where the video shows it, the path between them follows the flight, the take-off stays on its pad; the pins come back after reloading the log, and × removes them. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="b-017-t01"></a>B-017-T01 — Owner pins the demo flight at three moments and compares with the video | — | 0 h | 0 h agent + 0.5 h owner | Planned | — | [B-017-T02](#b-017-t02) | replay | [🧑‍🔧](owner-checks.md#b-017-villetta-replay-pinned-to-the-video) |
| 🟢 Small | <a id="b-017-t02"></a>B-017-T02 — Record the B-017 result and close or reopen | 0.25 h | 0 h | 0.25 h | Planned | [B-017-T01](#b-017-t01) | — | replay | ⏳ 🤖 |
| 🟢 Small | **Total** | 0.25 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.25 h agent + 0.5 h owner | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-017.md)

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

### <a id="b-045"></a>[🐞 B-045](#top)

**After a timeline click the video can stay stuck on an old frame**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟠 Investigate | 🔶 P2 | 🟡 Medium | 3 h agent + 0.25 h owner | — | — | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](owner-checks.md#b-045-stuck-video-after-a-timeline-click) B-045-T02 — Owner tries the stuck video on the machine where it happened (Planned).

| | |
|---|---|
| **Issue** | After a timeline click the video can stay stuck on an old frame. |
| **Reproduce** | Load a flight and video; click the timeline repeatedly while paused and playing in Safari and Chromium. [Owner checks](owner-checks.md#b-045-stuck-video-after-a-timeline-click). |
| **Check** | Each seek presents the matching video frame; Play resumes without returning to the first frame. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="b-045-t02"></a>B-045-T02 — Owner tries the stuck video on the machine where it happened | — | 0 h | 0 h agent + 0.25 h owner | Planned | — | [B-045-T01](#b-045-t01) | replay | [🧑‍🔧](owner-checks.md#b-045-stuck-video-after-a-timeline-click) |
| 🟡 Medium | <a id="b-045-t01"></a>B-045-T01 — Reproduce the stuck video after a timeline click, find the cause and fix it | 3 h | 0 h | 3 h | Planned | [B-045-T02](#b-045-t02) | — | replay | ⏳ 🤖 |
| 🟡 Medium | **Total** | 3 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 3 h agent + 0.25 h owner | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-045.md)

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-31 |
| Verification | Pending |
| Reviewed | 2026-11-27 |

</details>

---

### <a id="b-061"></a>[🐞 B-061](#top)

**One point type and one vector type in the core**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: B-061-T01 — Compare the Pt and Vec declarations and merge or rename them (Planned).

| | |
|---|---|
| **Issue** | The 2026-12-10 audit (F-058-T01, #312) found the point type Pt declared in src/app/core/elements.ts, footprint.ts, measure.ts and scatter.ts, and Vec in math3d.ts and shapes.ts. They may differ on purpose; if they do not, one concept lives in several modules (audit procedure, code written twice). |
| **Reproduce** | git grep -nE 'export (interface\|type) (Pt\|Vec)\\\\b' -- src/app/core |
| **Check** | Each Pt and Vec is either one shared type registered in docs/entities.json or a distinct name for a distinct shape; check:conventions passes. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status |
|---|---|---|---|---|---|
| 🟢 Small | <a id="b-061-t01"></a>B-061-T01 — Compare the Pt and Vec declarations and merge or rename them | — | 0 h | 1 h | Planned |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 1 h | 0 of 1 completed |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-061.md)

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-10 |
| Verification | Pending |
| Reviewed | 2026-12-10 |

</details>

---

### <a id="b-062"></a>[🐞 B-062](#top)

**Adopt tools/work-usage.mjs once its CodeQL regex-injection alert is fixed in the template**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.5 h | `project-harness:B-142-T01` | — | ⏳ | — | — |

💻 **→** Next: B-062-T01 — Copy the work-usage tools and pages from the release that fixes project-harness:B-142 (Planned).

| | |
|---|---|
| **Issue** | workUsage is enabled but tools/work-usage.mjs (and usage-launch.mjs with the work-usage pages) are not copied: adding them in the 13.1.1 reconcile (PR #320) failed the CodeQL check with js/regex-injection at tools/work-usage.mjs:975, a known false positive tracked in project-harness:B-142. Dismissing a code-scanning alert is an owner decision. |
| **Reproduce** | Copy core/tools/work-usage.mjs from project-harness v13.1.1 into a PR: CodeQL reports 1 new high alert (js/regex-injection, line 975). |
| **Check** | tools/work-usage.mjs, usage-launch.mjs and the four work-usage pages copied from a template release that has project-harness:B-142 fixed, listed in .harness.json copied with the work:usage and work:launch scripts; CodeQL passes on the PR. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | PRs |
|---|---|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-062-t01"></a>B-062-T01 — Copy the work-usage tools and pages from the release that fixes project-harness:B-142 | — | 0 h | 0.5 h | Planned | `project-harness:B-142-T01` | — | maintenance | PR #320 opened at the 13.1.1 reconcile |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-062.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-062-T01: PR #320 opened at the 13.1.1 reconcile. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

</details>

---

### <a id="b-063"></a>[🐞 B-063](#top)

**Maintenance of 2026-12-13: Dependabot alerts and PRs, first token and skills reviews**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0.75 h | — | — | 🤖 | — | — |

💻 **→** Next: B-063-T01 — Bump the lockfile and the Pages workflow actions; write the first token and skills reviews (Implemented; verification pending).

| | |
|---|---|
| **Issue** | The coordinator's health on 2026-12-13 reads for OpenBando: security-alerts due (Dependabot #12 minimatch < 11.0.10, #13-#15 cross-spawn < 7.1.1, #18 css-what < 8.1.0; dev, transitive), dependency-currency due (Dependabot PRs #313 setup-node, #314 checkout, #315 deploy-pages, #316 configure-pages, #317 upload-pages-artifact, #318 minimatch) and the token and skills reviews never run (reviews.token and reviews.skills set at 30 days). |
| **Reproduce** | gh api repos/voidbrain/openbando/dependabot/alerts?state=open; gh pr list -R voidbrain/openbando --author app/dependabot; npm run check:freshness |
| **Check** | After the PR merges: npm audit 0, the five Dependabot alerts read fixed, #313-#318 close, the Pages deploy on main passes with the new actions, docs/reviews/token and docs/reviews/skills hold a 2026-12-13 report. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas |
|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-063-t01"></a>B-063-T01 — Bump the lockfile and the Pages workflow actions; write the first token and skills reviews | — | 0 h | 0.75 h | Implemented; verification pending | maintenance |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.75 h | 0 of 1 completed | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-063.md)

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

## Features and limitations

### <a id="f-062"></a>[✨ F-062](#top)

**Reconcile to 🦺 Harness 13.2.0**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-062-T01 — Copy the changed files from v13.2.0, carry the adapted diffs, move the stamp (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Harness v13.2.0 (2026-12-14) changes copied tools (backlog-index tar from a file, merged-worktree warning, record-number clashes, work-items refusals) and three adapted backlog pages; this repository is on 13.1.1 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update and the adapted pages to reconcile |
| **Check** | check-harness matches v13.2.0; CI's work-items check step has GH_TOKEN; checks and CI green |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-062-t01"></a>F-062-T01 — Copy the changed files from v13.2.0, carry the adapted diffs, move the stamp | — | 0 h | 0.5 h | Implemented; verification pending | maintenance | PR #325 Harness v13.2.0 reconcile |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-062.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-062-T01: PR #325 Harness v13.2.0 reconcile. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

</details>

---

### <a id="f-063"></a>[✨ F-063](#top)

**Reconcile Harness v14.0.0 (archive check in CI)**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-063-T01 — Copy the changed files from v14.0.0, carry the adapted diffs, add the archive check to CI, move the stamp (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Harness v14.0.0 (2026-12-14, with 13.2.1) is a major: check:tooling fails while a project carrying tools/archive-recap.mjs has no check:archive-recap CI step; the archive check refuses interleaved record blocks; copied tools changed and adapted pages gain the UI-library bullet and UI families. This repository is on 13.2.0 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update and the adapted pages to reconcile |
| **Check** | check-harness matches v14.0.0; CI runs check:archive-recap; checks and CI green |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-063-t01"></a>F-063-T01 — Copy the changed files from v14.0.0, carry the adapted diffs, add the archive check to CI, move the stamp | — | 0 h | 0.5 h | Implemented; verification pending | maintenance | PR #326 Harness v14.0.0 reconcile |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-063.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-063-T01: PR #326 Harness v14.0.0 reconcile. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### <a id="f-065"></a>[✨ F-065](#top)

**Reconcile Harness v14.1.0 (hand-built UI baseline)**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: F-065-T01 — Copy the changed files from v14.1.0, carry the adapted diffs, move the stamp (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Harness v14.1.0 (2026-12-14) is a minor: check:conventions can report hand-built UI the shared library's role map lists (conventions.uiRoles) and hold it to docs/ui-baseline.json, which every reconcile lowers; copied tools and procedure pages changed (procedure pages split by trigger, work:close outcome fix). This repository is on 14.0.0 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update and the adapted pages to reconcile |
| **Check** | check-harness --strict matches v14.1.0; checks and CI green |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-065-t01"></a>F-065-T01 — Copy the changed files from v14.1.0, carry the adapted diffs, move the stamp | — | 0 h | 0.5 h | Implemented; verification pending | maintenance | PR #328 Harness v14.1.0 reconcile |
| 🟢 Small | <a id="f-065-t02"></a>F-065-T02 — Point conventions.uiRoles at Bricks' role map and write the first docs/ui-baseline.json | — | 0 h | 0.5 h | Planned | maintenance | PR #328 Harness v14.1.0 reconcile |
| 🟢 Small | **Total** | — | 0 h (0 of 2 steps recorded) | 1 h | 0 of 2 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-065.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-065-T01: PR #328 Harness v14.1.0 reconcile · F-065-T02: PR #328 Harness v14.1.0 reconcile. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### <a id="f-040"></a>[✨ F-040](#top)

**Adjust the replay drone's position in 3D, height included**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟡 Medium | 3 h | — | — | 🤖 | — | — |

💻 **→** Next: F-040-T01 — Find and fix the height pin that resets about a metre later (Planned).

| | |
|---|---|
| **Issue** | Adjust the replay drone's position in 3D, height included. |
| **Reproduce** | Villetta demo: Adjust position at 0:28, correct height, then replay about a metre onward; also try editor 3D. |
| **Check** | Height follows the intended pin blend without an unexplained reset; adjustment works in the agreed 3D views. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas |
|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-040-t01"></a>F-040-T01 — Find and fix the height pin that resets about a metre later | 3 h | 0 h | 3 h | Planned | replay |
| 🟡 Medium | **Total** | 3 h | 0 h (0 of 1 steps recorded) | 3 h | 0 of 1 completed | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-040.md)

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-30 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-057"></a>[✨ F-057](#top)

**Gauntlet pack for the site-edit assistant (openbando-v1), Italian and English**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟡 Medium | 3 h agent + 0.25 h owner | — | — | 🤖 | — | ⏳ 🤔 |

💻 **→** Next: F-057-T01 — Pin gauntlet-protocol, validate in CI, record the skip and the grader route (Planned).

| | |
|---|---|
| **Issue** | The assistant offers six models (`AI_MODELS`, `src/app/services/ai.service.ts:21`; the review counted four) and any OpenAI-compatible server, and no case says which of them turns a request into the right commands (`{reply, commands}`, at most 8 of about 40 operations). The pilot types requests in Italian too, so every case set includes Italian phrasings. Owner decision 2026-11-26 in chat: "ok to all" (accepts proposal 1 of the shared-asset review, coordinator:F-016-T07); same message: "nerv and all modules will need to work with Italian". |
| **Reproduce** | `ls evals/gauntlet` finds nothing; no pin of `@voidbrain/gauntlet-protocol`; `src/app/core/ai-prompt.ts` has English examples only. |
| **Check** | `evals/gauntlet/openbando-v1.json`, model layer, regression and holdout splits, Italian and English requests over invented sites, graded on the normalised commands with `reply` ignored and positions within a tolerance (json-match, gauntlet-protocol:F-032, or a project runner that applies `normalizeCommands` then compares); `gauntlet validate` in CI from a pinned devDependency; the block-from-description skip recorded (the pilot reviews every block and `sanitizeBlock` bounds it); an owner-approved first run of the base models through Ollama sets the recommended entry in `AI_MODELS`, the page saying the quantisation differs from WebLLM's 4-bit MLC builds. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-057-t01"></a>F-057-T01 — Pin gauntlet-protocol, validate in CI, record the skip and the grader route | 1 h | 0 h | 1 h | Planned | — | [F-057-T02](#f-057-t02) | maintenance | 🤖 | — |
| 🟡 Medium | <a id="f-057-t02"></a>F-057-T02 — Command and clarification cases, Italian and English | 1.5 h | 0 h | 1.5 h | Planned | [F-057-T01](#f-057-t01) | [F-057-T03](#f-057-t03) | maintenance | ⏳ 🤖 | — |
| 🟢 Small | <a id="f-057-t03"></a>F-057-T03 — Owner approves the first model run | 0 h | 0 h | 0 h agent + 0.25 h owner | Planned | [F-057-T02](#f-057-t02) | [F-057-T04](#f-057-t04) | maintenance | ⏳ 🤔 | PR #324 2026-12-13 gap review proposals 7, 16 |
| 🟢 Small | <a id="f-057-t04"></a>F-057-T04 — First run and the recommended entry in AI&#95;MODELS | 0.5 h | 0 h | 0.5 h | Planned | [F-057-T03](#f-057-t03) | — | maintenance | ⏳ 🤖 | — |
| 🟡 Medium | **Total** | 3 h | 0 h (0 of 4 steps recorded) | 3 h agent + 0.25 h owner | 0 of 4 completed | | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-057.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-057-T03: PR #324 2026-12-13 gap review proposals 7, 16. — |
| Components | — |
| Decisions | — |
| Opened | 2026-11-26 |
| Verification | Pending |
| Reviewed | 2026-11-27 |

</details>

---

### <a id="f-058"></a>[✨ F-058](#top)

**Reconcile to the current 🦺 Harness release, with built backlog views**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟣 Very large | 8.5 h | `project-harness:F-139-T04`, `project-harness:F-140-T01` | — | 🤖 | — | — |

💻 **→** Next: F-058-T01 — Reconcile to Harness 12.7.0 (Implemented; verification pending).

| | |
|---|---|
| **Issue** | 🦺 Harness F-140 (NERV owner 2026-12-10, "yes"): every project stops committing docs/BACKLOG.md and builds it on the backlog-views branch, so parallel PRs no longer conflict on it; this project was on Harness 10.27.0. F-058-T01 reconciles to the published 12.7.0 now (#312), so the weekly maintenance review, the audit and CI pass again; built views and the UI baseline follow in F-058-T02, records as JSON in F-058-T03, the axe pass per route in F-058-T04. |
| **Reproduce** | `npm run check:freshness` reports the harness release behind. |
| **Check** | `F-058-T01`: reconciled to v12.7.0, timed, maintenance review and audit recorded; check:fast and the tests pass. `F-058-T02`: reconciled to the release that ships project-harness:F-140-T01 and F-139-T04; docs/BACKLOG.md no longer tracked, ignored and published on backlog-views; docs/ui-baseline.json checked in CI. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | PRs |
|---|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-058-t01"></a>F-058-T01 — Reconcile to Harness 12.7.0 | 2 h | 0 h | 2 h | Implemented; verification pending | — | [F-058-T02](#f-058-t02), [F-058-T03](#f-058-t03), [F-058-T04](#f-058-t04) | — |
| 🟡 Medium | <a id="f-058-t03"></a>F-058-T03 — Records as JSON and prose, with feature plans and the queue order | 3 h | 0 h | 3 h | Implemented; verification pending | [F-058-T01](#f-058-t01) | — | PR #320 featurePlans on, records migrated to JSON and prose, order: queue with backlog-queue adopted |
| 🟡 Medium | <a id="f-058-t02"></a>F-058-T02 — Built backlog views and the UI baseline | 1.5 h | 0 h | 1.5 h | Planned | [F-058-T01](#f-058-t01), `project-harness:F-139-T04`, `project-harness:F-140-T01` | — | PR #320 reconciled to 13.1.1: records as JSON, built views, required checks; UI baseline waits on project-harness:F-139-T04 |
| 🟡 Medium | <a id="f-058-t04"></a>F-058-T04 — The axe pass per route in the browser suite | 2 h | 0 h | 2 h | Planned | [F-058-T01](#f-058-t01) | — | — |
| 🟣 Very large | **Total** | 8.5 h | 0 h (0 of 4 steps recorded) | 8.5 h | 0 of 4 completed | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-058.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-058-T02: PR #320 reconciled to 13.1.1: records as JSON, built views, required checks; UI baseline waits on project-harness:F-139-T04 · F-058-T03: PR #320 featurePlans on, records migrated to JSON and prose, order: queue with backlog-queue adopted. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-10 |
| Verification | Pending |
| Reviewed | 2026-12-10 |

</details>

---

### <a id="f-001"></a>[✨ F-001](#top)

**Cut/Wing for diagonal basement outlines**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.25 h agent + 0.5 h owner | — | — | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](owner-checks.md#f-001-cut-and-wing-on-diagonal-basements) F-001-T01 — Owner checks Cut and Wing on a diagonal basement, then save and import (Planned).

| | |
|---|---|
| **Issue** | Cut and Wing on diagonal basement outlines. |
| **Reproduce** | Editor: a building with a diagonal basement, Indoors −1, Cut and Wing; save, export, import. [Owner checks](owner-checks.md#f-001-cut-and-wing-on-diagonal-basements). |
| **Check** | The edits work and the outline survives saving and importing. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="f-001-t01"></a>F-001-T01 — Owner checks Cut and Wing on a diagonal basement, then save and import | — | 0 h | 0 h agent + 0.5 h owner | Planned | — | [F-001-T02](#f-001-t02) | editor | [🧑‍🔧](owner-checks.md#f-001-cut-and-wing-on-diagonal-basements) |
| 🟢 Small | <a id="f-001-t02"></a>F-001-T02 — Record the F-001 result and close or reopen | 0.25 h | 0 h | 0.25 h | Planned | [F-001-T01](#f-001-t01) | — | editor | ⏳ 🤖 |
| 🟢 Small | **Total** | 0.25 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.25 h agent + 0.5 h owner | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-001.md)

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

### <a id="f-009"></a>[✨ F-009](#top)

**Racing on real devices**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.5 h agent + 3 h owner | — | — | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](owner-checks.md#f-009-racing-on-two-real-devices) F-009-T01 — Owner runs the two-device racing field checklist (Planned).

| | |
|---|---|
| **Issue** | Racing on real devices has never been checked in the field. |
| **Reproduce** | Two devices with real telemetry, following docs/racing/README.md (field checklist). [Owner checks](owner-checks.md#f-009-racing-on-two-real-devices). |
| **Check** | Timing, GPS loss, relay disconnect and rejoin, crowded paths in every camera behave as the checklist says. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="f-009-t01"></a>F-009-T01 — Owner runs the two-device racing field checklist | — | 0 h | 0 h agent + 3 h owner | Planned | — | [F-009-T02](#f-009-t02) | flying | [🧑‍🔧](owner-checks.md#f-009-racing-on-two-real-devices) |
| 🟢 Small | <a id="f-009-t02"></a>F-009-T02 — Record the field results and open fixes for failures | 0.5 h | 0 h | 0.5 h | Planned | [F-009-T01](#f-009-t01) | — | flying | ⏳ 🤖 |
| 🟢 Small | **Total** | 0.5 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.5 h agent + 3 h owner | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-009.md)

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

### <a id="f-033"></a>[✨ F-033](#top)

**Full impact map: chains, content, couplings, outside the repository, as a readable page**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 1 h agent + 0.5 h owner | — | — | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](agents/impact-map.md) F-033-T01 — Owner reads the impact map page and says what is missing or wrong (Planned).

| | |
|---|---|
| **Issue** | The impact map is meant to list everything that follows a change. |
| **Reproduce** | docs/agents/impact-map.md. |
| **Check** | Say what is missing or wrong. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="f-033-t01"></a>F-033-T01 — Owner reads the impact map page and says what is missing or wrong | — | 0 h | 0 h agent + 0.5 h owner | Planned | — | [F-033-T02](#f-033-t02) | maintenance | [🧑‍🔧](agents/impact-map.md) |
| 🟢 Small | <a id="f-033-t02"></a>F-033-T02 — Apply the owner's impact map corrections | 1 h | 0 h | 1 h | Planned | [F-033-T01](#f-033-t01) | — | maintenance | ⏳ 🤖 |
| 🟢 Small | **Total** | 1 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 1 h agent + 0.5 h owner | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-033.md)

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

### <a id="f-059"></a>[✨ F-059](#top)

**Replace app-panel with 🧱 Bricks' bx-floating-panel**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 2 h | `bricks:F-056-T01` | [F-060-T03](#f-060-t03) | ⏳ | — | — |

💻 **→** Next: F-059-T01 — Adopt bx-floating-panel for every floating panel and remove app-panel's own drag and collapse code (Planned).

| | |
|---|---|
| **Issue** | Owner 2026-12-13 ~22:30 (via the coordinator): 'a floating panel you can drag and minimize by clicking its title bar, keeping its position. OpenBando already has something similar that isn't from Bricks'. OpenBando's floating windows are its own app-panel (src/app/ui/panel/panel.ts); Bricks first (F-058-T02: Bricks adopted where it is missing) asks for the shared part once Bricks has it. |
| **Reproduce** | src/app/ui/panel/panel.ts builds the drag, collapse and position memory by hand; no @voidbrain/bricks part is used |
| **Check** | Every floating panel is a bricks:F-056-T01 bx-floating-panel (in the Bricks release that publishes it): drag, minimise, remembered position and stacking unchanged for the user, the transparent and tips buttons in its header actions; app-panel's own drag, collapse and position code removed with its tests moved to the new wiring; e2e and axe pass; ui-baseline counts do not rise |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks |
|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-059-t01"></a>F-059-T01 — Adopt bx-floating-panel for every floating panel and remove app-panel's own drag and collapse code | — | 0 h | 2 h | Planned | `bricks:F-056-T01` | [F-060-T03](#f-060-t03) |
| 🟡 Medium | **Total** | — | 0 h (0 of 1 steps recorded) | 2 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-059.md)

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

### <a id="f-055"></a>[✨ F-055](#top)

**Turn on the dormant procedure settings: reviews, coverage enforcement, work usage, behaviour runner**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: F-055-T03 — First token and skills reviews (Planned).

| | |
|---|---|
| **Issue** | The 2026-11-26 dormant-checks sweep (coordinator `docs/audits/2026-11-26-dormant-checks.md`, rows S1, S2, S3, S5) found no periodic reviews (`reviews` unset), coverage regressions that only warn (`coverage.enforce: false`), work-usage measurement off and no `behaviour.runner`. |
| **Reproduce** | `.harness.json` on `main` `87e96f2`: no `reviews`, `coverage.enforce: false`, no `workUsage`, no `behaviour`. |
| **Check** | `.harness.json` sets `reviews` (token, architecture, skills at 30 days), `coverage.enforce: true`, `workUsage.enabled: true` and `behaviour.runner`; the first architecture review with its outside-landscape comparison is in `docs/reviews/architecture/2026-11-26.md`; CI passes with enforcement on (or a real coverage drop is fixed or recorded). First token and skills reviews: F-055-T03. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas |
|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-055-t03"></a>F-055-T03 — First token and skills reviews | 1 h | 0 h | 1 h | Planned | maintenance |
| 🟢 Small | **Total** | 1.75 h | 0 h (0 of 3 steps recorded) | 1 h | 2 of 3 completed | |

<details><summary>Done steps (2)</summary>

| Effort | Step | Estimate | Actual | Status |
|---|---|---|---|---|
| — | <a id="f-055-t01"></a>F-055-T01 — Reviews, coverage enforcement, work usage and behaviour runner settings | 0.25 h | 0 h | Completed |
| — | <a id="f-055-t02"></a>F-055-T02 — First architecture review with outside-landscape comparison | 0.5 h | 0 h | Completed |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-055.md)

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

### <a id="f-066"></a>[✨ F-066](#top)

**Reconcile Harness 14.1.0 -> 14.2.0**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | 🤖 | — | — |

💻 **→** Next: F-066-T01 — Copy the changed files from v14.2.0 and move the stamp (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Harness v14.2.0 (2026-12-14) is a minor: the copied docs/agents/skills.md gains "Adopted external skills" (modern-web-guidance pinned to 1.0.4, telemetry off) and tools/behaviour.mjs a grader fix. This repository is on 14.1.0 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update |
| **Check** | check-harness --strict matches v14.2.0; checks and CI green |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-066-t01"></a>F-066-T01 — Copy the changed files from v14.2.0 and move the stamp | — | 0 h | 0 h | Implemented; verification pending | maintenance | PR #330 Harness v14.2.0 reconcile |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-066.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-066-T01: PR #330 Harness v14.2.0 reconcile. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### <a id="f-067"></a>[✨ F-067](#top)

**Reconcile Harness 14.2.0 -> 14.2.1**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: F-067-T01 — Copy the changed files from v14.2.1 and move the stamp (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Harness v14.2.1 (2026-12-14) is a patch: the copied tools/work-items.mjs makes work:pr refuse a record ID of a JSON record unless --all-steps (B-175; a wrong call named 56 steps in one PR), tools/verification.mjs gains a JSDoc block, docs/agents/pull-requests.md names the step form. This repository is on 14.2.0 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update |
| **Check** | check-harness --strict matches v14.2.1; checks and CI green |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-067-t01"></a>F-067-T01 — Copy the changed files from v14.2.1 and move the stamp | — | 0 h | 0.25 h | Implemented; verification pending | maintenance | PR #332 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.25 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-067.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-067-T01: PR #332 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### <a id="f-021"></a>[✨ F-021](#top)

**Move the take-off pad in the editor**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h | — | — | 🤖 | — | — |

💻 **→** Next: F-021-T01 — Three take-off pad drag fixes: live 3D preview, drag the pad itself, pad on a raised building (Planned).

| | |
|---|---|
| **Issue** | Move the take-off pad in the editor. |
| **Reproduce** | Select and drag the take-off pad slab in editor 3D, including onto the raised greenhouse. |
| **Check** | The slab itself drags with live preview, remains visible on drop, and moves in one undo step. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas |
|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-021-t01"></a>F-021-T01 — Three take-off pad drag fixes: live 3D preview, drag the pad itself, pad on a raised building | 4 h | 0 h | 4 h | Planned | editor |
| 🟡 Medium | **Total** | 4 h | 0 h (0 of 1 steps recorded) | 4 h | 0 of 1 completed | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-021.md)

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

### <a id="f-024"></a>[✨ F-024](#top)

**Take-off pad indoors, on an upper floor or on a flat roof**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟡 Medium | 1.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-024-T01 — A pad moved onto the roof shows the roof again (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Take-off pad indoors, on an upper floor or on a flat roof. |
| **Reproduce** | Hide a building roof while indoors; move the take-off pad onto its flat roof. |
| **Check** | The roof becomes visible again and the pad stands visibly at the correct height; older ground pads still work. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-024-t01"></a>F-024-T01 — A pad moved onto the roof shows the roof again | 1.5 h | 0 h | 1.5 h | Implemented; verification pending | editor | PR #331 started by a NERV API job; e2e case and record finished after review |
| 🟡 Medium | **Total** | 1.5 h | 0 h (0 of 1 steps recorded) | 1.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-024.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-024-T01: PR #331 started by a NERV API job; e2e case and record finished after review. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-29 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-039"></a>[✨ F-039](#top)

**Coverage of the browser tests in the coverage table**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h | — | — | 🤖 | — | — |

💻 **→** Next: F-039-T01 — Browser and combined coverage in the coverage table (Planned).

| | |
|---|---|
| **Issue** | Coverage of the browser tests in the coverage table. |
| **Reproduce** | Run unit and Chromium browser coverage, then generate the coverage table; repeat without browser coverage configured. |
| **Check** | Configured projects show unit/browser/combined coverage; unconfigured projects retain current output and warning-only behaviour. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas |
|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-039-t01"></a>F-039-T01 — Browser and combined coverage in the coverage table | 4 h | 0 h | 4 h | Planned | maintenance |
| 🟡 Medium | **Total** | 4 h | 0 h (0 of 1 steps recorded) | 4 h | 0 of 1 completed | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-039.md)

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-30 |
| Verification | Pending |
| Reviewed | 2026-11-26 |

</details>

---

### <a id="f-042"></a>[✨ F-042](#top)

**Right-click in the editor's 3D view: the same context menu as on the plan**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 3 h | — | — | 🤖 | — | — |

💻 **→** Next: F-042-T01 — Right-click in the editor 3D view opens the plan's context menu (Planned).

| | |
|---|---|
| **Issue** | Right-click in the editor's 3D view: the same context menu as on the plan. |
| **Reproduce** | Editor 3D view: right-click a building, another element and empty ground. |
| **Check** | The same contextual actions as the plan open for the picked element or ground point. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas |
|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-042-t01"></a>F-042-T01 — Right-click in the editor 3D view opens the plan's context menu | 3 h | 0 h | 3 h | Planned | editor |
| 🟡 Medium | **Total** | 3 h | 0 h (0 of 1 steps recorded) | 3 h | 0 of 1 completed | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-042.md)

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

### <a id="f-056"></a>[✨ F-056](#top)

**Threat map with the NERV checker**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 2.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-056-T01 — Threat-map checker with the closed-gap rule (Planned).

| | |
|---|---|
| **Issue** | openbando: `tools/ai-proxy.php` adds a paid key server-side, so a visitor's input reaches a model through a key the visitor never sees. NERV keeps a threat map (OWASP LLM top 10 rows, each citing a test or a gap record) and a checker (`tools/check-threat-map.mjs`, `docs/security/agentic-threats.md`); no other repository has either. NERV's map still cites closed records as gaps (report N6), so the checker here also fails on a gap that cites a closed record. Evidence: [NERV practices transfer report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md), inventory 10; class B item B1; N6. Owner decision 2026-11-26 in chat: "NERV practices inventory accept all" (all 22 proposals of the [report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md); this record is proposal 18). |
| **Reproduce** | Search openbando for a threat map or a security page naming prompt injection, tool or key misuse: none. |
| **Check** | A short threat map lists each applicable LLM top 10 risk with the test or the gap record that covers it, and a checker in CI fails on a row without either and on a gap that cites a closed record (F-056-T01, F-056-T02). The map covers the proxy first: input limits, key exposure, cost abuse and output handling. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas |
|---|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-056-t01"></a>F-056-T01 — Threat-map checker with the closed-gap rule | 1 h | 0 h | 1 h | Planned | — | [F-056-T02](#f-056-t02) | maintenance |
| 🟡 Medium | <a id="f-056-t02"></a>F-056-T02 — Write the threat map | 1.5 h | 0 h | 1.5 h | Planned | [F-056-T01](#f-056-t01) | — | maintenance |
| 🟡 Medium | **Total** | 2.5 h | 0 h (0 of 2 steps recorded) | 2.5 h | 0 of 2 completed | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-056.md)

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

### <a id="f-064"></a>[✨ F-064](#top)

**Export a site model for simulators: mesh plus scale and origin**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 2 h | — | — | 🤖 | — | — |

💻 **→** Next: F-064-T01 — Export a site's 3D model as a mesh with scale, origin and axes in a sidecar JSON (Planned).

| | |
|---|---|
| **Issue** | Owner 2026-12-14, on 🚦 Coordinator:F-027-T03 (👺 J. F. Sebastian Army): "ok sebastian, with openbando sites". The Army's real places come from OpenBando's 3D site models (the generated bando model, or a point cloud built from flight video, F-053), imported as simulator worlds (a MuJoCo mesh, a Gazebo model) instead of heightmaps from photos or elevation data. OpenBando has no export of a site model today: the model lives only in the browser scene. |
| **Reproduce** | Open a bando in the editor: no action writes its 3D model to a file; grep src for GLTFExporter, STLExporter or OBJExporter finds none (2026-12-14). |
| **Check** | One action exports a site's 3D model as a mesh file a simulator imports (glTF binary .glb, with STL or OBJ for MuJoCo's mesh loader), plus a small JSON beside it giving units (metres), scale, the origin (the site's take-off pad or its geographic anchor, latitude, longitude, height) and the axis convention (Z up for MuJoCo and Gazebo); a test exports an invented site and reads back the vertex extent in metres and the origin; nothing private (real coordinates of an owner site) is committed. Cites 🚦 Coordinator:F-027-T03. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-064-t01"></a>F-064-T01 — Export a site's 3D model as a mesh with scale, origin and axes in a sidecar JSON | — | 0 h | 2 h | Planned | editor | PR #327 record |
| 🟡 Medium | **Total** | — | 0 h (0 of 1 steps recorded) | 2 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-064.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-064-T01: PR #327 record. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### <a id="f-041"></a>[✨ F-041](#top)

**Align a replay to the model automatically, with a confidence level**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🔴 Large | 8 h | — | — | 🤖 | — | — |

💻 **→** Next: F-041-T01 — Collision detector for a replay: moments inside a solid, one click to fix (Planned).

| | |
|---|---|
| **Issue** | Align a replay to the model automatically, with a confidence level. |
| **Reproduce** | Demo flight: inspect solid-crossing stretches; measure local vision candidates at 0:27.6, 1:13.1 and 1:35.9. |
| **Check** | Detector lists and seeks to suspect stretches; learned-feature experiment meets the recorded ~3 m criterion before any alignment button ships. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas |
|---|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-041-t01"></a>F-041-T01 — Collision detector for a replay: moments inside a solid, one click to fix | 4 h | 0 h | 4 h | Planned | — | [F-041-T02](#f-041-t02) | replay |
| 🟡 Medium | <a id="f-041-t02"></a>F-041-T02 — Measure learned image features in place of edges on the three moments | 4 h | 0 h | 4 h | Planned | [F-041-T01](#f-041-t01) | — | replay |
| 🔴 Large | **Total** | 8 h | 0 h (0 of 2 steps recorded) | 8 h | 0 of 2 completed | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-041.md)

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-30 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-043"></a>[✨ F-043](#top)

**Line tools also draw by click A, live preview, click B (keeping the drag)**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🔴 Large | 6 h | — | — | 🤖 | — | — |

💻 **→** Next: F-043-T01 — Line tools draw by click A, live preview, click B, keeping the drag (Planned).

| | |
|---|---|
| **Issue** | Line tools also draw by click A, live preview, click B (keeping the drag). |
| **Reproduce** | Editor: Fence, Wall, Road, Water line, Tunnel and Bridge; click A, move, click B; also drag. |
| **Check** | Both gestures draw once with live preview; Esc/right-click cancels the pending segment. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas |
|---|---|---|---|---|---|---|
| 🔴 Large | <a id="f-043-t01"></a>F-043-T01 — Line tools draw by click A, live preview, click B, keeping the drag | 6 h | 0 h | 6 h | Planned | editor |
| 🔴 Large | **Total** | 6 h | 0 h (0 of 1 steps recorded) | 6 h | 0 of 1 completed | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-043.md)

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

### <a id="f-060"></a>[✨ F-060](#top)

**OpenBando moves to 🧱 Bricks, part by part**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟣 Very large | 11.5 h agent + 0.5 h owner | [F-059-T01](#f-059-t01) | — | 🤖 | ⏳ 🧑‍🔧 | — |

💻 **→** Next: F-060-T01 — Map OpenBando's hand-built parts and tokens to Bricks (Planned).

| | |
|---|---|
| **Issue** | Owner, relayed by the coordinator after its 2026-12-13 gap review (proposal 8): "retire skip". The 2026-11-26 skip (F-054: own design system, Bricks only on demand) ends; OpenBando moves to @voidbrain/bricks over time, first the floating panel (F-059, which takes bricks:F-056-T01, renumbered from F-055-T01). Today src/app builds 241 buttons, 129 inputs, 16 selects, its tabs, toasts and panels by hand (read 2026-12-13); the racing look, the mascot and the design-system tokens stay OpenBando's. |
| **Reproduce** | grep -r '<button\\\|<input\\\|<select' src/app: hand-built controls; no @voidbrain/bricks import in src/app |
| **Check** | F-060-T01 maps each hand-built part and token to its Bricks part, or names the Bricks request; T02 puts the OpenBando look on Bricks tokens; F-059-T01 (floating panel), then T03-T05 move buttons, form controls, tabs and toasts with e2e and axe passing and the hand-built counts going down; T06 the owner sees the app unchanged |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="f-060-t01"></a>F-060-T01 — Map OpenBando's hand-built parts and tokens to Bricks | — | 0 h | 1 h | Planned | — | [F-060-T02](#f-060-t02) | maintenance | 🤖 |
| 🟡 Medium | <a id="f-060-t02"></a>F-060-T02 — OpenBando's look on Bricks tokens | — | 0 h | 3 h | Planned | [F-060-T01](#f-060-t01) | [F-060-T03](#f-060-t03) | maintenance | ⏳ 🤖 |
| 🟡 Medium | <a id="f-060-t03"></a>F-060-T03 — Buttons and icon buttons move to Bricks | — | 0 h | 3 h | Planned | [F-060-T02](#f-060-t02), [F-059-T01](#f-059-t01) | [F-060-T04](#f-060-t04) | maintenance | ⏳ 🤖 |
| 🟡 Medium | <a id="f-060-t04"></a>F-060-T04 — Inputs, selects, toggles and checkboxes move to Bricks | — | 0 h | 3 h | Planned | [F-060-T03](#f-060-t03) | [F-060-T05](#f-060-t05) | maintenance | ⏳ 🤖 |
| 🟡 Medium | <a id="f-060-t05"></a>F-060-T05 — Tabs and toasts move to Bricks | — | 0 h | 1.5 h | Planned | [F-060-T04](#f-060-t04) | [F-060-T06](#f-060-t06) | maintenance | ⏳ 🤖 |
| 🟢 Small | <a id="f-060-t06"></a>F-060-T06 — Owner: the app looks and works as before | — | 0 h | 0 h agent + 0.5 h owner | Planned | [F-060-T05](#f-060-t05) | — | maintenance | ⏳ 🧑‍🔧 |
| 🟣 Very large | **Total** | — | 0 h (0 of 6 steps recorded) | 11.5 h agent + 0.5 h owner | 0 of 6 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-060.md)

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

### <a id="f-031"></a>[✨ F-031](#top)

**Clips and films say when their sources changed since recording**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.25 h agent + 1 h owner | — | — | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](owner-checks.md#f-031-re-record-guide-clips-and-welcome-films) F-031-T01 — Owner re-records the guide clips and Welcome films and watches them (Planned).

| | |
|---|---|
| **Issue** | The guide clips and Welcome films are older than the code they show. |
| **Reproduce** | A machine with the GPU and ffmpeg: npm run clips, npm run films. [Owner checks](owner-checks.md#f-031-re-record-guide-clips-and-welcome-films). |
| **Check** | Watch the new recordings; check:media then reports them current. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="f-031-t01"></a>F-031-T01 — Owner re-records the guide clips and Welcome films and watches them | — | 0 h | 0 h agent + 1 h owner | Planned | — | [F-031-T02](#f-031-t02) | replay | [🧑‍🔧](owner-checks.md#f-031-re-record-guide-clips-and-welcome-films) |
| 🟢 Small | <a id="f-031-t02"></a>F-031-T02 — Commit the recordings and close F-031 | 0.25 h | 0 h | 0.25 h | Planned | [F-031-T01](#f-031-t01) | — | replay | ⏳ 🤖 |
| 🟢 Small | **Total** | 0.25 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.25 h agent + 1 h owner | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-031.md)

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

### <a id="f-061"></a>[✨ F-061](#top)

**Rotation date for the AI key and the proxy token**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.25 h agent + 0.5 h owner | — | — | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](work/records/F-061.md) F-061-T01 — Owner reads the creation dates and rotates the AI key and the proxy token (Planned).

| | |
|---|---|
| **Issue** | The AI proxy (tools/ai-proxy.php) holds the upstream AI key (OPENBANDO_AI_KEY) and the app's proxy token (OPENBANDO_AI_TOKEN) in the proxy host's environment; no file records when either was created or last rotated, and nothing reminds anyone to rotate them (coordinator CREDENTIALS: last rotation unknown; 2026-12-13 gap review proposal 16, repeats O4, accepted by the owner in chat, "accept all") |
| **Reproduce** | git grep -n -i rotat -- docs README.md tools finds no rotation date for either value; tools/ai-proxy.php was added 2026-10-20 (c3ab1fb) and reads both from the environment since 2026-10-24 (e2ad901) |
| **Check** | The last rotation date of the AI key and of the proxy token is recorded in this record, and the next rotation is an owner step with notBefore 90 days after it, so check:freshness names it when it is due |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-061-t01"></a>F-061-T01 — Owner reads the creation dates and rotates the AI key and the proxy token | — | 0 h | 0 h agent + 0.25 h owner | Planned | — | [F-061-T02](#f-061-t02) | maintenance | [🧑‍🔧](work/records/F-061.md) | PR #324 2026-12-13 gap review proposals 7, 16 |
| 🟢 Small | <a id="f-061-t02"></a>F-061-T02 — Record the rotation dates and move the next reminder | — | 0 h | 0.25 h | Planned | [F-061-T01](#f-061-t01) | [F-061-T03](#f-061-t03) | maintenance | ⏳ 🤖 | PR #324 2026-12-13 gap review proposals 7, 16 |
| 🟢 Small | <a id="f-061-t03"></a>F-061-T03 — Owner rotates the AI key and the proxy token again (90-day reminder) | — | 0 h | 0 h agent + 0.25 h owner | Planned | [F-061-T02](#f-061-t02), not before 2027-03-13 | — | maintenance | ⏳ 🧑‍🔧 | PR #324 2026-12-13 gap review proposals 7, 16 |
| 🟢 Small | **Total** | — | 0 h (0 of 3 steps recorded) | 0.25 h agent + 0.5 h owner | 0 of 3 completed | | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-061.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-061-T01: PR #324 2026-12-13 gap review proposals 7, 16 · F-061-T02: PR #324 2026-12-13 gap review proposals 7, 16 · F-061-T03: PR #324 2026-12-13 gap review proposals 7, 16. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

</details>

---

### <a id="f-025"></a>[✨ F-025](#top)

**Rework the Fly checklist**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h agent + 0.5 h owner | — | — | ⏳ | — | 🤔 |

🧑 **→** Next: [🤔](owner-checks.md#f-025-fly-checklist-rework-decision) F-025-T01 — Owner says what the Fly checklist should do differently (Planned).

| | |
|---|---|
| **Issue** | The Fly checklist needs a rework. |
| **Reproduce** | Live site: Fly panel, the checklist. [Owner checks](owner-checks.md#f-025-fly-checklist-rework-decision). |
| **Check** | Say what it should do differently: steps, order, checks, when it opens. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="f-025-t01"></a>F-025-T01 — Owner says what the Fly checklist should do differently | — | 0 h | 0 h agent + 0.5 h owner | Planned | — | [F-025-T02](#f-025-t02) | flying | [🤔](owner-checks.md#f-025-fly-checklist-rework-decision) |
| 🟡 Medium | <a id="f-025-t02"></a>F-025-T02 — Rework the Fly checklist as decided | 4 h | 0 h | 4 h | Planned | [F-025-T01](#f-025-t01) | — | flying | ⏳ 🤖 |
| 🟡 Medium | **Total** | 4 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 4 h agent + 0.5 h owner | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-025.md)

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

### <a id="f-026"></a>[✨ F-026](#top)

**Rework the panels' "?" tips: what they cover, checked automatically**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h agent + 0.25 h owner | — | — | ⏳ | — | 🤔 |

🧑 **→** Next: [🤔](owner-checks.md#f-026--tips-decision) F-026-T01 — Owner chooses A, B or C for the panels' "?" tips (Planned).

| | |
|---|---|
| **Issue** | The panels' "?" tips explain 9 of 407 controls. |
| **Reproduce** | docs/agents/element-map.md, Tips per file; the "?" in any panel title. [Owner checks](owner-checks.md#f-026--tips-decision). |
| **Check** | Choose A (titles as tips, recommended), B (a tip for every control) or C (drop "?"). |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="f-026-t01"></a>F-026-T01 — Owner chooses A, B or C for the panels' "?" tips | — | 0 h | 0 h agent + 0.25 h owner | Planned | — | [F-026-T02](#f-026-t02) | flying | [🤔](owner-checks.md#f-026--tips-decision) |
| 🟡 Medium | <a id="f-026-t02"></a>F-026-T02 — Implement the chosen tips option with an automated check in CI | 4 h | 0 h | 4 h | Planned | [F-026-T01](#f-026-t01) | — | flying | ⏳ 🤖 |
| 🟡 Medium | **Total** | 4 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 4 h agent + 0.25 h owner | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-026.md)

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

### <a id="f-053"></a>[✨ F-053](#top)

**Rebuild a bando as a point cloud from a flight's video, placed by its blackbox and GPS**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🔴 Large | 7.5 h agent + 1 h owner | — | — | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](../tools/prototypes/video-cloud/README.md#survey-flight-the-owners-step) F-053-T02 — Owner flies one survey pass with video, blackbox and GPS (Planned).

| | |
|---|---|
| **Issue** | Measured bandos are modelled by hand from photos and top views; a flight's video already holds the geometry, and its blackbox and GPS hold the camera's attitude, scale and place. |
| **Reproduce** | Take one flight with video, blackbox log and GPS (the demo flight); make a point cloud from the video in each approach of the trial and lay it over the bando in the editor. |
| **Check** | A trial note names, per approach, whether it runs on a Mac without CUDA, its time per minute of video, and whether walls and roof lines can be traced within about 0.5 m; the owner then decides whether to build it. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who |
|---|---|---|---|---|---|---|---|---|:---:|
| 🟢 Small | <a id="f-053-t02"></a>F-053-T02 — Owner flies one survey pass with video, blackbox and GPS | — | 0 h | 0 h agent + 1 h owner | Planned | — | [F-053-T03](#f-053-t03) | replay | [🧑‍🔧](../tools/prototypes/video-cloud/README.md#survey-flight-the-owners-step) |
| 🟡 Medium | <a id="f-053-t03"></a>F-053-T03 — Run COLMAP on the survey flight and score it | 1.5 h | 0 h | 1.5 h | Planned | [F-053-T02](#f-053-t02) | [F-053-T04](#f-053-t04) | replay | ⏳ 🤖 |
| 🔴 Large | <a id="f-053-t04"></a>F-053-T04 — Import tool and editor reference layer for a scored point cloud | 6 h | 0 h | 6 h | Planned | [F-053-T03](#f-053-t03) | — | replay | ⏳ 🤖 |
| 🔴 Large | **Total** | 7.5 h (2 of 4 steps) | 0 h (0 of 4 steps recorded) | 7.5 h agent + 1 h owner | 1 of 4 completed | | | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status |
|---|---|---|---|---|
| — | <a id="f-053-t01"></a>F-053-T01 — Owner chooses survey pass and import tool, in-app reconstruction, or stop | — | 0 h | Completed |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-053.md)

| Field | Value |
|---|---|
| PR / evidence | — |
| Components | — |
| Decisions | — |
| Opened | 2026-11-24 |
| Verification | Pending |
| Reviewed | 2026-11-24 |

</details>

---

## Other changes

Older entries: [reconciliation log](archive/reconciliation-2026.md).

2026-11-26: harness reconciled to v10.24.2 in [#302](https://github.com/voidbrain/openbando/pull/302) (same authorisation; coordinator-only pages moved to the solution stack, none to delete here), after v10.24.1 in [#301](https://github.com/voidbrain/openbando/pull/301) (the owner authorised it in chat, "ok to all", although the template backlog is not empty), after v10.21.3 to v10.21.4 in [#293](https://github.com/voidbrain/openbando/pull/293) (version bump only); ledger header moved to main `cbf2beb` (#292, merged on green CI, run 45722994630).

## Reconciliation history

2026-10-31: full review against main `3f7b844` (#275). CI [41245176140](https://github.com/voidbrain/openbando/actions/runs/41245176140) and all CodeQL checks passed; F-046 verified, closed and archived. Audit fixes and new browser assertions have their own pending CI. Every active record was reviewed without advancing human/device acceptance.

2026-10-31: reviewed main `23273a3` (#274). Run 41222711890 passed check, all four browser shards and race-browser; prior v2.2.2 acceptance is established. The requested v3.1.1 adoption extends F-046 with its own current PR checks; F-047 separately owns full product audit coverage. Earlier pending-CI notes below describe their original review baseline.

2026-10-31: reviewed through `84c93de` (#273), with #272/#273 runs/jobs read through the authenticated GitHub connector because `gh` is unavailable here. [#272 CI](https://github.com/voidbrain/openbando/actions/runs/41196898791) and [#273 CI](https://github.com/voidbrain/openbando/actions/runs/41198496665): check, all four browser shards and race-browser green. Existing F-044/F-045 closures remain; no human/device record was advanced. F-046 owns current v2.2.2 adoption and its pending CI.


2026-10-31: reviewed through `b8bcc08` (#272). [CI 41196898791](https://github.com/voidbrain/openbando/actions/runs/41196898791): check, all four browser shards and race-browser green; CodeQL green. Tooltip interactions/axe passed. Shard 4 had one showcase-panel test that passed on retry. F-044/F-045 closed and archived; outstanding human checks on other records were not advanced.

2026-10-31: reviewed through `5eb8b3d` (#271). Its [CI 41154114412](https://github.com/voidbrain/openbando/actions/runs/41154114412) is green; B-046 remains closed in the existing archive. Historical reconciliation notes below are preserved.

Current work ledger, reviewed 31 October 2026 against main `37e2545` (merged #270), with every CI job of #162–#270 read (`npm run ci:status`). #154–#158 had merged with failing browser shards; their causes were fixed by #159 (Reset UI, countdown pause) and #162/#168 (Auto-sync, B-025). Closed items and their PR history are in [the archive](archive/backlog-2026.md). The [follow-up audit](audits/2026-10-28.md) records current CI evidence and documentation gaps; the [original audit](audits/2026-10-27.md) preserves its historical findings; the [archived working plan](archive/working-plan/working-plan-2026-10-27.md) preserves earlier requirements, survey measurements and decisions. IDs are stable: do not reuse them.

## How to use this file


| Status | Requirements | Next statuses and conditions | Priority cue |
|---|---|---|---|
| **🔴 Open** | Reproducible bug or agreed capability; scope and next action recorded. | - **Investigate** if cause/scope is uncertain<br>- **Implemented** when code is complete<br>- **Blocked** if a named dependency prevents progress<br>- **Closed** if cancelled/superseded, with reason. | Coloured |
| **🟠 Investigate** | Report and unanswered question recorded; next diagnostic identified. | - **Open** when scope/cause is established<br>- **Implemented** when fixed<br>- **Blocked** if evidence/dependency is unavailable<br>- **Closed** if duplicate/not reproducible after documented investigation, with reason. | Coloured |
| **🟡 Implemented** | Code exists; required verification remains pending. | - **Verified** when all acceptance checks pass (automated ones: the merged PR's green CI run)<br>- Open or Investigate if a check fails<br>- **Blocked** if a required check cannot proceed. | Coloured |
| **🟢 Verified** | All acceptance checks passed; date, method and evidence recorded, including human/device checks when required. | - **Closed** when no action remains and resolution is recorded<br>- **Open** or **Investigate** if new evidence invalidates verification. Do not leave completed items here indefinitely. | Coloured |
| **🟣 Blocked** | Specific blocker, affected work/check and resume condition recorded. | - Return to **Open**, **Investigate** or **Implemented** when unblocked, according to remaining work<br>- **Verified** only after all checks pass<br>- **Closed** if cancelled/superseded, with reason. | Grey ◻️ |
| **🔵 Closed** | Resolution recorded and item archived; fixes normally pass through Verified, while cancellation/supersession records its reason. | - **Open** or **Investigate** if reopened by new evidence<br>Retain ID, original Opened date and historical closure record. | Grey ◻️ |


Follow [Backlog rules](BACKLOG-RULES.md) for updating records, reconciling PR/CI evidence, stale-state review, closure/archiving, human dependencies and table validation. The lifecycle table above is the quick reference. Preserve stable IDs and existing user edits.

Each item shows its ID and title, a summary table (status with its colour, priority, effort size), the human or next action (🧑 Procedure / Decision / Both, or 💻 No), and Issue / Reproduce / Check. Expand the closed details for PR history, dates and verification; next actions and estimate rationale are in each record's source (“Full notes & evidence”). Effort, work still estimated in days: 🟢 Small ≤1 day · 🟡 Medium 2–3 days · 🔴 Large ≥4 days. Status and verification evidence describe progress; effort is an estimate of work still required. A `---` line ends every item.
