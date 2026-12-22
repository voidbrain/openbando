import { expect, test } from '@playwright/test';

/** Moments inside a solid (F-041): the Path panel lists where the replay goes through one; a click goes there to fix it. */
test('a replay that goes through a tree is listed, and leaves the list once the drone is moved out', async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.goto('/');
  await page.locator('app-welcome-panel footer').getByRole('button', { name: 'Open the bandos', exact: true }).click();
  // an invented yard: the demo flight starts on its pad and meets its only tree at 0:50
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
    trees: [{ x: -47, z: 57, h: 14, r: 2, kind: 'd' }],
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
  const list = page.getByRole('group', { name: 'Moments inside a solid' });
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
