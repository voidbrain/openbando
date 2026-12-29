import { expect, test } from './coverage';

test('Elements box groups a hall with 20 columns by row in both tabs and selects a row on click', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('app-welcome-panel footer').getByRole('button', { name: 'Open the bandos', exact: true }).click();
  const columns = [3, 9].flatMap((z) => Array.from({ length: 10 }, (_, i) => ({ x: 2 + i * 2, z, size: 0.5 })));
  const fixture = {
    version: 1,
    id: 'elements-hall',
    name: 'Column hall',
    createdAt: 0,
    privacy: 'hidden',
    origin: { lat: 0, lon: 0 },
    bearingDeg: 0,
    genScale: 1,
    extent: 50,
    seed: 1,
    trees: [],
    pads: [],
    droneStart: { x: -18, z: 0 },
    buildings: [
      {
        id: 'b',
        name: 'Hall',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 24,
        width: 12,
        levels: [
          {
            baseY: 0,
            height: 5,
            sides: { n: true, s: true, e: true, w: true },
            doors: {},
            partitions: [],
            columns,
            roof: 'flat',
            roofRise: 0,
          },
        ],
      },
    ],
  };
  const studio = page.locator('app-studio-panel');
  await studio
    .locator('input[type=file]')
    .first()
    .setInputFiles({ name: 'h.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(fixture)) });
  await studio
    .locator('.card')
    .filter({ hasText: fixture.name })
    .getByRole('button', { name: 'Edit', exact: true })
    .click();
  const bar = page.locator('app-bando-editor > .bar');
  await bar.getByRole('button', { name: '☰ Elements', exact: true }).click();
  const box = page.locator('app-elements-box');
  await expect(box.getByRole('tab', { name: 'By category', exact: true })).toBeVisible();
  await expect(box.getByRole('tab', { name: 'By category', exact: true })).toHaveClass(/\bon\b/);
  const colsSection = box.locator('details').filter({ has: page.locator('summary b', { hasText: /^Columns$/ }) });
  await expect(colsSection.locator('summary .cnt')).toHaveText('20 in 2 rows');
  await colsSection.locator('summary').click();
  const catRows = colsSection.locator('button.row');
  await expect(catRows).toHaveCount(2);
  await expect(catRows.nth(0)).toContainText('Hall · G · row 1');
  await expect(catRows.nth(0).locator('.dim')).toHaveText('10');
  await expect(catRows.nth(1)).toContainText('Hall · G · row 2');
  await expect(catRows.nth(1).locator('.dim')).toHaveText('10');

  await box.getByRole('tab', { name: 'As a tree', exact: true }).click();
  const treeRows = box.locator('details.ind button.row').filter({ hasText: /Hall · G · row/ });
  await expect(treeRows).toHaveCount(2);
  await treeRows.first().click();
  await expect(bar.getByRole('button', { name: '✓ Indoors', exact: true })).toBeVisible();
  await expect(page.locator('[data-tour="inspector"]')).toContainText('10 columns selected');
  await expect(page.locator('app-bando-editor [data-pk^="col:"]')).toHaveCount(20);
});
