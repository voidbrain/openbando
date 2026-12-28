import { expect, test, type Page } from './coverage';

/**
 * Space presses a button reached with the keyboard; after a click or a tap it is the throttle again, though the button
 * keeps the focus (B-073). In a browser: each one decides for itself what a key does to a button that has the focus.
 */
test.use({ hasTouch: true });

async function openSimulator(page: Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Simulator', exact: true }).first().click();
  const panel = page.locator('app-panel[data-id=simulator]');
  return {
    arm: panel.getByRole('button', { name: 'Arm + record', exact: true }),
    disarm: panel.getByRole('button', { name: 'Disarm + stop', exact: true }),
    mode: panel.getByRole('button', { name: /^Mode: / }),
    altitude: async () => parseFloat(await panel.locator('.hud b').nth(1).innerText()),
  };
}

for (const press of ['click', 'tap'] as const) {
  test(`after a ${press} on a button Space is the throttle`, async ({ page }) => {
    const { arm, disarm, altitude } = await openSimulator(page);
    await arm[press]();
    await expect(disarm).toBeFocused();
    await page.keyboard.press('w'); // another flying key first does not hand Space to the button
    await page.keyboard.down('Space');
    await expect.poll(altitude).toBeGreaterThan(0.5);
    await page.keyboard.up('Space');
    await expect(disarm).toBeVisible(); // not pressed again
  });
}

test('Space presses a button reached with Tab and leaves the throttle alone', async ({ page }) => {
  const { arm, disarm, mode, altitude } = await openSimulator(page);
  await arm.click();
  await page.keyboard.press('Tab');
  await expect(mode).toBeFocused();
  await expect(mode).toHaveText('Mode: Angle');
  await page.keyboard.down('Space');
  await page.waitForTimeout(500);
  expect(await altitude()).toBeLessThan(0.5);
  await page.keyboard.up('Space');
  await expect(mode).toHaveText('Mode: Acro');
  await expect(disarm).toBeVisible();
});
