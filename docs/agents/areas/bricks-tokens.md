# Moving to Bricks: tokens, requests, what stays

Area notes for OpenBando ([index](../areas.md)). Read before you replace a design token with one of 🧱 Bricks (`@voidbrain/bricks`). More: [counts and hand-built parts](bricks.md).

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
| Shadow | 3 | 0 | 1 | literal | None |
| Z-index | 7 | 0 | 0 | literal | None as a scale: parts carry their own (panel 15, dialog 20); menus and popovers read `--bx-combobox-popover-z` (10) |

The chrome colours, for F-060-T02, which gives the Bricks tokens OpenBando's values:

| OpenBando | Bricks |
|---|---|
| `bg` | `--bx-surface` |
| `panel-solid` | `--bx-surface-raised`; menus and lists take `--bx-listbox-bg`, by default `--bx-surface-sunken` |
| `field` | `--bx-control-bg` (inputs, selects, checkboxes) |
| `control`, `control-hover` | None: a plain `bx-button` is filled with `--bx-surface-raised`, so on a panel only its border shows. R8 |
| `line` | `--bx-border` |
| `text`, `dim` | `--bx-text`, `--bx-text-muted` |
| `accent`, `accent-ink` | `--bx-accent`, `--bx-on-accent` |
| `warn`, `danger` | `--bx-warn`, `--bx-danger`; the danger button is filled with `--bx-danger` and written in `--bx-on-status`, where ours is dark red with normal text (`danger-fill`, `danger-line`): R8 |
| `overlay` | `--bx-toast-bg` |
| the rest: the translucent `panel`, map and badge colours | None: stay OpenBando's |

The theme file also sets five Bricks tokens that have no counterpart here: `--bx-on-status`, `--bx-focus`, `--bx-ok`, `--bx-info` and `--bx-surface-sunken`.

OpenBando sets a panel's shadow and layer from outside (`box-shadow` and `z-index` on `bx-floating-panel`), and a menu's layer with `--bx-combobox-popover-z`. A menu's shadow it cannot reach: R6.

## Requests to Bricks

Searched in Bricks' records, steps and inventories on 2026-12-22. None of these has a Bricks step yet.

| | Request | Used here | Already known in Bricks |
|---|---|---|---|
| R1 | A picture of the host's own beside an option (a select or listbox) and in `bx-tool-palette` and `bx-icon-button` (its tooltip): they take only names from Bricks' icon set, and OpenBando's tool drawings are its own | pick menus 21, the tool palette | no |
| R2 | A segmented control: one choice of a few words, as radios. `bx-language-switch` is already that, for languages only | 7, and the one radio | yes, as gap G2 of the Grover inventory (`docs/inventories/2026-12-02-grover-ui.md`); no step |
| R3 | A range slider with a label and its value | 3 | no |
| R4 | A file picker as a small button, with `bx-file-drop`'s checks | 7 | `bx-file-drop` (Bricks:F-043-T01) is the zone only |
| R5 | `bx-floating-panel`: the host reads and sets place and size after load (Reset UI and the guides move panels; the size is remembered), and can dock it | panels 19, float boxes 4 | Bricks:F-056 has the part. Bricks:F-056-T05 (`bx-dock`) is a column of panels, not this |
| R6 | `bx-menu`: a heading, a separator, a danger item and a shadow token | the right-click menu | Bricks:F-006-T28 plans a busy item, not these |
| R7 | A compact size for `bx-input`, `bx-select` and `bx-checkbox`, as `bx-button` has: they are 36 px (checkbox 32) with 14 px text, ours 12 px text with 3 px padding | 87 inputs, 16 selects, 30 checkboxes | no |
| R8 | Tokens for a button's fill, its hover, and the danger button's fill, border and text. OpenBando keeps its look; a new one needs the owner's yes | 189 text buttons | no |

## What stays OpenBando's

The racing look, the mascot and the wordmark; also the drawings that are not controls: tool icons, the camera compass, the map readout, the flight instruments and the tool colours.
