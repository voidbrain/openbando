import { expect, test } from './coverage';

/**
 * The main routes, each with the panel that shows it is ready. The app has no router: these are the addresses that open
 * a screen of their own; a new one gets its line here. A showcase link (`?tour=showcase`) opens the same Welcome and then plays by itself, so it is
 * not a still page to check; a11y.e2e.ts checks a running guide step, paused.
 */
const ROUTES: Record<string, string> = { '/': 'welcome', '/?panel=features': 'features' };

test('each main route passes axe', { tag: '@axe' }, async ({ page }) => {
  // import(), not a static import: Playwright compiles this file to CommonJS, where the tool's import.meta fails
  const { axeReport, axeRoutes } = await import('../tools/axe-routes.mjs');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const results = await axeRoutes(Object.keys(ROUTES), {
    open: async (route) => {
      await page.goto(route);
      await expect(page.locator(`app-panel[data-id="${ROUTES[route]}"]`)).toBeVisible();
    },
    evaluate: (expression) => page.evaluate(expression),
  });
  const { failed, text } = axeReport(results);
  if (text) test.info().annotations.push({ type: 'axe', description: text });
  expect(failed, text).toBe(false);
});
