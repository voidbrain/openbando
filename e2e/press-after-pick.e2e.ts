import { expect, test, type Locator, type Page } from './coverage';
import { readFile } from 'node:fs/promises';
import type { SiteSpec } from '../src/app/core/site-spec';

const yard = {
  version: 1,
  id: 'readout',
  name: 'Readout yard',
  createdAt: 0,
  privacy: 'hidden',
  origin: { lat: 0, lon: 0 },
  bearingDeg: 0,
  genScale: 1,
  extent: 60,
  seed: 1,
  trees: [],
  pads: [],
  droneStart: { x: -20, z: 0 },
  buildings: [
    {
      id: 'b',
      name: 'Shed',
      pos: { x: 0, z: 0 },
      rotDeg: 0,
      length: 14,
      width: 10,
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

async function importYard(page: Page, site: object = yard): Promise<void> {
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.goto('/');
  await page.locator('app-welcome-panel footer').getByRole('button', { name: 'Open the bandos', exact: true }).click();
  const studio = page.locator('app-studio-panel');
  await studio
    .locator('input[type=file]')
    .first()
    .setInputFiles({ name: 'yard.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(site)) });
}

async function openEditor(page: Page, site: object = yard): Promise<void> {
  await importYard(page, site);
  await page
    .locator('app-studio-panel .card')
    .filter({ hasText: yard.name })
    .getByRole('button', { name: 'Edit', exact: true })
    .click();
}

async function exportNormalized(page: Page): Promise<unknown> {
  const card = page.locator('app-studio-panel .card').filter({ hasText: yard.name });
  const downloading = page.waitForEvent('download');
  await card.getByRole('button', { name: 'Export', exact: true }).click();
  const path = await (await downloading).path();
  expect(path).not.toBeNull();
  const spec = JSON.parse((await readFile(path!)).toString()) as SiteSpec;
  return { ...spec, id: '', createdAt: 0, buildings: spec.buildings.map((b) => ({ ...b, id: '' })) };
}

// B-075: a slow redraw must not decide who gets a press. The mode counts from the moment it is picked, so each case
// picks it and presses in one task: the page cannot redraw by itself in between. As in a browser, the press goes to
// whatever is at the point at that moment.
async function pickAndPress(page: Page, pick: Locator, p: { x: number; y: number }): Promise<void> {
  await page.mouse.move(p.x, p.y);
  await pick.evaluate((el, { x, y }) => {
    (el as HTMLElement).click();
    const e = { clientX: x, clientY: y, pointerId: 1, isPrimary: true, bubbles: true, cancelable: true };
    const target = document.elementFromPoint(x, y)!;
    target.dispatchEvent(new PointerEvent('pointerdown', { ...e, button: 0, buttons: 1 }));
    target.dispatchEvent(new PointerEvent('pointerup', { ...e, button: 0, buttons: 0 }));
  }, p);
}

const debug = (page: Page) => page.locator('app-bando-editor > .bar').getByLabel('Debug coordinates', { exact: true });
const measure = (page: Page) => page.locator('app-bando-editor .palette button[title^="Measure ·"]');

/** The building's walls in the plan; `boundingBox()` would add the width of their outline. */
async function walls(page: Page): Promise<{ x: number; y: number; width: number; height: number }> {
  const building = page.locator('app-bando-editor [data-pk="building:b"]').first();
  await expect(building).toBeVisible();
  return building.evaluate((el) => el.getBoundingClientRect().toJSON());
}

/** Two points on open ground, left and right of the building in the plan, out of reach of the measure's magnets. */
async function openGround(page: Page): Promise<[{ x: number; y: number }, { x: number; y: number }]> {
  const b = await walls(page);
  const y = b.y + b.height + 40;
  return [
    { x: b.x - 40, y },
    { x: b.x + b.width + 40, y },
  ];
}

test('a press on a building right after Debug coordinates is ticked reads the ground', async ({ page }) => {
  test.setTimeout(180_000);
  await importYard(page);
  const before = await exportNormalized(page);
  await page
    .locator('app-studio-panel .card')
    .filter({ hasText: yard.name })
    .getByRole('button', { name: 'Edit', exact: true })
    .click();
  const b = await walls(page);
  await pickAndPress(page, debug(page), { x: b.x + b.width * 0.75, y: b.y + b.height / 2 });
  const readout = page.locator('.debug-readout');
  await expect(readout).toHaveText(/x 3\.\d+ · y .+ · z -?0\.\d+ m/);
  await expect(readout).toHaveText(/^x -?\d+\.\d{2} · y -?\d+\.\d{2} · z -?\d+\.\d{2} m$/);
  const bar = page.locator('app-bando-editor > .bar');
  await expect(bar.getByTitle('Undo (Ctrl+Z)', { exact: true })).toBeDisabled();
  await bar.getByRole('button', { name: 'Save', exact: true }).click();
  await bar.getByRole('button', { name: '← Bandos', exact: true }).click();
  expect(await exportNormalized(page)).toEqual(before);
});

test('a press on open ground right after Debug coordinates is ticked reads the ground', async ({ page }) => {
  test.setTimeout(180_000);
  await openEditor(page);
  const [ground] = await openGround(page);
  await pickAndPress(page, debug(page), ground);
  await expect(page.locator('.debug-readout')).toHaveText(/x -\d+\.\d+ · y .+ · z \d+\.\d+ m/);
});

test('a press in the plan right after Measure is picked sets the first point', async ({ page }) => {
  test.setTimeout(180_000);
  await openEditor(page);
  const [first, second] = await openGround(page);
  await pickAndPress(page, measure(page), first);
  await expect(page.locator('[data-pk^="meas:"]')).toHaveCount(0);
  await page.mouse.click(second.x, second.y);
  await expect(page.locator('app-bando-editor svg.ov line', { hasText: 'Click to select · drag to move' })).toHaveCount(
    1,
  );
});

test('Measure snaps to corners, chains angles, drags a shared end knob and deletes or clears', async ({ page }) => {
  test.setTimeout(180_000);
  await openEditor(page);
  await measure(page).click();
  const b = await walls(page);
  const svg = page.locator('app-bando-editor svg.ov');

  // Hover near a building corner: the magnet ring and its label appear.
  await page.mouse.move(b.x + 2, b.y + 2);
  await expect(svg.locator('text[fill="#ffe066"]')).toHaveText('corner');

  // Chain two perpendicular segments on open ground; the shared point shows a 90.0° filled angle arc.
  const first = { x: b.x - 40, y: b.y + b.height + 30 };
  const second = { x: b.x + b.width + 40, y: b.y + b.height + 30 };
  const third = { x: second.x, y: b.y - 30 };
  await page.mouse.click(first.x, first.y);
  await page.mouse.click(second.x, second.y);
  await page.mouse.click(third.x, third.y);
  await expect(page.locator('[data-pk^="meas:"]')).toHaveCount(2);
  await expect(svg.locator('path[fill="#ffb3f0"]')).toHaveCount(1);
  await expect(svg.locator('text', { hasText: /^\s*90\.0°\s*$/ })).toHaveCount(1);

  // Right-click ends the chain without opening a context menu.
  await page.mouse.click(third.x, third.y, { button: 'right' });
  await expect(page.locator('app-bando-editor .ctx')).toHaveCount(0);

  // Click the middle of the first measure to select it and show its two white end knobs.
  const seg0 = page.locator('[data-pk="meas:0"]');
  const seg0Box = (await seg0.boundingBox())!;
  await page.mouse.click(seg0Box.x + seg0Box.width / 2, seg0Box.y + seg0Box.height / 2);
  const knobs = svg.locator('circle.mhit[fill="#fff"]');
  await expect(knobs).toHaveCount(2);

  // Drag the shared end knob: both chained measures follow the moved corner together.
  const sharedBefore = await seg0.evaluate((el) => ({
    x: Number(el.getAttribute('x2')),
    y: Number(el.getAttribute('y2')),
  }));
  const sharedKnob = (await knobs.nth(1).boundingBox())!;
  const kx = sharedKnob.x + sharedKnob.width / 2;
  const ky = sharedKnob.y + sharedKnob.height / 2;
  await page.mouse.move(kx, ky);
  await page.mouse.down();
  try {
    await page.mouse.move(kx + 25, ky + 20, { steps: 6 });
  } finally {
    await page.mouse.up();
  }
  const endsAfter = await page.evaluate(() => {
    const a = document.querySelector('[data-pk="meas:0"]')!;
    const c = document.querySelector('[data-pk="meas:1"]')!;
    return {
      a2: { x: Number(a.getAttribute('x2')), y: Number(a.getAttribute('y2')) },
      c1: { x: Number(c.getAttribute('x1')), y: Number(c.getAttribute('y1')) },
    };
  });
  expect(Math.hypot(endsAfter.a2.x - sharedBefore.x, endsAfter.a2.y - sharedBefore.y)).toBeGreaterThan(1);
  expect(endsAfter.c1.x).toBeCloseTo(endsAfter.a2.x, 3);
  expect(endsAfter.c1.y).toBeCloseTo(endsAfter.a2.y, 3);

  // Delete removes the selected measure; Clear all removes the rest.
  const opts = page.locator('app-bando-editor .opts');
  await opts.getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(page.locator('[data-pk^="meas:"]')).toHaveCount(1);
  await expect(svg.locator('path[fill="#ffb3f0"]')).toHaveCount(0);
  await opts.getByRole('button', { name: 'Clear all', exact: true }).click();
  await expect(page.locator('[data-pk^="meas:"]')).toHaveCount(0);
});

test('an indoor measure click on a building is processed once', async ({ page }) => {
  test.setTimeout(180_000);
  await openEditor(page);
  await page.locator('app-bando-editor [data-pk="building:b"]').first().click({ force: true });
  await page.locator('app-bando-editor > .bar').getByRole('button', { name: 'Indoors', exact: true }).click();
  await measure(page).click();
  const floor = page.locator('app-bando-editor [data-pk="building:b"]').first();
  const fb = (await floor.boundingBox())!;
  await floor.click({ position: { x: fb.width * 0.3, y: fb.height * 0.4 }, force: true });
  await expect(page.locator('[data-pk^="meas:"]')).toHaveCount(0);
  await floor.click({ position: { x: fb.width * 0.7, y: fb.height * 0.4 }, force: true });
  await expect(page.locator('[data-pk^="meas:"]')).toHaveCount(1);
});

test('a press in the 3D view right after Measure is picked sets the first point', async ({ page }) => {
  test.setTimeout(180_000);
  await openEditor(page);
  await page.locator('[data-tour="view-3d"]').click();
  const canvas = page.locator('app-site-view canvas');
  await expect(canvas).toBeVisible();
  const box = (await canvas.boundingBox())!;
  const at = (x: number) => ({ x: box.x + box.width * x, y: box.y + box.height * 0.7 });
  await pickAndPress(page, measure(page), at(0.3));
  const second = at(0.7);
  await page.mouse.click(second.x, second.y);
  await expect(page.getByRole('group', { name: 'Measures' }).getByRole('button').first()).toHaveCount(1);
});

test('typing and ticking still work when the editor cannot be drawn, and the error is logged', async ({ page }) => {
  test.setTimeout(180_000);
  const logged: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') logged.push(m.text());
  });
  // a tree that is null (import does not check trees): the app opens the file, drawing it throws
  await openEditor(page, { ...yard, trees: [null] });
  const name = page.locator('[data-tour="inspector"]').getByLabel('name', { exact: true });
  await name.press('End');
  logged.length = 0;
  await page.keyboard.type('XYZ');
  await expect(name).toHaveValue(/XYZ/);
  expect(logged.join('\n')).toContain('TypeError');
  await debug(page).click();
  await expect(debug(page)).toBeChecked();
});
