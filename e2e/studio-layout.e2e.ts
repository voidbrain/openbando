import { expect, test } from './coverage';

test('Expand studio fills the window in 2D and 3D, keeps the docked inspector and the compass in place, and restores', async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open the bandos', exact: true }).click();
  const fixture = {
    version: 1,
    id: 'layout',
    name: 'Studio layout',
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
        name: 'Hall',
        pos: { x: 0, z: 0 },
        rotDeg: 20,
        length: 20,
        width: 12,
        levels: [
          {
            baseY: 0,
            height: 5,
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
    .setInputFiles({
      name: 'layout.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(fixture)),
    });
  await studio
    .locator('.card')
    .filter({ hasText: fixture.name })
    .getByRole('button', { name: 'Edit', exact: true })
    .click();
  await page.locator('[data-pk="building:b"]').first().click({ force: true });
  const panel = page.locator('app-panel[data-id="studio"]');
  const inspector = page.locator('[data-tour="inspector"]');
  const work = page.locator('app-bando-editor .work');
  await expect(inspector).toHaveClass(/docked/);
  const before = (await panel.boundingBox())!;
  const workBefore = (await work.boundingBox())!.width;
  const viewport = page.viewportSize()!;
  // opening the editor widens the studio: it must stay inside the window (it used to run 27 px off the right edge)
  expect(before.x).toBeGreaterThanOrEqual(0);
  expect(before.x + before.width).toBeLessThanOrEqual(viewport.width);

  // the inspector stays docked inside the panel and never covers the editing area (map, plan and 3D canvas end where it starts)
  const map = page.locator('app-bando-editor .map');
  const plan = page.locator('app-bando-editor svg.ov');
  const docked = async (mode: '2d' | '3d'): Promise<void> => {
    await expect(inspector).toHaveClass(/docked/);
    const p = (await panel.boundingBox())!,
      i = (await inspector.boundingBox())!,
      w = (await work.boundingBox())!;
    expect(i.x + i.width).toBeLessThanOrEqual(p.x + p.width + 1);
    expect(w.x + w.width).toBeLessThanOrEqual(i.x + 1);
    const endsAtInspector = (box: { x: number; width: number }, label: string): void => {
      expect(box.width, label).toBeGreaterThan(0);
      expect(box.x + box.width, label).toBeLessThanOrEqual(i.x + 1);
      expect(i.x - (box.x + box.width), label).toBeLessThanOrEqual(8);
    };
    endsAtInspector(w, 'work');
    endsAtInspector(await map.evaluate((el) => el.getBoundingClientRect().toJSON()), 'map');
    if (mode === '2d') endsAtInspector((await plan.boundingBox())!, 'plan');
    else endsAtInspector((await page.locator('app-site-view canvas').boundingBox())!, '3d canvas');
  };
  await docked('2d');

  await page.getByRole('button', { name: 'Expand studio', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Restore studio size', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect.poll(async () => (await panel.boundingBox())!.width).toBeGreaterThan(viewport.width * 0.9);
  await docked('2d');

  // 3D while expanded: the canvas fills the editing area and the compass sits at its bottom-left corner
  await page.locator('[data-tour="view-3d"]').click();
  const view = page.locator('app-site-view');
  const compass = view.locator('app-camera-compass button');
  await expect(compass).toBeVisible();
  const corner = async (): Promise<void> => {
    const c = (await compass.boundingBox())!,
      v = (await view.boundingBox())!,
      w = (await work.boundingBox())!;
    expect(Math.abs(v.width - w.width)).toBeLessThan(4);
    expect(c.x - v.x).toBeLessThan(30);
    expect(v.y + v.height - (c.y + c.height)).toBeLessThan(30);
  };
  // the editing area grows (the 3D view fills it: corner() checks that)
  // software WebGL on CI blocks the page for seconds while the 3D scene builds: give layout time to settle
  await expect
    .poll(async () => (await work.boundingBox())!.width, {
      timeout: 60_000,
      message: `editing area was ${workBefore} px before expanding`,
    })
    .toBeGreaterThan(workBefore + 100);
  await corner();
  await docked('3d');
  await page.screenshot({ path: testInfo.outputPath('expanded-3d.png') });

  // restore: the panel returns to its size, the 3D view and compass follow it
  await page.getByRole('button', { name: 'Restore studio size', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Expand studio', exact: true })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
  await expect
    .poll(async () => Math.abs((await panel.boundingBox())!.width - before.width), { timeout: 60_000 })
    .toBeLessThan(2);
  await expect
    .poll(async () => Math.abs((await panel.boundingBox())!.height - before.height), { timeout: 60_000 })
    .toBeLessThan(2);
  await corner();
  await docked('3d');
  await page.screenshot({ path: testInfo.outputPath('restored-3d.png') });
  expect(errors).toEqual([]);
});
