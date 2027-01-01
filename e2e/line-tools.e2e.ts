import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test, type Locator, type Page } from './coverage';

type Point = { x: number; y: number };

/** Opens an invented yard in the editor's plan: one building in the middle, open ground around it. */
async function openEditor(page: Page): Promise<void> {
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.goto('/');
  await page.locator('app-welcome-panel footer').getByRole('button', { name: 'Open the bandos', exact: true }).click();
  const yard = {
    version: 1,
    id: 'lines',
    name: 'Line yard',
    createdAt: 0,
    privacy: 'hidden',
    origin: { lat: 0, lon: 0 },
    bearingDeg: 0,
    genScale: 1,
    extent: 60,
    seed: 1,
    trees: [],
    pads: [],
    droneStart: { x: -30, z: -30 },
    buildings: [
      {
        id: 'b',
        name: 'Shed',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 20,
        width: 12,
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
    .setInputFiles({ name: 'yard.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(yard)) });
  await studio
    .locator('.card')
    .filter({ hasText: yard.name })
    .getByRole('button', { name: 'Edit', exact: true })
    .click();
  // the plan opens with the building some 17 pixels wide: twice closer, a line across it is clearly not a click
  const before = (await building(page)).width;
  for (let i = 0; i < 2; i++) await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
  await expect.poll(async () => (await building(page)).width).toBeGreaterThan(before * 3.9);
}

const editor = (page: Page): Locator => page.locator('app-bando-editor');
const plan = (page: Page): Locator => editor(page).locator('svg.ov');
const toolButton = (page: Page, id: string): Locator => editor(page).locator(`.palette [data-tour~="tool-${id}"]`);

async function pickTool(page: Page, id: string): Promise<void> {
  await toolButton(page, id).click();
  await expect(toolButton(page, id)).toHaveAttribute('aria-pressed', 'true');
}

/** The building in the plan, on the screen. */
async function building(page: Page): Promise<{ x: number; y: number; width: number; height: number }> {
  const shape = plan(page).locator('[data-pk="building:b"]').first();
  await expect(shape).toBeVisible();
  return shape.evaluate((el) => el.getBoundingClientRect().toJSON());
}

/** A west to east line on the open ground south of the building; `row` 0 is the nearest one. */
async function groundLine(page: Page, row: number): Promise<[Point, Point]> {
  const b = await building(page);
  const y = b.y + b.height + 40 + row * 60;
  return [
    { x: b.x, y },
    { x: b.x + b.width, y },
  ];
}

/** A west to east line inside the building; `row` 0 is the northern one. */
async function floorLine(page: Page, row: number): Promise<[Point, Point]> {
  const b = await building(page);
  const y = b.y + b.height * (row ? 0.7 : 0.3);
  return [
    { x: b.x + b.width * 0.2, y },
    { x: b.x + b.width * 0.8, y },
  ];
}

const width = (shape: Locator): Promise<number> => shape.evaluate((el) => el.getBoundingClientRect().width);

interface LineTool {
  name: string;
  id: string;
  /** What the plan calls the finished elements. */
  made: string;
  /** The tool's colour: its preview is drawn in it. */
  color: string;
  line: (page: Page, row: number) => Promise<[Point, Point]>;
  options?: (page: Page) => Promise<void>;
}

const CASES: Record<string, LineTool> = {
  fence: { name: 'Fence', id: 'fence', made: 'fence', color: '#ff9f43', line: groundLine },
  wall: {
    name: 'Wall',
    id: 'wall',
    made: 'wall',
    color: '#e1b12c',
    line: floorLine,
  },
  road: { name: 'Road', id: 'road', made: 'road', color: '#b0b8c9', line: groundLine },
  water: {
    name: 'Water line',
    id: 'water',
    made: 'water',
    color: '#5d8cff',
    line: groundLine,
    options: (page) => editor(page).locator('.opts').getByRole('button', { name: '∿ Line', exact: true }).click(),
  },
  tunnel: { name: 'Tunnel', id: 'tunnel', made: 'under', color: '#9b5de5', line: groundLine },
  structure: {
    name: 'Bridge',
    id: 'structure',
    made: 'structure',
    color: '#f78fb3',
    line: groundLine,
    options: async (page) => {
      await editor(page)
        .getByRole('button', { name: /^What to place:/ })
        .click();
      await page.getByRole('option', { name: /^Bridge/ }).click();
    },
  },
};

const editorSource = readFileSync(resolve(__dirname, '../src/app/ui/studio/bando-editor.ts'), 'utf8');
const lineContextBlock =
  editorSource.match(/lineContext\s*=\s*computed\([\s\S]*?const lines\s*=([\s\S]*?);/)?.[1] ?? '';
const EDITOR_LINE_TOOLS = [...lineContextBlock.matchAll(/t\s*===\s*'([^']+)'/g)].map((m) => m[1]!);

test('every line tool listed by the editor has a browser test case', () => {
  expect(EDITOR_LINE_TOOLS.length).toBeGreaterThan(0);
  for (const id of EDITOR_LINE_TOOLS) {
    expect(CASES[id], `missing line-tools test case for "${id}"`).toBeDefined();
  }
  expect(Object.keys(CASES).sort()).toEqual([...EDITOR_LINE_TOOLS].sort());
});

const TOOLS: LineTool[] = EDITOR_LINE_TOOLS.map((id) => CASES[id]).filter((t): t is LineTool => !!t);

/** The tools whose clicks go on from the last end until Esc or a right-click. */
const CHAINS = ['fence', 'wall'];

const preview = (page: Page, t: LineTool): Locator =>
  plan(page).locator(`[pointer-events="none"][stroke="${t.color}"]:is(line, polyline, polygon)`);
const made = (page: Page, t: LineTool): Locator => plan(page).locator(`[data-pk^="${t.made}:"]`);
const undoButton = (page: Page): Locator => editor(page).locator('> .bar').getByTitle('Undo (Ctrl+Z)', { exact: true });
const groundSelect = (page: Page): Locator =>
  editor(page)
    .locator('> .bar label', { hasText: /^\s*ground\b/ })
    .locator('select');

async function start(page: Page, t: LineTool): Promise<void> {
  await openEditor(page);
  if (t.id === 'wall') {
    await plan(page).locator('[data-pk="building:b"]').first().click({ force: true });
    await editor(page).locator('> .bar').getByRole('button', { name: 'Indoors', exact: true }).click();
  }
  await pickTool(page, t.id);
  await t.options?.(page);
}

for (const t of TOOLS) {
  test(`${t.name} draws by a drag`, async ({ page }) => {
    test.setTimeout(180_000);
    await start(page, t);
    const [a, b] = await t.line(page, 0);
    await page.mouse.move(a.x, a.y);
    await page.mouse.down();
    await page.mouse.move(b.x, b.y, { steps: 8 });
    await expect(preview(page, t)).toHaveCount(1);
    await expect.poll(() => width(preview(page, t))).toBeGreaterThan((b.x - a.x) * 0.9);
    await expect(made(page, t)).toHaveCount(0);
    await page.mouse.up();
    await expect(made(page, t)).toHaveCount(1);
    await expect(preview(page, t)).toHaveCount(0);
    expect(await width(made(page, t))).toBeGreaterThan((b.x - a.x) * 0.9);
    if (t.id === 'water' || t.id === 'tunnel') await expect(groundSelect(page)).toBeVisible();
    await undoButton(page).click();
    await expect(made(page, t)).toHaveCount(0);
    await expect(undoButton(page)).toBeDisabled();
    if (t.id === 'water' || t.id === 'tunnel') await expect(groundSelect(page)).toHaveCount(0);
  });

  test(`${t.name} draws by two clicks with a live preview`, async ({ page }) => {
    test.setTimeout(180_000);
    await start(page, t);
    const [a, b] = await t.line(page, 0);
    const middle = (a.x + b.x) / 2;
    await page.mouse.click(a.x, a.y);
    // the line follows the pointer with no button held, there and back
    await page.mouse.move(b.x, b.y, { steps: 8 });
    await expect(preview(page, t)).toHaveCount(1);
    await expect.poll(() => width(preview(page, t))).toBeGreaterThan((b.x - a.x) * 0.9);
    await page.mouse.move(middle, b.y, { steps: 4 });
    await expect.poll(() => width(preview(page, t))).toBeLessThan((b.x - a.x) * 0.75);
    await expect(made(page, t)).toHaveCount(0);
    await page.mouse.click(b.x, b.y);
    await expect(made(page, t)).toHaveCount(1);
    expect(await width(made(page, t))).toBeGreaterThan((b.x - a.x) * 0.9);
    if (CHAINS.includes(t.id)) {
      // a fence or wall goes on from B: the next piece waits there until Esc
      await expect(preview(page, t)).toHaveCount(1);
      await page.keyboard.press('Escape');
      await expect(preview(page, t)).toHaveCount(0);
      await expect(made(page, t)).toHaveCount(1);
      await undoButton(page).click();
      await expect(made(page, t)).toHaveCount(0);
      await expect(undoButton(page)).toBeDisabled();
      return;
    }
    await expect(preview(page, t)).toHaveCount(0);
    // the line is finished: the pointer draws nothing more, and the next click starts a new one
    const [c] = await t.line(page, 1);
    await page.mouse.move(c.x, c.y, { steps: 4 });
    await expect(preview(page, t)).toHaveCount(0);
    await expect(made(page, t)).toHaveCount(1);
    await undoButton(page).click();
    await expect(made(page, t)).toHaveCount(0);
    await expect(undoButton(page)).toBeDisabled();
  });
}

test('a right-click, Esc and another tool each cancel the line waiting for its second click', async ({ page }) => {
  test.setTimeout(180_000);
  const [fence] = TOOLS as [LineTool, ...LineTool[]];
  await start(page, fence);
  const [a, b] = await groundLine(page, 0);
  const begin = async (): Promise<void> => {
    await page.mouse.click(a.x, a.y);
    await page.mouse.move(b.x, b.y, { steps: 4 });
    await expect(preview(page, fence)).toHaveCount(1);
  };

  await begin();
  await page.mouse.click(b.x, b.y, { button: 'right' });
  await expect(preview(page, fence)).toHaveCount(0);
  await expect(editor(page).locator('.ctx')).toHaveCount(0); // it only cancels: no menu
  await expect(toolButton(page, 'fence')).toHaveAttribute('aria-pressed', 'true');

  await begin(); // the tool is still armed and this click is a new A
  await page.keyboard.press('Escape');
  await expect(preview(page, fence)).toHaveCount(0);

  await pickTool(page, 'fence');
  await begin();
  await pickTool(page, 'road');
  await expect(preview(page, fence)).toHaveCount(0);
  await pickTool(page, 'fence');
  await page.mouse.move(b.x, b.y, { steps: 4 });
  await expect(preview(page, fence)).toHaveCount(0);

  // Ctrl + click is a Mac's right click: it starts no line
  await page.keyboard.down('Control');
  await page.mouse.click(a.x, a.y);
  await page.keyboard.up('Control');
  await page.mouse.move(b.x, b.y, { steps: 4 });
  await expect(preview(page, fence)).toHaveCount(0);
  await expect(made(page, fence)).toHaveCount(0);
});

test('the second click may land on something already drawn', async ({ page }) => {
  test.setTimeout(180_000);
  const wall = TOOLS.find((t) => t.id === 'wall')!;
  await start(page, wall);
  const [a, b] = await floorLine(page, 0);
  await page.mouse.click(a.x, a.y);
  await page.mouse.click(b.x, b.y);
  await expect(made(page, wall)).toHaveCount(1);
  await page.mouse.click(b.x, b.y, { button: 'right' }); // ends the chain: the next click is a new A
  await expect(preview(page, wall)).toHaveCount(0);
  const [c] = await floorLine(page, 1);
  await page.mouse.click(c.x + (b.x - a.x) / 2, c.y);
  await page.mouse.click((a.x + b.x) / 2, a.y); // on the first wall
  await expect(made(page, wall)).toHaveCount(2);
  await expect(preview(page, wall)).toHaveCount(1); // the chain goes on from the first wall
  await page.keyboard.press('Escape');
  await expect(preview(page, wall)).toHaveCount(0);
  await expect(made(page, wall)).toHaveCount(2);
});

for (const id of CHAINS)
  test(`${id} clicks go round corners: each piece starts where the last ended, until a right-click`, async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const t = TOOLS.find((x) => x.id === id)!;
    await start(page, t);
    const [a, b] = await t.line(page, 0);
    const [, d] = await t.line(page, 1);
    await page.mouse.click(a.x, a.y);
    await page.mouse.click(b.x, b.y);
    await page.mouse.click(d.x, d.y); // the second piece runs from B, not from where this click's A would be
    await expect(made(page, t)).toHaveCount(2);
    await expect(preview(page, t)).toHaveCount(1);
    // a click on the last end again adds no piece and keeps the chain
    await page.mouse.click(d.x, d.y);
    await expect(made(page, t)).toHaveCount(2);
    await expect(preview(page, t)).toHaveCount(1);
    // the first piece ends where the second starts: together they span A to D
    const first = await made(page, t)
      .nth(0)
      .evaluate((el) => el.getBoundingClientRect().toJSON());
    const second = await made(page, t)
      .nth(1)
      .evaluate((el) => el.getBoundingClientRect().toJSON());
    expect(Math.abs(first.x + first.width - (second.x + second.width))).toBeLessThan(3);
    await page.mouse.click(d.x, d.y, { button: 'right' });
    await expect(preview(page, t)).toHaveCount(0);
    await expect(toolButton(page, id)).toHaveAttribute('aria-pressed', 'true');
    await expect(made(page, t)).toHaveCount(2); // the pieces drawn stay
    await undoButton(page).click();
    await expect(made(page, t)).toHaveCount(1);
    await undoButton(page).click();
    await expect(made(page, t)).toHaveCount(0);
  });

test('an outline drawn by hand still needs a drag', async ({ page }) => {
  test.setTimeout(180_000);
  await openEditor(page);
  await pickTool(page, 'water');
  const [a, b] = await groundLine(page, 0);
  await page.mouse.click(a.x, a.y);
  await page.mouse.move(b.x, b.y, { steps: 4 });
  await expect(plan(page).locator('polygon[pointer-events="none"][stroke="#5d8cff"]')).toHaveCount(0);
});

/** Open the 3D view and wait for its ground; gives a point of the view by its share of the width and height. */
async function open3d(page: Page): Promise<(x: number, y: number) => Point> {
  await page.locator('[data-tour="view-3d"]').click();
  const canvas = page.locator('app-site-view canvas');
  await expect(canvas).toBeVisible();
  const box = (await canvas.boundingBox())!;
  const at = (x: number, y: number): Point => ({ x: box.x + box.width * x, y: box.y + box.height * y });
  const a = at(0.35, 0.72);
  // the ground is there to click once the building is drawn: the Terrain tool then reads its height
  await pickTool(page, 'terrain');
  const ground = editor(page)
    .locator('.read')
    .filter({ hasText: /^\s*ground -?[\d.]+ m/ });
  await expect(async () => {
    await page.mouse.move(a.x + 2, a.y);
    await page.mouse.move(a.x, a.y);
    await expect(ground).toBeVisible({ timeout: 500 });
  }).toPass({ timeout: 30_000 });
  return at;
}

test('the 3D view keeps still between the pieces: the same two points draw the same fence again', async ({ page }) => {
  test.setTimeout(180_000);
  const t = TOOLS.find((x) => x.id === 'fence')!;
  await start(page, t);
  const at = await open3d(page);
  const [a, b] = [at(0.35, 0.72), at(0.6, 0.72)];
  await pickTool(page, t.id);
  for (let n = 1; n <= 2; n++) {
    await page.mouse.click(a.x, a.y);
    await page.mouse.move(b.x, b.y, { steps: 4 });
    await page.mouse.click(b.x, b.y);
    await page.mouse.click(b.x, b.y, { button: 'right' });
    await expect(editor(page).getByText(/^\s*Masonry wall · [\d.]+ m/)).toBeVisible(); // drawn and selected
  }
  await page.locator('[data-tour="view-2d"]').click();
  await expect(made(page, t)).toHaveCount(2);
  const ends = (i: number): Promise<(string | null)[]> =>
    made(page, t)
      .nth(i)
      .evaluate((el) => ['x1', 'y1', 'x2', 'y2'].map((name) => el.getAttribute(name)));
  expect(await ends(1)).toEqual(await ends(0));
});

for (const t of TOOLS.filter((x) => x.id === 'fence' || x.id === 'road'))
  test(`in the 3D view ${t.name} draws by two clicks and by a drag, and a right-click cancels`, async ({ page }) => {
    test.setTimeout(180_000);
    await start(page, t);
    const at = await open3d(page);
    const [a, b, c, d] = [at(0.35, 0.72), at(0.6, 0.72), at(0.35, 0.82), at(0.6, 0.82)];
    await pickTool(page, t.id);

    await page.mouse.click(a.x, a.y);
    await page.mouse.move(b.x, b.y, { steps: 4 });
    await page.mouse.click(b.x, b.y, { button: 'right' }); // cancelled: the next click is a new A
    await expect(editor(page).locator('.ctx')).toHaveCount(0);
    await page.mouse.click(a.x, a.y);
    await page.mouse.move(b.x, b.y, { steps: 4 });
    await page.mouse.click(b.x, b.y);
    if (CHAINS.includes(t.id)) {
      // a fence goes on from B: a third click draws the piece B to D, and a right-click ends the chain
      await page.mouse.move(d.x, d.y, { steps: 4 });
      await page.mouse.click(d.x, d.y);
      await page.mouse.click(d.x, d.y, { button: 'right' });
      await expect(editor(page).locator('.ctx')).toHaveCount(0);
    }
    await page.mouse.move(c.x, c.y);
    await page.mouse.down();
    await page.mouse.move(d.x, d.y, { steps: 6 });
    await page.mouse.up();

    await page.locator('[data-tour="view-2d"]').click();
    const pieces = CHAINS.includes(t.id) ? 3 : 2; // a fence: A to B, B to D by the chain, C to D by the drag
    await expect(made(page, t)).toHaveCount(pieces);
    // the first and the last are as long as they were drawn: about half the building, which is 20 m wide
    const half = (await building(page)).width / 2;
    for (const i of [0, pieces - 1]) expect(await width(made(page, t).nth(i))).toBeGreaterThan(half * 0.7);
    for (let left = pieces - 1; left >= 0; left--) {
      await undoButton(page).click();
      await expect(made(page, t)).toHaveCount(left);
    }
    await expect(undoButton(page)).toBeDisabled();
  });
