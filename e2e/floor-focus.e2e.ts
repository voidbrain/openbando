import { expect, test } from './coverage';

test('floor buttons focus a floor, clear on a second click, and clear when selecting another building', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('app-welcome-panel footer').getByRole('button', { name: 'Open the bandos', exact: true }).click();
  const twoLevels = () =>
    [0, 4].map((baseY) => ({
      baseY,
      height: 4,
      sides: { n: true, s: true, e: true, w: true },
      doors: {},
      partitions: [],
      roof: 'flat',
      roofRise: 0,
    }));
  const fixture = {
    version: 1,
    id: 'floor-focus-yard',
    name: 'Floor focus yard',
    createdAt: 0,
    privacy: 'hidden',
    origin: { lat: 0, lon: 0 },
    bearingDeg: 0,
    genScale: 1,
    extent: 50,
    seed: 1,
    trees: [],
    pads: [],
    droneStart: { x: 0, z: 18 },
    buildings: [
      { id: 'b1', name: 'North Hall', pos: { x: -14, z: 0 }, rotDeg: 0, length: 12, width: 10, levels: twoLevels() },
      { id: 'b2', name: 'South Hall', pos: { x: 14, z: 0 }, rotDeg: 0, length: 12, width: 10, levels: twoLevels() },
    ],
  };
  const studio = page.locator('app-studio-panel');
  await studio
    .locator('input[type=file]')
    .first()
    .setInputFiles({ name: 'f.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(fixture)) });
  await studio
    .locator('.card')
    .filter({ hasText: fixture.name })
    .getByRole('button', { name: 'Edit', exact: true })
    .click();
  await page.locator('[data-pk="building:b1"]').first().click({ force: true });
  const inspector = page.locator('[data-tour="inspector"]');
  const cap = inspector.locator('app-element-preview .cap');
  const gBtn = inspector.getByRole('button', { name: 'G', exact: true });
  const l1Btn = inspector.getByRole('button', { name: 'L1', exact: true });
  await expect(gBtn).not.toHaveClass(/\bon\b/);
  await expect(l1Btn).not.toHaveClass(/\bon\b/);
  await expect(cap).toHaveText('drag to rotate · wheel to zoom');

  await l1Btn.click();
  await expect(l1Btn).toHaveClass(/\bon\b/);
  await expect(gBtn).not.toHaveClass(/\bon\b/);
  await expect(cap).toHaveText('floor L1 · the rest is ghosted · drag to rotate');

  await l1Btn.click();
  await expect(l1Btn).not.toHaveClass(/\bon\b/);
  await expect(cap).toHaveText('drag to rotate · wheel to zoom');

  await l1Btn.click();
  await expect(l1Btn).toHaveClass(/\bon\b/);
  await expect(cap).toHaveText('floor L1 · the rest is ghosted · drag to rotate');

  await page.locator('[data-pk="building:b2"]').first().click({ force: true });
  await expect(inspector.getByLabel('name', { exact: true })).toHaveValue('South Hall');
  await expect(gBtn).not.toHaveClass(/\bon\b/);
  await expect(l1Btn).not.toHaveClass(/\bon\b/);
  await expect(cap).toHaveText('drag to rotate · wheel to zoom');

  await page.locator('app-bando-editor > .bar').getByRole('button', { name: 'Indoors', exact: true }).click();
  await expect(cap).toHaveText('floor G · the rest is ghosted · drag to rotate');
});
