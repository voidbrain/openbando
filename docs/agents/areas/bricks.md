# Moving to Bricks

Area notes for OpenBando ([index](../areas.md)). Read before you replace a hand-built part or a design token with one of 🧱 Bricks (`@voidbrain/bricks`).

**The Bricks column is not finished.** The counts and places are measured. The Bricks names come only from this repository's records: Bricks' own catalogue was not readable when the table was written, and the package is not installed. "To confirm" means the records expect such a part, but its name and behaviour were not checked. "Unknown" means nothing here says whether Bricks has one: look in Bricks, then write the part's name, or the Bricks request to open. Never adopt a part from this table alone.

## Counts

```bash
node tools/bricks-counts.mjs           # every count below
node tools/bricks-counts.mjs --files   # and the files behind each
```

Counted 2026-12-22 in the source of `src/app`, tests excluded: a part written once in a loop counts once. A change that moves a part runs the command again and updates its row.

## Hand-built parts

| Part | Count | Where it lives | Bricks part |
|---|---|---|---|
| Text button | 189 | `.btn` in `src/styles.scss` (`primary`, `danger`, `on`); list rows, fold headings and links have their own local styles; 64 in `bando-editor.html` | Button, to confirm (F-060-T03); rows, headings and links: unknown |
| Icon button | 51 | no shared class: `.gb` (panel), `.ico` (path), `.ib` (views), `.pbtn` (tool palette) and unclassed ones | Icon button, to confirm (F-060-T03) |
| Toggle | 50 | buttons with `[class.on]` or `aria-pressed`, already counted in the two rows above; there is no switch control | Toggle, to confirm (F-060-T04): whether it covers a pressed button or only a switch |
| Segmented control | 7 | `.seg` in the editor (4), Fly, Views and the assistant, each with its own style | Unknown |
| Tabs | 3 | `role="tab"` in `blocks-box.ts` (1) and `elements-box.ts` (2) | Tabs, to confirm (F-060-T05) |
| Text input | 19 | text, url, search, password; styled by type in `src/styles.scss` | Form field and input, to confirm (F-060-T04) |
| Number input | 68 | 53 in `bando-editor.html` | Form field and input, to confirm (F-060-T04) |
| Checkbox | 30 | `label.check` in `src/styles.scss`, `.chk` in the editor | Checkbox, to confirm (F-060-T04) |
| Radio, range, file, colour | 1, 3, 7, 1 | Views; racing and the editor; imports; racing | Unknown |
| Text area | 2 | `assistant-box.ts`, `blocks-box.ts` | Unknown |
| Select | 16 | native `select`, styled in `src/styles.scss` | Select, to confirm (F-060-T04) |
| Pick menu | 21 | `app-pick-menu` (`pick-menu.ts`), all in the editor: a list with tool icons | Unknown |
| Fold-out | 21 | native `details`; 11 in `elements-box.ts` | Unknown |
| Toast | 1 | `toast-host.ts`, `.toast` in `src/styles.scss` | Toast, to confirm (F-060-T05) |
| Panel | 19 | `app-panel` (`panel.ts`): drag, collapse, remembered place | `bx-floating-panel` (Bricks F-056-T01), in F-059-T01 once released |
| Float box | 4 | `app-float-box` (`float-box.ts`), inside the editor | Unknown: whether `bx-floating-panel` fits inside a panel |
| Notice | 2 | `.notice` in the editor and Studio | Unknown |
| Spinner | 6 | `.spin`, styled locally | Unknown |
| Browser dialog | 7 | `confirm()` and `prompt()` in the editor, Studio, blocks and `studio.service.ts` | Unknown |

## Design tokens

"Catalogue" is `design-system/tokens.json`; "declared" is how many of those are CSS properties in `:root`; "uses" is `var(--…)` in the source. An undeclared token is a literal value in the component styles, so a theme file cannot change it until it is declared.

Some undeclared tokens are used all the same, with no fallback, so those styles have no effect today: `--space-4`, `--space-8`, `--radius-box`, `--radius-control`, `--shadow-box` and `--danger-text` (in `features-panel.ts`, `fly-panel.ts`, `site-view.ts`, `studio-panel.ts` and the selected measure in `bando-editor.html`). F-060-T02 declares them; expect those places to change look when it does.

| Group | Catalogue | Declared | Uses | Where it lives | Bricks token |
|---|---|---|---|---|---|
| Colour, chrome | 28 | 19 | 262 | `src/styles.scss` | Unknown |
| Colour, tools | 24 | 0 | 0 | the `tools` map in `bando-editor.scss` | None: stays OpenBando's |
| Type | 10 | 1 | 6 | `--mono` declared; the rest literal | Unknown |
| Spacing | 6 | 0 | 4 | literal; the uses resolve to nothing | Unknown |
| Radius | 7 | 1 | 8 | `--radius` declared; the rest literal, or used undeclared | Unknown |
| Shadow | 3 | 0 | 1 | literal | Unknown |
| Z-index | 7 | 0 | 0 | literal | Unknown |

## What stays OpenBando's

The racing look, the mascot and the wordmark; also the drawings that are not controls: tool icons, the camera compass, the map readout, the flight instruments and the tool colours.
