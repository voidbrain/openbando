# OpenBando backlog

Full review: 31 October 2026 against main `3f7b844` (#275); its CI 41245176140 and CodeQL passed. [Full audit](audits/2026-10-31-full-openbando.md) records current findings and limits.

Current work ledger, reviewed 22 December 2026 against main `573e68d` (#343, merged on green CI; [full audit 2026-12-21](audits/2026-12-21-full.md), [security, delivery and backlog audit 2026-12-22](audits/2026-12-22-security-delivery-backlog.md)). [Rules](BACKLOG-RULES.md) · [Archive](archive/backlog-2026.md) · [Reading the records](#how-to-use-this-file).

## Bugs and reliability

### <a id="b-065"></a>[🐞 B-065](#top)

**A hidden export keeps the bando's name, which can be the street address or the clicked coordinates**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔺 P1 | 🟡 Medium | 1.5 h agent + 0.25 h owner | — | — | 🤖 | — | 🤔 |

💻 **→** Next: B-065-T01 — Drop the bando's name from every hidden export and its file name (Planned).

| | |
|---|---|
| **Issue** | Export hidden (and any export of a hidden bando) keeps the bando's own name in the JSON and in the file name. The name often comes from the map: the search fills it with the first part of the geocoder's label (a street, a building), and Alt+click on the 3D scene names the bando with the reverse-geocoded address or, when that lookup fails, with the clicked latitude and longitude. The button promises a copy without its place: no map, no map names, no GPS landmarks |
| **Reproduce** | shareCopy (src/app/core/share.ts) on a spec whose name is a geocoder label, privacy hidden: the copy's name is unchanged (run 2026-12-22 on 573e68d); SiteService.exportShared builds the file name from spec.name; the names come from bando-editor.ts pick2 and SiteService.generateFromPoint |
| **Check** | No hidden export carries the bando's name or a pair of coordinates, in the file or the file name, also for bandos saved before the fix; each test fails before its fix. The owner's answer on Alt+click (B-065-T02) is recorded |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | Who | PRs |
|---|---|---|---|---|---|---|:---:|---|
| 🟡 Medium | <a id="b-065-t01"></a>B-065-T01 — Drop the bando's name from every hidden export and its file name | — | 0 h | 1.5 h | Planned | editor | 🤖 | PR #350 recorded; PR #348 fix: shared copy and simulator log; PR #342 fix: 3D export |
| 🟢 Small | <a id="b-065-t02"></a>B-065-T02 — Owner decides whether Alt+click may send the clicked coordinates to the geocoder | — | 0 h | 0 h agent + 0.25 h owner | Planned | editor | [🤔](work/records/B-065.md) | PR #350 recorded |
| 🟡 Medium | **Total** | — | 0 h (0 of 2 steps recorded) | 1.5 h agent + 0.25 h owner | 0 of 2 completed | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-065.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-065-T01: PR #350 recorded; PR #348 fix: shared copy and simulator log; PR #342 fix: 3D export · B-065-T02: PR #350 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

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

### <a id="b-072"></a>[🐞 B-072](#top)

**Enter on a button also arms the simulator**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | ShortcutsService arms or disarms the simulator on every Enter outside a text field, so Enter on a focused button does both: it presses the button and arms the simulator. The next one disarms it and adds a simulator flight, which becomes the active flight in place of the pilot's own (found on Adjust position and on the moments inside a solid, review of #361) |
| **Reproduce** | Load a flight, move the focus to Adjust position with Tab, press Enter, finish, and press Enter on it again: the toast says Armed, then Sim flight 1 is the active flight |
| **Check** | Enter on a focused button only presses it; Enter elsewhere still arms the simulator |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | 0.5 h | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="b-072-t01"></a>B-072-T01 — Enter on a focused button only presses it | 0.5 h | 0 h | Completed | PR #361 fix; PR #366 derived closing 2026-12-23 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-072.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-072-T01: PR #361 fix; PR #366 derived closing 2026-12-23. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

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
| 🟢 Small | <a id="b-062-t01"></a>B-062-T01 — Copy the work-usage tools and pages from the release that fixes project-harness:B-142 | — | 0 h | 0.5 h | Planned | maintenance | PR #320 opened at the 13.1.1 reconcile; PR #343 closing sweep 2026-12-21 |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-062.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-062-T01: PR #320 opened at the 13.1.1 reconcile; PR #343 closing sweep 2026-12-21. — |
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
| 🔴 Open | 🔹 P3 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: B-068-T01 — Expire the cache, cap it and limit requests in the map-data proxy (Ready).

| | |
|---|---|
| **Issue** | tools/overpass-proxy.php caches each answer under overpass-cache and never deletes one (an old file is only not served as fresh). Each file covers an area a pilot framed, so the host gathers the places. A request with no Origin header passes the site check and nothing limits its rate, so anyone can fill the disk or spend the host's allowance at Overpass. tools/ai-proxy.php has a token and a limit; this one has neither. Whether a copy is deployed is not known |
| **Reproduce** | Read tools/overpass-proxy.php: the Origin test applies only when the header is set; no unlink and no counter in the file (static reading 2026-12-22, not run) |
| **Check** | Expired cache files are deleted, the cache has a size limit, requests are limited per address like ai-proxy.php, the cache folder is not served by the web server, and the header comment says what the host stores |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-068-t01"></a>B-068-T01 — Expire the cache, cap it and limit requests in the map-data proxy | — | 0 h | 1 h | Ready | maintenance | PR #350 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 1 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-068.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-068-T01: PR #350 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-069"></a>[🐞 B-069](#top)

**Two browser tests read the plan before it has redrawn**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: B-069-T01 — Wait for the redrawn plan in two browser tests (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Two browser tests read the plan once, right after a click, and sometimes before Angular has redrawn it. `e2e/takeoff-pad.e2e.ts` ("the take-off pad can be selected, dragged and moved from the ground menu") then finds the pad at its old spot, 20.09 px away where 6 are allowed. `e2e/basement-vertices-3d.e2e.ts` reads no knobs at all after the switch back to 2D, and its check that the outline changed passes on that empty text. The product is right: the pad stands exactly under the click on the next redraw, about 28 ms later. Either failure can stop any PR |
| **Reproduce** | On main's code, one browser, 2026-12-22: the first test with `--repeat-each=3` failed 1 of 3, the second with `--repeat-each=5` failed 3 of 5 |
| **Check** | Each test waits for what it reads (the pad under the click, the four knobs), with every tolerance unchanged, and passes 10 times in a row in one browser |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-069-t01"></a>B-069-T01 — Wait for the redrawn plan in two browser tests | — | 0 h | 0.25 h | Implemented; verification pending | editor | PR #353 fix |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.25 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-069.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-069-T01: PR #353 fix. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-070"></a>[🐞 B-070](#top)

**The simulated telemetry stops after about 9.5 seconds**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: B-070-T01 — Wrap the simulated yaw, warn about an --origin that can never match (Implemented; verification pending).

| | |
|---|---|
| **Issue** | tools/elrs_bridge.py --simulate sends the heading (0 to 360 degrees) as the yaw of a CRSF attitude frame, a signed 16-bit number of radians x 10000. Above about 188 degrees it does not fit, struct.pack fails and the simulation thread ends. The page stays connected with no new data |
| **Reproduce** | Run python tools/elrs_bridge.py --simulate, connect the page and wait 10 seconds: the drone stops and the terminal shows a struct.error |
| **Check** | The simulated flight keeps sending through full turns and for hours; a real heading above 188 degrees reads right; --origin with a trailing slash says what to write; sharing.md names the Origin check |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-070-t01"></a>B-070-T01 — Wrap the simulated yaw, warn about an --origin that can never match | 0.5 h | 0 h | 0.25 h | Implemented; verification pending | maintenance | PR #360 fix |
| 🟢 Small | **Total** | 0.5 h | 0 h (0 of 1 steps recorded) | 0.25 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-070.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-070-T01: PR #360 fix. — |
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
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: B-073-T01 — Space presses a focused button (Planned).

| | |
|---|---|
| **Issue** | RadioService prevents the default of every Space keydown outside a text field, because Space is the simulator's throttle, so Space does not press a focused button anywhere in the app. Keyboard users expect it to (WCAG 2.1.1; Enter works) |
| **Reproduce** | Move the focus to any button with Tab and press Space: nothing happens (review of #361, 2026-12-22) |
| **Check** | Space presses a focused button, and still raises the throttle when no button has the focus |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-073-t01"></a>B-073-T01 — Space presses a focused button | — | 0 h | 0.5 h | Planned | flying | PR #361 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-073.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-073-T01: PR #361 recorded. — |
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
| 🔴 Open | 🔹 P3 | 🟢 Small | 1 h | — | — | 🤖 | — | — |

💻 **→** Next: B-074-T01 — Panels open inside a narrow screen (Planned).

| | |
|---|---|
| **Issue** | Panels open at a fixed distance from the left or right edge (panel-defs.ts anchors, such as left 280 or right 360), so on a 390 px wide screen some open partly outside it |
| **Reproduce** | At 390 px wide open Flight path and the other panels from Views: some are partly outside the screen (review of #361, 2026-12-22) |
| **Check** | Every panel opens fully inside a 390 px wide screen, with its title bar and Close reachable |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-074-t01"></a>B-074-T01 — Panels open inside a narrow screen | — | 0 h | 1 h | Planned | replay | PR #361 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 1 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-074.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-074-T01: PR #361 recorded. — |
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
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: B-075-T01 — Find why the debug readout is missing after a floor click (Planned).

| | |
|---|---|
| **Issue** | The browser test for the basement controls fails now and then: after a click on the floor with Debug coordinates on, the readout never appears. Seen on a loaded Mac only; whether the test or the editor loses the click is not known yet |
| **Reproduce** | Run e2e/editor-regressions.e2e.ts with -g basement.controls --repeat-each=3: on 2026-12-22 one run in three failed at line 162 with main's code (bcb9e0a) and one in three with F-042-T01's change; the machine's load was above 50 |
| **Check** | The cause is named, and the test passes 10 times in a row with its assertions and timeouts unchanged |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-075-t01"></a>B-075-T01 — Find why the debug readout is missing after a floor click | — | 0 h | 0.5 h | Planned | editor | PR #363 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-075.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-075-T01: PR #363 recorded. — |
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
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: B-076-T01 — Declare the six tokens and check that every used token is declared (Planned).

| | |
|---|---|
| **Issue** | Six tokens of design-system/tokens.json are read with var() in the app, declared nowhere and without a fallback: --space-4, --space-8, --radius-box, --radius-control, --shadow-box and --danger-text. Those gaps, paddings, corners, a shadow and the colour of a selected measure are lost |
| **Reproduce** | grep -rnE 'var\\(--(space-4\|space-8\|radius-box\|radius-control\|shadow-box\|danger-text)' src finds uses in studio-panel.ts, fly-panel.ts, site-view.ts, features-panel.ts and bando-editor.html; src/styles.scss declares none of them. Read from the source, not looked at in a browser |
| **Check** | Every var() in src names a declared token or has a fallback, a check fails on a new one, and a before and after picture of the five places is in the PR |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-076-t01"></a>B-076-T01 — Declare the six tokens and check that every used token is declared | — | 0 h | 0.5 h | Planned | maintenance | PR #362 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-076.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-076-T01: PR #362 recorded. — |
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
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: B-078-T01 — Give a structure's height its own range (Planned).

| | |
|---|---|
| **Issue** | normalizeCommands limits every height to 0.3 to 6 metres, a range for doors and windows, also for add_structure. A pilot who asks the assistant for a silo 12 metres high, or a chimney of 30, gets one of 6 metres, and the reply can still say 12 |
| **Reproduce** | normalizeCommands([{ op: 'add_structure', structure: 'silo', height: 12 }]) returns height 6 (src/app/core/ai-commands.ts, the list with ['height', 0.3, 6]). Found on 2026-12-22 by the evaluation pack's builder (F-057-T02), which refuses an expected command the app would change |
| **Check** | A structure gets the height asked for, within a range that fits structures; doors and windows keep theirs; a test covers both |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-078-t01"></a>B-078-T01 — Give a structure's height its own range | — | 0 h | 0.5 h | Planned | editor | PR #365 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.5 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-078.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-078-T01: PR #365 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="b-079"></a>[🐞 B-079](#top)

**README matches the 3D context menu, the backlog cues, the harness and the solution**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: B-079-T01 — README matches the 3D context menu, the backlog cues, the harness and the solution (Implemented; verification pending).

| | |
|---|---|
| **Issue** | README.md says the 3D context menu is still to come (F-042-T01 built it), links a missing angular-cli-ghpages repository, keeps a pending mascot check that was accepted (docs/mascot/README.md says the same), describes backlog cues that no longer exist, names harness v3.1.1, says no MCP server and no coordinator are configured, and describes a Vite override package.json no longer has. |
| **Reproduce** | Read README.md beside the code, npm and the step records on origin/main (2026-12-23); compare with .mcp.json, package.json, docs/backlog/human-action.md and docs/archive/backlog-2026.md. |
| **Check** | None of these sentences is left; every link in the changed lines answers. |

**Steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="b-079-t01"></a>B-079-T01 — README matches the 3D context menu, the backlog cues, the harness and the solution | — | 0 h | 0.25 h | Implemented; verification pending | maintenance | PR #367 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 1 steps recorded) | 0.25 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-079.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: B-079-T01: PR #367 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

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

### <a id="f-065"></a>[✨ F-065](#top)

**Reconcile Harness v14.1.0 (hand-built UI baseline)**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-065-T02 — Point conventions.uiRoles at Bricks' role map and write the first docs/ui-baseline.json (Planned).

| | |
|---|---|
| **Issue** | Harness v14.1.0 (2026-12-14) is a minor: check:conventions can report hand-built UI the shared library's role map lists (conventions.uiRoles) and hold it to docs/ui-baseline.json, which every reconcile lowers; copied tools and procedure pages changed (procedure pages split by trigger, work:close outcome fix). This repository is on 14.0.0 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update and the adapted pages to reconcile |
| **Check** | check-harness --strict matches v14.1.0; checks and CI green |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-065-t02"></a>F-065-T02 — Point conventions.uiRoles at Bricks' role map and write the first docs/ui-baseline.json | — | 0 h | 0.5 h | Planned | maintenance | PR #328 Harness v14.1.0 reconcile |
| 🟢 Small | **Total** | — | 0 h (0 of 2 steps recorded) | 0.5 h | 1 of 2 completed | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-065-t01"></a>F-065-T01 — Copy the changed files from v14.1.0, carry the adapted diffs, move the stamp | — | 0 h | Completed | PR #328 Harness v14.1.0 reconcile |

</details>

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
| 🔴 Open | 🔶 P2 | 🟡 Medium | 3 h agent + 0.25 h owner | — | — | 🤖 | 🧑‍🔧 | — |

💻 **→** Next: F-040-T02 — Adjust position in the editor's 3D view (Planned).

| | |
|---|---|
| **Issue** | Adjust the replay drone's position in 3D, height included. |
| **Reproduce** | Villetta demo: Adjust position at 0:28, correct height, then replay about a metre onward; also try editor 3D. |
| **Check** | Height follows the intended pin blend without an unexplained reset; adjustment works in the agreed 3D views. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | Who | PRs |
|---|---|---|---|---|---|---|:---:|---|
| 🟡 Medium | <a id="f-040-t02"></a>F-040-T02 — Adjust position in the editor's 3D view | — | 0 h | 3 h | Planned | replay | 🤖 | — |
| 🟢 Small | <a id="f-040-t03"></a>F-040-T03 — Owner checks on the demo flight that a corrected height holds past 0:28 | — | 0 h | 0 h agent + 0.25 h owner | Planned | replay | [🧑‍🔧](owner-checks.md#f-040-a-corrected-height-holds) | — |
| 🟡 Medium | **Total** | 3 h (1 of 3 steps) | 0 h (0 of 3 steps recorded) | 3 h agent + 0.25 h owner | 1 of 3 completed | | | |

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
| PR / evidence | Steps: F-040-T01: PR #341 opened by NERV; PR #354 derived closing 2026-12-22. — |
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
| 🔴 Open | 🔶 P2 | 🟡 Medium | 2 h agent + 0.25 h owner | — | — | 🤖 | — | ⏳ 🤔 |

💻 **→** Next: F-057-T02 — Command and clarification cases, Italian and English (Implemented; verification pending).

| | |
|---|---|
| **Issue** | The assistant offers six models (`AI_MODELS`, `src/app/services/ai.service.ts:21`; the review counted four) and any OpenAI-compatible server, and no case says which of them turns a request into the right commands (`{reply, commands}`, at most 8 of about 40 operations). The pilot types requests in Italian too, so every case set includes Italian phrasings. Owner decision 2026-11-26 in chat: "ok to all" (accepts proposal 1 of the shared-asset review, coordinator:F-016-T07); same message: "nerv and all modules will need to work with Italian". |
| **Reproduce** | `ls evals/gauntlet` finds nothing; no pin of `@voidbrain/gauntlet-protocol`; `src/app/core/ai-prompt.ts` has English examples only. |
| **Check** | `evals/gauntlet/openbando-v1.json`, model layer, regression and holdout splits, Italian and English requests over invented sites, graded on the normalised commands with `reply` ignored and positions within a tolerance (json-match, gauntlet-protocol:F-032, or a project runner that applies `normalizeCommands` then compares); `gauntlet validate` in CI from a pinned devDependency; the block-from-description skip recorded (the pilot reviews every block and `sanitizeBlock` bounds it); an owner-approved first run of the base models through Ollama sets the recommended entry in `AI_MODELS`, the page saying the quantisation differs from WebLLM's 4-bit MLC builds. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | Who | PRs |
|---|---|---|---|---|---|---|---|---|:---:|---|
| 🟡 Medium | <a id="f-057-t02"></a>F-057-T02 — Command and clarification cases, Italian and English | 1.5 h | 0 h | 1.5 h | Implemented; verification pending | — | [F-057-T03](#f-057-t03) | maintenance | 🤖 | PR #365 implemented |
| 🟢 Small | <a id="f-057-t03"></a>F-057-T03 — Owner approves the first model run | 0 h | 0 h | 0 h agent + 0.25 h owner | Planned | [F-057-T02](#f-057-t02) | [F-057-T04](#f-057-t04) | maintenance | ⏳ 🤔 | PR #324 2026-12-13 gap review proposals 7, 16 |
| 🟢 Small | <a id="f-057-t04"></a>F-057-T04 — First run and the recommended entry in AI&#95;MODELS | 0.5 h | 0 h | 0.5 h | Planned | [F-057-T03](#f-057-t03) | — | maintenance | ⏳ 🤖 | — |
| 🟡 Medium | **Total** | 3 h | 0 h (0 of 4 steps recorded) | 2 h agent + 0.25 h owner | 1 of 4 completed | | | | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-057-t01"></a>F-057-T01 — Pin gauntlet-protocol, validate in CI, record the skip and the grader route | 1 h | 0 h | Completed | PR #364 implemented |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-057.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-057-T01: PR #364 implemented · F-057-T02: PR #365 implemented · F-057-T03: PR #324 2026-12-13 gap review proposals 7, 16. — |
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
| 🔴 Open | 🔶 P2 | 🟡 Medium | 3.5 h | `bricks:F-062-T01` | — | 🤖 | — | — |

💻 **→** Next: F-058-T04 — The axe pass per route in the browser suite (Ready).

| | |
|---|---|
| **Issue** | 🦺 Harness F-140 (NERV owner 2026-12-10, "yes"): every project stops committing docs/BACKLOG.md and builds it on the backlog-views branch, so parallel PRs no longer conflict on it; this project was on Harness 10.27.0. F-058-T01 reconciles to the published 12.7.0 now (#312), so the weekly maintenance review, the audit and CI pass again; built views and the UI baseline follow in F-058-T02, records as JSON in F-058-T03, the axe pass per route in F-058-T04. |
| **Reproduce** | `npm run check:freshness` reports the harness release behind. |
| **Check** | `F-058-T01`: reconciled to v12.7.0, timed, maintenance review and audit recorded; check:fast and the tests pass. `F-058-T02`: reconciled to the release that ships project-harness:F-140-T01 and F-139-T04; docs/BACKLOG.md no longer tracked, ignored and published on backlog-views; docs/ui-baseline.json checked in CI. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | PRs |
|---|---|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-058-t04"></a>F-058-T04 — The axe pass per route in the browser suite | 2 h | 0 h | 2 h | Ready | — | — | maintenance | — |
| 🟡 Medium | <a id="f-058-t02"></a>F-058-T02 — Built backlog views and the UI baseline | 1.5 h | 0 h | 1.5 h | Planned | `bricks:F-062-T01` | — | maintenance | PR #320 reconciled to 13.1.1: records as JSON, built views, required checks; UI baseline waits on project-harness:F-139-T04; PR #343 closing sweep 2026-12-21 |
| 🟡 Medium | **Total** | 8.5 h | 0 h (0 of 4 steps recorded) | 3.5 h | 2 of 4 completed | | | | |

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
| PR / evidence | Steps: F-058-T01: PR #334 closing sweep · F-058-T02: PR #320 reconciled to 13.1.1: records as JSON, built views, required checks; UI baseline waits on project-harness:F-139-T04; PR #343 closing sweep 2026-12-21 · F-058-T03: PR #320 featurePlans on, records migrated to JSON and prose, order: queue with backlog-queue adopted. — |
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
| 🔴 Open | 🔶 P2 | 🟡 Medium | 1.25 h | — | — | 🤖 | — | — |

💻 **→** Next: F-098-T01 — Copy the changed files from v14.9.0, reconcile the adapted ones and move the stamp (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Audit 2026-12-21: openbando is on Harness 14.2.2 while the template is at 14.9.0 (seven releases, 25 copied tools and pages changed); Grover and Hobo reconciled to 14.9.0 in the owner's full sweep of 2026-12-20, openbando did not. check:rule-load warns: always-loaded rules 3,914 tokens (budget 3,500), docs/backlog/records.md 2,017, docs/agents/areas/editor.md 3,102 and docs/agents/areas/flights.md 2,599 (budget 2,000 each). |
| **Reproduce** | npm run check:freshness lists the template files changed since v14.2.2; npm run check:rule-load prints the four budget warnings. |
| **Check** | check-harness --strict matches v14.9.0 (or the newest release then), every copied file byte-identical with the tag, adapted files carry the template diff with every project line kept; check:rule-load passes with no budget warning; checks and CI green. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | PRs |
|---|---|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-098-t01"></a>F-098-T01 — Copy the changed files from v14.9.0, reconcile the adapted ones and move the stamp | 1.5 h | 0 h | 0.25 h | Implemented; verification pending | — | [F-098-T02](#f-098-t02) | maintenance | PR #343 recorded (audit 2026-12-21); PR #347 recorded |
| 🟢 Small | <a id="f-098-t02"></a>F-098-T02 — Bring the always-loaded rules and the procedure files under their rule-load budgets | — | 0 h | 1 h | Planned | [F-098-T01](#f-098-t01) | — | maintenance | PR #343 recorded (audit 2026-12-21) |
| 🟡 Medium | **Total** | 1.5 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 1.25 h | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-098.md) · [Notes](work/notes/F-098/)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-098-T01: PR #343 recorded (audit 2026-12-21); PR #347 recorded · F-098-T02: PR #343 recorded (audit 2026-12-21). — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-21 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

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

### <a id="f-042"></a>[✨ F-042](#top)

**Right-click in the editor's 3D view: the same context menu as on the plan**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0.25 h | — | — | 🤖 | — | — |

💻 **→** Next: F-042-T01 — Right-click in the editor 3D view opens the plan's context menu (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Right-click in the editor's 3D view: the same context menu as on the plan. |
| **Reproduce** | Editor 3D view: right-click a building, another element and empty ground. |
| **Check** | The same contextual actions as the plan open for the picked element or ground point. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-042-t01"></a>F-042-T01 — Right-click in the editor 3D view opens the plan's context menu | 3 h | 0 h | 0.25 h | Implemented; verification pending | editor | PR #363 implements |
| 🟢 Small | **Total** | 3 h | 0 h (0 of 1 steps recorded) | 0.25 h | 0 of 1 completed | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-042.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-042-T01: PR #363 implements. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-31 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-097"></a>[✨ F-097](#top)

**Reconcile Harness 14.2.1 -> 14.2.2**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0 h | — | — | — | — | — |

💻 **→** Next: all steps closed; verify and close the record.

| | |
|---|---|
| **Issue** | Harness v14.2.2 (2026-12-14) is a patch, released at agent speed: the copied tools/merge-when-green.mjs regenerates the archive recap in a merge train (B-177, which broke Bricks train #384) and, in an Angular project, tools/check-conventions.mjs skips files git ignores (B-176). This repository is on 14.2.1 |
| **Reproduce** | node tools/check-harness.mjs lists the copied files to update |
| **Check** | check-harness --strict matches v14.2.2; checks and CI green |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | PRs |
|---|---|---|---|---|---|---|
| — | **Total** | — | 0 h (0 of 1 steps recorded) | 0 h | 1 of 1 completed | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-097-t01"></a>F-097-T01 — Copy the changed files from v14.2.2 and move the stamp | — | 0 h | Completed | PR #335 recorded; PR #338 derived closing 2026-12-16 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-097.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-097-T01: PR #335 recorded; PR #338 derived closing 2026-12-16. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-14 |
| Verification | Pending |
| Reviewed | 2026-12-14 |

</details>

---

### <a id="f-100"></a>[✨ F-100](#top)

**Reconcile 🦺 Harness 14.11.0 to 14.13.0**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-100-T02 — Harness 14.13.0 to 14.14.0: cleaning up worktrees loses no commit (Implemented; verification pending).

| | |
|---|---|
| **Issue** | 🦺 Harness 14.13.0 is prepared: a safer lander and sweep, records-only PRs that skip the heavy CI steps, and a check:freshness that knows an old checkout. OpenBando is on 14.11.0. |
| **Reproduce** | Once v14.13.0 is tagged, npm run check:freshness lists the template files changed since v14.11.0. |
| **Check** | check-harness --strict matches v14.13.0: every copied file byte-identical with the tag, adapted files carry the template diff with every project line kept; checks and CI green. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-100-t02"></a>F-100-T02 — Harness 14.13.0 to 14.14.0: cleaning up worktrees loses no commit | — | 0 h | 0.5 h | Implemented; verification pending | maintenance | PR #368 recorded |
| 🟢 Small | **Total** | — | 0 h (0 of 2 steps recorded) | 0.5 h | 1 of 2 completed | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-100-t01"></a>F-100-T01 — Copy the changed files from v14.13.0, reconcile the adapted ones and move the stamp | — | 0 h | Completed | PR #355 recorded; PR #366 derived closing 2026-12-23 |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-100.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-100-T01: PR #355 recorded; PR #366 derived closing 2026-12-23 · F-100-T02: PR #368 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="f-039"></a>[✨ F-039](#top)

**Coverage of the browser tests in the coverage table**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h | — | — | 🤖 | — | — |

💻 **→** Next: F-039-T01 — Browser and combined coverage in the coverage table (Ready).

| | |
|---|---|
| **Issue** | Coverage of the browser tests in the coverage table. |
| **Reproduce** | Run unit and Chromium browser coverage, then generate the coverage table; repeat without browser coverage configured. |
| **Check** | Configured projects show unit/browser/combined coverage; unconfigured projects retain current output and warning-only behaviour. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas |
|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-039-t01"></a>F-039-T01 — Browser and combined coverage in the coverage table | 4 h | 0 h | 4 h | Ready | maintenance |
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

### <a id="f-056"></a>[✨ F-056](#top)

**Threat map with the NERV checker**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 1.5 h | — | — | 🤖 | — | — |

💻 **→** Next: F-056-T02 — Write the threat map (Planned).

| | |
|---|---|
| **Issue** | openbando: `tools/ai-proxy.php` adds a paid key server-side, so a visitor's input reaches a model through a key the visitor never sees. NERV keeps a threat map (OWASP LLM top 10 rows, each citing a test or a gap record) and a checker (`tools/check-threat-map.mjs`, `docs/security/agentic-threats.md`); no other repository has either. NERV's map still cites closed records as gaps (report N6), so the checker here also fails on a gap that cites a closed record. Evidence: [NERV practices transfer report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md), inventory 10; class B item B1; N6. Owner decision 2026-11-26 in chat: "NERV practices inventory accept all" (all 22 proposals of the [report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md); this record is proposal 18). |
| **Reproduce** | Search openbando for a threat map or a security page naming prompt injection, tool or key misuse: none. |
| **Check** | A short threat map lists each applicable LLM top 10 risk with the test or the gap record that covers it, and a checker in CI fails on a row without either and on a gap that cites a closed record (F-056-T01, F-056-T02). The map covers the proxy first: input limits, key exposure, cost abuse and output handling. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | PRs |
|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-056-t02"></a>F-056-T02 — Write the threat map | 1.5 h | 0 h | 1.5 h | Planned | maintenance | — |
| 🟡 Medium | **Total** | 2.5 h | 0 h (0 of 2 steps recorded) | 1.5 h | 1 of 2 completed | | |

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
| PR / evidence | Steps: F-056-T01: PR #357 checker; PR #360 closed. — |
| Components | — |
| Decisions | — |
| Opened | 2026-11-26 |
| Verification | Pending |
| Reviewed | 2026-12-21 |

</details>

---

### <a id="f-099"></a>[✨ F-099](#top)

**A PR that changes only records skips the heavy CI steps**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟡 Medium | 2 h | `project-harness:F-164-T01` | — | 🤖 | — | — |

💻 **→** Next: F-099-T01 — A PR that changes only records skips the heavy CI steps (Implemented; verification pending).

| | |
|---|---|
| **Issue** | CI runs every step on every PR (53 min, 6 jobs, median of eight runs on 2026-12-22), also when only records changed: the verification planner is off here. Owner 2026-12-22 in chat, about running only the tests a change needs: "shouldnt have been already ??", then "on on all". |
| **Reproduce** | Open a PR that changes only docs/work/**: every test step runs. |
| **Check** | A records-only PR skips the heavy steps, says so in the job summary and still reports every check under its own name; any other change, a train, a push to main and a failed plan run everything. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | PRs |
|---|---|---|---|---|---|---|---|---|---|
| 🟡 Medium | <a id="f-099-t01"></a>F-099-T01 — A PR that changes only records skips the heavy CI steps | — | 0 h | 2 h | Implemented; verification pending | `project-harness:F-164-T01` | — | maintenance | PR #345 recorded; PR #355 recorded |
| 🟡 Medium | **Total** | — | 0 h (0 of 1 steps recorded) | 2 h | 0 of 1 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-099.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-099-T01: PR #345 recorded; PR #355 recorded. — |
| Components | — |
| Decisions | — |
| Opened | 2026-12-22 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="f-041"></a>[✨ F-041](#top)

**Align a replay to the model automatically, with a confidence level**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🔴 Large | 4.25 h | — | — | 🤖 | — | — |

💻 **→** Next: F-041-T01 — Collision detector for a replay: moments inside a solid, one click to fix (Implemented; verification pending).

| | |
|---|---|
| **Issue** | Align a replay to the model automatically, with a confidence level. |
| **Reproduce** | Demo flight: inspect solid-crossing stretches; measure local vision candidates at 0:27.6, 1:13.1 and 1:35.9. |
| **Check** | Detector lists and seeks to suspect stretches; learned-feature experiment meets the recorded ~3 m criterion before any alignment button ships. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Depends on | Unlocks | Areas | PRs |
|---|---|---|---|---|---|---|---|---|---|
| 🟢 Small | <a id="f-041-t01"></a>F-041-T01 — Collision detector for a replay: moments inside a solid, one click to fix | 4 h | 0 h | 0.25 h | Implemented; verification pending | — | [F-041-T02](#f-041-t02) | replay | PR #361 detector and list |
| 🟡 Medium | <a id="f-041-t02"></a>F-041-T02 — Measure learned image features in place of edges on the three moments | 4 h | 0 h | 4 h | Planned | [F-041-T01](#f-041-t01) | — | replay | — |
| 🔴 Large | **Total** | 8 h | 0 h (0 of 2 steps recorded) | 4.25 h | 0 of 2 completed | | | | |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-041.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-041-T01: PR #361 detector and list. — |
| Components | — |
| Decisions | — |
| Opened | 2026-10-30 |
| Verification | Pending |
| Reviewed | 2026-12-22 |

</details>

---

### <a id="f-043"></a>[✨ F-043](#top)

**Line tools also draw by click A, live preview, click B (keeping the drag)**

| Status | Priority | Effort | Remaining | Depends on | Unlocks | Agent | Procedures | Decisions |
|---|---|---|---|---|---|:---:|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🔴 Large | 6 h | — | — | 🤖 | — | — |

💻 **→** Next: F-043-T01 — Line tools draw by click A, live preview, click B, keeping the drag (Ready).

| | |
|---|---|
| **Issue** | Line tools also draw by click A, live preview, click B (keeping the drag). |
| **Reproduce** | Editor: Fence, Wall, Road, Water line, Tunnel and Bridge; click A, move, click B; also drag. |
| **Check** | Both gestures draw once with live preview; Esc/right-click cancels the pending segment. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas |
|---|---|---|---|---|---|---|
| 🔴 Large | <a id="f-043-t01"></a>F-043-T01 — Line tools draw by click A, live preview, click B, keeping the drag | 6 h | 0 h | 6 h | Ready | editor |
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
| 🔴 Open | 🔹 P3 | 🟣 Very large | 10.5 h agent + 0.5 h owner | [F-059-T01](#f-059-t01) | — | 🤖 | ⏳ 🧑‍🔧 | — |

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
| 🟡 Medium | <a id="f-060-t03"></a>F-060-T03 — Buttons and icon buttons move to Bricks | — | 0 h | 3 h | Planned | [F-060-T02](#f-060-t02), [F-059-T01](#f-059-t01) | [F-060-T04](#f-060-t04) | maintenance | ⏳ 🤖 | — |
| 🟡 Medium | <a id="f-060-t04"></a>F-060-T04 — Inputs, selects, toggles and checkboxes move to Bricks | — | 0 h | 3 h | Planned | [F-060-T03](#f-060-t03) | [F-060-T05](#f-060-t05) | maintenance | ⏳ 🤖 | — |
| 🟡 Medium | <a id="f-060-t05"></a>F-060-T05 — Tabs and toasts move to Bricks | — | 0 h | 1.5 h | Planned | [F-060-T04](#f-060-t04) | [F-060-T06](#f-060-t06) | maintenance | ⏳ 🤖 | — |
| 🟢 Small | <a id="f-060-t06"></a>F-060-T06 — Owner: the app looks and works as before | — | 0 h | 0 h agent + 0.5 h owner | Planned | [F-060-T05](#f-060-t05) | — | maintenance | ⏳ 🧑‍🔧 | — |
| 🟣 Very large | **Total** | — | 0 h (0 of 6 steps recorded) | 10.5 h agent + 0.5 h owner | 1 of 6 completed | | | | | |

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
| PR / evidence | Steps: F-060-T01: PR #362 opened by NERV. — |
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
| 🔴 Open | 🔹 P3 | 🟢 Small | 0.25 h owner | — | — | — | 🧑‍🔧 | — |

🧑 **→** Next: [🧑‍🔧](owner-checks.md#f-021-take-off-pad-dragged-in-3d) F-021-T02 — Owner checks the three take-off pad fixes on the live site (Planned).

| | |
|---|---|
| **Issue** | Move the take-off pad in the editor. |
| **Reproduce** | Select and drag the take-off pad slab in editor 3D, including onto the raised greenhouse. |
| **Check** | The slab itself drags with live preview, remains visible on drop, and moves in one undo step. |

**Feature steps**

| Effort | Step | Estimate | Actual | Remaining | Status | Areas | Who | PRs |
|---|---|---|---|---|---|---|:---:|---|
| 🟢 Small | <a id="f-021-t02"></a>F-021-T02 — Owner checks the three take-off pad fixes on the live site | — | 0 h | 0 h agent + 0.25 h owner | Planned | editor | [🧑‍🔧](owner-checks.md#f-021-take-off-pad-dragged-in-3d) | PR #360 recorded |
| 🟢 Small | **Total** | 4 h (1 of 2 steps) | 0 h (0 of 2 steps recorded) | 0.25 h owner | 1 of 2 completed | | | |

<details><summary>Done steps (1)</summary>

| Effort | Step | Estimate | Actual | Status | PRs |
|---|---|---|---|---|---|
| — | <a id="f-021-t01"></a>F-021-T01 — Three take-off pad drag fixes: live 3D preview, drag the pad itself, pad on a raised building | 4 h | 0 h | Completed | PR #356 three drag fixes; PR #360 closed |

</details>

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-021.md)

| Field | Value |
|---|---|
| PR / evidence | Steps: F-021-T01: PR #356 three drag fixes; PR #360 closed · F-021-T02: PR #360 recorded. — |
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
