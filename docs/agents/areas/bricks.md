# Moving to Bricks

Area notes for OpenBando ([index](../areas.md)). Read before you replace a hand-built part or a design token with one of 🧱 Bricks (`@voidbrain/bricks`).

The Bricks column was read on 2026-12-22 from Bricks' `main` at release 0.40.0: each part's source and its style guide, not tried in OpenBando (the package is not installed). "R1" to "R6" are [requests to Bricks](#requests-to-bricks). Before you adopt a part, read its entry in Bricks' `docs/STYLE-GUIDE.md`; a part may have changed since.

## Counts

```bash
node tools/bricks-counts.mjs           # every count below
node tools/bricks-counts.mjs --files   # and the files behind each
```

Counted 2026-12-22 in the source of `src/app`, tests excluded: a part written once in a loop counts once. A change that moves a part runs the command again and updates its row.

## Hand-built parts

| Part | Count | Where it lives | Bricks part |
|---|---|---|---|
| Text button | 189 | `.btn` in `src/styles.scss` (`primary`, `danger`, `on`); list rows, fold headings and links have their own local styles; 64 in `bando-editor.html` | `bx-button` (`variant`, `size="sm"` for the dense rows); a list row: `bx-list-row` with `interactive`; a fold heading: `bx-disclosure`. No Bricks part is a text link: those stay |
| Icon button | 51 | no shared class: `.gb` (panel), `.ico` (path), `.ib` (views), `.pbtn` (tool palette) and unclassed ones | `bx-icon-button`; the tool palette as a whole: `bx-tool-palette`. Both draw only Bricks' own icons: see R1 |
| Toggle | 50 | buttons with `[class.on]` or `aria-pressed`, already counted in the two rows above; there is no switch control | the button itself: `bx-button` with `[(on)]`, or `bx-icon-button` with `kind="toggle"`. Not `bx-toggle`, which is only a switch. One choice of several is a segmented control |
| Segmented control | 7 | `.seg` in the editor (4), Fly, Views and the assistant, each with its own style | None: R2. `bx-tabs` moves between views, it is not a choice |
| Tabs | 3 | `role="tab"` in `blocks-box.ts` (1) and `elements-box.ts` (2) | `bx-tabs` |
| Text input | 19 | text, url, search, password; styled by type in `src/styles.scss` | `bx-input` in `bx-form-field` |
| Number input | 68 | 53 in `bando-editor.html` | `bx-input` with `type="number"`: gives a number, or null when emptied; has `min`, `max`, `step` |
| Checkbox | 30 | `label.check` in `src/styles.scss`, `.chk` in the editor | `bx-checkbox` |
| Radio | 1 | the main page's source in Views | None: a segmented control does the same, R2 |
| Range | 3 | racing (1) and the editor (2) | None: R3 |
| File | 7 | a small button that opens the picker: imports, logs, video, race | `bx-file-drop` is a whole drop zone, which fits an empty panel; none for a small button: R4 |
| Colour | 1 | racing | None. One use: the native input stays, no request |
| Text area | 2 | `assistant-box.ts`, `blocks-box.ts` | the native `textarea` inside `bx-form-field`, which names it as a control it wraps |
| Select | 16 | native `select`, styled in `src/styles.scss` | `bx-select` |
| Pick menu | 21 | `app-pick-menu` (`pick-menu.ts`), all in the editor: a list with tool icons | None: `bx-select`, `bx-listbox` and `bx-combobox` show no picture beside an option, R1 |
| Fold-out | 21 | native `details`; 11 in `elements-box.ts` | `bx-disclosure`, with its own heading content in `bx-disclosure-summary` |
| Toast | 1 | `toast-host.ts`, `.toast` in `src/styles.scss` | `bx-toast`; where it stands (the top while a guide plays) stays OpenBando's |
| Panel | 19 | `app-panel` (`panel.ts`): drag, collapse, transparent, close, stacking, remembered place and size | `bx-floating-panel`, released in 0.37.0 (F-059-T01). Its place is set only on load: R5 first |
| Float box | 4 | `app-float-box` (`float-box.ts`), inside the editor | `bx-floating-panel`: it stays inside its positioned parent, so it can stand in a panel. Docking and the remembered size: R5 |
| Right-click menu | 1 | `.ctx` in `bando-editor.html`, for the plan and the 3D view; no menu role, no arrow keys | `bx-menu` at a `point` (roles and keys included). It has no heading, separator or danger item: R6 |
| Language menu | 1 | `version-badge.ts`: two languages with flags, `role="menuitemradio"` | `bx-language-switch` (short codes as radios, no flags) |
| Tour tip box | 1 | `.tip` in `tour-overlay.ts`: opens after a hover on any marked control | None: `bx-popover` opens from its own button. The box stays with the tour; its button is a `bx-button` |
| Notice | 2 | `.notice` in the editor and Studio | `bx-alert`, with its actions slot |
| Spinner | 6 | `.spin`, styled locally | `bx-spinner` (needs a label) |
| Browser dialog | 7 | `confirm()` and `prompt()` in the editor, Studio, blocks and `studio.service.ts` | `bx-dialog`, with a `bx-input` for the four that ask for text |

## Design tokens

"Catalogue" is `design-system/tokens.json`; "declared" is how many of those are CSS properties in `:root`; "uses" is `var(--…)` in the source. An undeclared token is a literal value in the component styles, so a theme file cannot change it until it is declared.

Six undeclared tokens are used all the same, with no fallback, so those styles have no effect today: B-076 names them and declares them.

| Group | Catalogue | Declared | Uses | Where it lives | Bricks token |
|---|---|---|---|---|---|
| Colour, chrome | 28 | 19 | 262 | `src/styles.scss` | by meaning, below |
| Colour, tools | 24 | 0 | 0 | the `tools` map in `bando-editor.scss` | None: stays OpenBando's |
| Type | 10 | 1 | 6 | `--mono` declared; the rest literal | `--bx-font-sans`, `--bx-font-mono`; 11, 12 and 14 px are `--bx-font-size-xs`, `-sm`, `-md`. None for the 10 px section label |
| Spacing | 6 | 0 | 4 | literal; the uses resolve to nothing | 4, 8 and 12 px are `--bx-space-1`, `-2`, `-3`. None for 2, 6 and 10 px |
| Radius | 7 | 1 | 8 | `--radius` declared; the rest literal, or used undeclared | 3, 6 and 8 px are `--bx-radius-sm`, `-md`, `-lg`. None for 5, 7, 9 and 10 px |
| Shadow | 3 | 0 | 1 | literal | None: Bricks' panels and menus have a border and no shadow |
| Z-index | 7 | 0 | 0 | literal | None as a scale: parts carry their own (panel 15, dialog 20); menus and popovers read `--bx-combobox-popover-z` (10) |

The chrome colours, for F-060-T02, which gives the Bricks tokens OpenBando's values:

| OpenBando | Bricks |
|---|---|
| `bg` | `--bx-surface` |
| `panel-solid` | `--bx-surface-raised` |
| `control`, `field` | `--bx-control-bg`: one token for both, so one of the two fills changes |
| `line` | `--bx-border` |
| `text`, `dim` | `--bx-text`, `--bx-text-muted` |
| `accent`, `accent-ink` | `--bx-accent`, `--bx-on-accent` |
| `warn`, `danger` | `--bx-warn`, `--bx-danger` |
| `overlay` | `--bx-toast-bg` |
| the rest: hover and danger fills, the translucent `panel`, map and badge colours | None: stay OpenBando's |

Shadows and layers need no request: OpenBando sets both from outside the part (`box-shadow` and `z-index` on the element, and `--bx-combobox-popover-z` for menus).

## Requests to Bricks

Searched in Bricks' records, steps and inventories on 2026-12-22. None of these has a Bricks step yet.

| | Request | Used here | Already known in Bricks |
|---|---|---|---|
| R1 | A picture of the host's own beside an option (a select or listbox) and in `bx-icon-button` and `bx-tool-palette`: they take only names from Bricks' icon set, and OpenBando's 24 px tool drawings are its own | pick menus 21, the tool palette | no |
| R2 | A segmented control: one choice of a few words, as radios. `bx-language-switch` is already that, for languages only | 7, and the one radio | yes, as gap G2 of the Grover inventory (`docs/inventories/2026-12-02-grover-ui.md`); no step |
| R3 | A range slider with a label and its value | 3 | no |
| R4 | A file picker as a small button, with `bx-file-drop`'s checks | 7 | `bx-file-drop` (Bricks:F-043-T01) is the zone only |
| R5 | `bx-floating-panel`: the host reads and sets place and size after load (Reset UI and the guides move panels; the size is remembered), and can dock it | panels 19, float boxes 4 | Bricks:F-056 has the part. Bricks:F-056-T05 (`bx-dock`) is a column of panels, not this |
| R6 | `bx-menu`: a heading, a separator and a danger item | the right-click menu | Bricks:F-006-T28 plans a busy item, not these |

## What stays OpenBando's

The racing look, the mascot and the wordmark; also the drawings that are not controls: tool icons, the camera compass, the map readout, the flight instruments and the tool colours.
