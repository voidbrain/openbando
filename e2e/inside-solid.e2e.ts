import { expect, test, type Locator, type Page } from '@playwright/test';

/** Opens an invented yard with these trees, loads the demo flight and returns the Path panel's list of moments. */
async function openYard(page: Page, trees: { x: number; z: number }[]): Promise<Locator> {
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.goto('/');
  await page.locator('app-welcome-panel footer').getByRole('button', { name: 'Open the bandos', exact: true }).click();
  // an invented yard: the demo flight starts on its pad and meets the trees
  const yard = {
    version: 1,
    id: 'solid',
    name: 'Tree yard',
    createdAt: 0,
    privacy: 'hidden',
    origin: { lat: 0, lon: 0 },
    bearingDeg: 0,
    genScale: 1,
    extent: 80,
    seed: 1,
    trees: trees.map((t) => ({ ...t, h: 14, r: 2, kind: 'd' })),
    pads: [{ x: 0, z: 0, w: 6, d: 6 }],
    droneStart: { x: 0, z: 0 },
    buildings: [],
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
  await expect(studio.locator('app-bando-editor')).toBeVisible();
  const views = page.locator('app-views-panel');
  for (const id of ['flights', 'timeline', 'path']) {
    const b = views.locator(`button.vis[data-panel=${id}]`);
    if ((await b.count()) && (await b.getAttribute('aria-pressed')) !== 'true') await b.click();
  }
  await page.evaluate(async () => {
    const blob = await (await fetch('guide-demo/flight.csv')).blob();
    const input = document.querySelector<HTMLInputElement>('app-panel[data-id="flights"] input[type=file]')!;
    const dt = new DataTransfer();
    dt.items.add(new File([blob], 'demo.csv', { type: 'text/csv' }));
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
  return page.getByRole('group', { name: 'Moments inside a solid' });
}

/** Moments inside a solid (F-041): the Path panel lists where the replay goes through one; a click goes there to fix it. */
test('a replay that goes through a tree is listed, and leaves the list once the drone is moved out', async ({
  page,
}) => {
  test.setTimeout(180_000);
  const list = await openYard(page, [{ x: -47, z: 57 }]);
  const moment = list.getByRole('button');
  await expect(moment).toHaveText(['0:50.0'], { timeout: 30_000 });
  await moment.click();
  await expect(page.getByRole('button', { name: 'Done adjusting', exact: true })).toBeVisible();
  await expect(page.locator('app-timeline-panel .mono').first()).toHaveText(/^0:50\.0/);
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowLeft'); // 3 m west, out of the crown
  await page.keyboard.press('Enter');
  await expect(page.getByText(/Pinned at 0:50/)).toBeVisible();
  await expect(list).toHaveCount(0);
});

test('going to the next moment, by keyboard too, keeps the move just made and leaves the simulator alone', async ({
  page,
}) => {
  test.setTimeout(180_000);
  const list = await openYard(page, [
    { x: -27, z: -8 },
    { x: -47, z: 57 },
  ]);
  const moments = list.getByRole('button');
  await expect(moments).toHaveText(['0:20.0', '0:50.0'], { timeout: 30_000 });
  await expect(list).toContainText('Inside a solid (2)');
  await moments.first().press('Enter');
  await expect(page.getByRole('button', { name: 'Done adjusting', exact: true })).toBeVisible();
  for (let i = 0; i < 8; i++) await page.keyboard.press('Shift+ArrowUp'); // 4 m up: over the first tree, not the second
  await moments.last().click(); // without pressing Done first
  await expect(page.locator('app-timeline-panel .mono').first()).toHaveText(/^0:50\.0/);
  await expect(moments).toHaveText(['0:50.0']); // the first move was kept, so its moment is gone
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Enter');
  await expect(list).toHaveCount(0);
  // Enter on this button and on the moment above only pressed them: arming and disarming would add a simulator flight
  await page.getByRole('button', { name: 'Adjust position', exact: true }).press('Enter');
  await expect(page.getByRole('button', { name: 'Done adjusting', exact: true })).toBeVisible();
  await expect(page.locator('app-panel[data-id="flights"]')).not.toContainText('Sim flight');
});
