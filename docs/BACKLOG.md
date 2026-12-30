# OpenBando backlog

Full review: 31 October 2026 against main `3f7b844` (#275); its CI 41245176140 and CodeQL passed. [Full audit](audits/2026-10-31-full-openbando.md) records current findings and limits.

Current work ledger, reviewed 23 December 2026 against main `39a8ad4` (closing sweep #369, PRs to #368 green; [full audit 2026-12-21](audits/2026-12-21-full.md), [security, delivery and backlog audit 2026-12-22](audits/2026-12-22-security-delivery-backlog.md)). [Rules](BACKLOG-RULES.md) · [Archive](archive/backlog-2026.md) · [Reading the records](#how-to-use-this-file).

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

### <a id="b-065"></a>[🐞 B-065](#top)

**A hidden export keeps the bando's name, which can be the street address or the clicked coordinates**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔺 P1 | 🟢 Small | 0.25 h owner | — | — | — | — | 🤔 |

🧑 **→** Next: [🤔](work/records/B-065.md) B-065-T02 — Owner decides whether Alt+click may send the clicked coordinates to the geocoder (Planned).

| | |
|---|---|
| **Issue** | Export hidden (and any export of a hidden bando) keeps the bando's own name in the JSON and in the file name. The name often comes from the map: the search fills it with the first part of the geocoder's label (a street, a building), and Alt+click on the 3D scene names the bando with the reverse-geocoded address or, when that lookup fails, with the clicked latitude and longitude. The button promises a copy without its place: no map, no map names, no GPS landmarks |
| **Reproduce** | shareCopy (src/app/core/share.ts) on a spec whose name is a geocoder label, privacy hidden: the copy's name is unchanged (run 2026-12-22 on 573e68d); SiteService.exportShared builds the file name from spec.name; the names come from bando-editor.ts pick2 and SiteService.generateFromPoint |
| **Check** | No hidden export carries the bando's name or a pair of coordinates, in the file or the file name, also for bandos saved before the fix; each test fails before its fix. The owner's answer on Alt+click (B-065-T02) is recorded |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | Who | PRs |
|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="b-065-t02"></a>B-065-T02 — Owner decides whether Alt+click may send the clicked coordinates to the geocoder | — | 0 h | 0 h agent + 0.25 h owner | Planned | editor | [🤔](work/records/B-065.md) | PR #350 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 2 steps recorded) | 0.25 h owner | 1 of 2 completed | | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-065-t01"></a>B-065-T01 — Drop the bando's name from every hidden export and its file name | — | 0 h | Completed | PR #350 recorded; PR #348 fix: shared copy and simulator log; PR #342 fix: 3D export; PR #369 closing sweep 2026-12-23 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-065.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-065-T01: PR #350 recorded; PR #348 fix: shared copy and simulator log; PR #342 fix: 3D export; PR #369 closing sweep 2026-12-23 · B-065-T02: PR #350 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-080"></a>[🐞 B-080](#top)

**Agent rules describe the project as it is on main**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | The harness notes say coverage only warns, but CI enforces it; the future notes list rounded exports, an option that is gone; three rules are written twice. |
| **Reproduce** | Read the lines named in the Issue at the commit before this fix, against the files, scripts, records and GitHub settings they describe (prompt audit, 2026-12-23). |
| **Check** | Both lines match .harness.json and src/app/core/site-spec.ts; each of the three rules stands once. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | — | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-080-t01"></a>B-080-T01 — Agent rules describe the project as it is on main | — | 0 h | Completed | PR #371 recorded |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-080.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-080-T01: PR #371 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-23 |
| Verification | Pending |
| Reviewed | 2026-12-23 |

</details>

---

### <a id="b-084"></a>[🐞 B-084](#top)

**One stray GPS fix in a log freezes the page while the Path panel is open**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: B-084-T01 — Keep the solids check short when a fix is far away (Implemented; verification pending).

| | |
|---|---|
| **Issue** | The Path panel checks the replayed path against the model's solids every 0.25 m, on the page's own thread and with no upper limit (core/flight/solid-stretches.ts, F-041). A log with one fix far away makes that path hundreds of kilometres long, so the page does not answer while it is checked. The log readers keep such a fix; only a CSV row whose latitude or longitude is 0 is dropped. |
| **Reproduce** | Measured 2026-12-28 in Node with 300 solids and an invented flight of 600 fixes: 8 ms as it is, 2.1 s with one fix 1 degree away, 18.4 s with one fix 10 degrees away. In the app: load such a log with the Path panel open. |
| **Check** | A log with one fix 10 degrees away keeps the page answering, and the moments of the rest of the path are still listed; a test with that log fails before the fix. The moments of the demo flight stay the same. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-084-t01"></a>B-084-T01 — Keep the solids check short when a fix is far away | — | 0 h | 1 h | Implemented; verification pending | replay | PR #392 recorded; PR #393 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 1 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-084.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-084-T01: PR #392 recorded; PR #393 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

</details>

---

### <a id="b-017"></a>[🐞 B-017](#top)

**Villetta replay misalignment with video**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.25 h agent + 0.25 h owner | — | [F-040-T03](#f-040-t03) | ⏳ | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](owner-checks.md#b-017-villetta-replay-pinned-to-the-video) B-017-T01 — Owner pins the demo flight at three moments, corrects one height, and compares with the video (Planned).

| | |
|---|---|
| **Issue** | The Villetta replay is displaced from the video by GPS drift: 14 m at the greenhouse's west face, 8 m mid-greenhouse, 6 m at the store. |
| **Reproduce** | Live site, Villetta with the demo flight and its video: pause at 0:27.6, Path panel → Pin this moment, click the bottom of the west face; again at 1:13.1 (middle of the greenhouse) and 1:35.9 (leaving the store). [Owner checks](owner-checks.md#b-017-villetta-replay-pinned-to-the-video). |
| **Check** | At each pinned moment the drone is where the video shows it, the path between them follows the flight, the take-off stays on its pad; the pins come back after reloading the log, and × removes them. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="b-017-t01"></a>B-017-T01 — Owner pins the demo flight at three moments, corrects one height, and compares with the video | — | 0 h | 0 h agent + 0.25 h owner | Planned | — | [B-017-T02](#b-017-t02), [F-040-T03](#f-040-t03) | replay | [🧑‍🔧](owner-checks.md#b-017-villetta-replay-pinned-to-the-video) | PR #370 recorded |
| 🟢 Small | <a id="b-017-t02"></a>B-017-T02 — Record the B-017 result and close or reopen | 0.25 h | 0 h | 0.25 h | Planned | [B-017-T01](#b-017-t01) | — | replay | ⏳ 🤖 | — |
| 🟢 Small | **Total** | 0.25 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.25 h agent + 0.25 h owner | 0 of 2 completed | | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-017.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-017-T01: PR #370 recorded. — |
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

🧑 **→** Next: [🤔](work/records/B-066.md) B-066-T01 — Owner makes the maintenance choice described in the owner's own note (Planned).

| | |
|---|---|
| **Issue** | One choice about how this repository is maintained belongs to the owner. The owner has the options, their costs and a recommendation outside the repository |
| **Reproduce** | Nothing to run: this is a decision, not a defect in the app |
| **Check** | The owner has chosen, and the choice and its date are recorded here in one line, without the reasons |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | Who | PRs |
|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="b-066-t01"></a>B-066-T01 — Owner makes the maintenance choice described in the owner's own note | — | 0 h | 0 h agent + 0.25 h owner | Planned | maintenance | [🤔](work/records/B-066.md) | PR #350 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.25 h owner | 0 of 1 completed | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-066.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-066-T01: PR #350 recorded. — |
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
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | The 2026-12-10 audit (F-058-T01, #312) found the point type Pt declared in src/app/core/elements.ts, footprint.ts, measure.ts and scatter.ts, and Vec in math3d.ts and shapes.ts. They may differ on purpose; if they do not, one concept lives in several modules (audit procedure, code written twice). |
| **Reproduce** | git grep -nE 'export (interface\|type) (Pt\|Vec)\\\\b' -- src/app/core |
| **Check** | Each Pt and Vec is either one shared type registered in docs/entities.json or a distinct name for a distinct shape; check:conventions passes. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | 1 h | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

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
| PR / evidence | Steps: B-061-T01: PR #344 opened by NERV; PR #354 derived closing 2026-12-22. — |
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
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: B-062-T01 — Copy the work-usage tools and pages from the release that fixes project-harness:B-142 (Planned).

| | |
|---|---|
| **Issue** | workUsage is enabled but tools/work-usage.mjs (and usage-launch.mjs with the work-usage pages) are not copied: adding them in the 13.1.1 reconcile (PR #320) failed the CodeQL check with js/regex-injection at tools/work-usage.mjs:975, a known false positive tracked in project-harness:B-142. Dismissing a code-scanning alert is an owner decision. |
| **Reproduce** | Copy core/tools/work-usage.mjs from project-harness v13.1.1 into a PR: CodeQL reports 1 new high alert (js/regex-injection, line 975). |
| **Check** | tools/work-usage.mjs, usage-launch.mjs and the four work-usage pages copied from a template release that has project-harness:B-142 fixed, listed in .harness.json copied with the work:usage and work:launch scripts; CodeQL passes on the PR. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-062-t01"></a>B-062-T01 — Copy the work-usage tools and pages from the release that fixes project-harness:B-142 | — | 0 h | 0.5 h | Planned | maintenance | PR #320 opened at the 13.1.1 reconcile; PR #343 closing sweep 2026-12-21; PR #382 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-062.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-062-T01: PR #320 opened at the 13.1.1 reconcile; PR #343 closing sweep 2026-12-21; PR #382 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

</details>

---

### <a id="b-068"></a>[🐞 B-068](#top)

**The map-data proxy keeps every area asked for on disk and lets anyone without an Origin use it**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | tools/overpass-proxy.php caches each answer under overpass-cache and never deletes one (an old file is only not served as fresh). Each file covers an area a pilot framed, so the host gathers the places. A request with no Origin header passes the site check and nothing limits its rate, so anyone can fill the disk or spend the host's allowance at Overpass. tools/ai-proxy.php has a token and a limit; this one has neither. Whether a copy is deployed is not known |
| **Reproduce** | Read tools/overpass-proxy.php: the Origin test applies only when the header is set; no unlink and no counter in the file (static reading 2026-12-22, not run) |
| **Check** | Expired cache files are deleted, the cache has a size limit, requests are limited per address like ai-proxy.php, the cache folder is not served by the web server, and the header comment says what the host stores |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | — | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-068-t01"></a>B-068-T01 — Expire the cache, cap it and limit requests in the map-data proxy | — | 0 h | Completed | PR #350 recorded; PR #378 implemented; PR #381 recorded |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-068.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-068-T01: PR #350 recorded; PR #378 implemented; PR #381 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-073"></a>[🐞 B-073](#top)

**Space does nothing on a focused button**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | RadioService prevents the default of every Space keydown outside a text field, because Space is the simulator's throttle, so Space does not press a focused button anywhere in the app. Keyboard users expect it to (WCAG 2.1.1; Enter works) |
| **Reproduce** | Move the focus to any button with Tab and press Space: nothing happens (review of #361, 2026-12-22) |
| **Check** | Space presses a focused button, and still raises the throttle when no button has the focus |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | 0.5 h | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-073-t01"></a>B-073-T01 — Space presses a focused button | 0.5 h | 0 h | Completed | PR #361 recorded; PR #383 first repair, by a queue job; replaced by the PR that adds the click and tap case; PR #391 recorded; PR #407 derived closing 2026-12-29 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-073.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-073-T01: PR #361 recorded; PR #383 first repair, by a queue job; replaced by the PR that adds the click and tap case; PR #391 recorded; PR #407 derived closing 2026-12-29. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-074"></a>[🐞 B-074](#top)

**Panels open partly off a narrow screen**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: B-074-T01 — Panels open inside a narrow screen (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Panels open at a fixed distance from the left or right edge (panel-defs.ts anchors, such as left 280 or right 360), so on a 390 px wide screen some open partly outside it |
| **Reproduce** | At 390 px wide open Flight path and the other panels from Views: some are partly outside the screen (review of #361, 2026-12-22) |
| **Check** | Every panel opens fully inside a 390 px wide screen, with its title bar and Close reachable |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-074-t01"></a>B-074-T01 — Panels open inside a narrow screen | — | 0 h | 1 h | Implemented; verification pending | replay | PR #361 recorded; PR #384 implemented |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 1 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-074.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-074-T01: PR #361 recorded; PR #384 implemented. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-075"></a>[🐞 B-075](#top)

**The basement browser test sometimes finds no debug readout**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | The browser test for the basement controls fails now and then: after a click on the floor with Debug coordinates on, the readout never appears. Seen on a loaded Mac only. The editor loses the click (see Notes) |
| **Reproduce** | Run e2e/editor-regressions.e2e.ts with -g basement.controls --repeat-each=3: on 2026-12-22 one run in three failed at line 162 with main's code (bcb9e0a) and one in three with F-042-T01's change; the machine's load was above 50 |
| **Check** | The cause is named, and the test passes 10 times in a row with its assertions and timeouts unchanged |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | 0.5 h | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-075-t01"></a>B-075-T01 — Find why the debug readout is missing after a floor click | 0.5 h | 0 h | Completed | PR #363 recorded; PR #375 recorded |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-075.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-075-T01: PR #363 recorded; PR #375 recorded. — |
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
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: B-076-T01 — Declare the six tokens and check that every used token is declared (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Six tokens of design-system/tokens.json are read with var() in the app, declared nowhere and without a fallback: --space-4, --space-8, --radius-box, --radius-control, --shadow-box and --danger-text. Those gaps, paddings, corners, a shadow and the colour of a selected measure are lost |
| **Reproduce** | grep -rnE 'var\\(--(space-4\|space-8\|radius-box\|radius-control\|shadow-box\|danger-text)' src finds uses in studio-panel.ts, fly-panel.ts, site-view.ts, features-panel.ts and bando-editor.html; src/styles.scss declares none of them. Read from the source, not looked at in a browser |
| **Check** | Every var() in src names a declared token or has a fallback, a check fails on a new one, and a before and after picture of the five places is in the PR |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-076-t01"></a>B-076-T01 — Declare the six tokens and check that every used token is declared | — | 0 h | 0.5 h | Implemented; verification pending | maintenance | PR #362 recorded; PR #389 opened by NERV from coding/b-076-t01-13d75230; PR #395 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-076.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-076-T01: PR #362 recorded; PR #389 opened by NERV from coding/b-076-t01-13d75230; PR #395 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-077"></a>[🐞 B-077](#top)

**The browser test for a column's right-click menu clicks before the 3D view has recentred**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | e2e/context-menu-3d.e2e.ts, the column case: after the roof is clicked the 3D view recentres on the building in the next frame, and the other column is at the test's point only in that view. A fast run right-clicks in the old picture, where that point is the building's floor, and gets the building's menu. The app acts on what it shows; the test is at fault |
| **Reproduce** | npx playwright test context-menu-3d -g 'on a column' --repeat-each=15, one worker: on 2026-12-22 every one of 11 runs with main's code failed at the second 'Column' (Received: Shed). CI passed |
| **Check** | The case passes 20 times in a row, alone and under load, with its assertions and timeouts unchanged |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | 0.5 h | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-077-t01"></a>B-077-T01 — Let the column case click only in a drawn, recentred view | 0.5 h | 0 h | Completed | PR #375 implemented |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-077.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-077-T01: PR #375 implemented. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-078"></a>[🐞 B-078](#top)

**The assistant cuts the height of a structure to 6 metres**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | normalizeCommands limits every height to 0.3 to 6 metres, a range for doors and windows, also for add_structure. A pilot who asks the assistant for a silo 12 metres high, or a chimney of 30, gets one of 6 metres, and the reply can still say 12 |
| **Reproduce** | normalizeCommands([{ op: 'add_structure', structure: 'silo', height: 12 }]) returns height 6 (src/app/core/ai-commands.ts, the list with ['height', 0.3, 6]). Found on 2026-12-22 by the evaluation pack's builder (F-057-T02), which refuses an expected command the app would change |
| **Check** | A structure gets the height asked for, within a range that fits structures; doors and windows keep theirs; a test covers both |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | 0.5 h | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-078-t01"></a>B-078-T01 — Give a structure's height its own range | 0.5 h | 0 h | Completed | PR #365 recorded; PR #374 recorded |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-078.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-078-T01: PR #365 recorded; PR #374 recorded. — |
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
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: B-081-T01 — Share the browser tests over the four parts by their time (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Playwright splits the 86 browser tests evenly by number, in file name order, so the longest ones (showcase, takeoff-pad-3d, takeoff-pad, warehouse-visual, studio-layout) all run in part 4. A pull request waits for that part. |
| **Reproduce** | Five full pull request runs of 2026-12-22 and 23 (main runs no browser tests): part 4 took 24, 15, 24, 21 and 24 minutes, the others 6 to 17. In #371, part 4 took 25 minutes and the others 8 to 10; its log shows 24.2 minutes for 21 tests. |
| **Check** | In three full runs in a row no part takes more than 1.5 times the shortest one, and the four parts together still run every test once. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-081-t01"></a>B-081-T01 — Share the browser tests over the four parts by their time | — | 0 h | 1 h | Implemented; verification pending | maintenance | PR #372 recorded; PR #386 opened by NERV from coding/b-081-t01-5d53640a; PR #395 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 1 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-081.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-081-T01: PR #372 recorded; PR #386 opened by NERV from coding/b-081-t01-5d53640a; PR #395 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-23 |
| Verification | Pending |
| Reviewed | 2026-12-23 |

</details>

---

### <a id="b-083"></a>[🐞 B-083](#top)

**The assistant sends the bando's name, which can be its address, to the AI server**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | With the provider Server / home PC, every message carries the bando's name. The name can be the street address or the clicked coordinates (B-065), and a bando's coordinates are the pilot's secret. The model does not need it, and the panel only says that messages and the building list are sent |
| **Reproduce** | buildContext in src/app/core/ai-prompt.ts starts with the site's name; AiService.send puts it in the system message that serverChat posts. Read on 2026-12-28 |
| **Check** | A test gives the bando an invented address as its name and finds it in no request to the server; it fails before the fix. The panel's text names what is sent: the messages, and the buildings and structures with their names |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | — | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-083-t01"></a>B-083-T01 — The assistant sends the bando's name, which can be its address, to the AI server | — | 0 h | Completed | PR #400 opened by NERV from coding/b-083-t01-a951e6ee; PR #407 derived closing 2026-12-29 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-083.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-083-T01: PR #400 opened by NERV from coding/b-083-t01-a951e6ee; PR #407 derived closing 2026-12-29. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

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

### <a id="b-086"></a>[🐞 B-086](#top)

**The README does not name Export 3D nor the moments inside a solid**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | 🤖 | — | — |

💻 **→** Next: B-086-T01 — Describe Export 3D and the moments inside a solid (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Two features on main since 2026-12-22 are missing from the README, and from the area notes: Export 3D (a .glb, an .stl and a JSON for a simulator, F-064) and the Path panel's list of moments where the replay goes through a solid (F-041). The impact map asks for both with a new feature. |
| **Reproduce** | Search README.md and docs/agents/areas for 'Export 3D', '.glb' or 'inside a solid': nothing. |
| **Check** | The README says what both do, and the sharing and flights area notes name core/flight/solid-stretches.ts and three/mesh-export.ts, with what a hidden bando's export leaves out. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-086-t01"></a>B-086-T01 — Describe Export 3D and the moments inside a solid | — | 0 h | 0 h | Implemented; verification pending | maintenance | PR #392 recorded; PR #412 built |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-086.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-086-T01: PR #392 recorded; PR #412 built. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

</details>

---

### <a id="b-087"></a>[🐞 B-087](#top)

**A bando file with a malformed part is accepted and then cannot be drawn**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | sanitizeSpec (core/site-spec.ts) checks basements, structures, terrain and layers of an imported file, but takes building floors, free-standing walls and pads as they are. A file with a malformed one is imported and saved, and then building its 3D model throws each time it is opened. |
| **Reproduce** | Checked 2026-12-28 with sanitizeSpec and buildSiteFromSpec: a building without levels, an inner wall written as { a, c }, a wall without its ends and a pad that is null are each accepted, and the model then throws a TypeError. e2e/press-after-pick.e2e.ts uses the inner wall case on purpose. |
| **Check** | Each of the four files is either refused with the message for an invalid file or opens without its malformed part, with a test per case that fails before the fix; every example and an exported bando still import unchanged. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | — | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-087-t01"></a>B-087-T01 — Check floors, walls and pads of an imported bando file | — | 0 h | Completed | PR #392 recorded; PR #401 opened by NERV from coding/b-087-t01-b43aec23; PR #407 derived closing 2026-12-29 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-087.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-087-T01: PR #392 recorded; PR #401 opened by NERV from coding/b-087-t01-b43aec23; PR #407 derived closing 2026-12-29. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

</details>

---

### <a id="b-082"></a>[🐞 B-082](#top)

**The AI proxy's limits have no test and are not complete**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟡 Medium | 1.5 h | — | — | 🤖 | — | — |

💻 **→** Next: B-082-T01 — The AI proxy's limits have no test and are not complete (Implemented; verification pending).

| | |
|---|---|
| **Issue** | tools/ai-proxy.php adds a paid key to each request. No test runs its limits, and they are not complete. The exact points are in the owner's private note, not here. Also, a block description asks for a longer answer than the proxy allows, so the answer can be cut |
| **Reproduce** | No test file names tools/ai-proxy.php. Read in the code on 2026-12-28; not run |
| **Check** | A test runs the proxy against a local stand-in, like tools/overpass-proxy.test.mjs, and proves each limit and refusal the page docs/security/threats.md names, one of them for the whole day, and that a block answer of the length the app asks for arrives whole. The owner's private note lists the exact cases; each defect's test fails before its fix |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="b-082-t01"></a>B-082-T01 — The AI proxy's limits have no test and are not complete | — | 0 h | 1.5 h | Implemented; verification pending | maintenance | PR #398 tests first, then the repair |
| 🟡 Medium | **Total** | — | 0 h (0 of 1 steps recorded) | 1.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-082.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-082-T01: PR #398 tests first, then the repair. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-28 |
| Verification | Pending |
| Reviewed | 2026-12-28 |

</details>

---

### <a id="b-071"></a>[🐞 B-071](#top)

**The push guard is not installed in the owner's clone**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.25 h owner | — | — | — | — | 🤔 |

🧑 **→** Next: [🤔](owner-checks.md#b-071-push-guard-in-this-clone-decision) B-071-T01 — Owner decides whether the push guard is installed in this clone (Planned).

| | |
|---|---|
| **Issue** | OpenBando's clone on the owner's Mac has no pre-push hook, so git there does not refuse a push to main, a forced push or an archive rewrite; 11 of the 13 project clones have it (2026-12-22). The tool, tools/guard.mjs, is in the repository, and check:freshness reports the missing hook. Hooks belong to a clone, so no PR can bring it. Related: project-harness:F-166 (the guard's Claude Code adapter, also the owner's decision) |
| **Reproduce** | node tools/guard.mjs status in the clone says: Guard not installed |
| **Check** | The owner's answer and its date are recorded; after a yes, node tools/guard.mjs status in the clone says it is installed (undo: delete .git/hooks/pre-push) |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | Who | PRs |
|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="b-071-t01"></a>B-071-T01 — Owner decides whether the push guard is installed in this clone | — | 0 h | 0 h agent + 0.25 h owner | Planned | maintenance | [🤔](owner-checks.md#b-071-push-guard-in-this-clone-decision) | PR #360 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.25 h owner | 0 of 1 completed | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-071.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-071-T01: PR #360 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

## Features and limitations

### <a id="f-001"></a>[✨ F-001](#top)

**Cut/Wing for diagonal basement outlines**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | Cut and Wing on diagonal basement outlines. |
| **Reproduce** | Editor: a building with a diagonal basement, Indoors −1, Cut and Wing; save, export, import. [Owner checks](owner-checks.md#f-001-cut-and-wing-on-diagonal-basements). |
| **Check** | The edits work and the outline survives saving and importing. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | 0.25 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0 h | 2 of 2 completed | |

<details><summary>Done steps (2)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-001-t01"></a>F-001-T01 — Agent checks Cut and Wing on a diagonal basement, then save and import | — | 0 h | Completed | PR #370 recorded; PR #373 agent check, evidence |
| — | <a id="f-001-t02"></a>F-001-T02 — Record the F-001 result and close or reopen | 0.25 h | 0 h | Completed | PR #373 agent check, evidence |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-001.md) · [Notes](work/notes/F-001/)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-001-T01: PR #370 recorded; PR #373 agent check, evidence · F-001-T02: PR #373 agent check, evidence. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-27 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-065"></a>[✨ F-065](#top)

**Reconcile Harness v14.1.0 (hand-built UI baseline)**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | Harness v14.1.0 (2026-12-14) is a minor: check:conventions can report hand-built UI the shared library's role map lists (conventions.uiRoles) and hold it to docs/ui-baseline.json, which every reconcile lowers; copied tools and procedure pages changed (procedure pages split by trigger, work:close outcome fix). This repository is on 14.0.0 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update and the adapted pages to reconcile |
| **Check** | check-harness --strict matches v14.1.0; checks and CI green |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | — | 0 h (0 of 2 steps recorded) | 0 h | 2 of 2 completed | |

<details><summary>Done steps (2)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-065-t01"></a>F-065-T01 — Copy the changed files from v14.1.0, carry the adapted diffs, move the stamp | — | 0 h | Completed | PR #328 Harness v14.1.0 reconcile |
| — | <a id="f-065-t02"></a>F-065-T02 — Point conventions.uiRoles at Bricks' role map and write the first docs/ui-baseline.json | — | 0 h | Completed | PR #328 Harness v14.1.0 reconcile; PR #382 recorded; PR #396 recorded; PR #407 derived closing 2026-12-29 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-065.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-065-T01: PR #328 Harness v14.1.0 reconcile · F-065-T02: PR #328 Harness v14.1.0 reconcile; PR #382 recorded; PR #396 recorded; PR #407 derived closing 2026-12-29. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### <a id="f-033"></a>[✨ F-033](#top)

**Full impact map: chains, content, couplings, outside the repository, as a readable page**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟡 Medium | 1.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-033-T01 — Agent compares the impact map with the code and lists what is missing (Implemented; verification pending).

| | |
|---|---|
| **Issue** | The impact map is meant to list everything that follows a change. |
| **Reproduce** | docs/agents/impact-map.md. |
| **Check** | Say what is missing or wrong. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | PRs |
|---|---|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-033-t01"></a>F-033-T01 — Agent compares the impact map with the code and lists what is missing | — | 0 h | 0.5 h | Implemented; verification pending | — | [F-033-T02](#f-033-t02) | maintenance | PR #370 recorded; PR #385 opened by NERV from coding/f-033-t01-8dca71e3; PR #395 recorded |
| 🟢 Small | <a id="f-033-t02"></a>F-033-T02 — Apply the owner's impact map corrections | 1 h | 0 h | 1 h | Planned | [F-033-T01](#f-033-t01) | — | maintenance | — |
| 🟡 Medium | **Total** | 1 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 1.5 h | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-033.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-033-T01: PR #370 recorded; PR #385 opened by NERV from coding/f-033-t01-8dca71e3; PR #395 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-29 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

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

### <a id="f-058"></a>[✨ F-058](#top)

**Reconcile to the current 🦺 Harness release, with built backlog views**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟡 Medium | 1.5 h | `bricks:F-062-T01` | — | 🤖 | — | — |

💻 **→** Next: F-058-T04 — The axe pass per route in the browser suite (Implemented; verification pending).

| | |
|---|---|
| **Issue** | 🦺 Harness F-140 (NERV owner 2026-12-10, "yes"): every project stops committing docs/BACKLOG.md and builds it on the backlog-views branch, so parallel PRs no longer conflict on it; this project was on Harness 10.27.0. F-058-T01 reconciles to the published 12.7.0 now (#312), so the weekly maintenance review, the audit and CI pass again; built views and the UI baseline follow in F-058-T02, records as JSON in F-058-T03, the axe pass per route in F-058-T04. |
| **Reproduce** | `npm run check:freshness` reports the harness release behind. |
| **Check** | `F-058-T01`: reconciled to v12.7.0, timed, maintenance review and audit recorded; check:fast and the tests pass. `F-058-T02`: reconciled to the release that ships project-harness:F-140-T01 and F-139-T04; docs/BACKLOG.md no longer tracked, ignored and published on backlog-views; docs/ui-baseline.json checked in CI. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | PRs |
|---|---|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-058-t04"></a>F-058-T04 — The axe pass per route in the browser suite | 2 h | 0 h | 0 h | Implemented; verification pending | — | — | maintenance | PR #390 opened by NERV from coding/f-058-t04-4e80ad99; PR #395 recorded |
| 🟡 Medium | <a id="f-058-t02"></a>F-058-T02 — Built backlog views and the UI baseline | 1.5 h | 0 h | 1.5 h | Planned | `bricks:F-062-T01` | — | maintenance | PR #320 reconciled to 13.1.1: records as JSON, built views, required checks; UI baseline waits on project-harness:F-139-T04; PR #343 closing sweep 2026-12-21; PR #396 recorded |
| 🟡 Medium | **Total** | 8.5 h | 0 h (0 of 4 steps recorded) | 1.5 h | 2 of 4 completed | | | | |

<details><summary>Done steps (2)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-058-t01"></a>F-058-T01 — Reconcile to Harness 12.7.0 | 2 h | 0 h | Completed | PR #334 closing sweep |
| — | <a id="f-058-t03"></a>F-058-T03 — Records as JSON and prose, with feature plans and the queue order | 3 h | 0 h | Completed | PR #320 featurePlans on, records migrated to JSON and prose, order: queue with backlog-queue adopted |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-058.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-058-T01: PR #334 closing sweep · F-058-T02: PR #320 reconciled to 13.1.1: records as JSON, built views, required checks; UI baseline waits on project-harness:F-139-T04; PR #343 closing sweep 2026-12-21; PR #396 recorded · F-058-T03: PR #320 featurePlans on, records migrated to JSON and prose, order: queue with backlog-queue adopted · F-058-T04: PR #390 opened by NERV from coding/f-058-t04-4e80ad99; PR #395 recorded. — |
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
| 🔴 Open | 🔶 P2 | 🟡 Medium | 2 h | — | — | 🤖 | — | — |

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
| 🟢 Small | <a id="f-098-t03"></a>F-098-T03 — Update domutils in the lock | — | 0 h | 0.25 h | Planned | maintenance | — |
| 🟢 Small | <a id="f-098-t04"></a>F-098-T04 — Close the finished records | — | 0 h | 0.5 h | Planned | maintenance | — |
| 🟢 Small | <a id="f-098-t05"></a>F-098-T05 — Export 3D says when a file could not be written | — | 0 h | 0.25 h | Implemented; verification pending | maintenance | PR #411 built |
| 🟡 Medium | **Total** | 1.5 h (1 of 5 steps) | 0 h (0 of 5 steps recorded) | 2 h | 1 of 5 completed | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-098-t01"></a>F-098-T01 — Copy the changed files from v14.9.0, reconcile the adapted ones and move the stamp | 1.5 h | 0 h | Completed | PR #343 recorded (audit 2026-12-21); PR #347 recorded; PR #369 closing sweep 2026-12-23 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-098.md) · [Notes](work/notes/F-098/)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-098-T01: PR #343 recorded (audit 2026-12-21); PR #347 recorded; PR #369 closing sweep 2026-12-23 · F-098-T02: PR #343 recorded (audit 2026-12-21) · F-098-T05: PR #411 built. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-21 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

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

### <a id="f-057"></a>[✨ F-057](#top)

**Gauntlet pack for the site-edit assistant (openbando-v1), Italian and English**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.5 h agent + 0.25 h owner | — | — | ⏳ | — | 🤔 |

🧑 **→** Next: [🤔](work/records/F-057.md) F-057-T03 — Owner approves the first model run (Planned).

| | |
|---|---|
| **Issue** | The assistant offers six models (`AI_MODELS`, `src/app/services/ai.service.ts:21`; the review counted four) and any OpenAI-compatible server, and no case says which of them turns a request into the right commands (`{reply, commands}`, at most 8 of about 40 operations). The pilot types requests in Italian too, so every case set includes Italian phrasings. Owner decision 2026-11-26 in chat: "ok to all" (accepts proposal 1 of the shared-asset review, coordinator:F-016-T07); same message: "nerv and all modules will need to work with Italian". |
| **Reproduce** | `ls evals/gauntlet` finds nothing; no pin of `@voidbrain/gauntlet-protocol`; `src/app/core/ai-prompt.ts` has English examples only. |
| **Check** | `evals/gauntlet/openbando-v1.json`, model layer, regression and holdout splits, Italian and English requests over invented sites, graded on the normalised commands with `reply` ignored and positions within a tolerance (json-match, gauntlet-protocol:F-032, or a project runner that applies `normalizeCommands` then compares); `gauntlet validate` in CI from a pinned devDependency; the block-from-description skip recorded (the pilot reviews every block and `sanitizeBlock` bounds it); an owner-approved first run of the base models through Ollama sets the recommended entry in `AI_MODELS`, the page saying the quantisation differs from WebLLM's 4-bit MLC builds. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-057-t03"></a>F-057-T03 — Owner approves the first model run | 0 h | 0 h | 0 h agent + 0.25 h owner | Planned | — | [F-057-T04](#f-057-t04) | maintenance | [🤔](work/records/F-057.md) | PR #324 2026-12-13 gap review proposals 7, 16 |
| 🟢 Small | <a id="f-057-t04"></a>F-057-T04 — First run and the recommended entry in AI&#95;MODELS | 0.5 h | 0 h | 0.5 h | Planned | [F-057-T03](#f-057-t03) | — | maintenance | ⏳ 🤖 | — |
| 🟢 Small | **Total** | 3 h | 0 h (0 of 4 steps recorded) | 0.5 h agent + 0.25 h owner | 2 of 4 completed | | | | | |

<details><summary>Done steps (2)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-057-t01"></a>F-057-T01 — Pin gauntlet-protocol, validate in CI, record the skip and the grader route | 1 h | 0 h | Completed | PR #364 implemented |
| — | <a id="f-057-t02"></a>F-057-T02 — Command and clarification cases, Italian and English | 1.5 h | 0 h | Completed | PR #365 implemented; PR #369 closing sweep 2026-12-23 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-057.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-057-T01: PR #364 implemented · F-057-T02: PR #365 implemented; PR #369 closing sweep 2026-12-23 · F-057-T03: PR #324 2026-12-13 gap review proposals 7, 16. — |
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
| 🔴 Open | 🔹 P3 | 🟡 Medium | 2 h | `bricks:F-056-T01` | [F-060-T03](#f-060-t03) | ⏳ | — | — |

💻 **→** Next: F-059-T01 — Adopt bx-floating-panel for every floating panel and remove app-panel's own drag and collapse code (Planned).

| | |
|---|---|
| **Issue** | Owner 2026-12-13 ~22:30 (via the coordinator): 'a floating panel you can drag and minimize by clicking its title bar, keeping its position. OpenBando already has something similar that isn't from Bricks'. OpenBando's floating windows are its own app-panel (src/app/ui/panel/panel.ts); Bricks first (F-058-T02: Bricks adopted where it is missing) asks for the shared part once Bricks has it. |
| **Reproduce** | src/app/ui/panel/panel.ts builds the drag, collapse and position memory by hand; no @voidbrain/bricks part is used |
| **Check** | Every floating panel is a bricks:F-056-T01 bx-floating-panel (in the Bricks release that publishes it): drag, minimise, remembered position and stacking unchanged for the user, the transparent and tips buttons in its header actions; app-panel's own drag, collapse and position code removed with its tests moved to the new wiring; e2e and axe pass; ui-baseline counts do not rise |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas |
|---|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-059-t01"></a>F-059-T01 — Adopt bx-floating-panel for every floating panel and remove app-panel's own drag and collapse code | — | 0 h | 2 h | Planned | `bricks:F-056-T01` | [F-060-T03](#f-060-t03) | editor |
| 🟡 Medium | **Total** | — | 0 h (0 of 1 steps recorded) | 2 h | 0 of 1 completed | | | |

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

### <a id="f-021"></a>[✨ F-021](#top)

**Move the take-off pad in the editor**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | Move the take-off pad in the editor. |
| **Reproduce** | Select and drag the take-off pad slab in editor 3D, including onto the raised greenhouse. |
| **Check** | The slab itself drags with live preview, remains visible on drop, and moves in one undo step. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | 4 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0 h | 2 of 2 completed | |

<details><summary>Done steps (2)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-021-t01"></a>F-021-T01 — Three take-off pad drag fixes: live 3D preview, drag the pad itself, pad on a raised building | 4 h | 0 h | Completed | PR #356 three drag fixes; PR #360 closed |
| — | <a id="f-021-t02"></a>F-021-T02 — Agent checks the three take-off pad fixes on the live site | — | 0 h | Completed | PR #360 recorded; PR #370 recorded; PR #373 agent check, evidence |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-021.md) · [Notes](work/notes/F-021/)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-021-T01: PR #356 three drag fixes; PR #360 closed · F-021-T02: PR #360 recorded; PR #370 recorded; PR #373 agent check, evidence. — |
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
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-039-T01 — Browser and combined coverage in the coverage table (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Coverage of the browser tests in the coverage table. |
| **Reproduce** | Run unit and Chromium browser coverage, then generate the coverage table; repeat without browser coverage configured. |
| **Check** | Configured projects show unit/browser/combined coverage; unconfigured projects retain current output and warning-only behaviour. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-039-t01"></a>F-039-T01 — Browser and combined coverage in the coverage table | 4 h | 0 h | 0.5 h | Implemented; verification pending | maintenance | PR #382 recorded |
| 🟢 Small | **Total** | 4 h | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-039.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-039-T01: PR #382 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-30 |
| Verification | Pending |
| Reviewed | 2026-12-26 |

</details>

---

### <a id="f-043"></a>[✨ F-043](#top)

**Line tools also draw by click A, live preview, click B (keeping the drag)**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | Line tools also draw by click A, live preview, click B (keeping the drag). |
| **Reproduce** | Editor: Fence, Wall, Road, Water line, Tunnel and Bridge; click A, move, click B; also drag. |
| **Check** | Both gestures draw once with live preview; Esc/right-click cancels the pending segment. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | 6 h | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-043-t01"></a>F-043-T01 — Line tools draw by click A, live preview, click B, keeping the drag | 6 h | 0 h | Completed | PR #377 implemented |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-043.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-043-T01: PR #377 implemented. — |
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
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | 🤖 | — | — |

💻 **→** Next: F-056-T02 — Write the threat map (Implemented; verification pending).

| | |
|---|---|
| **Issue** | openbando: `tools/ai-proxy.php` adds a paid key server-side, so a visitor's input reaches a model through a key the visitor never sees. NERV keeps a threat map (OWASP LLM top 10 rows, each citing a test or a gap record) and a checker (`tools/check-threat-map.mjs`, `docs/security/agentic-threats.md`); no other repository has either. NERV's map still cites closed records as gaps (report N6), so the checker here also fails on a gap that cites a closed record. Evidence: [NERV practices transfer report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md), inventory 10; class B item B1; N6. Owner decision 2026-11-26 in chat: "NERV practices inventory accept all" (all 22 proposals of the [report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md); this record is proposal 18). |
| **Reproduce** | Search openbando for a threat map or a security page naming prompt injection, tool or key misuse: none. |
| **Check** | A short threat map lists each applicable LLM top 10 risk with the test or the gap record that covers it, and a checker in CI fails on a row without either and on a gap that cites a closed record (F-056-T01, F-056-T02). The map covers the proxy first: input limits, key exposure, cost abuse and output handling. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-056-t02"></a>F-056-T02 — Write the threat map | 1.5 h | 0 h | 0 h | Implemented; verification pending | maintenance | PR #387 opened by NERV from coding/f-056-t02-65e043c2; PR #395 recorded |
| 🟢 Small | **Total** | 2.5 h | 0 h (0 of 2 steps recorded) | 0 h | 1 of 2 completed | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-056-t01"></a>F-056-T01 — Threat-map checker with the closed-gap rule | 1 h | 0 h | Completed | PR #357 checker; PR #360 closed |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-056.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-056-T01: PR #357 checker; PR #360 closed · F-056-T02: PR #387 opened by NERV from coding/f-056-t02-65e043c2; PR #395 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-11-26 |
| Verification | Pending |
| Reviewed | 2026-12-21 |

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
| PR / evidence | Steps: F-041-T01: PR #361 detector and list; PR #369 closing sweep 2026-12-23. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-30 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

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

### <a id="f-060"></a>[✨ F-060](#top)

**OpenBando moves to 🧱 Bricks, part by part**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟣 Very large | 11.5 h agent + 0.5 h owner | [F-059-T01](#f-059-t01) | — | 🤖 | ⏳ 🧑‍🔧 | — |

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
| 🟢 Small | <a id="f-060-t07"></a>F-060-T07 — three and its types to 0.187 | — | 0 h | 1 h | Implemented; verification pending | — | — | maintenance | 🤖 | PR #394 recorded |
| 🟡 Medium | <a id="f-060-t03"></a>F-060-T03 — Buttons and icon buttons move to Bricks | — | 0 h | 3 h | Planned | [F-060-T02](#f-060-t02), [F-059-T01](#f-059-t01) | [F-060-T04](#f-060-t04) | maintenance | ⏳ 🤖 | — |
| 🟡 Medium | <a id="f-060-t04"></a>F-060-T04 — Inputs, selects, toggles and checkboxes move to Bricks | — | 0 h | 3 h | Planned | [F-060-T03](#f-060-t03) | [F-060-T05](#f-060-t05) | maintenance | ⏳ 🤖 | — |
| 🟡 Medium | <a id="f-060-t05"></a>F-060-T05 — Tabs and toasts move to Bricks | — | 0 h | 1.5 h | Planned | [F-060-T04](#f-060-t04) | [F-060-T06](#f-060-t06) | maintenance | ⏳ 🤖 | — |
| 🟢 Small | <a id="f-060-t06"></a>F-060-T06 — Owner: the app looks and works as before | — | 0 h | 0 h agent + 0.5 h owner | Planned | [F-060-T05](#f-060-t05) | — | maintenance | ⏳ 🧑‍🔧 | — |
| 🟣 Very large | **Total** | — | 0 h (0 of 7 steps recorded) | 11.5 h agent + 0.5 h owner | 1 of 7 completed | | | | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-060-t01"></a>F-060-T01 — Map OpenBando's hand-built parts and tokens to Bricks | — | 0 h | Completed | PR #362 opened by NERV |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-060.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-060-T01: PR #362 opened by NERV · F-060-T07: PR #394 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-13 |
| Verification | Pending |
| Reviewed | 2026-12-13 |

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
| **Reproduce** | Fly the [survey flight](../tools/prototypes/video-cloud/README.md#survey-flight-the-owners-step) over a bando, then run `colmap.sh` on its video and log (auto-sync, COLMAP, placement by the log, score). |
| **Check** | The survey flight gives one connected model placed by the log, walls spreading under about 0.5 m and parallel walls at the bando's measured sizes; only then an editor reference layer is built. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-053-t02"></a>F-053-T02 — Owner flies one survey pass with video, blackbox and GPS | — | 0 h | 0 h agent + 1 h owner | Planned | — | [F-053-T03](#f-053-t03) | replay | [🧑‍🔧](../tools/prototypes/video-cloud/README.md#survey-flight-the-owners-step) | — |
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
| PR / evidence | Steps: F-053-T03: PR #290 the script takes any flight. — |
| Components | — |
| Decisions | — |
| Opened | 2026-11-24 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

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
