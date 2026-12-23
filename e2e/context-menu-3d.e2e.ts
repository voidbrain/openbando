import { expect, test, type Locator, type Page } from '@playwright/test';

/** The 3D view moves to what was just selected in its next frame: a click before that lands in the old picture (B-077). */
const nextFrame = (page: Page) =>
  page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));

/** Opens an invented yard in the editor's 3D view: a building in the middle, its take-off pad behind it. */
async function open3d(page: Page, floor: Record<string, unknown> = {}): Promise<Locator> {
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.goto('/');
  await page.locator('app-welcome-panel footer').getByRole('button', { name: 'Open the bandos', exact: true }).click();
  const yard = {
    version: 1,
    id: 'menu3d',
    name: 'Menu yard',
    createdAt: 0,
    privacy: 'hidden',
    origin: { lat: 0, lon: 0 },
    bearingDeg: 0,
    genScale: 1,
    extent: 60,
    seed: 1,
    trees: [],
    pads: [{ x: -40, z: -40, w: 6, d: 6 }],
    droneStart: { x: -40, z: -40 },
    buildings: [
      {
        id: 'b',
        name: 'Shed',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 20,
        width: 16,
        levels: [
          {
            baseY: 0,
            height: 6,
            sides: { n: true, s: true, e: true, w: true },
            doors: {},
            partitions: [],
            roof: 'flat',
            roofRise: 0,
            ...floor,
          },
        ],
      },
    ],
  };
  const studio = page.locator('app-studio-panel');
  await studio
    .locator('input[type=file]')
    .first()
    .setInputFiles({ name: 'yard.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(yard)) });
  await studio
    .locator('.card')
    .filter({ hasText: yard.name })
    .getByRole('button', { name: 'Edit', exact: true })
    .click();
  await page.locator('[data-tour="view-3d"]').click();
  const canvas = page.locator('app-site-view canvas');
  await expect(canvas).toBeVisible();
  // Until the building is drawn a right click counts as open ground, and the view is then framed differently (B-077).
  // The canvas shows a drag cursor over the handles of the selected building, which come with the drawing.
  await expect
    .poll(
      () =>
        canvas.evaluate((el: HTMLCanvasElement) => {
          const r = el.getBoundingClientRect();
          for (let y = r.height / 4; y < r.height * 0.75; y += 4)
            for (let x = r.width / 4; x < r.width * 0.75; x += 4) {
              const at = { clientX: r.left + x, clientY: r.top + y, bubbles: true };
              el.dispatchEvent(new PointerEvent('pointermove', at));
              if (el.style.cursor === 'grab') return true;
            }
          return false;
        }),
      { timeout: 30_000 },
    )
    .toBe(true);
  await nextFrame(page);
  return canvas;
}

/** The right-click menu of the plan, opened in the 3D view (F-042). */
test('a right click in the 3D view opens the plan menu of what is under it', async ({ page }) => {
  test.setTimeout(180_000);
  const canvas = await open3d(page);
  const box = (await canvas.boundingBox())!;
  const ground = { x: box.x + box.width * 0.5, y: box.y + box.height * 0.88 }; // open ground in front of the building
  const menu = page.locator('app-bando-editor .ctx');

  // the ground: its actions work at the point clicked
  await expect(async () => {
    await page.mouse.click(ground.x, ground.y, { button: 'right' });
    await expect(menu.locator('.head')).toHaveText('Ground', { timeout: 1000 });
  }).toPass({ timeout: 30_000 });
  await menu.getByRole('button', { name: 'Move the take-off pad here', exact: true }).click();
  await expect(menu).toHaveCount(0);

  // the building: selected, with its own actions
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2, { button: 'right' });
  await expect(menu.locator('.head')).toHaveText('Shed');
  await expect(menu.getByRole('button', { name: 'Edit indoors', exact: true })).toBeVisible();

  // a right drag still moves the view, without a menu
  await page.mouse.move(ground.x, ground.y);
  await page.mouse.down({ button: 'right' });
  await page.mouse.move(ground.x + 60, ground.y - 20, { steps: 4 });
  await page.mouse.up({ button: 'right' });
  await expect(menu).toHaveCount(0);

  // Windows asks for the menu after the release: it opens after a click, not after a drag
  const middle = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  const ask = (): Promise<void> =>
    canvas.evaluate((el, at) => {
      el.dispatchEvent(
        new MouseEvent('contextmenu', { clientX: at.x, clientY: at.y, button: 2, bubbles: true, cancelable: true }),
      );
    }, middle);
  await ask();
  await expect(menu).toHaveCount(0);
  await page.mouse.click(middle.x, middle.y);
  await ask();
  await expect(menu.locator('.head')).toHaveText('Shed');
  await page.mouse.click(ground.x, ground.y);
  await expect(menu).toHaveCount(0);

  await page.locator('[data-tour="view-2d"]').click();
  const pad = page.locator('app-bando-editor [data-pk="pad"]');
  await expect.poll(async () => Number(await pad.getAttribute('y'))).toBeGreaterThan(0); // moved in front of the building
});

/** Ctrl + click on a Mac: a left press during which the browser asks for the menu. */
async function ctrlClick(page: Page, canvas: Locator, at: { x: number; y: number }): Promise<void> {
  await page.mouse.move(at.x, at.y);
  await page.keyboard.down('Control');
  await page.mouse.down();
  await canvas.evaluate((el, p) => {
    el.dispatchEvent(
      new MouseEvent('contextmenu', { clientX: p.x, clientY: p.y, ctrlKey: true, bubbles: true, cancelable: true }),
    );
  }, at); // macOS sends it by itself; the other systems do not
  await page.mouse.up();
  await page.keyboard.up('Control');
}

test('a Ctrl + click with a drawing tool ends its gesture on the release', async ({ page }) => {
  test.setTimeout(180_000);
  const canvas = await open3d(page);
  const box = (await canvas.boundingBox())!;
  const spot = { x: box.x + box.width * 0.21, y: box.y + box.height * 0.62 }; // open ground, clear of the tool bars
  await page.locator('app-bando-editor .palette button[title^="Terrain ·"]').click();
  const ground = page.locator('app-bando-editor .read').filter({ hasText: /^\s*ground -?[\d.]+ m/ });
  await expect(async () => {
    await page.mouse.move(spot.x + 2, spot.y);
    await page.mouse.move(spot.x, spot.y);
    await expect(ground).toBeVisible({ timeout: 500 });
  }).toPass({ timeout: 15_000 });

  await ctrlClick(page, canvas, spot);
  await page.mouse.move(spot.x + 1, spot.y);
  await page.waitForTimeout(300);
  const released = await ground.textContent();
  await page.waitForTimeout(2000); // the brush grows for as long as it is held
  expect(await ground.textContent()).toBe(released);
});

test('a right click on a column opens the column menu after its row and then the building were selected', async ({
  page,
}) => {
  test.setTimeout(180_000);
  // an open floor: its columns are seen from outside, under the roof
  const canvas = await open3d(page, {
    sides: { n: false, s: false, e: false, w: false },
    columns: [3, 10, 17].map((x) => ({ x, z: 14, size: 1.5 })),
  });
  const box = (await canvas.boundingBox())!;
  const menu = page.locator('app-bando-editor .ctx');
  const at = (x: number, y: number) => ({ x: box.x + box.width * x, y: box.y + box.height * y });
  const column = at(0.365, 0.54),
    other = at(0.535, 0.66),
    roof = at(0.46, 0.5);
  await expect(async () => {
    await page.mouse.click(column.x, column.y, { button: 'right' });
    await expect(menu.locator('.head')).toHaveText('Column', { timeout: 1000 });
  }).toPass({ timeout: 30_000 });
  await menu.getByRole('button', { name: /^Select its row/ }).click();
  await page.mouse.click(roof.x, roof.y);
  await expect(menu).toHaveCount(0);
  await nextFrame(page);
  await page.mouse.click(other.x, other.y, { button: 'right' });
  await expect(menu.locator('.head')).toHaveText('Column');
  // its Delete takes the column, not the building
  await menu.getByRole('button', { name: 'Delete', exact: true }).click();
  await page.mouse.click(roof.x, roof.y, { button: 'right' });
  await expect(menu.locator('.head')).toHaveText('Shed');
});
