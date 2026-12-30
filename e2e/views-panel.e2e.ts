import { expect, test } from './coverage';

test('Views promotes workflow panels and scopes camera controls to the 3D main page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Close Welcome', exact: true }).click();
  const views = page.locator('app-views-panel');
  const quick = views.locator('.quick [data-panel]');
  await expect(quick).toHaveCount(4);
  expect(await quick.evaluateAll((els) => els.map((el) => el.getAttribute('data-panel')))).toEqual([
    'flights',
    'timeline',
    'video',
    'studio',
  ]);
  await expect(views.locator('.quick [data-panel="studio"]')).toHaveAttribute('class', /^vis( on)?$/);
  for (const name of ['Telemetry', 'Simulator', 'Tools'])
    await expect(views.getByRole('button', { name: '▾ ' + name, exact: true })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  await expect(views.locator('.options')).not.toHaveAttribute('open');
  await views.getByRole('radio', { name: 'Video', exact: true }).check();
  await expect(views.getByRole('group', { name: 'Main page camera', exact: true })).toHaveCount(0);
  await views.getByRole('radio', { name: '3D model', exact: true }).check();
  await expect(views.getByRole('group', { name: 'Main page camera', exact: true })).toBeVisible();
  await views.locator('.options > summary').click();
  const options = views.getByRole('group', { name: 'View options', exact: true });
  await expect(options.locator('app-tool-icon svg').first()).toHaveAttribute('width', '18');
  await views
    .getByRole('group', { name: 'Main page camera', exact: true })
    .getByRole('button', { name: 'FPV', exact: true })
    .click();
  await expect(views.getByText('Follow replay', { exact: true })).toHaveCount(0);
  await expect(options.getByRole('button', { name: 'Follow the replay (Chase & FPV)', exact: true })).toBeVisible();
  const simShow = views.getByRole('button', { name: 'Show every panel in Simulator', exact: true });
  const simHide = views.getByRole('button', { name: 'Hide every panel in Simulator', exact: true });
  await expect(simShow).toHaveAttribute('aria-pressed', 'false');
  await simShow.click();
  await expect(simHide).toHaveAttribute('aria-pressed', 'true');
  for (const id of ['simulator', 'radio', 'help'])
    await expect(page.locator(`app-panel[data-id="${id}"]`)).toBeVisible();
  await page
    .locator('app-panel[data-id="simulator"]')
    .getByRole('button', { name: 'Close Simulator', exact: true })
    .click();
  await expect(simShow).toHaveAttribute('aria-pressed', 'mixed');
  await expect(simShow.locator('path[fill="currentColor"]')).toHaveCount(1);
  await simShow.click();
  await expect(simHide).toHaveAttribute('aria-pressed', 'true');
  await simHide.click();
  await expect(simShow).toHaveAttribute('aria-pressed', 'false');
  for (const id of ['simulator', 'radio', 'help'])
    await expect(page.locator(`app-panel[data-id="${id}"]`)).toBeHidden();
  await expect(page.locator('app-panel[data-id="views"]')).toBeVisible();
  // Saved section folds survive a reload; Reset UI restores the default folds.
  const telemetryFold = views.getByRole('button', { name: '▾ Telemetry', exact: true });
  const mainPageFold = views.getByRole('button', { name: '▾ Main page', exact: true });
  await telemetryFold.click();
  await mainPageFold.click();
  await expect(telemetryFold).toHaveAttribute('aria-expanded', 'true');
  await expect(mainPageFold).toHaveAttribute('aria-expanded', 'false');
  await page.reload();
  await page.getByRole('button', { name: 'Close Welcome', exact: true }).click();
  await expect(telemetryFold).toHaveAttribute('aria-expanded', 'true');
  await expect(mainPageFold).toHaveAttribute('aria-expanded', 'false');
  for (const name of ['Simulator', 'Tools'])
    await expect(views.getByRole('button', { name: '▾ ' + name, exact: true })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  await views.getByRole('button', { name: 'Reset UI', exact: true }).click();
  for (const name of ['Telemetry', 'Simulator', 'Tools'])
    await expect(views.getByRole('button', { name: '▾ ' + name, exact: true })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  await expect(mainPageFold).toHaveAttribute('aria-expanded', 'true');
  expect(await page.evaluate(() => localStorage.getItem('abando-float-views-closed'))).toBeNull();
});
