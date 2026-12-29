import { expect, test, type Page } from './coverage';

async function openPaletteEditor(page: Page): Promise<void> {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open the bandos', exact: true }).click();
  const fixture = {
    version: 1,
    id: 'palette',
    name: 'Palette yard',
    createdAt: 0,
    privacy: 'hidden',
    origin: { lat: 0, lon: 0 },
    bearingDeg: 0,
    genScale: 1,
    extent: 40,
    seed: 1,
    trees: [],
    pads: [],
    buildings: [
      {
        id: 'b',
        name: 'Shed',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 12,
        width: 8,
        levels: [
          {
            baseY: 0,
            height: 4,
            sides: { n: true, s: true, e: true, w: true },
            doors: {},
            partitions: [],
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
    .setInputFiles({ name: 'p.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(fixture)) });
  await studio
    .locator('.card')
    .filter({ hasText: fixture.name })
    .getByRole('button', { name: 'Edit', exact: true })
    .click();
}

/** Every tool on offer has its own palette button, two to a row: nothing waits behind a long press or a right click. */
test('the tool palette shows every outdoor tool, two to a row', async ({ page }) => {
  await openPaletteEditor(page);
  const palette = page.getByRole('toolbar', { name: 'Tools' });
  const names = [
    'Select',
    'Measure',
    'Building',
    'Merge',
    'Cut',
    'Wing',
    'FPV gates and poles',
    'Structure',
    'Tree',
    'Tree brush',
    'Fence',
    'Road',
    'Surface',
    'Water',
    'Terrain',
    'Tunnel',
  ];
  for (const name of names) await expect(palette.getByRole('button', { name, exact: true })).toBeVisible();
  // two to a row: Wing sits beside Cut
  const cut = (await palette.getByRole('button', { name: 'Cut', exact: true }).boundingBox())!;
  const wing = (await palette.getByRole('button', { name: 'Wing', exact: true }).boundingBox())!;
  expect(Math.abs(cut.y - wing.y)).toBeLessThan(1);
  expect(wing.x).toBeGreaterThan(cut.x);
  // one click arms a tool; the terrain operation is chosen in its options bar
  await palette.getByRole('button', { name: 'Wing', exact: true }).click();
  await expect(palette.getByRole('button', { name: 'Wing', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await palette.getByRole('button', { name: 'Terrain', exact: true }).click();
  await page.getByRole('button', { name: /^Shape the ground:/ }).click();
  await page.getByRole('option', { name: /^Flatten/ }).click();
  await expect(page.getByRole('button', { name: /^Shape the ground: Flatten/ })).toBeVisible();
});

test('the palette and options bar drag by their grip and Reset UI puts them back', async ({ page }) => {
  await openPaletteEditor(page);
  const palette = page.getByRole('toolbar', { name: 'Tools' });
  const opts = page.locator('app-bando-editor .opts');
  const selectBtn = palette.getByRole('button', { name: 'Select', exact: true });
  await expect(palette).toBeVisible();
  await expect(opts).toBeVisible();
  await expect(palette).toHaveCSS('left', '8px');
  await expect(palette).toHaveCSS('top', '8px');
  const pal0 = (await palette.boundingBox())!;
  const opts0 = (await opts.boundingBox())!;
  const sel0 = (await selectBtn.boundingBox())!;
  expect(opts0.x).toBeGreaterThanOrEqual(pal0.x + pal0.width);
  expect(Math.abs(opts0.y - sel0.y)).toBeLessThan(6);

  const palGrip = (await palette.locator('.tgrip').boundingBox())!;
  await page.mouse.move(palGrip.x + palGrip.width / 2, palGrip.y + palGrip.height / 2);
  await page.mouse.down();
  try {
    await page.mouse.move(palGrip.x + palGrip.width / 2 + 120, palGrip.y + palGrip.height / 2 + 80, { steps: 6 });
  } finally {
    await page.mouse.up();
  }
  await expect.poll(() => palette.evaluate((el) => parseFloat((el as HTMLElement).style.left))).toBeGreaterThan(100);
  await expect.poll(() => palette.evaluate((el) => parseFloat((el as HTMLElement).style.top))).toBeGreaterThan(60);
  const savedPal = await page.evaluate(
    () => JSON.parse(localStorage.getItem('abando-float-palette') ?? 'null') as { x: number; y: number } | null,
  );
  expect(savedPal).not.toBeNull();
  expect(savedPal!.x).toBeGreaterThan(100);
  expect(savedPal!.y).toBeGreaterThan(60);

  const optsBeforeTop = await opts.evaluate((el) => parseFloat((el as HTMLElement).style.top));
  const optsGrip = (await opts.locator('.tgrip').boundingBox())!;
  await page.mouse.move(optsGrip.x + optsGrip.width / 2, optsGrip.y + optsGrip.height / 2);
  await page.mouse.down();
  try {
    await page.mouse.move(optsGrip.x + optsGrip.width / 2 + 40, optsGrip.y + optsGrip.height / 2 + 90, { steps: 6 });
  } finally {
    await page.mouse.up();
  }
  await expect
    .poll(() => opts.evaluate((el) => parseFloat((el as HTMLElement).style.top)))
    .toBeGreaterThan(optsBeforeTop + 50);
  const savedOpts = await page.evaluate(
    () => JSON.parse(localStorage.getItem('abando-float-opts') ?? 'null') as { x: number; y: number } | null,
  );
  expect(savedOpts).not.toBeNull();
  expect(savedOpts!.y).toBeGreaterThan(optsBeforeTop + 50);

  await page.locator('app-views-panel').getByRole('button', { name: 'Reset UI', exact: true }).click();
  await expect
    .poll(() =>
      page.evaluate(() => [localStorage.getItem('abando-float-palette'), localStorage.getItem('abando-float-opts')]),
    )
    .toEqual([null, null]);
  await expect(palette).toHaveCSS('left', '8px');
  await expect(palette).toHaveCSS('top', '8px');
  // one question to the page: with software WebGL three in a row can take longer than the poll waits
  await expect
    .poll(
      () =>
        palette.evaluate((pal) => {
          const box = (el: Element) => el.getBoundingClientRect();
          const bar = box(document.querySelector('app-bando-editor .opts')!);
          return {
            beside: bar.left >= box(pal).right,
            level: Math.abs(bar.top - box(pal.querySelector('.pbtn.on')!).top) < 6,
          };
        }),
      { timeout: 30_000 },
    )
    .toEqual({ beside: true, level: true });
});
