# OpenBando backlog

Full review: 31 October 2026 against main `3f7b844` (#275); its CI 41245176140 and CodeQL passed. [Full audit](audits/2026-10-31-full-openbando.md) records current findings and limits.

Current work ledger, reviewed 27 November 2026 against main `1c7ef9b` (#302; CI 45894764840 green). [Rules](BACKLOG-RULES.md) · [Archive](archive/backlog-2026.md) · [Reading the records](#how-to-use-this-file).

## Bugs and reliability

### <a id="b-009"></a>[🐞 B-009](#top)

**Simulator and selected-flight/video regression**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0.75 h | 🧑‍🔧 | — |

🧑 **→** Manually check simulator entry, collisions and selected-flight/video replay: [steps and expected results](owner-checks.md#b-009-simulator-and-selected-flight-replay).

| | |
|---|---|
| **Issue** | Simulator entry, collisions and a selected flight with its video might regress after editor and racing changes. |
| **Reproduce** | Live site: open a bando, Fly the simulator, hit a wall; then select a recorded flight with its video and play it. [Owner checks](owner-checks.md#b-009-simulator-and-selected-flight-replay). |
| **Check** | The simulator starts on the pad, a crash stops it, the flight replays in step with its video. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/B-009.md)

| Field | Value |
|---|---|
| PR / evidence | —; owner check page [#291](https://github.com/voidbrain/openbando/pull/291) |
| Opened | 2026-10-27 |
| Verification | Pending — see PR/evidence for partial automated coverage |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="b-017"></a>[🐞 B-017](#top)

**Villetta replay misalignment with video**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0.25 h agent + 0.5 h owner | 🧑‍🔧 | — |

🧑 **→** Pin the demo flight at your three moments on the live site (since #258) and say whether the replay then follows the video: [steps and expected results](owner-checks.md#b-017-villetta-replay-pinned-to-the-video).

| | |
|---|---|
| **Issue** | The Villetta replay is displaced from the video by GPS drift: 14 m at the greenhouse's west face, 8 m mid-greenhouse, 6 m at the store. |
| **Reproduce** | Live site, Villetta with the demo flight and its video: pause at 0:27.6, Path panel → Pin this moment, click the bottom of the west face; again at 1:13.1 (middle of the greenhouse) and 1:35.9 (leaving the store). [Owner checks](owner-checks.md#b-017-villetta-replay-pinned-to-the-video). |
| **Check** | At each pinned moment the drone is where the video shows it, the path between them follows the flight, the take-off stays on its pad; the pins come back after reloading the log, and × removes them. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/B-017.md)

| Field | Value |
|---|---|
| PR / evidence | [#112](https://github.com/voidbrain/openbando/pull/112) (report and arch label; alignment remains open); [#114](https://github.com/voidbrain/openbando/pull/114) (raised greenhouse; visual review pending); [#113](https://github.com/voidbrain/openbando/pull/113) (spatial investigation); owner check page [#291](https://github.com/voidbrain/openbando/pull/291) |
| Opened | 2026-10-27 |
| Verification | Pending; Unit + Browser · 2026-10-30 · pin offsets, pinned moment and restore, workflow e2e passed locally; owner's check with the demo flight · Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="b-018"></a>[🐞 B-018](#top)

**Hidden-origin GPS projection distorts flight paths**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🟡 Implemented | 🔺 P1 | 🟢 Small | 0.5 h agent + 1 h owner | 🧑‍🔧 | — |

🧑 **→** Compare the corrected path with the real flight and test real GPS devices: [steps and expected results](owner-checks.md#b-018-hidden-bando-flight-paths-and-live-gps).

| | |
|---|---|
| **Issue** | Bandos without their place drew GPS paths with a false sideways bend. |
| **Reproduce** | A hidden bando with your own recorded flight; then a live GPS device. [Owner checks](owner-checks.md#b-018-hidden-bando-flight-paths-and-live-gps). |
| **Check** | The path follows the real flight, and a live drone shows where it really is. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/B-018.md)

| Field | Value |
|---|---|
| PR / evidence | [#113](https://github.com/voidbrain/openbando/pull/113) (investigation); [#115](https://github.com/voidbrain/openbando/pull/115) (merged projection fix); [#118](https://github.com/voidbrain/openbando/pull/118) (merged live-first correction; real-flight verification pending); owner check page [#291](https://github.com/voidbrain/openbando/pull/291) |
| Opened | 2026-10-27 |
| Verification | Unit/integration · 2026-10-27 · regression tests in #118; Human + Real-device · Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="b-028"></a>[🐞 B-028](#top)

**New bando: grey map after a hidden bando, full addresses not found, Generate before a place**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0.75 h | 🧑‍🔧 | — |

🧑 **→** On the live site after merge: open a hidden bando, then New; search a full street address; check the map, the matches list and Generate: [steps and expected results](owner-checks.md#b-028-new-bando-after-a-hidden-one).

| | |
|---|---|
| **Issue** | New bando: grey map after a hidden bando, full street addresses not found, Generate before a place. |
| **Reproduce** | Live site: open a hidden bando, then New; search a full street address. [Owner checks](owner-checks.md#b-028-new-bando-after-a-hidden-one). |
| **Check** | The map shows, the matches list fills (first match chosen), Generate waits for a place. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/B-028.md)

| Field | Value |
|---|---|
| PR / evidence | [#201](https://github.com/voidbrain/openbando/pull/201) (all CI jobs green, no retries); report 2026-10-29; owner check page [#291](https://github.com/voidbrain/openbando/pull/291) |
| Opened | 2026-10-29 |
| Verification | Unit/browser · 2026-10-29 · unit suite, `new-bando.e2e.ts` and the guide steps passed locally and in #201's CI; live-site check · Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="b-045"></a>[🐞 B-045](#top)

**After a timeline click the video can stay stuck on an old frame**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🟠 Investigate | 🔶 P2 | 🟡 Medium | 3 h agent + 0.25 h owner | 🧑‍🔧 | — |

🧑 **→** Not reproduced in CI browsers: try it on the machine where it happened and report what you see: [steps and expected results](owner-checks.md#b-045-stuck-video-after-a-timeline-click).

| | |
|---|---|
| **Issue** | After a timeline click the video can stay stuck on an old frame. |
| **Reproduce** | Load a flight and video; click the timeline repeatedly while paused and playing in Safari and Chromium. [Owner checks](owner-checks.md#b-045-stuck-video-after-a-timeline-click). |
| **Check** | Each seek presents the matching video frame; Play resumes without returning to the first frame. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/B-045.md)

| Field | Value |
|---|---|
| PR / evidence | [#268](https://github.com/voidbrain/openbando/pull/268) (recorded); Report 2026-10-31 (and 2026-10-30); not reproduced 2026-11-26; [#294](https://github.com/voidbrain/openbando/pull/294) (CI 45787470167 green) |
| Opened | 2026-10-31 |
| Verification | Pending |
| Reviewed | 2026-11-27 |

</details>

---

### <a id="b-061"></a>[🐞 B-061](#top)

**One point type and one vector type in the core**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 1 h | — | — |

💻 **→** Next: B-061-T01, compare the Pt and Vec declarations and merge or rename them.

| | |
|---|---|
| **Issue** | The 2026-12-10 audit (F-058-T01, #312) found the point type Pt declared in src/app/core/elements.ts, footprint.ts, measure.ts and scatter.ts, and Vec in math3d.ts and shapes.ts. They may differ on purpose; if they do not, one concept lives in several modules (audit procedure, code written twice). |
| **Reproduce** | git grep -nE 'export (interface\|type) (Pt\|Vec)\\b' -- src/app/core |
| **Check** | Each Pt and Vec is either one shared type registered in docs/entities.json or a distinct name for a distinct shape; check:conventions passes. |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/B-061.md)

| Field | Value |
|---|---|
| PR / evidence | — |
| Opened | 2026-12-10 |
| Verification | Pending |
| Reviewed | 2026-12-10 |

</details>

---
## Features and limitations

### <a id="f-001"></a>[✨ F-001](#top)

**Cut/Wing for diagonal basement outlines**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0.25 h agent + 0.5 h owner | 🧑‍🔧 | — |

🧑 **→** Review diagonal Cut/Wing editing and saved/imported outlines: [steps and expected results](owner-checks.md#f-001-cut-and-wing-on-diagonal-basements).

| | |
|---|---|
| **Issue** | Cut and Wing on diagonal basement outlines. |
| **Reproduce** | Editor: a building with a diagonal basement, Indoors −1, Cut and Wing; save, export, import. [Owner checks](owner-checks.md#f-001-cut-and-wing-on-diagonal-basements). |
| **Check** | The edits work and the outline survives saving and importing. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-001.md)

| Field | Value |
|---|---|
| PR / evidence | [#101](https://github.com/voidbrain/openbando/pull/101) (context); [#117](https://github.com/voidbrain/openbando/pull/117) (merged to former feature branch); [#121](https://github.com/voidbrain/openbando/pull/121) (recovery targeting main); owner check page [#291](https://github.com/voidbrain/openbando/pull/291) |
| Opened | 2026-10-27 |
| Verification | Unit/integration · 2026-10-28 · 504 tests passed locally; Browser/accessibility + Human · Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-009"></a>[✨ F-009](#top)

**Racing on real devices**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 0.5 h agent + 3 h owner | 🧑‍🔧 | — |

🧑 **→** Run the two-device race/GPS field checklist with real telemetry feeds: [steps and expected results](owner-checks.md#f-009-racing-on-two-real-devices).

| | |
|---|---|
| **Issue** | Racing on real devices has never been checked in the field. |
| **Reproduce** | Two devices with real telemetry, following docs/racing/README.md (field checklist). [Owner checks](owner-checks.md#f-009-racing-on-two-real-devices). |
| **Check** | Timing, GPS loss, relay disconnect and rejoin, crowded paths in every camera behave as the checklist says. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-009.md)

| Field | Value |
|---|---|
| PR / evidence | —; owner check page [#291](https://github.com/voidbrain/openbando/pull/291) |
| Opened | 2026-10-27 |
| Verification | Real-device · Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-021"></a>[✨ F-021](#top)

**Move the take-off pad in the editor**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h | — | — |

💻 **→** Next: three fixes from the owner's check (live preview in 3D, drag the pad itself, the pad on a raised building).

| | |
|---|---|
| **Issue** | Move the take-off pad in the editor. |
| **Reproduce** | Select and drag the take-off pad slab in editor 3D, including onto the raised greenhouse. |
| **Check** | The slab itself drags with live preview, remains visible on drop, and moves in one undo step. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-021.md)

| Field | Value |
|---|---|
| PR / evidence | [#210](https://github.com/voidbrain/openbando/pull/210) (replaces [#207](https://github.com/voidbrain/openbando/pull/207): green CI, then a backlog conflict with #206); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Unit/browser · 2026-10-29 · `layers.spec.ts` and `takeoff-pad.e2e.ts` passed locally; live-site check · Pending; Unit + Browser · 2026-10-30 · 591 unit (take-off pad choice, move off a pad, pad preview); `takeoff-pad.e2e.ts` 4/4 and `editor-regressions.e2e.ts` 11/11 locally; inspector screenshot on Playground; Human · 2026-10-31 · the owner: works; no 3D preview, only the box drags, vanishes over the greenhouse |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-024"></a>[✨ F-024](#top)

**Take-off pad indoors, on an upper floor or on a flat roof**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 1.5 h | — | — |

💻 **→** Next: when the pad moves from indoors onto the roof, show the roof again (and the pad on it).

| | |
|---|---|
| **Issue** | Take-off pad indoors, on an upper floor or on a flat roof. |
| **Reproduce** | Hide a building roof while indoors; move the take-off pad onto its flat roof. |
| **Check** | The roof becomes visible again and the pad stands visibly at the correct height; older ground pads still work. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-024.md)

| Field | Value |
|---|---|
| PR / evidence | [#225](https://github.com/voidbrain/openbando/pull/225); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Unit/browser · 2026-10-30 · `takeoff-place.spec.ts` and `takeoff-pad.e2e.ts` passed locally; [#225 CI](https://github.com/voidbrain/openbando/actions/runs/40977633280) passed; flying from a roof on the live site · Pending; Human · 2026-10-31 · the owner: on the roof the pad is not visible, the roof stays hidden |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-025"></a>[✨ F-025](#top)

**Rework the Fly checklist**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h agent + 0.5 h owner | — | 🤔 |

🧑 **→** Say what the Fly checklist should do differently (steps, order, what it checks, when it opens): [options and the reply to send](owner-checks.md#f-025-fly-checklist-rework-decision).

| | |
|---|---|
| **Issue** | The Fly checklist needs a rework. |
| **Reproduce** | Live site: Fly panel, the checklist. [Owner checks](owner-checks.md#f-025-fly-checklist-rework-decision). |
| **Check** | Say what it should do differently: steps, order, checks, when it opens. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-025.md)

| Field | Value |
|---|---|
| PR / evidence | Request 2026-10-29; owner check page [#291](https://github.com/voidbrain/openbando/pull/291) |
| Opened | 2026-10-29 |
| Verification | Not started |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-026"></a>[✨ F-026](#top)

**Rework the panels' "?" tips: what they cover, checked automatically**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h agent + 0.25 h owner | — | 🤔 |

🧑 **→** Choose A (title-based tips), B (a tip per control) or C (remove tips): [options and the reply to send](owner-checks.md#f-026--tips-decision).

| | |
|---|---|
| **Issue** | The panels' "?" tips explain 9 of 407 controls. |
| **Reproduce** | docs/agents/element-map.md, Tips per file; the "?" in any panel title. [Owner checks](owner-checks.md#f-026--tips-decision). |
| **Check** | Choose A (titles as tips, recommended), B (a tip for every control) or C (drop "?"). |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-026.md)

| Field | Value |
|---|---|
| PR / evidence | [#238](https://github.com/voidbrain/openbando/pull/238) (inventory); request 2026-10-29; owner check page [#291](https://github.com/voidbrain/openbando/pull/291) |
| Opened | 2026-10-29 |
| Verification | Inventory · 2026-10-30 · Tips per file table (element map) |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-031"></a>[✨ F-031](#top)

**Clips and films say when their sources changed since recording**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🟡 Implemented | 🔹 P3 | 🟢 Small | 0.25 h agent + 1 h owner | 🧑‍🔧 | — |

🧑 **→** Re-record and review the guide clips and Welcome films: [steps and expected results](owner-checks.md#f-031-re-record-guide-clips-and-welcome-films).

| | |
|---|---|
| **Issue** | The guide clips and Welcome films are older than the code they show. |
| **Reproduce** | A machine with the GPU and ffmpeg: npm run clips, npm run films. [Owner checks](owner-checks.md#f-031-re-record-guide-clips-and-welcome-films). |
| **Check** | Watch the new recordings; check:media then reports them current. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-031.md)

| Field | Value |
|---|---|
| PR / evidence | [#220](https://github.com/voidbrain/openbando/pull/220); request 2026-10-29; owner check page [#291](https://github.com/voidbrain/openbando/pull/291) |
| Opened | 2026-10-29 |
| Verification | Script · 2026-10-29 · `check:media` lists 12 / 15 changed files; `--stamp` writes the current commit (tried and restored); re-recording · Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-033"></a>[✨ F-033](#top)

**Full impact map: chains, content, couplings, outside the repository, as a readable page**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🟡 Implemented | 🔶 P2 | 🟢 Small | 1 h agent + 0.5 h owner | 🧑‍🔧 | — |

🧑 **→** Read `docs/agents/impact-map.md` and say what is missing or wrong: it is meant to list everything that follows a change.

| | |
|---|---|
| **Issue** | The impact map is meant to list everything that follows a change. |
| **Reproduce** | docs/agents/impact-map.md. |
| **Check** | Say what is missing or wrong. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-033.md)

| Field | Value |
|---|---|
| PR / evidence | [#224](https://github.com/voidbrain/openbando/pull/224) (steps 2–4; all CI jobs green after the CodeQL fix of 1.15.1); template [#16](https://github.com/voidbrain/project-harness/pull/16), [#18](https://github.com/voidbrain/project-harness/pull/18), [#20](https://github.com/voidbrain/project-harness/pull/20), [#22](https://github.com/voidbrain/project-harness/pull/22), [#24](https://github.com/voidbrain/project-harness/pull/24); request 2026-10-29 |
| Opened | 2026-10-29 |
| Verification | Script · 2026-10-30 · page generated (18 rows, 6 couplings, 8 outside); chains and couplings dry-run on four changes; user's reading · Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-039"></a>[✨ F-039](#top)

**Coverage of the browser tests in the coverage table**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 4 h | — | — |

💻 **→** Adopt the harness browser coverage collector (shipped in 3.3.0): Playwright fixture, shard artifacts merged in CI.

| | |
|---|---|
| **Issue** | Coverage of the browser tests in the coverage table. |
| **Reproduce** | Run unit and Chromium browser coverage, then generate the coverage table; repeat without browser coverage configured. |
| **Check** | Configured projects show unit/browser/combined coverage; unconfigured projects retain current output and warning-only behaviour. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-039.md)

| Field | Value |
|---|---|
| PR / evidence | Split from F-038, 2026-10-30; [#292](https://github.com/voidbrain/openbando/pull/292) |
| Opened | 2026-10-30 |
| Verification | Not implemented |
| Reviewed | 2026-11-26 |

</details>

---

### <a id="f-040"></a>[✨ F-040](#top)

**Adjust the replay drone's position in 3D, height included**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟡 Medium | 3 h | — | — |

💻 **→** Next: find why a height set with Adjust position goes back to the wrong height about a metre later.

| | |
|---|---|
| **Issue** | Adjust the replay drone's position in 3D, height included. |
| **Reproduce** | Villetta demo: Adjust position at 0:28, correct height, then replay about a metre onward; also try editor 3D. |
| **Check** | Height follows the intended pin blend without an unexplained reset; adjustment works in the agreed 3D views. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-040.md)

| Field | Value |
|---|---|
| PR / evidence | Request 2026-10-30 |
| Opened | 2026-10-30 |
| Verification | Unit + Browser · 2026-10-30 · height pins, keyboard adjust e2e passed locally (the mouse drag is the owner's check); the keyboard e2e read the replay time before the seek reached the caption and failed on #264's CI, fixed in [#265](https://github.com/voidbrain/openbando/pull/265) (test only); Human · 2026-10-31 · the owner: the height holds at the pin, then returns about a metre later |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-041"></a>[✨ F-041](#top)

**Align a replay to the model automatically, with a confidence level**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🔴 Large | 8 h | — | — |

💻 **→** Build the collision detector, then measure the learned-feature experiment.

| | |
|---|---|
| **Issue** | Align a replay to the model automatically, with a confidence level. |
| **Reproduce** | Demo flight: inspect solid-crossing stretches; measure local vision candidates at 0:27.6, 1:13.1 and 1:35.9. |
| **Check** | Detector lists and seeks to suspect stretches; learned-feature experiment meets the recorded ~3 m criterion before any alignment button ships. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-041.md)

| Field | Value |
|---|---|
| PR / evidence | [#263](https://github.com/voidbrain/openbando/pull/263) (prototypes); branch `feat/align-automatically` (full run, not merged); [#266](https://github.com/voidbrain/openbando/pull/266) (findings, steps); request 2026-10-30 |
| Opened | 2026-10-30 |
| Verification | Prototype · 2026-10-30 · geometric and visual probes on the demo flight; full run on the whole flight: no usable shift (numbers above) |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-042"></a>[✨ F-042](#top)

**Right-click in the editor's 3D view: the same context menu as on the plan**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 3 h | — | — |

💻 **→** Next: open the plan's context menu on a right-click on any element (or the ground) in the 3D view.

| | |
|---|---|
| **Issue** | Right-click in the editor's 3D view: the same context menu as on the plan. |
| **Reproduce** | Editor 3D view: right-click a building, another element and empty ground. |
| **Check** | The same contextual actions as the plan open for the picked element or ground point. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-042.md)

| Field | Value |
|---|---|
| PR / evidence | [#268](https://github.com/voidbrain/openbando/pull/268) (recorded); Request 2026-10-31 |
| Opened | 2026-10-31 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---

### <a id="f-043"></a>[✨ F-043](#top)

**Line tools also draw by click A, live preview, click B (keeping the drag)**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🔴 Large | 6 h | — | — |

💻 **→** Implement two-click drawing alongside drag for every line tool.

| | |
|---|---|
| **Issue** | Line tools also draw by click A, live preview, click B (keeping the drag). |
| **Reproduce** | Editor: Fence, Wall, Road, Water line, Tunnel and Bridge; click A, move, click B; also drag. |
| **Check** | Both gestures draw once with live preview; Esc/right-click cancels the pending segment. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-043.md)

| Field | Value |
|---|---|
| PR / evidence | [#268](https://github.com/voidbrain/openbando/pull/268) (recorded); request 2026-10-31 |
| Opened | 2026-10-31 |
| Verification | Pending |
| Reviewed | 2026-10-31 |

</details>

---





### <a id="f-053"></a>[✨ F-053](#top)

**Rebuild a bando as a point cloud from a flight's video, placed by its blackbox and GPS**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🔴 Large | 7.5 h agent + 1 h owner | 🧑‍🔧 | 🤔 |

🧑 **→** Choose survey pass and import tool, in-app reconstruction, or stop: [options and results](../tools/prototypes/video-cloud/README.md#options-for-the-owner).

| | |
|---|---|
| **Issue** | Measured bandos are modelled by hand from photos and top views; a flight's video already holds the geometry, and its blackbox and GPS hold the camera's attitude, scale and place. |
| **Reproduce** | Take one flight with video, blackbox log and GPS (the demo flight); make a point cloud from the video in each approach of the trial and lay it over the bando in the editor. |
| **Check** | A trial note names, per approach, whether it runs on a Mac without CUDA, its time per minute of video, and whether walls and roof lines can be traced within about 0.5 m; the owner then decides whether to build it. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-053.md)

| Field | Value |
|---|---|
| PR / evidence | [#289](https://github.com/voidbrain/openbando/pull/289) (route (a), COLMAP); [#288](https://github.com/voidbrain/openbando/pull/288) (route (b) trial and prototype, 2026-11-24); [#287](https://github.com/voidbrain/openbando/pull/287) (proposal recorded 2026-11-24; [Future](agents/areas/future.md) area note) |
| Opened | 2026-11-24 |
| Verification | Pending (trial measured 2026-11-24: route (b) not traceable; route (a) crisp per piece, 2.2–3.0 m between pieces) |
| Reviewed | 2026-11-24 |

</details>

---
### <a id="f-055"></a>[✨ F-055](#top)

**Turn on the dormant procedure settings: reviews, coverage enforcement, work usage, behaviour runner**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟢 Small | 1 h | — | — |

💻 **→** Next: F-055-T03, the first token and skills reviews.

| | |
|---|---|
| **Issue** | The 2026-11-26 dormant-checks sweep (coordinator `docs/audits/2026-11-26-dormant-checks.md`, rows S1, S2, S3, S5) found no periodic reviews (`reviews` unset), coverage regressions that only warn (`coverage.enforce: false`), work-usage measurement off and no `behaviour.runner`. |
| **Reproduce** | `.harness.json` on `main` `87e96f2`: no `reviews`, `coverage.enforce: false`, no `workUsage`, no `behaviour`. |
| **Check** | `.harness.json` sets `reviews` (token, architecture, skills at 30 days), `coverage.enforce: true`, `workUsage.enabled: true` and `behaviour.runner`; the first architecture review with its outside-landscape comparison is in `docs/reviews/architecture/2026-11-26.md`; CI passes with enforcement on (or a real coverage drop is fixed or recorded). First token and skills reviews: F-055-T03. |

<details>
<summary>Next action, estimates and PR history</summary>

[Full notes & evidence](work/records/F-055.md)

| Field | Value |
|---|---|
| PR / evidence | [#298](https://github.com/voidbrain/openbando/pull/298) (CI 45797342863 green) |
| Opened | 2026-11-26 |
| Verification | Unit/integration · 2026-11-27 · F-055-T01 and F-055-T02 verified in #298 CI 45797342863 (coverage enforced, architecture review current); Documentation · Pending (F-055-T03) |
| Reviewed | 2026-11-27 |

</details>

---
### <a id="f-056"></a>[✨ F-056](#top)

**Threat map with the NERV checker**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 2.5 h | — | — |

💻 **→** Next: F-056-T01, the threat-map checker with the closed-gap rule.

| | |
|---|---|
| **Issue** | openbando: `tools/ai-proxy.php` adds a paid key server-side, so a visitor's input reaches a model through a key the visitor never sees. NERV keeps a threat map (OWASP LLM top 10 rows, each citing a test or a gap record) and a checker (`tools/check-threat-map.mjs`, `docs/security/agentic-threats.md`); no other repository has either. NERV's map still cites closed records as gaps (report N6), so the checker here also fails on a gap that cites a closed record. Evidence: [NERV practices transfer report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md), inventory 10; class B item B1; N6. Owner decision 2026-11-26 in chat: "NERV practices inventory accept all" (all 22 proposals of the [report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md); this record is proposal 18). |
| **Reproduce** | Search openbando for a threat map or a security page naming prompt injection, tool or key misuse: none. |
| **Check** | A short threat map lists each applicable LLM top 10 risk with the test or the gap record that covers it, and a checker in CI fails on a row without either and on a gap that cites a closed record (F-056-T01, F-056-T02). The map covers the proxy first: input limits, key exposure, cost abuse and output handling. |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-056.md)

| Field | Value |
|---|---|
| PR / evidence | [#299](https://github.com/voidbrain/openbando/pull/299) (plan, CI 45807006746 green); [report](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-26-nerv-practices-transfer.md); owner decision 2026-11-26 |
| Opened | 2026-11-26 |
| Verification | Pending |
| Reviewed | 2026-11-27 |

</details>

---
### <a id="f-057"></a>[✨ F-057](#top)

**Gauntlet pack for the site-edit assistant (openbando-v1), Italian and English**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟡 Medium | 3 h agent + 0.25 h owner | — | — |

💻 **→** Next: F-057-T01, pin gauntlet-protocol and validate in CI.

| | |
|---|---|
| **Issue** | The assistant offers six models (`AI_MODELS`, `src/app/services/ai.service.ts:21`; the review counted four) and any OpenAI-compatible server, and no case says which of them turns a request into the right commands (`{reply, commands}`, at most 8 of about 40 operations). The pilot types requests in Italian too, so every case set includes Italian phrasings. Owner decision 2026-11-26 in chat: "ok to all" (accepts proposal 1 of the shared-asset review, coordinator:F-016-T07); same message: "nerv and all modules will need to work with Italian". |
| **Reproduce** | `ls evals/gauntlet` finds nothing; no pin of `@voidbrain/gauntlet-protocol`; `src/app/core/ai-prompt.ts` has English examples only. |
| **Check** | `evals/gauntlet/openbando-v1.json`, model layer, regression and holdout splits, Italian and English requests over invented sites, graded on the normalised commands with `reply` ignored and positions within a tolerance (json-match, gauntlet-protocol:F-032, or a project runner that applies `normalizeCommands` then compares); `gauntlet validate` in CI from a pinned devDependency; the block-from-description skip recorded (the pilot reviews every block and `sanitizeBlock` bounds it); an owner-approved first run of the base models through Ollama sets the recommended entry in `AI_MODELS`, the page saying the quantisation differs from WebLLM's 4-bit MLC builds. |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-057.md)

| Field | Value |
|---|---|
| PR / evidence | [#300](https://github.com/voidbrain/openbando/pull/300) (plan, CI 45845127211 green); [#303](https://github.com/voidbrain/openbando/pull/303) (coordinator prefix, CI 45872243680 green); [review page](https://github.com/voidbrain/coordinator/blob/main/docs/reviews/2026-11-shared-assets/gauntlet-openbando.md); owner decision 2026-11-26 |
| Opened | 2026-11-26 |
| Verification | Pending |
| Reviewed | 2026-11-27 |

</details>

---
### <a id="f-058"></a>[✨ F-058](#top)

**Reconcile to the current 🦺 Harness release, with built backlog views**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔶 P2 | 🟣 Very large | 8.5 h | — | — |

💻 **→** Next: F-058-T02 once the Harness ships built views and the UI baseline; F-058-T03 and F-058-T04 can start now.

| | |
|---|---|
| **Issue** | 🦺 Harness F-140 (NERV owner 2026-12-10, "yes"): every project stops committing docs/BACKLOG.md and builds it on the backlog-views branch, so parallel PRs no longer conflict on it; this project was on Harness 10.27.0. F-058-T01 reconciles to the published 12.7.0 now (#312), so the weekly maintenance review, the audit and CI pass again; built views and the UI baseline follow in F-058-T02, records as JSON in F-058-T03, the axe pass per route in F-058-T04. |
| **Reproduce** | `npm run check:freshness` reports the harness release behind. |
| **Check** | `F-058-T01`: reconciled to v12.7.0, timed, maintenance review and audit recorded; check:fast and the tests pass. `F-058-T02`: reconciled to the release that ships project-harness:F-140-T01 and F-139-T04; docs/BACKLOG.md no longer tracked, ignored and published on backlog-views; docs/ui-baseline.json checked in CI. |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-058.md)

| Field | Value |
|---|---|
| PR / evidence | #312 |
| Opened | 2026-12-10 |
| Verification | Pending |
| Reviewed | 2026-12-10 |

</details>

---
### <a id="f-059"></a>[✨ F-059](#top)

**Replace app-panel with 🧱 Bricks' bx-floating-panel**

| Status | Priority | Effort | Remaining | Procedures | Decisions |
|---|---|---|---|:---:|:---:|
| 🔴 Open | 🔹 P3 | 🟡 Medium | 2 h | — | — |

💻 **→** Next: F-059-T01 once 🧱 Bricks:F-056-T01 is released.

| | |
|---|---|
| **Issue** | Owner 2026-12-13 ~22:30 (via the coordinator): 'a floating panel you can drag and minimize by clicking its title bar, keeping its position. OpenBando already has something similar that isn't from Bricks'. OpenBando's floating windows are its own app-panel (src/app/ui/panel/panel.ts); Bricks first (F-058-T02: Bricks adopted where it is missing) asks for the shared part once Bricks has it. |
| **Reproduce** | src/app/ui/panel/panel.ts builds the drag, collapse and position memory by hand; no @voidbrain/bricks part is used |
| **Check** | Every floating panel is a bricks:F-056-T01 bx-floating-panel (in the Bricks release that publishes it): drag, minimise, remembered position and stacking unchanged for the user, the transparent and tips buttons in its header actions; app-panel's own drag, collapse and position code removed with its tests moved to the new wiring; e2e and axe pass; ui-baseline counts do not rise |

<details>
<summary>Next action, estimates and evidence</summary>

[Full notes & evidence](work/records/F-059.md)

| Field | Value |
|---|---|
| PR / evidence | [PR #319](https://github.com/voidbrain/openbando/pull/319) recorded; [PR #321](https://github.com/voidbrain/openbando/pull/321) Bricks ref F-055 to F-056 |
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
