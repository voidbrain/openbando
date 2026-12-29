import { PANELS } from '../src/app/ui/panel-defs';
import { axe } from './axe-page';
import { expectInteractionContrast } from './contrast';
import { expect, test } from './coverage';

/** One panel shown at its first place; the list comes from the app, so a new panel is checked without a line here. */
const only = (id: string): string =>
  JSON.stringify({
    v: 4,
    zTop: 20,
    panels: Object.fromEntries(
      PANELS.map((p) => [
        p.id,
        {
          visible: p.id === id,
          minimized: false,
          ghost: false,
          x: null,
          y: null,
          z: p.id === id ? 20 : 10,
          w: null,
          h: null,
        },
      ]),
    ),
  });

for (const { id, title } of PANELS)
  test(`the ${title} panel passes axe, and its controls keep their contrast on hover and focus`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/?panels');
    await page.evaluate((s) => localStorage.setItem('abando-ng-layout', s), only(id));
    await page.reload();
    await expect(page.locator(`app-panel[data-id=${id}]`)).toBeVisible();
    expect(await axe(page)).toEqual([]);
    await expectInteractionContrast(page, `app-panel[data-id=${id}]`);
  });
