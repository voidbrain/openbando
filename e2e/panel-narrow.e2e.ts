import { expect, test } from './coverage';
import { PANELS } from '../src/app/ui/panel-defs';

/** These panels shown at their first place, above Welcome (which every start shows). A start at `/` hides the rest. */
const START = '/?panels';
const show = (ids: readonly string[]) => ({
  v: 4,
  zTop: 20,
  panels: Object.fromEntries(
    PANELS.map((p) => [
      p.id,
      {
        visible: ids.includes(p.id),
        minimized: false,
        ghost: false,
        x: null,
        y: null,
        z: ids.includes(p.id) ? 20 : 10,
        w: null,
        h: null,
      },
    ]),
  ),
});

/** B-074: at a fixed left 280 or right 360 a panel was partly outside a 390 px wide screen. */
test('every panel opens fully inside a 390 px wide screen, with its title bar and Close reachable', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(START);
  for (const { id, title } of PANELS) {
    await page.evaluate((s) => localStorage.setItem('abando-ng-layout', s), JSON.stringify(show([id])));
    await page.reload();
    const panel = page.locator(`app-panel[data-id=${id}]`);
    await expect(panel, id).toBeVisible();
    await expect
      .poll(async () => {
        const b = (await panel.boundingBox())!;
        return b.x >= 0 && b.x + b.width <= 390 && b.y >= 0 && b.y + b.height <= 844;
      }, `${id} is inside the screen`)
      .toBe(true);
    // a trial click checks that the button is on screen and that nothing covers it
    await panel.getByRole('button', { name: `Close ${title}`, exact: true }).click({ trial: true });
  }
});

/** B-074: a panel's place follows the window's size. */
test('a panel on the right edge stays there when the window is resized', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(START);
  await page.evaluate((s) => localStorage.setItem('abando-ng-layout', s), JSON.stringify(show(['speed', 'flights'])));
  await page.reload();
  for (const width of [1400, 1100, 390, 1400]) {
    await page.setViewportSize({ width, height: 900 });
    for (const id of ['speed', 'flights']) {
      await expect
        .poll(async () => {
          const b = (await page.locator(`app-panel[data-id=${id}]`).boundingBox())!;
          return Math.round(width - b.x - b.width);
        }, `${id} from the right edge at ${width} px`)
        .toBe(12);
    }
  }
});
