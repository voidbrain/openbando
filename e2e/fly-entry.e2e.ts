import { expect, test } from './coverage';

test('returning pilots open bandos, Fly opens telemetry, and Views can close and reopen', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('app-welcome-panel [data-tour="welcome-tour"]')).not.toHaveClass(/primary/);
  await expect(page.locator('app-welcome-panel app-mascot')).toBeVisible();
  await expect(page.locator('app-welcome-panel app-mascot button')).toHaveCount(0);
  await page.locator('app-welcome-panel footer .primary').click();
  const studio = page.locator('app-studio-panel');
  const fixture = {
    version: 1,
    id: 'fly-yard',
    name: 'Fly yard',
    privacy: 'hidden',
    createdAt: 0,
    origin: { lat: 0, lon: 0 },
    bearingDeg: 0,
    genScale: 1,
    extent: 30,
    seed: 1,
    trees: [],
    buildings: [],
    pads: [],
  };
  await studio
    .locator('input[type=file]')
    .first()
    .setInputFiles({ name: 'yard.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(fixture)) });
  const card = studio.locator('.card').filter({ hasText: 'Fly yard' });
  const views = page.locator('app-views-panel');
  await views.getByRole('radio', { name: 'Video', exact: true }).check();
  await expect(views.getByRole('radio', { name: 'Video', exact: true })).toBeChecked();
  await card.getByRole('button', { name: 'Fly', exact: true }).click();
  await expect(page.locator('app-panel[data-id="studio"]')).toBeHidden();
  await expect(views.getByRole('radio', { name: '3D model', exact: true })).toBeChecked();
  await expect(page.locator('app-panel[data-id="simulator"]')).toBeHidden();
  await expect(page.locator('app-simulator-panel .body button').first()).toHaveText('Arm + record');
  for (const id of ['flights', 'video', 'timeline', 'speed', 'attitude', 'path', 'blackbox']) {
    await expect(page.locator(`app-panel[data-id="${id}"]`)).toBeVisible();
  }
  await expect(page.locator('app-panel[data-id="live"]')).toBeHidden();
  await expect(page.locator('app-mascot:visible')).toHaveCount(0);
  const strayMascots = await page
    .locator('app-mascot')
    .evaluateAll((els) => els.filter((el) => !el.closest('app-welcome-panel')).length);
  expect(strayMascots).toBe(0);
  await expect
    .poll(async () => {
      const video = await page.locator('app-panel[data-id="video"]').boundingBox();
      const flights = await page.locator('app-panel[data-id="flights"]').boundingBox();
      return !!video && !!flights && flights.y >= video.y + video.height;
    })
    .toBe(true);
  await expect
    .poll(() =>
      page.locator('app-panel[data-id="timeline"]').evaluate((el) => {
        const box = el.getBoundingClientRect();
        return {
          top: (el as HTMLElement).style.top,
          bottom: (el as HTMLElement).style.bottom,
          atBottom: Math.abs(window.innerHeight - box.bottom - 12) <= 2,
        };
      }),
    )
    .toEqual({ top: '', bottom: '12px', atBottom: true });
  await page.getByRole('button', { name: 'Close Views', exact: true }).click();
  await expect(page.locator('app-panel[data-id="views"]')).toBeHidden();
  await page.getByRole('button', { name: 'Open the Views panel', exact: true }).click();
  await expect(page.locator('app-panel[data-id="views"]')).toBeVisible();

  // Video loading feedback lasts until decoded data / canplay (readyState >= 2) and disappears once a frame is ready.
  await page.evaluate(async () => {
    const blob = await (await fetch('guide-demo/flight.mp4')).blob();
    const panel = document.querySelector('app-video-panel')!;
    const video = panel.querySelector('video')!;
    const state = { sawLoading: false, readyWhenCleared: -1 };
    Object.assign(window, { flyEntryVideoLoad: state });
    const record = () => {
      const status = panel.querySelector('.loading-status');
      if (status?.textContent?.includes('Loading video')) state.sawLoading = true;
      else if (state.sawLoading && state.readyWhenCleared < 0) state.readyWhenCleared = video.readyState;
    };
    new MutationObserver(record).observe(panel, { childList: true, subtree: true, characterData: true });
    const input = panel.querySelector<HTMLInputElement>('input[type=file]')!;
    const dt = new DataTransfer();
    dt.items.add(new File([blob], 'demo.mp4', { type: 'video/mp4' }));
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
    record();
  });
  await expect(page.locator('app-video-panel .loading-status')).toHaveCount(0, { timeout: 60_000 });
  await expect(page.locator('app-video-panel .slot')).not.toHaveClass(/\bloading\b/);
  await expect
    .poll(() => page.locator('app-video-panel video').evaluate((v) => (v as HTMLVideoElement).readyState))
    .toBeGreaterThanOrEqual(2);
  const videoLoad = await page.evaluate(
    () =>
      (window as unknown as { flyEntryVideoLoad: { sawLoading: boolean; readyWhenCleared: number } }).flyEntryVideoLoad,
  );
  expect(videoLoad.sawLoading).toBe(true);
  expect(videoLoad.readyWhenCleared).toBeGreaterThanOrEqual(2);
});

test('loading either recording exposes the other panel and undecodable video has an explanation', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load a video', exact: true }).click();
  await page
    .locator('app-video-panel input[type=file]')
    .setInputFiles({ name: 'bad.mp4', mimeType: 'video/mp4', buffer: Buffer.from('invalid video') });
  await expect(page.locator('app-panel[data-id="flights"]')).toBeVisible();
  await expect(page.getByText('Video could not be loaded. Try another format.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Close Video', exact: true }).click();
  const points = [
    { lat: 1, lon: 1, alt: 1, t: 0 },
    { lat: 1, lon: 1.00001, alt: 2, t: 1 },
  ];
  await page.locator('app-flights-panel input[multiple]').setInputFiles({
    name: 'recording.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(points)),
  });
  await expect(page.locator('app-panel[data-id="video"]')).toBeVisible();
});
