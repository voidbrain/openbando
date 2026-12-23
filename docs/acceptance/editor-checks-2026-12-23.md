# Editor checks on the live site, 2026-12-23

Agent checks of F-001-T01 and F-021-T02 in headless Chrome with an empty profile, 1400 × 900, on the live site
(v1.369). Invented building; Bando Villetta is the published example with its place hidden. No page errors in either run.

## F-001: Cut and Wing on a diagonal basement

An invented shed of 14 × 10 m whose basement (floor −1) has one corner cut off diagonally, from (3, −5) to (7, −1).

| Step | Seen |
|---|---|
| Cut over the diagonal, (3.5, −6) to (8, −2.5) | the outline gets (3.5, −4.5), (3.5, −2.5) and (5.5, −2.5): the cut starts and ends on the diagonal; one Undo restores the outline |
| Wing over the diagonal, (4, −7) to (6.5, −2) | the wing joins at (4, −4) and (6, −2), both on the diagonal |
| Cut dragged in 3D | the red preview line lies on the basement floor, and the small −1 model of the inspector follows |
| Save, export, delete, import | the imported outline equals the edited one, corner by corner; the file holds the same shape moved by one constant step (0, −1) |

An export with the place hidden also hides the names ("Hidden bando", "Building 1"): intended (`src/app/core/share.ts`).

![After the wing](img/f001-wing.png)
![Cut dragged in 3D](img/f001-3d-cut-drag.png)
![Imported again](img/f001-imported.png)

## F-021: the take-off pad dragged in 3D

A copy of Bando Villetta. The 3D view opens with the store's roof in front of most of the pad: it was turned first, as a
person would do.

| Step | Seen |
|---|---|
| Press on the pad itself and drag it over the lawn | no blue box; at six moments with the button down the pad is at x 37.5, 34.5, 32, 29.5, 27 and 24.5, and the pictures show it move |
| Undo | one press: back at the start |
| Drag it from the lawn onto the greenhouse, which stands above the ground | let go at (5.5, −76.5), on the greenhouse's platform: the pad is visible there and can be grabbed again |
| Undo after three drags on the greenhouse | three presses, each takes back one whole drag |

![Before the drag](img/f021-start.png)
![Button still down](img/f021-dragged.png)
![Let go on the greenhouse](img/f021-greenhouse.png)

Not checked: another browser, a touch screen, a bando with its place shown.
