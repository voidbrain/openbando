import { expect, test, type Page } from './coverage';

/** A hall with two rows of ten columns and three trees in front of it, open in the plan. */
async function openHall(page: Page): Promise<void> {
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('app-welcome-panel footer').getByRole('button', { name: 'Open the bandos', exact: true }).click();
  const columns = [3, 9].flatMap((z) => Array.from({ length: 10 }, (_, i) => ({ x: 2 + i * 2, z, size: 0.5 })));
  const fixture = {
    version: 1,
    id: 'selection-hall',
    name: 'Column hall',
    createdAt: 0,
    privacy: 'hidden',
    origin: { lat: 0, lon: 0 },
    bearingDeg: 0,
    genScale: 1,
    extent: 50,
    seed: 1,
    trees: [
      { x: -6, z: 16, h: 4, r: 1.5, kind: 'd' },
      { x: 0, z: 16, h: 4, r: 1.5, kind: 'd' },
      { x: 6, z: 16, h: 4, r: 1.5, kind: 'd' },
    ],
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
}

const centre = async (page: Page, pk: string): Promise<{ x: number; y: number }> => {
  const b = (await page.locator(`app-bando-editor [data-pk="${pk}"]`).first().boundingBox())!;
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
};
/** A box from a little before the first element to a little after the last. */
async function band(page: Page, from: string, to: string, by: number): Promise<void> {
  const a = await centre(page, from),
    b = await centre(page, to);
  await page.mouse.move(a.x - by, a.y - by);
  await page.mouse.down();
  await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 });
  await page.mouse.move(b.x + by, b.y + by, { steps: 4 });
  await page.mouse.up();
}

test('indoors a drag on the floor selects columns, Shift adds, and a click on the floor lets go', async ({ page }) => {
  test.setTimeout(180_000);
  await openHall(page);
  await page.locator('app-bando-editor [data-pk="building:b"]').first().click({ force: true });
  await page.locator('app-bando-editor > .bar').getByRole('button', { name: 'Indoors', exact: true }).click();
  const inspector = page.locator('[data-tour="inspector"]');
  const first = await centre(page, 'col:0'),
    second = await centre(page, 'col:1');
  const by = (second.x - first.x) / 3;
  await band(page, 'col:0', 'col:2', by);
  await expect(page.locator('.toast.show')).toContainText(/^3 columns selected/);
  await page.keyboard.down('Shift');
  await band(page, 'col:10', 'col:13', by);
  await page.keyboard.up('Shift');
  await expect(inspector).toContainText('7 columns');
  await page.mouse.click(first.x, (first.y + (await centre(page, 'col:10')).y) / 2);
  await expect(inspector).not.toContainText('7 columns');
});

test('outdoors Shift and a drag select trees, and Shift and a click add one', async ({ page }) => {
  test.setTimeout(180_000);
  await openHall(page);
  const by = ((await centre(page, 'tree:1')).x - (await centre(page, 'tree:0')).x) / 3;
  await page.keyboard.down('Shift');
  await band(page, 'tree:0', 'tree:1', by);
  await page.keyboard.up('Shift');
  await expect(page.locator('.toast.show')).toContainText(/^2 trees selected/);
  const third = await centre(page, 'tree:2');
  await page.keyboard.down('Shift');
  await page.mouse.click(third.x, third.y);
  await page.keyboard.up('Shift');
  await expect(page.locator('[data-tour="inspector"]')).toContainText('3 trees');
  // without Shift the same drag moves the map and selects nothing more
  const before = await centre(page, 'tree:2');
  await page.mouse.move(before.x + 60, before.y + 60);
  await page.mouse.down();
  await page.mouse.move(before.x + 160, before.y + 60, { steps: 6 });
  await page.mouse.up();
  await expect.poll(async () => Math.round((await centre(page, 'tree:2')).x - before.x)).toBeGreaterThan(60);
});

test('indoors a lasso selects only the columns inside it', async ({ page }) => {
  test.setTimeout(180_000);
  await openHall(page);
  await page.locator('app-bando-editor [data-pk="building:b"]').first().click({ force: true });
  await page.locator('app-bando-editor > .bar').getByRole('button', { name: 'Indoors', exact: true }).click();
  await page.locator('app-bando-editor .opts').getByRole('button', { name: 'Lasso' }).click();
  const [a, b, below] = [await centre(page, 'col:0'), await centre(page, 'col:3'), await centre(page, 'col:10')];
  const by = (b.x - a.x) / 9;
  // a triangle: the whole first row's start, and of the second row only its first column
  await page.mouse.move(a.x - by, a.y - by);
  await page.mouse.down();
  for (const [x, y] of [
    [b.x + by, a.y - by],
    [b.x + by, a.y + by],
    [a.x + by, below.y + by],
    [a.x - by, below.y + by],
  ] as const)
    await page.mouse.move(x, y, { steps: 6 });
  await page.mouse.up();
  await expect(page.locator('.toast.show')).toContainText(/^5 columns selected/);
});
