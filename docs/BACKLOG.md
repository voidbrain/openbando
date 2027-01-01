# OpenBando backlog

Full review: 31 October 2026 against main `3f7b844` (#275); its CI 41245176140 and CodeQL passed. [Full audit](audits/2026-10-31-full-openbando.md) records current findings and limits.

Current work ledger, reviewed 23 December 2026 against main `39a8ad4` (closing sweep #369, PRs to #368 green; [full audit 2026-12-21](audits/2026-12-21-full.md), [security, delivery and backlog audit 2026-12-22](audits/2026-12-22-security-delivery-backlog.md)). [Rules](BACKLOG-RULES.md) · [Archive](archive/backlog-2026.md) · [Reading the records](#how-to-use-this-file).

## Bugs and reliability

### <a id="b-018"></a>[🐞 B-018](#top)

**Hidden-origin GPS projection distorts flight paths**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔺 P1 | 🟢 Small | 0.5 h agent + 1 h owner | — | — | ⏳ | ⏳ 🧑‍🔧 | — |

💻 **→** Next: B-018-T01 — Owner checks the corrected path against a real flight and a live GPS device (Planned).

| | |
|---|---|
| **Issue** | Bandos without their place drew GPS paths with a false sideways bend. |
| **Reproduce** | A hidden bando with your own recorded flight; then a live GPS device. [Owner checks](owner-checks.md#b-018-hidden-bando-flight-paths-and-live-gps). |
| **Check** | The path follows the real flight, and a live drone shows where it really is. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="b-018-t01"></a>B-018-T01 — Owner checks the corrected path against a real flight and a live GPS device | — | 0 h | 0 h agent + 1 h owner | Planned | not before 2027-03-15 | [B-018-T02](#b-018-t02) | replay | ⏳ 🧑‍🔧 | PR #416 the owner's answers of 2026-12-30 |
| 🟢 Small | <a id="b-018-t02"></a>B-018-T02 — Record the B-018 result and close or reopen | 0.5 h | 0 h | 0.5 h | Planned | [B-018-T01](#b-018-t01) | — | replay | ⏳ 🤖 | — |
| 🟢 Small | **Total** | 0.5 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.5 h agent + 1 h owner | 0 of 2 completed | | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-018.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-018-T01: PR #416 the owner's answers of 2026-12-30. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-27 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="b-065"></a>[🐞 B-065](#top)

**A hidden export keeps the bando's name, which can be the street address or the clicked coordinates**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔺 P1 | 🟢 Small | 0.75 h | — | — | 🤖 | — | — |

💻 **→** Next: B-065-T03 — Alt+click names the new bando "New bando" and asks no outside service (Planned).

| | |
|---|---|
| **Issue** | Export hidden (and any export of a hidden bando) keeps the bando's own name in the JSON and in the file name. The name often comes from the map: the search fills it with the first part of the geocoder's label (a street, a building), and Alt+click on the 3D scene names the bando with the reverse-geocoded address or, when that lookup fails, with the clicked latitude and longitude. The button promises a copy without its place: no map, no map names, no GPS landmarks |
| **Reproduce** | shareCopy (src/app/core/share.ts) on a spec whose name is a geocoder label, privacy hidden: the copy's name is unchanged (run 2026-12-22 on 573e68d); SiteService.exportShared builds the file name from spec.name; the names come from bando-editor.ts pick2 and SiteService.generateFromPoint |
| **Check** | No hidden export carries the bando's name or a pair of coordinates, in the file or the file name, also for bandos saved before the fix; each test fails before its fix. The owner's answer on Alt+click (B-065-T02) is recorded |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | Who | PRs |
|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="b-065-t03"></a>B-065-T03 — Alt+click names the new bando "New bando" and asks no outside service | — | 0 h | 0.75 h | Planned | editor | 🤖 | PR #416 the owner's answers of 2026-12-30 |
| 🟢 Small | **Total** | — | 0 h (0 of 3 steps recorded) | 0.75 h | 2 of 3 completed | | | |

<details><summary>Done steps (2)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-065-t01"></a>B-065-T01 — Drop the bando's name from every hidden export and its file name | — | 0 h | Completed | PR #350 recorded; PR #348 fix: shared copy and simulator log; PR #342 fix: 3D export; PR #369 closing sweep 2026-12-23 |
| — | <a id="b-065-t02"></a>B-065-T02 — Owner decides whether Alt+click may send the clicked coordinates to the geocoder | — | 0 h | Completed | PR #350 recorded; PR #416 the owner's answers of 2026-12-30 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-065.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-065-T01: PR #350 recorded; PR #348 fix: shared copy and simulator log; PR #342 fix: 3D export; PR #369 closing sweep 2026-12-23 · B-065-T02: PR #350 recorded; PR #416 the owner's answers of 2026-12-30 · B-065-T03: PR #416 the owner's answers of 2026-12-30. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-045"></a>[🐞 B-045](#top)

**After a timeline click the video can stay stuck on an old frame**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟠 Investigate | 🔶 P2 | 🟡 Medium | 3 h agent + 0.25 h owner | — | — | ⏳ | ⏳ 🧑‍🔧 | — |

💻 **→** Next: B-045-T01 — Reproduce the stuck video after a timeline click, find the cause and fix it (Planned).

| | |
|---|---|
| **Issue** | After a timeline click the video can stay stuck on an old frame. |
| **Reproduce** | Load a flight and video; click the timeline repeatedly while paused and playing in Safari and Chromium. [Owner checks](owner-checks.md#b-045-stuck-video-after-a-timeline-click). |
| **Check** | Each seek presents the matching video frame; Play resumes without returning to the first frame. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="b-045-t02"></a>B-045-T02 — Owner tries the stuck video on the machine where it happened | — | 0 h | 0 h agent + 0.25 h owner | Planned | not before 2027-03-31 | [B-045-T01](#b-045-t01) | replay | ⏳ 🧑‍🔧 | PR #416 the owner's answers of 2026-12-30 |
| 🟡 Medium | <a id="b-045-t01"></a>B-045-T01 — Reproduce the stuck video after a timeline click, find the cause and fix it | 3 h | 0 h | 3 h | Planned | [B-045-T02](#b-045-t02) | — | replay | ⏳ 🤖 | — |
| 🟡 Medium | **Total** | 3 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 3 h agent + 0.25 h owner | 0 of 2 completed | | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-045.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-045-T02: PR #416 the owner's answers of 2026-12-30. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-31 |
| Verification | Pending |
| Reviewed | 2026-11-27 |

</details>

---

### <a id="b-017"></a>[🐞 B-017](#top)

**Villetta replay misalignment with video**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.25 h agent + 0.25 h owner | — | [F-040-T03](#f-040-t03) | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](https://github.com/voidbrain/nerv/blob/main/docs/acceptance/owner-list-2026-12-30.md#sitting-browser) B-017-T01 — Owner: pin the demo flight at three moments and correct one height, 15 minutes (Planned).

| | |
|---|---|
| **Issue** | The Villetta replay is displaced from the video by GPS drift: 14 m at the greenhouse's west face, 8 m mid-greenhouse, 6 m at the store. |
| **Reproduce** | Live site, Villetta with the demo flight and its video: pause at 0:27.6, Path panel → Pin this moment, click the bottom of the west face; again at 1:13.1 (middle of the greenhouse) and 1:35.9 (leaving the store). [Owner checks](owner-checks.md#b-017-villetta-replay-pinned-to-the-video). |
| **Check** | At each pinned moment the drone is where the video shows it, the path between them follows the flight, the take-off stays on its pad; the pins come back after reloading the log, and × removes them. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="b-017-t01"></a>B-017-T01 — Owner: pin the demo flight at three moments and correct one height, 15 minutes | — | 0 h | 0 h agent + 0.25 h owner | Planned | — | [B-017-T02](#b-017-t02), [F-040-T03](#f-040-t03) | replay | [🧑‍🔧](https://github.com/voidbrain/nerv/blob/main/docs/acceptance/owner-list-2026-12-30.md#sitting-browser) | PR #370 recorded; PR #416 the owner's answers of 2026-12-30; PR #418 what is left for the owner |
| 🟢 Small | <a id="b-017-t02"></a>B-017-T02 — Record the B-017 result and close or reopen | 0.25 h | 0 h | 0.25 h | Planned | [B-017-T01](#b-017-t01) | — | replay | ⏳ 🤖 | — |
| 🟢 Small | **Total** | 0.25 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.25 h agent + 0.25 h owner | 0 of 2 completed | | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-017.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-017-T01: PR #370 recorded; PR #416 the owner's answers of 2026-12-30; PR #418 what is left for the owner. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-27 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="b-066"></a>[🐞 B-066](#top)

**A repository maintenance choice waits for the owner**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.25 h owner | — | — | — | — | 🤔 |

🧑 **→** Next: [🤔](work/records/B-066.md) B-066-T01 — Owner: one choice about maintenance, written in your own note, 5 minutes (Planned).

| | |
|---|---|
| **Issue** | One choice about how this repository is maintained belongs to the owner. The owner has the options, their costs and a recommendation outside the repository |
| **Reproduce** | Nothing to run: this is a decision, not a defect in the app |
| **Check** | The owner has chosen, and the choice and its date are recorded here in one line, without the reasons |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | Who | PRs |
|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="b-066-t01"></a>B-066-T01 — Owner: one choice about maintenance, written in your own note, 5 minutes | — | 0 h | 0 h agent + 0.25 h owner | Planned | maintenance | [🤔](work/records/B-066.md) | PR #350 recorded; PR #418 what is left for the owner |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.25 h owner | 0 of 1 completed | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-066.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-066-T01: PR #350 recorded; PR #418 what is left for the owner. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-061"></a>[🐞 B-061](#top)

**One point type and one vector type in the core**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: B-061-T02 — The ground-plane point has one type: Vec2 of site-spec.ts and Pt of footprint.ts (Planned).

| | |
|---|---|
| **Issue** | The 2026-12-10 audit (F-058-T01, #312) found the point type Pt declared in src/app/core/elements.ts, footprint.ts, measure.ts and scatter.ts, and Vec in math3d.ts and shapes.ts. They may differ on purpose; if they do not, one concept lives in several modules (audit procedure, code written twice). |
| **Reproduce** | git grep -nE 'export (interface\|type) (Pt\|Vec)\\\\b' -- src/app/core |
| **Check** | Each Pt and Vec is either one shared type registered in docs/entities.json or a distinct name for a distinct shape; check:conventions passes. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-061-t02"></a>B-061-T02 — The ground-plane point has one type: Vec2 of site-spec.ts and Pt of footprint.ts | — | 0 h | 0.5 h | Planned | editor | PR #414 recorded |
| 🟢 Small | **Total** | 1 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.5 h | 1 of 2 completed | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-061-t01"></a>B-061-T01 — Compare the Pt and Vec declarations and merge or rename them | 1 h | 0 h | Completed | PR #344 opened by NERV; PR #354 derived closing 2026-12-22 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-061.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-061-T01: PR #344 opened by NERV; PR #354 derived closing 2026-12-22 · B-061-T02: PR #414 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-10 |
| Verification | Pending |
| Reviewed | 2026-12-21 |

</details>

---

### <a id="b-062"></a>[🐞 B-062](#top)

**Adopt tools/work-usage.mjs once its CodeQL regex-injection alert is fixed in the template**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: B-062-T01 — Copy the work-usage tools and pages from the release that fixes project-harness:B-142 (Planned).

| | |
|---|---|
| **Issue** | workUsage is enabled but tools/work-usage.mjs (and usage-launch.mjs with the work-usage pages) are not copied: adding them in the 13.1.1 reconcile (PR #320) failed the CodeQL check with js/regex-injection at tools/work-usage.mjs:975, a known false positive tracked in project-harness:B-142. Dismissing a code-scanning alert is an owner decision. |
| **Reproduce** | Copy core/tools/work-usage.mjs from project-harness v13.1.1 into a PR: CodeQL reports 1 new high alert (js/regex-injection, line 975). |
| **Check** | tools/work-usage.mjs, usage-launch.mjs and the four work-usage pages copied from a template release that has project-harness:B-142 fixed, listed in .harness.json copied with the work:usage and work:launch scripts; CodeQL passes on the PR. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-062-t01"></a>B-062-T01 — Copy the work-usage tools and pages from the release that fixes project-harness:B-142 | — | 0 h | 0.25 h | Planned | maintenance | PR #320 opened at the 13.1.1 reconcile; PR #343 closing sweep 2026-12-21; PR #382 recorded; PR #417 read against newer work |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.25 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-062.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-062-T01: PR #320 opened at the 13.1.1 reconcile; PR #343 closing sweep 2026-12-21; PR #382 recorded; PR #417 read against newer work. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

</details>

---

### <a id="b-071"></a>[🐞 B-071](#top)

**The push guard is not installed in the owner's clone**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: B-071-T01 — The push guard is installed in this clone (Planned).

| | |
|---|---|
| **Issue** | OpenBando's clone on the owner's Mac has no pre-push hook, so git there does not refuse a push to main, a forced push or an archive rewrite; 11 of the 13 project clones have it (2026-12-22). The tool, tools/guard.mjs, is in the repository, and check:freshness reports the missing hook. Hooks belong to a clone, so no PR can bring it. Related: project-harness:F-166 (the guard's Claude Code adapter, also the owner's decision) |
| **Reproduce** | node tools/guard.mjs status in the clone says: Guard not installed |
| **Check** | The owner's answer and its date are recorded; after a yes, node tools/guard.mjs status in the clone says it is installed (undo: delete .git/hooks/pre-push) |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-071-t01"></a>B-071-T01 — The push guard is installed in this clone | — | 0 h | 0.25 h | Planned | maintenance | PR #360 recorded; PR #416 the owner's answers of 2026-12-30 |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.25 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-071.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-071-T01: PR #360 recorded; PR #416 the owner's answers of 2026-12-30. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-076"></a>[🐞 B-076](#top)

**Six design tokens are used but never declared, so their styles have no effect**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: B-076-T01 — Declare the six tokens and check that every used token is declared (Planned).

| | |
|---|---|
| **Issue** | Six tokens of design-system/tokens.json are read with var() in the app, declared nowhere and without a fallback: --space-4, --space-8, --radius-box, --radius-control, --shadow-box and --danger-text. Those gaps, paddings, corners, a shadow and the colour of a selected measure are lost |
| **Reproduce** | grep -rnE 'var\\(--(space-4\|space-8\|radius-box\|radius-control\|shadow-box\|danger-text)' src finds uses in studio-panel.ts, fly-panel.ts, site-view.ts, features-panel.ts and bando-editor.html; src/styles.scss declares none of them. Read from the source, not looked at in a browser |
| **Check** | Every var() in src names a declared token or has a fallback, a check fails on a new one, and a before and after picture of the five places is in the PR |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-076-t01"></a>B-076-T01 — Declare the six tokens and check that every used token is declared | — | 0 h | 0.25 h | Planned | maintenance | PR #362 recorded; PR #389 opened by NERV from coding/b-076-t01-13d75230; PR #395 recorded; PR #413 read on main |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.25 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-076.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-076-T01: PR #362 recorded; PR #389 opened by NERV from coding/b-076-t01-13d75230; PR #395 recorded; PR #413 read on main. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-081"></a>[🐞 B-081](#top)

**One of the four browser test parts takes two to three times as long as the others**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: B-081-T01 — Share the browser tests over the four parts by their time (Planned).

| | |
|---|---|
| **Issue** | Playwright splits the 86 browser tests evenly by number, in file name order, so the longest ones (showcase, takeoff-pad-3d, takeoff-pad, warehouse-visual, studio-layout) all run in part 4. A pull request waits for that part. |
| **Reproduce** | Five full pull request runs of 2026-12-22 and 23 (main runs no browser tests): part 4 took 24, 15, 24, 21 and 24 minutes, the others 6 to 17. In #371, part 4 took 25 minutes and the others 8 to 10; its log shows 24.2 minutes for 21 tests. |
| **Check** | In three full runs in a row no part takes more than 1.5 times the shortest one, and the four parts together still run every test once. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-081-t01"></a>B-081-T01 — Share the browser tests over the four parts by their time | — | 0 h | 0.5 h | Planned | maintenance | PR #372 recorded; PR #386 opened by NERV from coding/b-081-t01-5d53640a; PR #395 recorded; PR #413 read on main |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-081.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-081-T01: PR #372 recorded; PR #386 opened by NERV from coding/b-081-t01-5d53640a; PR #395 recorded; PR #413 read on main. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-23 |
| Verification | Pending |
| Reviewed | 2026-12-23 |

</details>

---

### <a id="b-085"></a>[🐞 B-085](#top)

**An overdue audit or maintenance review hides whether a PR's code passes its tests**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: B-085-T01 — Run the audit and maintenance gates after the code checks (Planned).

| | |
|---|---|
| **Issue** | In ci.yml the job check runs the audit and maintenance gates before lint, unit tests, type check and build. When one is overdue the job stops there, so no PR learns whether its code passes, and coverage and race-browser are skipped. Seen on 2026-12-21 (audit-2026-12-22-6, report only) and again on 2026-12-28. |
| **Reproduce** | The check job of PR #391 (run of 2026-12-28): 'Scope-aware audit evidence' fails and every later step is skipped. |
| **Check** | With an overdue audit the job check still fails, and its log also shows the results of lint, unit tests, type check and build. No gate is removed or made a warning. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-085-t01"></a>B-085-T01 — Run the audit and maintenance gates after the code checks | — | 0 h | 0.5 h | Planned | maintenance | PR #392 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-085.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-085-T01: PR #392 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

</details>

---

## Features and limitations

### <a id="f-009"></a>[✨ F-009](#top)

**Racing on real devices**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.5 h agent + 3 h owner | — | — | ⏳ | ⏳ 🧑‍🔧 | — |

💻 **→** Next: F-009-T01 — Owner runs the two-device racing field checklist (Planned).

| | |
|---|---|
| **Issue** | Racing on real devices has never been checked in the field. |
| **Reproduce** | Two devices with real telemetry, following docs/racing/README.md (field checklist). [Owner checks](owner-checks.md#f-009-racing-on-two-real-devices). |
| **Check** | Timing, GPS loss, relay disconnect and rejoin, crowded paths in every camera behave as the checklist says. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-009-t01"></a>F-009-T01 — Owner runs the two-device racing field checklist | — | 0 h | 0 h agent + 3 h owner | Planned | not before 2027-03-15 | [F-009-T02](#f-009-t02) | flying | ⏳ 🧑‍🔧 | PR #416 the owner's answers of 2026-12-30 |
| 🟢 Small | <a id="f-009-t02"></a>F-009-T02 — Record the field results and open fixes for failures | 0.5 h | 0 h | 0.5 h | Planned | [F-009-T01](#f-009-t01) | — | flying | ⏳ 🤖 | — |
| 🟢 Small | **Total** | 0.5 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.5 h agent + 3 h owner | 0 of 2 completed | | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-009.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-009-T01: PR #416 the owner's answers of 2026-12-30. — |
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
| 🔴 Open | 🔶 P2 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: F-033-T02 — Apply the owner's impact map corrections (Planned).

| | |
|---|---|
| **Issue** | The impact map is meant to list everything that follows a change. |
| **Reproduce** | docs/agents/impact-map.md. |
| **Check** | Say what is missing or wrong. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-033-t02"></a>F-033-T02 — Apply the owner's impact map corrections | 1 h | 0 h | 1 h | Planned | maintenance | — |
| 🟢 Small | **Total** | 1 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 1 h | 1 of 2 completed | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-033-t01"></a>F-033-T01 — Agent compares the impact map with the code and lists what is missing | — | 0 h | Completed | PR #370 recorded; PR #385 opened by NERV from coding/f-033-t01-8dca71e3; PR #395 recorded; PR #413 read on main |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-033.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-033-T01: PR #370 recorded; PR #385 opened by NERV from coding/f-033-t01-8dca71e3; PR #395 recorded; PR #413 read on main. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-29 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-057"></a>[✨ F-057](#top)

**Gauntlet pack for the site-edit assistant (openbando-v1), Italian and English**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-057-T04 — First run and the recommended entry in AI&#95;MODELS (Planned).

| | |
|---|---|
| **Issue** | The assistant offers six models (`AI_MODELS`, `src/app/services/ai.service.ts:21`; the review counted four) and any OpenAI-compatible server, and no case says which of them turns a request into the right commands (`{reply, commands}`, at most 8 of about 40 operations). The pilot types requests in Italian too, so every case set includes Italian phrasings. Owner decision 2026-11-26 in chat: "ok to all" (accepts proposal 1 of the shared-asset review, coordinator:F-016-T07); same message: "nerv and all modules will need to work with Italian". |
| **Reproduce** | `ls evals/gauntlet` finds nothing; no pin of `@voidbrain/gauntlet-protocol`; `src/app/core/ai-prompt.ts` has English examples only. |
| **Check** | `evals/gauntlet/openbando-v1.json`, model layer, regression and holdout splits, Italian and English requests over invented sites, graded on the normalised commands with `reply` ignored and positions within a tolerance (json-match, gauntlet-protocol:F-032, or a project runner that applies `normalizeCommands` then compares); `gauntlet validate` in CI from a pinned devDependency; the block-from-description skip recorded (the pilot reviews every block and `sanitizeBlock` bounds it); an owner-approved first run of the base models through Ollama sets the recommended entry in `AI_MODELS`, the page saying the quantisation differs from WebLLM's 4-bit MLC builds. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | Who | PRs |
|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-057-t04"></a>F-057-T04 — First run and the recommended entry in AI&#95;MODELS | 0.5 h | 0 h | 0.5 h | Planned | maintenance | 🤖 | — |
| 🟢 Small | **Total** | 3 h | 0 h (0 of 4 steps recorded) | 0.5 h | 3 of 4 completed | | | |

<details><summary>Done steps (3)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-057-t01"></a>F-057-T01 — Pin gauntlet-protocol, validate in CI, record the skip and the grader route | 1 h | 0 h | Completed | PR #364 implemented |
| — | <a id="f-057-t02"></a>F-057-T02 — Command and clarification cases, Italian and English | 1.5 h | 0 h | Completed | PR #365 implemented; PR #369 closing sweep 2026-12-23 |
| — | <a id="f-057-t03"></a>F-057-T03 — Owner approves the first model run | 0 h | 0 h | Completed | PR #324 2026-12-13 gap review proposals 7, 16; PR #416 the owner's answers of 2026-12-30 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-057.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-057-T01: PR #364 implemented · F-057-T02: PR #365 implemented; PR #369 closing sweep 2026-12-23 · F-057-T03: PR #324 2026-12-13 gap review proposals 7, 16; PR #416 the owner's answers of 2026-12-30. — |
| Components | — |
| Decisions | — |
| Opened | 2026-11-26 |
| Verification | Pending |
| Reviewed | 2026-11-27 |

</details>

---

### <a id="f-059"></a>[✨ F-059](#top)

**Replace app-panel with 🧱 Bricks' bx-floating-panel**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 2 h | — | [F-060-T03](#f-060-t03) | 🤖 | — | — |

💻 **→** Next: F-059-T01 — Adopt bx-floating-panel for every floating panel and remove app-panel's own drag and collapse code (Planned).

| | |
|---|---|
| **Issue** | Owner 2026-12-13 ~22:30 (via the coordinator): 'a floating panel you can drag and minimize by clicking its title bar, keeping its position. OpenBando already has something similar that isn't from Bricks'. OpenBando's floating windows are its own app-panel (src/app/ui/panel/panel.ts); Bricks first (F-058-T02: Bricks adopted where it is missing) asks for the shared part once Bricks has it. |
| **Reproduce** | src/app/ui/panel/panel.ts builds the drag, collapse and position memory by hand; no @voidbrain/bricks part is used |
| **Check** | Every floating panel is a bricks:F-056-T01 bx-floating-panel (in the Bricks release that publishes it): drag, minimise, remembered position and stacking unchanged for the user, the transparent and tips buttons in its header actions; app-panel's own drag, collapse and position code removed with its tests moved to the new wiring; e2e and axe pass; ui-baseline counts do not rise |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | PRs |
|---|---|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-059-t01"></a>F-059-T01 — Adopt bx-floating-panel for every floating panel and remove app-panel's own drag and collapse code | — | 0 h | 2 h | Planned | — | [F-060-T03](#f-060-t03) | editor | PR #415 records its met prerequisites |
| 🟡 Medium | **Total** | — | 0 h (0 of 1 steps recorded) | 2 h | 0 of 1 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-059.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-059-T01: PR #415 records its met prerequisites. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

</details>

---

### <a id="f-060"></a>[✨ F-060](#top)

**OpenBando moves to 🧱 Bricks, part by part**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟣 Very large | 10.5 h agent + 0.5 h owner | [F-059-T01](#f-059-t01) | [F-058-T02](#f-058-t02) | 🤖 | ⏳ 🧑‍🔧 | — |

💻 **→** Next: F-060-T02 — OpenBando's look on Bricks tokens (Planned).

| | |
|---|---|
| **Issue** | Owner, relayed by the coordinator after its 2026-12-13 gap review (proposal 8): "retire skip". The 2026-11-26 skip (F-054: own design system, Bricks only on demand) ends; OpenBando moves to @voidbrain/bricks over time, first the floating panel (F-059, which takes bricks:F-056-T01, renumbered from F-055-T01). Today src/app builds 241 buttons, 129 inputs, 16 selects, its tabs, toasts and panels by hand (read 2026-12-13); the racing look, the mascot and the design-system tokens stay OpenBando's. |
| **Reproduce** | grep -r '<button\\\|<input\\\|<select' src/app: hand-built controls; no @voidbrain/bricks import in src/app |
| **Check** | F-060-T01 maps each hand-built part and token to its Bricks part, or names the Bricks request; T02 puts the OpenBando look on Bricks tokens; F-059-T01 (floating panel), then T03-T05 move buttons, form controls, tabs and toasts with e2e and axe passing and the hand-built counts going down; T06 the owner sees the app unchanged |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟡 Medium | <a id="f-060-t02"></a>F-060-T02 — OpenBando's look on Bricks tokens | — | 0 h | 3 h | Planned | — | [F-060-T03](#f-060-t03) | maintenance | 🤖 | — |
| 🟢 Small | <a id="f-060-t08"></a>F-060-T08 — Bricks goes from 0.41 to 0.42.0 | — | 0 h | 0 h | Implemented; verification pending | — | — | maintenance | 🤖 | PR #426 recorded; PR #427 opened by NERV from coding/f-060-t08-bf5186a5 |
| 🟡 Medium | <a id="f-060-t03"></a>F-060-T03 — Buttons and icon buttons move to Bricks | — | 0 h | 3 h | Planned | [F-060-T02](#f-060-t02), [F-059-T01](#f-059-t01) | [F-060-T04](#f-060-t04) | maintenance | ⏳ 🤖 | — |
| 🟡 Medium | <a id="f-060-t04"></a>F-060-T04 — Inputs, selects, toggles and checkboxes move to Bricks | — | 0 h | 3 h | Planned | [F-060-T03](#f-060-t03) | [F-060-T05](#f-060-t05) | maintenance | ⏳ 🤖 | — |
| 🟡 Medium | <a id="f-060-t05"></a>F-060-T05 — Tabs and toasts move to Bricks | — | 0 h | 1.5 h | Planned | [F-060-T04](#f-060-t04) | [F-058-T02](#f-058-t02), [F-060-T06](#f-060-t06) | maintenance | ⏳ 🤖 | — |
| 🟢 Small | <a id="f-060-t06"></a>F-060-T06 — Owner: the app looks and works as before | — | 0 h | 0 h agent + 0.5 h owner | Planned | [F-060-T05](#f-060-t05) | — | maintenance | ⏳ 🧑‍🔧 | — |
| 🟣 Very large | **Total** | — | 0 h (0 of 8 steps recorded) | 10.5 h agent + 0.5 h owner | 2 of 8 completed | | | | | |

<details><summary>Done steps (2)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-060-t01"></a>F-060-T01 — Map OpenBando's hand-built parts and tokens to Bricks | — | 0 h | Completed | PR #362 opened by NERV |
| — | <a id="f-060-t07"></a>F-060-T07 — three and its types to 0.187 | — | 0 h | Completed | PR #394 recorded; PR #413 read on main |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-060.md) · [Notes](work/notes/F-060/)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-060-T01: PR #362 opened by NERV · F-060-T07: PR #394 recorded; PR #413 read on main · F-060-T08: PR #426 recorded; PR #427 opened by NERV from coding/f-060-t08-bf5186a5. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

</details>

---

### <a id="f-058"></a>[✨ F-058](#top)

**Reconcile to the current 🦺 Harness release, with built backlog views**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0 h | [F-060-T05](#f-060-t05), `bricks:F-062-T01` | — | 🤖 | — | — |

💻 **→** Next: F-058-T02 — Built backlog views and the UI baseline (Implemented; verification pending).

| | |
|---|---|
| **Issue** | 🦺 Harness F-140 (NERV owner 2026-12-10, "yes"): every project stops committing docs/BACKLOG.md and builds it on the backlog-views branch, so parallel PRs no longer conflict on it; this project was on Harness 10.27.0. F-058-T01 reconciles to the published 12.7.0 now (#312), so the weekly maintenance review, the audit and CI pass again; built views and the UI baseline follow in F-058-T02, records as JSON in F-058-T03, the axe pass per route in F-058-T04. |
| **Reproduce** | `npm run check:freshness` reports the harness release behind. |
| **Check** | `F-058-T01`: reconciled to v12.7.0, timed, maintenance review and audit recorded; check:fast and the tests pass. `F-058-T02`: reconciled to the release that ships project-harness:F-140-T01 and F-139-T04; docs/BACKLOG.md no longer tracked, ignored and published on backlog-views; docs/ui-baseline.json checked in CI. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | PRs |
|---|---|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-058-t02"></a>F-058-T02 — Built backlog views and the UI baseline | 1.5 h | 0 h | 0 h | Implemented; verification pending | `bricks:F-062-T01`, [F-060-T05](#f-060-t05) | — | maintenance | PR #320 reconciled to 13.1.1: records as JSON, built views, required checks; UI baseline waits on project-harness:F-139-T04; PR #343 closing sweep 2026-12-21; PR #396 recorded; PR #403 opened by NERV from coding/f-058-t02-15afe4b7; PR #423 read on main; PR #424 names what it waits for |
| 🟢 Small | **Total** | 8.5 h | 0 h (0 of 4 steps recorded) | 0 h | 3 of 4 completed | | | | |

<details><summary>Done steps (3)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-058-t01"></a>F-058-T01 — Reconcile to Harness 12.7.0 | 2 h | 0 h | Completed | PR #334 closing sweep |
| — | <a id="f-058-t03"></a>F-058-T03 — Records as JSON and prose, with feature plans and the queue order | 3 h | 0 h | Completed | PR #320 featurePlans on, records migrated to JSON and prose, order: queue with backlog-queue adopted |
| — | <a id="f-058-t04"></a>F-058-T04 — The axe pass per route in the browser suite | 2 h | 0 h | Completed | PR #390 opened by NERV from coding/f-058-t04-4e80ad99; PR #395 recorded; PR #413 read on main |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-058.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-058-T01: PR #334 closing sweep · F-058-T02: PR #320 reconciled to 13.1.1: records as JSON, built views, required checks; UI baseline waits on project-harness:F-139-T04; PR #343 closing sweep 2026-12-21; PR #396 recorded; PR #403 opened by NERV from coding/f-058-t02-15afe4b7; PR #423 read on main; PR #424 names what it waits for · F-058-T03: PR #320 featurePlans on, records migrated to JSON and prose, order: queue with backlog-queue adopted · F-058-T04: PR #390 opened by NERV from coding/f-058-t04-4e80ad99; PR #395 recorded; PR #413 read on main. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-10 |
| Verification | Pending |
| Reviewed | 2026-12-10 |

</details>

---

### <a id="f-098"></a>[✨ F-098](#top)

**Reconcile to Harness 14.9.0 and bring the rule files under their load budgets**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: F-098-T02 — Bring the always-loaded rules and the procedure files under their rule-load budgets (Planned).

| | |
|---|---|
| **Issue** | Audit 2026-12-21: openbando is on Harness 14.2.2 while the template is at 14.9.0 (seven releases, 25 copied tools and pages changed); Grover and Hobo reconciled to 14.9.0 in the owner's full sweep of 2026-12-20, openbando did not. check:rule-load warns: always-loaded rules 3,914 tokens (budget 3,500), docs/backlog/records.md 2,017, docs/agents/areas/editor.md 3,102 and docs/agents/areas/flights.md 2,599 (budget 2,000 each). |
| **Reproduce** | npm run check:freshness lists the template files changed since v14.2.2; npm run check:rule-load prints the four budget warnings. |
| **Check** | check-harness --strict matches v14.9.0 (or the newest release then), every copied file byte-identical with the tag, adapted files carry the template diff with every project line kept; check:rule-load passes with no budget warning; checks and CI green. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-098-t02"></a>F-098-T02 — Bring the always-loaded rules and the procedure files under their rule-load budgets | — | 0 h | 1 h | Planned | maintenance | PR #343 recorded (audit 2026-12-21) |
| 🟢 Small | **Total** | 1.5 h (1 of 5 steps) | 0 h (0 of 5 steps recorded) | 1 h | 4 of 5 completed | | |

<details><summary>Done steps (4)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-098-t01"></a>F-098-T01 — Copy the changed files from v14.9.0, reconcile the adapted ones and move the stamp | 1.5 h | 0 h | Completed | PR #343 recorded (audit 2026-12-21); PR #347 recorded; PR #369 closing sweep 2026-12-23 |
| — | <a id="f-098-t03"></a>F-098-T03 — Update domutils in the lock | — | 0 h | Completed | PR #425 minimatch updated, step closed |
| — | <a id="f-098-t04"></a>F-098-T04 — Close the finished records | — | 0 h | Completed | PR #417 read against newer work; PR #430 opened by NERV from coding/f-098-t04-eb7b2f51 |
| — | <a id="f-098-t05"></a>F-098-T05 — Export 3D says when a file could not be written | — | 0 h | Completed | PR #411 built; PR #413 read on main |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-098.md) · [Notes](work/notes/F-098/)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-098-T01: PR #343 recorded (audit 2026-12-21); PR #347 recorded; PR #369 closing sweep 2026-12-23 · F-098-T02: PR #343 recorded (audit 2026-12-21) · F-098-T03: PR #425 minimatch updated, step closed · F-098-T04: PR #417 read against newer work; PR #430 opened by NERV from coding/f-098-t04-eb7b2f51 · F-098-T05: PR #411 built; PR #413 read on main. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-21 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="f-040"></a>[✨ F-040](#top)

**Adjust the replay drone's position in 3D, height included**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟡 Medium | 3.25 h | [B-017-T01](#b-017-t01) | — | 🤖 | — | — |

💻 **→** Next: F-040-T02 — Adjust position in the editor's 3D view (Planned).

| | |
|---|---|
| **Issue** | Adjust the replay drone's position in 3D, height included. |
| **Reproduce** | Villetta demo: Adjust position at 0:28, correct height, then replay about a metre onward; also try editor 3D. |
| **Check** | Height follows the intended pin blend without an unexplained reset; adjustment works in the agreed 3D views. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | PRs |
|---|---|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-040-t02"></a>F-040-T02 — Adjust position in the editor's 3D view | — | 0 h | 3 h | Planned | — | — | replay | — |
| 🟢 Small | <a id="f-040-t03"></a>F-040-T03 — Record from the demo flight sitting: a corrected height holds past 0:28 | — | 0 h | 0.25 h | Planned | [B-017-T01](#b-017-t01) | — | replay | PR #370 recorded |
| 🟡 Medium | **Total** | 3 h (1 of 3 steps) | 0 h (0 of 3 steps recorded) | 3.25 h | 1 of 3 completed | | | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-040-t01"></a>F-040-T01 — Find and fix the height pin that resets about a metre later | 3 h | 0 h | Completed | PR #341 opened by NERV; PR #354 derived closing 2026-12-22 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-040.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-040-T01: PR #341 opened by NERV; PR #354 derived closing 2026-12-22 · F-040-T03: PR #370 recorded. — |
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
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | 🤖 | — | — |

💻 **→** Next: F-043-T02 — A fence or a wall drawn by clicks goes on from its last end, until Esc or a right-click (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Line tools also draw by click A, live preview, click B (keeping the drag). |
| **Reproduce** | Editor: Fence, Wall, Road, Water line, Tunnel and Bridge; click A, move, click B; also drag. |
| **Check** | Both gestures draw once with live preview; Esc/right-click cancels the pending segment. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-043-t02"></a>F-043-T02 — A fence or a wall drawn by clicks goes on from its last end, until Esc or a right-click | — | 0 h | 0 h | Implemented; verification pending | editor | PR #431 recorded; PR #432 opened by NERV from coding/f-043-t02-4e47dbf8 |
| 🟢 Small | **Total** | 6 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0 h | 1 of 2 completed | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-043-t01"></a>F-043-T01 — Line tools draw by click A, live preview, click B, keeping the drag | 6 h | 0 h | Completed | PR #377 implemented |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-043.md) · [Notes](work/notes/F-043/)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-043-T01: PR #377 implemented · F-043-T02: PR #431 recorded; PR #432 opened by NERV from coding/f-043-t02-4e47dbf8. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-31 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-026"></a>[✨ F-026](#top)

**Rework the panels' "?" tips: what they cover, checked automatically**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h | — | — | 🤖 | — | — |

💻 **→** Next: F-026-T02 — Implement the chosen tips option with an automated check in CI (Planned).

| | |
|---|---|
| **Issue** | The panels' "?" tips explain 9 of 407 controls. |
| **Reproduce** | docs/agents/element-map.md, Tips per file; the "?" in any panel title. [Owner checks](owner-checks.md#f-026--tips-decision). |
| **Check** | Choose A (titles as tips, recommended), B (a tip for every control) or C (drop "?"). |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | Who | PRs |
|---|---|---|---|---|---|---|:---:|---|
| 🟡 Medium | <a id="f-026-t02"></a>F-026-T02 — Implement the chosen tips option with an automated check in CI | 4 h | 0 h | 4 h | Planned | flying | 🤖 | — |
| 🟡 Medium | **Total** | 4 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 4 h | 1 of 2 completed | | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-026-t01"></a>F-026-T01 — Owner chooses A, B or C for the panels' "?" tips | — | 0 h | Completed | PR #416 the owner's answers of 2026-12-30 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-026.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-026-T01: PR #416 the owner's answers of 2026-12-30. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-29 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-031"></a>[✨ F-031](#top)

**Clips and films say when their sources changed since recording**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 1.25 h agent + 0.25 h owner | — | — | 🤖 | ⏳ 🧑‍🔧 | — |

💻 **→** Next: F-031-T01 — Agent re-records the guide clips and Welcome films (Planned).

| | |
|---|---|
| **Issue** | The guide clips and Welcome films are older than the code they show. |
| **Reproduce** | A machine with the GPU and ffmpeg: npm run clips, npm run films. [Owner checks](owner-checks.md#f-031-re-record-guide-clips-and-welcome-films). |
| **Check** | Watch the new recordings; check:media then reports them current. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-031-t01"></a>F-031-T01 — Agent re-records the guide clips and Welcome films | — | 0 h | 1 h | Planned | — | [F-031-T02](#f-031-t02), [F-031-T03](#f-031-t03) | replay | 🤖 | PR #370 recorded |
| 🟢 Small | <a id="f-031-t03"></a>F-031-T03 — Owner watches the new guide clips and Welcome films | — | 0 h | 0 h agent + 0.25 h owner | Planned | [F-031-T01](#f-031-t01) | [F-031-T02](#f-031-t02) | replay | ⏳ 🧑‍🔧 | PR #370 recorded |
| 🟢 Small | <a id="f-031-t02"></a>F-031-T02 — Commit the recordings and close F-031 | 0.25 h | 0 h | 0.25 h | Planned | [F-031-T01](#f-031-t01), [F-031-T03](#f-031-t03) | — | replay | ⏳ 🤖 | PR #370 recorded |
| 🟡 Medium | **Total** | 0.25 h (1 of 3 steps) | 0 h (0 of 3 steps recorded) | 1.25 h agent + 0.25 h owner | 0 of 3 completed | | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-031.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-031-T01: PR #370 recorded · F-031-T02: PR #370 recorded · F-031-T03: PR #370 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-29 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-041"></a>[✨ F-041](#top)

**Align a replay to the model automatically, with a confidence level**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h | — | — | 🤖 | — | — |

💻 **→** Next: F-041-T02 — Measure learned image features in place of edges on the three moments (Planned).

| | |
|---|---|
| **Issue** | Align a replay to the model automatically, with a confidence level. |
| **Reproduce** | Demo flight: inspect solid-crossing stretches; measure local vision candidates at 0:27.6, 1:13.1 and 1:35.9. |
| **Check** | Detector lists and seeks to suspect stretches; learned-feature experiment meets the recorded ~3 m criterion before any alignment button ships. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-041-t02"></a>F-041-T02 — Measure learned image features in place of edges on the three moments | 4 h | 0 h | 4 h | Planned | replay | — |
| 🟡 Medium | **Total** | 8 h | 0 h (0 of 2 steps recorded) | 4 h | 1 of 2 completed | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-041-t01"></a>F-041-T01 — Collision detector for a replay: moments inside a solid, one click to fix | 4 h | 0 h | Completed | PR #361 detector and list; PR #369 closing sweep 2026-12-23 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-041.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-041-T01: PR #361 detector and list; PR #369 closing sweep 2026-12-23 · F-041-T02: evidence: 2 entries, newest 2026-10-30 Prototypes (tools/prototypes/, not part of the app or CI) on the demo flight against the owner's three moments, as site shifts (x east, z south): 0:27.6 = (-14, +2.6), low; 1:13.1 = +7.7 across the greenhouse (z); 1:35.9 = -4.9 across the store (x). Geometric (align-collisions.ts, the simulator's collider): the path passes through solids in six stretches, only one an owner's moment (1:35.9; the greenhouse is an open frame); the cheapest clearing shift there is 0.9 m out and 3.5 m down against ~5 m out observed, and 4 m up costs almost the same: a detector of impossible stretches, not a measure. Visual (visual-probe.e2e.ts): the model rendered from the replay's FPV camera on a grid of shifts (+-16 m, four heights), edges compared with the video frame. Unshifted scores -0.05 / 0.07 / 0.14, best 0.24 / 0.31 / 0.26: at 0:27.6 x -10, z +10, 3 m lower; at 1:13.1 z +4 (half of +7.7) plus 12 m along the tunnel; at 1:35.9 x -8 (-4.9 observed). Right direction every time, 3-4 m off on the axis it sees, blind along the view and along repeated structure (the 4.6 m ribs). Cost: about 1.7 min per moment (1156 renders, headless). Pathfinding: the fusion is map matching, a Viterbi search over candidate shifts per fix (costs for distance from the GPS, height dearer; for being inside a solid, high but finite; for a poor video match; the shift changes only slowly). Confidence: both signals agree = go (automatic pins, undoable); one sure, the other neutral = propose (dashed path); they disagree = ask. A vision-language model on frame pairs was considered: hints rather than metres, seconds per call, and it would send frames of a private place to a service; only ever an opt-in experiment.. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-30 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="f-100"></a>[✨ F-100](#top)

**Reconcile 🦺 Harness 14.11.0 to 14.13.0**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 3.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-100-T05 — The pilot is told when the browser may delete the bandos, and the app asks it not to (Planned).

| | |
|---|---|
| **Issue** | 🦺 Harness 14.13.0 is prepared: a safer lander and sweep, records-only PRs that skip the heavy CI steps, and a check:freshness that knows an old checkout. OpenBando is on 14.11.0. |
| **Reproduce** | Once v14.13.0 is tagged, npm run check:freshness lists the template files changed since v14.11.0. |
| **Check** | check-harness --strict matches v14.13.0: every copied file byte-identical with the tag, adapted files carry the template diff with every project line kept; checks and CI green. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-100-t05"></a>F-100-T05 — The pilot is told when the browser may delete the bandos, and the app asks it not to | — | 0 h | 0.5 h | Planned | maintenance | PR #406 opened by NERV from coding/f-100-t05-d393318a; PR #413 read on main; PR #416 the owner's answers of 2026-12-30; PR #418 an agent's step now; PR #424 back to planned |
| 🟡 Medium | <a id="f-100-t11"></a>F-100-T11 — The page check runs: pageCheck and its browser test | — | 0 h | 3 h | Planned | maintenance | — |
| 🟢 Small | <a id="f-100-t12"></a>F-100-T12 — Harness 18.6.0: every pull request says what it repairs, check:fast is complete, and the tests run once a week on another day | — | 0 h | 0 h | Implemented; verification pending | maintenance | PR #422 recorded; PR #424 the weekly run is still to be started |
| 🟡 Medium | **Total** | — | 0 h (0 of 12 steps recorded) | 3.5 h | 9 of 12 completed | | |

<details><summary>Done steps (9)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-100-t01"></a>F-100-T01 — Copy the changed files from v14.13.0, reconcile the adapted ones and move the stamp | — | 0 h | Completed | PR #355 recorded; PR #366 derived closing 2026-12-23 |
| — | <a id="f-100-t02"></a>F-100-T02 — Harness 14.13.0 to 14.14.0: cleaning up worktrees loses no commit | — | 0 h | Completed | PR #368 recorded; PR #369 closing sweep 2026-12-23 |
| — | <a id="f-100-t03"></a>F-100-T03 — Harness 14.14.0 to 15.0.0: every rule has something behind it, and every check is on | — | 0 h | Completed | PR #404 built; PR #413 read on main |
| — | <a id="f-100-t04"></a>F-100-T04 — The rules still open in docs/rules-enforced.json get their check, one by one | — | 0 h | Completed | PR #404 step planned; PR #405 built; PR #413 read on main |
| — | <a id="f-100-t06"></a>F-100-T06 — Harness 16.0.1: dead code, literal colours and private data stop the pull request | — | 0 h | Completed | PR #408 built; PR #413 read on main |
| — | <a id="f-100-t07"></a>F-100-T07 — Harness 17.0.0: a reading limit that refuses, and no way round the checks | — | 0 h | Completed | PR #409 built; PR #413 read on main |
| — | <a id="f-100-t08"></a>F-100-T08 — Harness 18.0.1: procedure pages and findings have answers, heavy runs wait their turn | — | 0 h | Completed | PR #410 built; PR #413 read on main |
| — | <a id="f-100-t09"></a>F-100-T09 — Harness 18.2.0 and 18.3.0: written instructions are counted, the lander can ask first, the switches have their own job | — | 0 h | Completed | PR #419 built; PR #423 read on main |
| — | <a id="f-100-t10"></a>F-100-T10 — Harness 18.4.0 and 18.5.0: dropped errors, fixed waits and names that do not exist are counted, a repair answers eight lines | — | 0 h | Completed | PR #420 built; PR #421 correction; PR #423 read on main |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-100.md) · [Notes](work/notes/F-100/)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-100-T01: PR #355 recorded; PR #366 derived closing 2026-12-23 · F-100-T02: PR #368 recorded; PR #369 closing sweep 2026-12-23 · F-100-T03: PR #404 built; PR #413 read on main · F-100-T04: PR #404 step planned; PR #405 built; PR #413 read on main · F-100-T05: PR #406 opened by NERV from coding/f-100-t05-d393318a; PR #413 read on main; PR #416 the owner's answers of 2026-12-30; PR #418 an agent's step now; PR #424 back to planned · F-100-T06: PR #408 built; PR #413 read on main · F-100-T07: PR #409 built; PR #413 read on main · F-100-T08: PR #410 built; PR #413 read on main · F-100-T09: PR #419 built; PR #423 read on main · F-100-T10: PR #420 built; PR #421 correction; PR #423 read on main · F-100-T12: PR #422 recorded; PR #424 the weekly run is still to be started. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-31 |

</details>

---

### <a id="f-101"></a>[✨ F-101](#top)

**Check the in-browser model's files against known hashes**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 1.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-101-T01 — Check the in-browser model's files against known hashes (Planned).

| | |
|---|---|
| **Issue** | The in-browser assistant downloads its weights from Hugging Face and its compiled library from GitHub at run time, with no fixed hash. A file changed at the source would run in the pilot's browser. The lockfile covers only the WebLLM package |
| **Reproduce** | AiService.load calls CreateMLCEngine with no appConfig, so the package's own model list is used; its addresses point at a main branch. WebLLM 0.2.86 can check hashes (verifyIntegrity), and the app gives it none. Read on 2026-12-28 |
| **Check** | Each model in AI_MODELS carries the hashes WebLLM can check, a test fails when one is missing, and a file that does not match is refused with a clear message. What WebLLM cannot check is named in docs/security/threats.md |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas |
|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-101-t01"></a>F-101-T01 — Check the in-browser model's files against known hashes | — | 0 h | 1.5 h | Planned | maintenance |
| 🟡 Medium | **Total** | — | 0 h (0 of 1 steps recorded) | 1.5 h | 0 of 1 completed | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-101.md)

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

### <a id="f-025"></a>[✨ F-025](#top)

**Rework the Fly checklist**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🔴 Large | 5 h agent + 0.5 h owner | — | — | 🤖 | — | ⏳ 🤔 |

💻 **→** Next: F-025-T03 — Draw a proposal for the Fly checklist (Planned).

| | |
|---|---|
| **Issue** | The Fly checklist needs a rework. |
| **Reproduce** | Live site: Fly panel, the checklist. [Owner checks](owner-checks.md#f-025-fly-checklist-rework-decision). |
| **Check** | Say what it should do differently: steps, order, checks, when it opens. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-025-t03"></a>F-025-T03 — Draw a proposal for the Fly checklist | — | 0 h | 1 h | Planned | — | [F-025-T01](#f-025-t01) | flying | 🤖 | PR #416 the owner's answers of 2026-12-30 |
| 🟢 Small | <a id="f-025-t01"></a>F-025-T01 — Owner says what the Fly checklist should do differently | — | 0 h | 0 h agent + 0.5 h owner | Planned | [F-025-T03](#f-025-t03) | [F-025-T02](#f-025-t02) | flying | ⏳ 🤔 | PR #416 the owner's answers of 2026-12-30 |
| 🟡 Medium | <a id="f-025-t02"></a>F-025-T02 — Rework the Fly checklist as decided | 4 h | 0 h | 4 h | Planned | [F-025-T01](#f-025-t01) | — | flying | ⏳ 🤖 | — |
| 🔴 Large | **Total** | 4 h (1 of 3 steps) | 0 h (0 of 3 steps recorded) | 5 h agent + 0.5 h owner | 0 of 3 completed | | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-025.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-025-T01: PR #416 the owner's answers of 2026-12-30 · F-025-T03: PR #416 the owner's answers of 2026-12-30. — |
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
| 🔴 Open | 🔹 P3 | 🔴 Large | 7.5 h agent + 1 h owner | — | — | ⏳ | ⏳ 🧑‍🔧 | — |

💻 **→** Next: F-053-T02 — Owner flies one survey pass with video, blackbox and GPS (Planned).

| | |
|---|---|
| **Issue** | Measured bandos are modelled by hand from photos and top views; a flight's video already holds the geometry, and its blackbox and GPS hold the camera's attitude, scale and place. |
| **Reproduce** | Fly the [survey flight](../tools/prototypes/video-cloud/README.md#survey-flight-the-owners-step) over a bando, then run `colmap.sh` on its video and log (auto-sync, COLMAP, placement by the log, score). |
| **Check** | The survey flight gives one connected model placed by the log, walls spreading under about 0.5 m and parallel walls at the bando's measured sizes; only then an editor reference layer is built. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-053-t02"></a>F-053-T02 — Owner flies one survey pass with video, blackbox and GPS | — | 0 h | 0 h agent + 1 h owner | Planned | not before 2027-03-15 | [F-053-T03](#f-053-t03) | replay | ⏳ 🧑‍🔧 | PR #416 the owner's answers of 2026-12-30 |
| 🟡 Medium | <a id="f-053-t03"></a>F-053-T03 — Run COLMAP on the survey flight and score it | 1.5 h | 0 h | 1.5 h | Planned | [F-053-T02](#f-053-t02) | [F-053-T04](#f-053-t04) | replay | ⏳ 🤖 | PR #290 the script takes any flight |
| 🔴 Large | <a id="f-053-t04"></a>F-053-T04 — Import tool and editor reference layer for a scored point cloud | 6 h | 0 h | 6 h | Planned | [F-053-T03](#f-053-t03) | — | replay | ⏳ 🤖 | — |
| 🔴 Large | **Total** | 7.5 h (2 of 4 steps) | 0 h (0 of 4 steps recorded) | 7.5 h agent + 1 h owner | 1 of 4 completed | | | | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-053-t01"></a>F-053-T01 — Owner chooses survey pass and import tool, in-app reconstruction, or stop | — | 0 h | Completed | — |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-053.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-053-T02: PR #416 the owner's answers of 2026-12-30 · F-053-T03: PR #290 the script takes any flight. — |
| Components | — |
| Decisions | — |
| Opened | 2026-11-24 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="f-061"></a>[✨ F-061](#top)

**Rotation date for the AI key and the proxy token**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.25 h agent + 0.5 h owner | — | — | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](https://github.com/voidbrain/nerv/blob/main/docs/acceptance/owner-list-2026-12-30.md#sitting-accounts) F-061-T01 — Owner: make a new AI key and proxy token, or answer "no proxy", 15 minutes (Planned).

| | |
|---|---|
| **Issue** | The AI proxy (tools/ai-proxy.php) holds the upstream AI key (OPENBANDO_AI_KEY) and the app's proxy token (OPENBANDO_AI_TOKEN) in the proxy host's environment; no file records when either was created or last rotated, and nothing reminds anyone to rotate them (coordinator CREDENTIALS: last rotation unknown; 2026-12-13 gap review proposal 16, repeats O4, accepted by the owner in chat, "accept all") |
| **Reproduce** | git grep -n -i rotat -- docs README.md tools finds no rotation date for either value; tools/ai-proxy.php was added 2026-10-20 (c3ab1fb) and reads both from the environment since 2026-10-24 (e2ad901) |
| **Check** | The last rotation date of the AI key and of the proxy token is recorded in this record, and the next rotation is an owner step with notBefore 90 days after it, so check:freshness names it when it is due |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-061-t01"></a>F-061-T01 — Owner: make a new AI key and proxy token, or answer "no proxy", 15 minutes | — | 0 h | 0 h agent + 0.25 h owner | Planned | — | [F-061-T02](#f-061-t02) | maintenance | [🧑‍🔧](https://github.com/voidbrain/nerv/blob/main/docs/acceptance/owner-list-2026-12-30.md#sitting-accounts) | PR #324 2026-12-13 gap review proposals 7, 16; PR #416 the owner's answers of 2026-12-30; PR #418 what is left for the owner |
| 🟢 Small | <a id="f-061-t02"></a>F-061-T02 — Record the rotation dates and move the next reminder | — | 0 h | 0.25 h | Planned | [F-061-T01](#f-061-t01) | [F-061-T03](#f-061-t03) | maintenance | ⏳ 🤖 | PR #324 2026-12-13 gap review proposals 7, 16 |
| 🟢 Small | <a id="f-061-t03"></a>F-061-T03 — Owner rotates the AI key and the proxy token again (90-day reminder) | — | 0 h | 0 h agent + 0.25 h owner | Planned | [F-061-T02](#f-061-t02), not before 2027-03-13 | — | maintenance | ⏳ 🧑‍🔧 | PR #324 2026-12-13 gap review proposals 7, 16 |
| 🟢 Small | **Total** | — | 0 h (0 of 3 steps recorded) | 0.25 h agent + 0.5 h owner | 0 of 3 completed | | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-061.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-061-T01: PR #324 2026-12-13 gap review proposals 7, 16; PR #416 the owner's answers of 2026-12-30; PR #418 what is left for the owner · F-061-T02: PR #324 2026-12-13 gap review proposals 7, 16 · F-061-T03: PR #324 2026-12-13 gap review proposals 7, 16. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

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
