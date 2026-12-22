import { expect, test, type Locator, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import type { SiteSpec } from '../src/app/core/site-spec';

/** The owner's three defects of 2026-10-31 (F-021): live preview, the slab itself drags, the pad on a raised greenhouse. */
const greenhouse = {
  id: 'g',
  name: 'Raised greenhouse',
  pos: { x: 10, z: 0 },
  rotDeg: 0,
  length: 40,
  width: 20,
  frame: 'greenhouse',
  glass: false,
  ribSpacing: 20,
  levels: [
    {
      baseY: 0.35,
      height: 3,
      sides: { n: true, s: true, e: true, w: true },
      doors: {},
      partitions: [],
      roof: 'vault',
      roofRise: 3,
      vaultK: 1,
    },
  ],
};

/** Open a bando with an 8 m take-off pad west of a raised greenhouse in the editor's plan. */
async function openEditor(page: Page): Promise<{ bar: Locator; pad: Locator; exported: () => Promise<SiteSpec> }> {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open the bandos', exact: true }).click();
  const fixture = {
    version: 1,
    id: 'slab3d',
    name: 'Slab in 3D',
    createdAt: 0,
    privacy: 'hidden',
    origin: { lat: 0, lon: 0 },
    bearingDeg: 0,
    genScale: 1,
    extent: 60,
    seed: 1,
    trees: [],
    pads: [{ x: -20, z: 0, w: 8, d: 8, color: '#a9aaa0' }],
    droneStart: { x: -20, z: 0 },
    buildings: [greenhouse],
  };
  const studio = page.locator('app-studio-panel');
  await studio
    .locator('input[type=file]')
    .first()
    .setInputFiles({ name: 'slab3d.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(fixture)) });
  const card = studio.locator('.card').filter({ hasText: fixture.name });
  await card.getByRole('button', { name: 'Edit', exact: true }).click();
  const bar = page.locator('app-bando-editor > .bar');
  const exported = async (): Promise<SiteSpec> => {
    await bar.getByRole('button', { name: 'Save', exact: true }).click();
    await bar.getByRole('button', { name: '← Bandos', exact: true }).click();
    const downloading = page.waitForEvent('download');
    await card.getByRole('button', { name: 'Export', exact: true }).click();
    return JSON.parse((await readFile((await (await downloading).path())!)).toString()) as SiteSpec;
  };
  return { bar, pad: page.locator('app-bando-editor [data-pk="pad"]'), exported };
}

/** Shrunken pixels of the 3D canvas, read in the frame that drew them. */
const pixels = (canvas: Locator): Promise<number[]> =>
  canvas.evaluate(
    (el: HTMLCanvasElement) =>
      new Promise<number[]>((done) =>
        requestAnimationFrame(() => {
          const c = document.createElement('canvas');
          c.width = 160;
          c.height = 120;
          const g = c.getContext('2d')!;
          g.drawImage(el, 0, 0, 160, 120);
          done([...g.getImageData(0, 0, 160, 120).data]);
        }),
      ),
  );

/** Open 3D with the pad selected: the camera centres on it. Returns the canvas once its picture is still. */
async function open3d(page: Page): Promise<Locator> {
  await page.locator('[data-tour="view-3d"]').click();
  const canvas = page.locator('app-site-view canvas');
  await expect(canvas).toBeVisible();
  let last = '';
  await expect
    .poll(
      async () => {
        const now = (await pixels(canvas)).join();
        const still = now === last && new Set(now.split(',')).size > 8;
        last = now;
        return still;
      },
      { timeout: 30_000, intervals: [500] },
    )
    .toBe(true);
  return canvas;
}

/** A point on the slab, about 2.5 m from its centre: clear of anything drawn over the middle of the pad. */
async function onSlab(canvas: Locator): Promise<{ x: number; y: number }> {
  const box = (await canvas.boundingBox())!;
  return { x: box.x + box.width / 2, y: box.y + box.height * 0.57 };
}

/** A point where the view says the pad can be dragged (no building is selected, so nothing else shows that cursor). */
async function onPad(canvas: Locator): Promise<{ x: number; y: number }> {
  const at = await canvas.evaluate((el: HTMLCanvasElement) => {
    const r = el.getBoundingClientRect();
    for (let y = 8; y < r.height; y += 8)
      for (let x = 8; x < r.width; x += 8) {
        el.dispatchEvent(new PointerEvent('pointermove', { clientX: r.left + x, clientY: r.top + y }));
        if (el.style.cursor === 'move') return { x: r.left + x, y: r.top + y };
      }
    return null;
  });
  expect(at).not.toBeNull();
  return at!;
}

test('a press on the take-off pad itself drags it in 3D, in one undo step', async ({ page }) => {
  test.setTimeout(180_000);
  const { bar, pad, exported } = await openEditor(page);
  await pad.click();
  const canvas = await open3d(page);
  const from = await onSlab(canvas);
  await page.mouse.move(from.x, from.y);
  await expect(canvas).toHaveCSS('cursor', 'move');
  await page.mouse.down();
  try {
    await page.mouse.move(from.x + 120, from.y, { steps: 8 });
  } finally {
    await page.mouse.up();
  }
  await page.locator('[data-tour="view-2d"]').click();
  const at = async () => `${await pad.getAttribute('x')} ${await pad.getAttribute('y')}`;
  expect(await at()).not.toBe('-24 -4');
  await bar.getByTitle('Undo (Ctrl+Z)', { exact: true }).click();
  await expect.poll(at).toBe('-24 -4');
  await bar.getByTitle('Redo', { exact: true }).click();
  await expect.poll(at).not.toBe('-24 -4');
  const spec = await exported();
  expect(Math.hypot(spec.droneStart.x + 20, spec.droneStart.z)).toBeGreaterThan(2);
  expect(spec.pads.at(-1)).toMatchObject({ x: spec.droneStart.x, z: spec.droneStart.z });
});

test('the 3D view follows the take-off pad while it is dragged, before the release', async ({ page }) => {
  test.setTimeout(180_000);
  const { pad } = await openEditor(page);
  await pad.click();
  const canvas = await open3d(page);
  const from = await onPad(canvas);
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  try {
    // moves 20 ms apart, sent inside the page: the hand never rests, so a preview that waits for a pause never comes
    const followed = await canvas.evaluate(async (el: HTMLCanvasElement, start) => {
      const c = document.createElement('canvas');
      c.width = 160;
      c.height = 120;
      const g = c.getContext('2d', { willReadFrequently: true })!;
      const shot = () =>
        new Promise<Uint8ClampedArray>((done) =>
          requestAnimationFrame(() => {
            g.drawImage(el, 0, 0, 160, 120);
            done(g.getImageData(0, 0, 160, 120).data);
          }),
        );
      const before = await shot();
      let moving = true,
        i = 0;
      const hand = (async () => {
        while (moving) {
          i++;
          const clientX = start.x + 40 + 60 * Math.sin(i / 20);
          el.dispatchEvent(new PointerEvent('pointermove', { clientX, clientY: start.y }));
          await new Promise((r) => setTimeout(r, 20));
        }
      })();
      let changed = 0;
      for (const end = performance.now() + 5000; performance.now() < end && changed < 50;) {
        const now = await shot();
        changed = 0;
        for (let p = 0; p < now.length; p += 4) if (Math.abs(now[p]! - before[p]!) > 12) changed++;
      }
      moving = false;
      await hand;
      return changed;
    }, from);
    expect(followed).toBeGreaterThanOrEqual(50);
  } finally {
    await page.mouse.up();
  }
});

test('the take-off pad dropped on a raised greenhouse stays visible', async ({ page }) => {
  test.setTimeout(180_000);
  const { pad } = await openEditor(page);
  const a = (await pad.boundingBox())!;
  const metre = a.width / 8;
  // 40 m east: onto the greenhouse, between two ribs
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  await page.mouse.move(a.x + a.width / 2 + 40 * metre, a.y + a.height / 2, { steps: 8 });
  await page.mouse.up();
  const inspector = page.locator('[data-tour="inspector"]');
  await expect(inspector).toContainText('Take-off pad');
  const canvas = await open3d(page);
  // a click takes what is seen there: the slab, not the greenhouse floor over it
  const at = await onSlab(canvas);
  await page.mouse.click(at.x, at.y);
  await expect(canvas).toHaveCSS('cursor', 'move');
  await expect(inspector).toContainText('Take-off pad');
});

test('a pad that was not selected first is selected and dragged by one press in 3D', async ({ page }) => {
  test.setTimeout(180_000);
  const { bar, pad } = await openEditor(page);
  const inspector = page.locator('[data-tour="inspector"]');
  await expect(inspector).not.toContainText('Take-off pad');
  const canvas = await open3d(page);
  const from = await onPad(canvas);
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  try {
    await page.mouse.move(from.x + 60, from.y, { steps: 8 });
  } finally {
    await page.mouse.up();
  }
  await expect(inspector).toContainText('Take-off pad');
  await page.locator('[data-tour="view-2d"]').click();
  const at = async () => `${await pad.getAttribute('x')} ${await pad.getAttribute('y')}`;
  await expect.poll(at).not.toBe('-24 -4');
  await bar.getByTitle('Undo (Ctrl+Z)', { exact: true }).click();
  await expect.poll(at).toBe('-24 -4');
});

test('a touch the system cancels ends the drag where the pad was, in one undo step', async ({ page }) => {
  test.setTimeout(180_000);
  const { bar, pad } = await openEditor(page);
  await pad.click();
  const at = async () => `${await pad.getAttribute('x')} ${await pad.getAttribute('y')}`;
  // the same drag twice from the same view: released, then cancelled with the pointer going on to the other side
  const drag = async (cancelled: boolean): Promise<string> => {
    const canvas = await open3d(page);
    const from = await onSlab(canvas);
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    try {
      await page.mouse.move(from.x + 60, from.y, { steps: 8 });
      if (cancelled) {
        // a cancel may carry no position: it must not move the pad there
        await canvas.evaluate((el) => el.dispatchEvent(new PointerEvent('pointercancel', { clientX: 0, clientY: 0 })));
        await page.mouse.move(from.x - 120, from.y, { steps: 8 });
      }
    } finally {
      await page.mouse.up();
    }
    await page.locator('[data-tour="view-2d"]').click();
    await expect.poll(at).not.toBe('-24 -4');
    const end = await at();
    await bar.getByTitle('Undo (Ctrl+Z)', { exact: true }).click();
    await expect.poll(at).toBe('-24 -4');
    return end;
  };
  const released = await drag(false);
  expect(await drag(true)).toBe(released);
});
